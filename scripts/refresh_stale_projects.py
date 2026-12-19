#!/usr/bin/env python3
"""Incrementally refresh the stalest GitHub-backed entries in data/projects.json.

Keeps rate-limit usage tiny by refreshing at most --limit repos per daily run,
ordered by oldest analysis.researched_at (then missing stars). Only mutates
data/projects.json and data/projects.csv when --apply is passed.
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PROJECTS_JSON = ROOT / "data" / "projects.json"
PROJECTS_CSV = ROOT / "data" / "projects.csv"
CSV_FIELDS = [
    "id", "name", "summary", "category", "subcategory", "tags",
    "source_url", "preview_url", "post_url", "author", "models",
    "first_seen", "origin", "stars", "notes", "analysis_depth",
    "analysis_core_tech", "analysis_highlights", "analysis_researched_at",
]
GH_RE = re.compile(r"^https?://github\.com/([^/\s]+)/([^/\s#?]+)")


def extract_repo(url: str | None) -> str | None:
    if not url:
        return None
    m = GH_RE.match(url.strip())
    if not m:
        return None
    owner, repo = m.group(1), m.group(2)
    if repo.endswith(".git"):
        repo = repo[:-4]
    if repo.lower() in {"issues", "pulls", "discussions", "blob", "tree", "releases"}:
        return None
    return f"{owner}/{repo}"


def gh_json(endpoint: str) -> dict | None:
    p = subprocess.run(
        ["gh", "api", endpoint],
        capture_output=True, text=True, timeout=20,
    )
    if p.returncode != 0:
        return None
    try:
        return json.loads(p.stdout)
    except json.JSONDecodeError:
        return None


def write_csv(projects: list[dict]) -> None:
    with PROJECTS_CSV.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=CSV_FIELDS, extrasaction="ignore")
        w.writeheader()
        for p in projects:
            a = p.get("analysis") or {}
            w.writerow({
                "id": p.get("id", ""),
                "name": p.get("name", ""),
                "summary": p.get("summary", ""),
                "category": p.get("category", ""),
                "subcategory": p.get("subcategory") or "",
                "tags": "|".join(p.get("tags") or []),
                "source_url": p.get("source_url") or "",
                "preview_url": p.get("preview_url") or "",
                "post_url": p.get("post_url") or "",
                "author": p.get("author") or "",
                "models": "|".join(p.get("models") or []),
                "first_seen": p.get("first_seen") or "",
                "origin": p.get("origin") or "",
                "stars": "" if p.get("stars") is None else p.get("stars"),
                "notes": p.get("notes") or "",
                "analysis_depth": a.get("depth") or "",
                "analysis_core_tech": a.get("core_tech") or "",
                "analysis_highlights": " | ".join(a.get("highlights") or []),
                "analysis_researched_at": a.get("researched_at") or "",
            })


def main() -> int:
    ap = argparse.ArgumentParser(description="Refresh stalest GitHub repos in projects.json")
    ap.add_argument("--limit", type=int, default=20, help="Max repos to check per run")
    ap.add_argument("--min-age-days", type=int, default=7, help="Skip entries refreshed within N days")
    ap.add_argument("--apply", action="store_true", help="Write changes to JSON/CSV")
    ap.add_argument("--dry-run", action="store_true", help="Print planned changes without writing")
    ap.add_argument("--json-report", type=str, default="", help="Optional path for delta summary JSON")
    args = ap.parse_args()

    today = dt.date.today().isoformat()
    cutoff = (dt.date.today() - dt.timedelta(days=args.min_age_days)).isoformat()

    data = json.loads(PROJECTS_JSON.read_text(encoding="utf-8"))
    projects = data.get("projects", [])

    candidates = []
    for p in projects:
        repo = extract_repo(p.get("source_url"))
        if not repo:
            continue
        a = p.get("analysis") or {}
        last = (a.get("researched_at") or p.get("first_seen") or "0000-00-00")[:10]
        if last > cutoff:
            continue
        candidates.append((last, 0 if p.get("stars") is None else 1, p, repo))

    candidates.sort(key=lambda x: (x[0], x[1], x[2].get("id", "")))
    batch = candidates[: max(0, args.limit)]

    deltas = []
    changed = 0
    errors = 0
    for last, _, p, repo in batch:
        info = gh_json(f"repos/{repo}")
        if not info or "stargazers_count" not in info:
            errors += 1
            deltas.append({"id": p["id"], "repo": repo, "status": "error"})
            continue

        rel = gh_json(f"repos/{repo}/releases/latest")
        rel_tag = rel.get("tag_name") if isinstance(rel, dict) else None
        rel_date = (rel.get("published_at") or "")[:10] if isinstance(rel, dict) else None

        old_stars = p.get("stars")
        new_stars = info.get("stargazers_count")
        pushed = (info.get("pushed_at") or "")[:10]
        archived = bool(info.get("archived"))

        note_bits = []
        if old_stars is not None and new_stars is not None and old_stars != new_stars:
            diff = new_stars - old_stars
            pct = (diff / old_stars * 100.0) if old_stars else 0.0
            if abs(diff) >= 50 or abs(pct) >= 15.0:
                note_bits.append(f"★{old_stars}→{new_stars} ({diff:+d})")
        if rel_tag and rel_date and rel_date > last:
            note_bits.append(f"新版本 {rel_tag} ({rel_date})")
        if archived:
            note_bits.append("已归档(archived)")

        deltas.append({
            "id": p["id"],
            "repo": repo,
            "prev_checked": last,
            "old_stars": old_stars,
            "new_stars": new_stars,
            "pushed_at": pushed,
            "latest_release": f"{rel_tag} ({rel_date})" if rel_tag else None,
            "archived": archived,
            "notable": note_bits,
        })

        if args.apply and not args.dry_run:
            p["stars"] = new_stars
            a = p.setdefault("analysis", {})
            a["researched_at"] = today
            refresh_tag = f"增量刷新 {today}：★{new_stars}，最近推送 {pushed}"
            if rel_tag:
                refresh_tag += f"，最新 Release {rel_tag}（{rel_date}）"
            if archived:
                refresh_tag += "，仓库已归档"
            existing_notes = (p.get("notes") or "").strip()
            existing_notes = re.sub(r"\s*｜?\s*增量刷新 \d{4}-\d{2}-\d{2}：[^｜]*", "", existing_notes).strip()
            p["notes"] = f"{existing_notes} ｜ {refresh_tag}" if existing_notes else refresh_tag
            changed += 1

    if args.apply and not args.dry_run and changed > 0:
        data.setdefault("meta", {})["analysis_updated_at"] = today
        PROJECTS_JSON.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        write_csv(projects)

    summary = {
        "checked_at": today,
        "eligible_stale": len(candidates),
        "checked": len(batch),
        "updated": changed,
        "errors": errors,
        "notable": [d for d in deltas if d.get("notable")],
        "items": deltas,
    }
    if args.json_report:
        pathlib.Path(args.json_report).write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"Eligible stale (> {args.min_age_days}d): {len(candidates)} | Checked: {len(batch)} | Updated: {changed} | Errors: {errors}")
    for d in deltas:
        if d.get("status") == "error":
            print(f"  [ERR] {d['id']} ({d['repo']})")
            continue
        mark = " *NOTABLE*" if d["notable"] else ""
        print(f"  {d['id']} ({d['repo']}): ★{d['old_stars']}→{d['new_stars']} | pushed={d['pushed_at']} | rel={d['latest_release'] or '-'}{mark}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
