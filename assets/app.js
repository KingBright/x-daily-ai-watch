(() => {
  const CAT_LABEL = {
    game: "游戏",
    "agent-eng": "Agent 工程",
    "llm-tools": "大模型工具",
    voice: "端侧语音",
    insights: "观点与洞察",
    other: "其他",
  };
  const SUB_LABEL = {
    "dev-efficiency": "研发效率",
    "phone-computer-use": "Phone / Computer Use",
    "agent-fleet": "Agent 军团",
  };
  const ORIGIN_LABEL = {
    bookmark: "书签",
    "daily-digest": "每日精选",
    "bookmark+daily-digest": "书签与每日精选",
  };
  const CAT_ORDER = ["game", "agent-eng", "llm-tools", "voice", "insights", "other"];
  const SUB_ORDER = ["dev-efficiency", "phone-computer-use", "agent-fleet"];

  const state = {
    cat: "all",
    sub: "all",
    cluster: "all",
    tag: "all",
    q: "",
    view: "list",
    ck: "",
    sel: null,
    hist: [],
    expanded: new Set(["cat:game", "cat:agent-eng", "cat:llm-tools", "cat:voice", "cat:insights", "cat:other"]),
  };

  const CLUSTER_RULES = {
    game: [
      ["game-3d-vfx", "3D / 渲染 / VFX", (t, hay) => t.some((x) => ["3d", "three.js", "webgpu", "blender", "webgl", "vfx", "shader"].includes(x)) || /3d|webgpu|three\.js|vfx|blender|shader|gauss|高斯/.test(hay)],
      ["game-pixel-2d", "像素 / 2D / 精灵", (t, hay) => t.some((x) => ["像素", "2d", "pixel", "sprite"].includes(x)) || /像素|pixel|sprite|2\.5d|精灵/.test(hay)],
      ["game-physics-anim", "物理 / 动画 / 角色", (t, hay) => t.some((x) => ["物理", "动画", "骨骼"].includes(x)) || /物理|physics|动画|animation|vrm|骨骼|rig/.test(hay)],
      ["game-design-engine", "引擎 / 设计 / 工作流", (t, hay) => t.some((x) => ["引擎", "skill", "游戏设计", "godot", "unity"].includes(x)) || /引擎|engine|设计指南|cheatsheet|godot|unity/.test(hay)],
      ["game-other", "可玩原型 / 其他", () => true],
    ],
    "dev-efficiency": [
      ["dev-skills-mcp", "Skills / MCP 协议", (t, hay) => t.some((x) => ["skill", "mcp", "hooks", "plugin"].includes(x)) || /\bmcp\b|\bskill\b|plugin|hook/.test(hay)],
      ["dev-coding-cli", "编程 Agent / CLI", (t, hay) => t.some((x) => ["claude-code", "codex", "cli", "ide", "rust"].includes(x)) || /claude-code|codex|\bcli\b|coding|ide/.test(hay)],
      ["dev-eval-spec", "评测 / 规范 / 审计", (t, hay) => t.some((x) => ["评测", "测试", "规范", "审计"].includes(x)) || /评测|eval|bench|规范|review|审计|lint/.test(hay)],
      ["dev-other", "其他研发效率", () => true],
    ],
    "phone-computer-use": [
      ["cua-mobile-sim", "手机 / 模拟器 / 端侧", (t, hay) => t.some((x) => ["android", "ios", "手机", "模拟器", "wasm"].includes(x)) || /android|ios|iphone|simbox|wasmdroid|idroid|模拟器/.test(hay)],
      ["cua-browser-gui", "浏览器 / 桌面 GUI", (t, hay) => t.some((x) => ["computer-use", "浏览器", "桌面应用", "browser"].includes(x)) || /browser|gui|桌面|computer-use|playwright|cdp/.test(hay)],
      ["cua-other", "其他操控", () => true],
    ],
    "agent-fleet": [
      ["fleet-multi", "多智能体编排", (t, hay) => t.some((x) => ["多智能体", "多agent", "编排", "swarm"].includes(x)) || /多智能体|多agent|orchestr|swarm|fleet|团队/.test(hay)],
      ["fleet-memory-loop", "记忆 / 自治循环", (t, hay) => t.some((x) => ["memory", "记忆", "自托管", "工作流"].includes(x)) || /memory|记忆|loop|cron|autoloop|自治/.test(hay)],
      ["fleet-other", "其他军团管理", () => true],
    ],
    "llm-tools": [
      ["llm-voice-audio", "语音 / 全双工 / 声纹", (t, hay) => t.some((x) => ["语音", "tts", "asr", "audio", "声纹"].includes(x)) || /语音|voice|tts|asr|audio|声纹|dictation|全双工/.test(hay)],
      ["llm-media-3d", "视觉 / 视频 / 3D 生成", (t, hay) => t.some((x) => ["视频", "多模态", "3d", "图像", "生成"].includes(x)) || /视频|video|3d|图像|image|vidu|短剧|gaussian/.test(hay)],
      ["llm-model-quant", "模型 / 权重 / 量化", (t, hay) => t.some((x) => ["模型", "量化", "本地模型", "推理"].includes(x)) || /模型|model|量化|quant|权重|ollama|2b|4b|9b/.test(hay)],
      ["llm-other", "其他大模型工具", () => true],
    ],
    voice: [
      ["voice-asr", "端侧 / 低延迟 ASR", (t, hay) => t.some((x) => ["asr", "stt", "语音识别", "听写", "同传", "声纹"].includes(x)) || /asr|whisper|sensevoice|funasr|moonshine|firered|转写|听写|同传|声纹/.test(hay)],
      ["voice-tts", "端侧 / 轻量 TTS", (t, hay) => t.some((x) => ["tts", "语音合成", "声音克隆"].includes(x)) || /\btts\b|语音合成|kokoro|piper|f5-tts|cosyvoice|melotts|indextts|voxcpm|spark-tts|chattts|kittentts|edge-tts|tiny-voca|chibi-tts|irodori|caramel-2/.test(hay)],
      ["voice-duplex-vad", "全双工 / VAD & 语音管线", (t, hay) => t.some((x) => ["vad", "全双工", "打断", "turn-taking", "语音管线"].includes(x)) || /\bvad\b|全双工|smart-turn|pipecat|livekit|shipvoice|amphionlive|liquidlilly|realtime1|打断/.test(hay)],
      ["voice-other", "端侧推理框架 / 其他", () => true],
    ],
    insights: [
      ["ins-agent-arch", "Agent 架构 / 团队模式", (t, hay) => t.some((x) => ["多智能体", "agent架构", "组织架构", "grok-bot"].includes(x)) || /多智能体|智能体团队|grok bot|编排|swarm|发布集群/.test(hay)],
      ["ins-eval-method", "方法论 / 评测标准", (t, hay) => t.some((x) => ["评测", "方法论", "llm-as-a-judge", "基准测试"].includes(x)) || /评测|judge|基准|可衡量|可验证|回归测试/.test(hay)],
      ["ins-other", "行业洞察 / 其他", () => true],
    ],
    other: [
      ["other-robotics-hw", "机器人 / 硬件 / 仿真", (t, hay) => t.some((x) => ["机器人", "硬件", "仿真", "pcb"].includes(x)) || /机器人|robot|pcb|cad|硬件|仿真|unitree|g1/.test(hay)],
      ["other-edu-viz", "教育 / 可视化 / 知识", (t, hay) => t.some((x) => ["教育", "可视化", "历史", "课程"].includes(x)) || /教育|课程|physics|可视化|地图|cheatsheet/.test(hay)],
      ["other-apps", "桌面应用 / 效率 / 其他", () => true],
    ],
  };

  function clusterOf(p) {
    const scope = p.category === "agent-eng" ? (p.subcategory || "dev-efficiency") : p.category;
    const rules = CLUSTER_RULES[scope] || [];
    const tags = (p.tags || []).map((x) => String(x).toLowerCase());
    const hay = [p.name, p.summary, p.notes, (p.analysis && p.analysis.core_tech) || ""].join(" ").toLowerCase();
    for (const [id, label, fn] of rules) {
      if (fn(tags, hay)) return { id, label };
    }
    return { id: scope + "-other", label: "其他" };
  }

  let projects = [];
  let byId = {};
  let cmpSections = [];
  let idRe = null;

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function catLabel(c) {
    return CAT_LABEL[c] || c || "—";
  }
  function subLabel(s) {
    return s ? SUB_LABEL[s] || s : "—";
  }

  function countsOf(list) {
    const cat = { game: 0, "agent-eng": 0, "llm-tools": 0, voice: 0, insights: 0, other: 0 };
    const sub = { "dev-efficiency": 0, "phone-computer-use": 0, "agent-fleet": 0 };
    const depth = { full: 0, light: 0, none: 0 };
    for (const p of list) {
      cat[p.category] = (cat[p.category] || 0) + 1;
      if (p.subcategory) sub[p.subcategory] = (sub[p.subcategory] || 0) + 1;
      const d = (p.analysis && p.analysis.depth) || "none";
      depth[d] = (depth[d] || 0) + 1;
    }
    return { cat, sub, depth, total: list.length };
  }

  function allTags(list) {
    const set = new Set();
    for (const p of list) for (const t of p.tags || []) if (t) set.add(t);
    return [...set].sort((a, b) => a.localeCompare(b, "zh-Hans"));
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    return projects.filter((p) => {
      if (state.cat !== "all" && p.category !== state.cat) return false;
      if (state.sub !== "all") {
        if (p.category !== "agent-eng" || p.subcategory !== state.sub) return false;
      }
      if (state.cluster !== "all" && clusterOf(p).id !== state.cluster) return false;
      if (state.tag !== "all" && !(p.tags || []).includes(state.tag)) return false;
      if (q) {
        const a = p.analysis || {};
        const hay = [
          p.id,
          p.name,
          p.summary,
          p.author,
          (p.tags || []).join(" "),
          (p.models || []).join(" "),
          p.source_url,
          p.preview_url,
          p.notes,
          a.core_tech,
          a.method,
          (a.features || []).join(" "),
          (a.highlights || []).join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function linkify(text) {
    if (!text) return "";
    if (!idRe) return esc(text);
    const re = new RegExp(idRe.source, "g");
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(text))) {
      out += esc(text.slice(last, m.index));
      const id = m[1];
      const name = (byId[id] && byId[id].name) || id;
      out += `<button type="button" class="ref" data-id="${esc(id)}" title="${esc(name)}">${esc(id)}</button>`;
      last = m.index + m[0].length;
    }
    out += esc(text.slice(last));
    return out;
  }

  function extLinks(p) {
    const parts = [];
    if (p.source_url) parts.push(`<a href="${esc(p.source_url)}" target="_blank" rel="noopener noreferrer">源码</a>`);
    if (p.preview_url) parts.push(`<a href="${esc(p.preview_url)}" target="_blank" rel="noopener noreferrer">预览</a>`);
    if (p.post_url) parts.push(`<a href="${esc(p.post_url)}" target="_blank" rel="noopener noreferrer">原帖</a>`);
    return parts.length ? `<span class="links">${parts.join("")}</span>` : "—";
  }

  function renderMetrics() {
    const c = countsOf(projects);
    const items = [
      { n: c.total, l: "全部项目", d: `完整分析 ${c.depth.full || 0} · 轻量分析 ${c.depth.light || 0}` },
      { n: c.cat.game || 0, l: "游戏" },
      { n: c.cat["agent-eng"] || 0, l: "Agent 工程" },
      { n: c.cat["llm-tools"] || 0, l: "大模型工具" },
      { n: c.cat.voice || 0, l: "端侧语音" },
      { n: c.cat.insights || 0, l: "观点与洞察" },
      { n: c.cat.other || 0, l: "其他" },
    ];
    $("metrics").innerHTML = items
      .map(
        (it) =>
          `<div class="metric"><span class="n">${it.n}</span><span class="l">${esc(it.l)}</span>${
            it.d ? `<span class="d">${esc(it.d)}</span>` : ""
          }</div>`
      )
      .join("");
  }

  function renderCatSeg() {
    const c = countsOf(projects);
    const opts = [
      { v: "all", l: "全部", n: c.total },
      { v: "game", l: "游戏", n: c.cat.game || 0 },
      { v: "agent-eng", l: "Agent 工程", n: c.cat["agent-eng"] || 0 },
      { v: "llm-tools", l: "大模型工具", n: c.cat["llm-tools"] || 0 },
      { v: "voice", l: "端侧语音", n: c.cat.voice || 0 },
      { v: "insights", l: "观点与洞察", n: c.cat.insights || 0 },
      { v: "other", l: "其他", n: c.cat.other || 0 },
    ];
    $("cat-seg").innerHTML = opts
      .map(
        (o) =>
          `<button type="button" class="seg-btn${state.cat === o.v ? " is-on" : ""}" data-cat="${o.v}" aria-pressed="${
            state.cat === o.v
          }">${esc(o.l)}<span class="count">${o.n}</span></button>`
      )
      .join("");
  }

  function renderSelects() {
    const sub = $("sub-select");
    const opts = ['<option value="all">全部子类</option>'].concat(
      SUB_ORDER.map((s) => `<option value="${s}">${esc(SUB_LABEL[s])}</option>`)
    );
    sub.innerHTML = opts.join("");
    sub.value = state.sub;

    const tags = allTags(projects);
    const tag = $("tag-select");
    tag.innerHTML = ['<option value="all">全部标签</option>']
      .concat(tags.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`))
      .join("");
    tag.value = state.tag;
  }

  function renderTree() {
    const nav = $("tree-nav");
    if (!nav) return;
    const catMap = {};
    const subMap = {};
    const clMap = {};
    for (const p of projects) {
      catMap[p.category] = (catMap[p.category] || 0) + 1;
      if (p.category === "agent-eng" && p.subcategory) {
        subMap[p.subcategory] = (subMap[p.subcategory] || 0) + 1;
      }
      const c = clusterOf(p);
      const scope = p.category === "agent-eng" ? (p.subcategory || "dev-efficiency") : p.category;
      const key = `${p.category}|${scope}|${c.id}`;
      if (!clMap[key]) clMap[key] = { cat: p.category, sub: p.category === "agent-eng" ? scope : "all", id: c.id, label: c.label, count: 0 };
      clMap[key].count += 1;
    }

    const clustersFor = (cat, sub) =>
      Object.values(clMap)
        .filter((x) => x.cat === cat && (cat !== "agent-eng" || x.sub === sub))
        .sort((a, b) => b.count - a.count);

    const allOn = state.cat === "all" && state.sub === "all" && state.cluster === "all";
    let html = `<ul><li><div class="tree-row"><span class="tree-toggle-spacer"></span><button type="button" class="tree-item${allOn ? " is-on" : ""}" data-tree="all"><span>全部项目</span><span class="count">${projects.length}</span></button></div></li>`;

    for (const cat of CAT_ORDER) {
      const catKey = `cat:${cat}`;
      const isOpen = state.expanded.has(catKey);
      const catOn = state.cat === cat && state.sub === "all" && state.cluster === "all";
      html += `<li class="tree-node-l1"><div class="tree-row">
        <button type="button" class="tree-toggle" data-toggle="${catKey}" aria-label="展开或收起">${isOpen ? "▾" : "▸"}</button>
        <button type="button" class="tree-item${catOn ? " is-on" : ""}" data-tree="cat" data-val="${cat}"><span>${esc(catLabel(cat))}</span><span class="count">${catMap[cat] || 0}</span></button>
      </div>`;
      if (isOpen) {
        html += `<ul class="tree-children">`;
        if (cat === "agent-eng") {
          for (const sub of SUB_ORDER) {
            const subKey = `sub:${sub}`;
            const subOpen = state.expanded.has(subKey);
            const subOn = state.cat === "agent-eng" && state.sub === sub && state.cluster === "all";
            html += `<li class="tree-node-l2"><div class="tree-row">
              <button type="button" class="tree-toggle" data-toggle="${subKey}" aria-label="展开或收起">${subOpen ? "▾" : "▸"}</button>
              <button type="button" class="tree-item${subOn ? " is-on" : ""}" data-tree="sub" data-val="${sub}"><span>${esc(subLabel(sub))}</span><span class="count">${subMap[sub] || 0}</span></button>
            </div>`;
            if (subOpen) {
              html += `<ul class="tree-children">`;
              for (const cl of clustersFor("agent-eng", sub)) {
                const clOn = state.cluster === cl.id;
                html += `<li class="tree-node-l3"><div class="tree-row"><span class="tree-toggle-spacer"></span><button type="button" class="tree-item${clOn ? " is-on" : ""}" data-tree="cluster" data-cat="agent-eng" data-sub="${sub}" data-val="${esc(cl.id)}"><span>${esc(cl.label)}</span><span class="count">${cl.count}</span></button></div></li>`;
              }
              html += `</ul>`;
            }
            html += `</li>`;
          }
        } else {
          for (const cl of clustersFor(cat, cat)) {
            const clOn = state.cluster === cl.id;
            html += `<li class="tree-node-l3"><div class="tree-row"><span class="tree-toggle-spacer"></span><button type="button" class="tree-item${clOn ? " is-on" : ""}" data-tree="cluster" data-cat="${cat}" data-sub="all" data-val="${esc(cl.id)}"><span>${esc(cl.label)}</span><span class="count">${cl.count}</span></button></div></li>`;
          }
        }
        html += `</ul>`;
      }
      html += `</li>`;
    }
    html += `</ul>`;
    nav.innerHTML = html;
  }

  function renderTable() {
    const rows = filtered();
    $("status").textContent = `当前 ${rows.length} 条`;
    $("tab-list").innerHTML = `项目列表<span class="count">${projects.length}</span>`;
    const body = $("project-body");
    if (!rows.length) {
      body.innerHTML = `<tr><td colspan="8">没有符合条件的项目。</td></tr>`;
      return;
    }
    body.innerHTML = rows
      .map((p) => {
        const depth = p.analysis && p.analysis.depth === "full" ? "完整 ›" : p.analysis && p.analysis.depth === "light" ? "轻量 ›" : "—";
        const analysisCell =
          p.analysis && p.analysis.depth
            ? `<button type="button" class="analysis-btn" data-id="${esc(p.id)}">${depth}</button>`
            : "—";
        const tags = (p.tags || []).slice(0, 4).join(" · ") || "—";
        return `<tr>
          <td><button type="button" class="name-btn" data-id="${esc(p.id)}">${esc(p.name)}</button></td>
          <td>${esc(catLabel(p.category))}</td>
          <td class="col-sub">${esc(subLabel(p.subcategory))}</td>
          <td class="col-summary">${esc(p.summary || "")}</td>
          <td class="col-tags tags">${esc(tags)}</td>
          <td class="col-author">${esc(p.author || "—")}</td>
          <td>${analysisCell}</td>
          <td>${extLinks(p)}</td>
        </tr>`;
      })
      .join("");
  }

  function sectionProjects(sec) {
    if (sec.key === "game" || sec.key === "llm-tools" || sec.key === "voice" || sec.key === "insights" || sec.key === "other") {
      return projects.filter((p) => p.category === (sec.key === "other" ? "other" : sec.key));
    }
    return projects.filter((p) => p.subcategory === sec.key);
  }

  function renderCompareTabs() {
    const box = $("cmp-seg");
    box.innerHTML = cmpSections
      .map((s) => {
        const n = s.rows.length || sectionProjects(s).length;
        const on = state.ck === s.key ? " is-on" : "";
        return `<button type="button" class="seg-btn${on}" role="tab" aria-selected="${state.ck === s.key}" data-ck="${esc(
          s.key
        )}">${esc(s.title)}<span class="count">${n}</span></button>`;
      })
      .join("");
    $("tab-compare").innerHTML = `横向对比<span class="count">${cmpSections.length}</span>`;
  }

  function renderCompare() {
    const sec = cmpSections.find((s) => s.key === state.ck) || cmpSections[0];
    if (!sec) {
      $("cmp-scope").textContent = "暂无对比数据。";
      $("cmp-table-wrap").innerHTML = "";
      $("cmp-prose").innerHTML = "";
      return;
    }
    const n = sec.rows.length || sectionProjects(sec).length;
    const extra = sec.scope ? `范围：${sec.scope}。` : "";
    $("cmp-scope").textContent = `${extra}本表按当前数据计 ${n} 个项目。成熟度中的星标为观察时的查询值，之后会变化。「自报」指项目方自述、未经独立验证。`;

    if (sec.rows.length) {
      $("cmp-table-wrap").innerHTML = `<table class="grid">
        <thead><tr><th>项目</th><th>技术路线</th><th>核心能力</th><th>成熟度</th><th>开源</th><th>适用场景</th></tr></thead>
        <tbody>${sec.rows
          .map((r) => {
            const name = (byId[r.id] && byId[r.id].name) || r.id;
            return `<tr>
              <td><button type="button" class="name-btn" data-id="${esc(r.id)}">${esc(name)}</button></td>
              <td>${esc(r.tech)}</td>
              <td>${esc(r.capability)}</td>
              <td>${esc(r.maturity)}</td>
              <td>${esc(r.license)}</td>
              <td>${esc(r.use_case)}</td>
            </tr>`;
          })
          .join("")}</tbody>
      </table>`;
    } else {
      $("cmp-table-wrap").innerHTML = "";
    }

    const paras = (sec.prose || []).map((t) => `<p>${linkify(t)}</p>`).join("");
    $("cmp-prose").innerHTML = `<h3>${esc(sec.title)}：说明与结论</h3>${paras}`;
  }

  function renderDrawer(p) {
    const a = p.analysis || {};
    const depth = a.depth === "full" ? "完整分析" : a.depth === "light" ? "轻量分析" : "暂无分析";
    const cat = `${catLabel(p.category)}${p.subcategory ? " / " + subLabel(p.subcategory) : ""}`;
    $("drawer-title").textContent = p.name;
    const origin = ORIGIN_LABEL[p.origin] || p.origin || "";
    const metaBits = [
      cat,
      depth,
      p.author ? `作者 ${p.author}` : "",
      p.first_seen ? `首次见到 ${p.first_seen}` : "",
      origin,
      p.stars != null ? `★ ${p.stars}` : "",
    ].filter(Boolean);
    const features = (a.features || []).map((x) => `<li>${esc(x)}</li>`).join("");
    const highlights = (a.highlights || []).map((x) => `<li>${esc(x)}</li>`).join("");
    const limitations = (a.limitations || []).map((x) => `<li>${esc(x)}</li>`).join("");
    const tags = (p.tags || []).length ? `<p class="kicker">标签：${esc((p.tags || []).join(" · "))}</p>` : "";
    const notes = p.notes ? `<div class="prop"><dt>备注</dt><dd>${esc(p.notes)}</dd></div>` : "";
    const models = (p.models || []).length
      ? `<div class="prop"><dt>相关模型</dt><dd>${esc((p.models || []).join("、"))}</dd></div>`
      : "";
    const researched = a.researched_at ? `<div class="prop"><dt>分析日期</dt><dd>${esc(a.researched_at)}</dd></div>` : "";

    $("drawer-body").innerHTML = `
      <p class="kicker">${esc(metaBits.join(" · "))}</p>
      <p class="summary">${esc(p.summary || "")}</p>
      ${tags}
      ${
        a.depth
          ? `<dl class="props">
        <div class="prop"><dt>核心技术</dt><dd>${esc(a.core_tech || "未查到")}</dd></div>
        <div class="prop"><dt>核心方法</dt><dd>${esc(a.method || "未查到")}</dd></div>
        ${features ? `<div class="prop"><dt>主要功能</dt><dd><ul>${features}</ul></dd></div>` : ""}
        ${a.comparison ? `<div class="prop"><dt>横向对比</dt><dd>${linkify(a.comparison)}</dd></div>` : ""}
        ${models}${notes}${researched}
      </dl>
      <div class="lists">
        <div class="hi"><h3>特点</h3>${highlights ? `<ul>${highlights}</ul>` : "<p>—</p>"}</div>
        <div class="lo"><h3>局限</h3>${limitations ? `<ul>${limitations}</ul>` : "<p>—</p>"}</div>
      </div>`
          : "<p>暂无分析。</p>"
      }
      <p>${extLinks(p)}</p>
    `;
    $("drawer-back").hidden = state.hist.length === 0;
    const backName = state.hist.length ? (byId[state.hist[state.hist.length - 1]] || {}).name : "";
    $("drawer-back").textContent = backName ? `返回 ${backName}` : "返回";
  }

  function currentListHash() {
    if (state.view === "compare") return state.ck ? `#compare/${encodeURIComponent(state.ck)}` : "#compare";
    return "";
  }

  function openProject(id, { pushHist = false, updateHash = true } = {}) {
    const p = byId[id];
    if (!p) return;
    if (pushHist && state.sel && state.sel !== id) state.hist.push(state.sel);
    if (state.sel !== id && !pushHist) {
      /* keep hist if navigating from back */
    }
    state.sel = id;
    renderDrawer(p);
    const dlg = $("drawer");
    if (!dlg.open) dlg.showModal();
    if (updateHash) {
      const hash = `#${encodeURIComponent(id)}`;
      if (location.hash !== hash) history.pushState({ id, view: state.view, ck: state.ck }, "", hash);
    }
  }

  function closeDrawer({ updateHash = true } = {}) {
    state.sel = null;
    state.hist = [];
    const dlg = $("drawer");
    if (dlg.open) dlg.close();
    if (updateHash) {
      const next = currentListHash() || " ";
      const url = next.trim() ? next : location.pathname + location.search;
      history.pushState({ view: state.view, ck: state.ck }, "", url === " " ? location.pathname + location.search : url);
    }
  }

  function backDrawer() {
    const prev = state.hist.pop();
    if (!prev) {
      closeDrawer();
      return;
    }
    state.sel = prev;
    const p = byId[prev];
    if (p) renderDrawer(p);
    const hash = `#${encodeURIComponent(prev)}`;
    history.pushState({ id: prev, view: state.view, ck: state.ck }, "", hash);
  }

  function setView(view, { updateHash = true } = {}) {
    state.view = view;
    $("list-view").hidden = view !== "list";
    $("compare-view").hidden = view !== "compare";
    $("tab-list").classList.toggle("is-on", view === "list");
    $("tab-compare").classList.toggle("is-on", view === "compare");
    $("tab-list").setAttribute("aria-selected", String(view === "list"));
    $("tab-compare").setAttribute("aria-selected", String(view === "compare"));
    if (view === "compare") renderCompare();
    if (updateHash && !state.sel) {
      const next = currentListHash() || location.pathname + location.search;
      if ((location.hash || "") !== (currentListHash() || "")) {
        history.replaceState({ view: state.view, ck: state.ck }, "", next);
      }
    }
  }

  function applyHash() {
    const raw = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    if (!raw) {
      if (state.sel) closeDrawer({ updateHash: false });
      return;
    }
    if (raw === "compare" || raw.startsWith("compare/")) {
      const key = raw.split("/")[1] || (cmpSections[0] && cmpSections[0].key) || "";
      if (key && cmpSections.some((s) => s.key === key)) state.ck = key;
      if (state.sel) closeDrawer({ updateHash: false });
      setView("compare", { updateHash: false });
      renderCompareTabs();
      renderCompare();
      return;
    }
    if (byId[raw]) {
      openProject(raw, { updateHash: false });
    }
  }

  function toast(msg) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1800);
  }

  async function copyLink() {
    if (!state.sel) return;
    const url = `${location.origin}${location.pathname}#${encodeURIComponent(state.sel)}`;
    try {
      await navigator.clipboard.writeText(url);
      toast("链接已复制");
    } catch {
      toast(url);
    }
  }

  function bind() {
    $("tab-list").addEventListener("click", () => setView("list"));
    $("tab-compare").addEventListener("click", () => setView("compare"));

    $("cat-seg").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.cat = btn.dataset.cat;
      state.cluster = "all";
      if (state.cat !== "all" && state.cat !== "agent-eng") state.sub = "all";
      $("sub-select").value = state.sub;
      renderCatSeg();
      renderTree();
      renderTable();
    });

    $("sub-select").addEventListener("change", (e) => {
      state.sub = e.target.value;
      state.cluster = "all";
      if (state.sub !== "all") {
        state.cat = "agent-eng";
        state.expanded.add("cat:agent-eng");
        state.expanded.add(`sub:${state.sub}`);
      }
      renderCatSeg();
      renderTree();
      renderTable();
    });
    $("tag-select").addEventListener("change", (e) => {
      state.tag = e.target.value;
      renderTable();
    });
    $("search").addEventListener("input", (e) => {
      state.q = e.target.value;
      renderTable();
    });

    const treeNav = $("tree-nav");
    if (treeNav) {
      treeNav.addEventListener("click", (e) => {
        const tog = e.target.closest("[data-toggle]");
        if (tog) {
          const k = tog.dataset.toggle;
          if (state.expanded.has(k)) state.expanded.delete(k);
          else state.expanded.add(k);
          renderTree();
          return;
        }
        const item = e.target.closest("[data-tree]");
        if (!item) return;
        const kind = item.dataset.tree;
        if (kind === "all") {
          state.cat = "all";
          state.sub = "all";
          state.cluster = "all";
        } else if (kind === "cat") {
          state.cat = item.dataset.val;
          state.sub = "all";
          state.cluster = "all";
          state.expanded.add(`cat:${state.cat}`);
        } else if (kind === "sub") {
          state.cat = "agent-eng";
          state.sub = item.dataset.val;
          state.cluster = "all";
          state.expanded.add("cat:agent-eng");
          state.expanded.add(`sub:${state.sub}`);
        } else if (kind === "cluster") {
          state.cat = item.dataset.cat;
          state.sub = item.dataset.sub;
          state.cluster = item.dataset.val;
        }
        $("sub-select").value = state.sub;
        renderCatSeg();
        renderTree();
        renderTable();
      });
    }
    const expBtn = $("tree-expand");
    if (expBtn) expBtn.addEventListener("click", () => {
      for (const c of CAT_ORDER) state.expanded.add(`cat:${c}`);
      for (const s of SUB_ORDER) state.expanded.add(`sub:${s}`);
      renderTree();
    });
    const colBtn = $("tree-collapse");
    if (colBtn) colBtn.addEventListener("click", () => {
      state.expanded.clear();
      renderTree();
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-id]");
      if (!btn) return;
      if (btn.closest("dialog") && btn.classList.contains("ref")) {
        openProject(btn.dataset.id, { pushHist: true });
        return;
      }
      openProject(btn.dataset.id, { pushHist: Boolean(state.sel) });
    });

    $("cmp-seg").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ck]");
      if (!btn) return;
      state.ck = btn.dataset.ck;
      renderCompareTabs();
      renderCompare();
      if (!state.sel) history.replaceState({ view: "compare", ck: state.ck }, "", currentListHash());
    });

    $("drawer-close").addEventListener("click", () => closeDrawer());
    $("drawer-back").addEventListener("click", () => backDrawer());
    $("drawer-copy").addEventListener("click", () => copyLink());
    $("drawer").addEventListener("close", () => {
      if (state.sel) {
        state.sel = null;
        state.hist = [];
        const next = currentListHash() || location.pathname + location.search;
        history.pushState({ view: state.view, ck: state.ck }, "", next);
      }
    });

    window.addEventListener("popstate", () => applyHash());
  }

  async function load() {
    try {
      const [projRes, cmpRes] = await Promise.all([
        fetch("data/projects.json"),
        fetch("data/comparisons.json"),
      ]);
      if (!projRes.ok) throw new Error(`无法读取 data/projects.json（${projRes.status}）`);
      const data = await projRes.json();
      projects = Array.isArray(data.projects) ? data.projects : [];
      byId = Object.fromEntries(projects.map((p) => [p.id, p]));
      const ids = projects
        .map((p) => p.id)
        .filter(Boolean)
        .sort((a, b) => b.length - a.length)
        .map((id) => id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      idRe = ids.length
        ? new RegExp("(?<![A-Za-z0-9_-])(" + ids.join("|") + ")(?![A-Za-z0-9_-])")
        : null;

      if (cmpRes.ok) {
        const cmp = await cmpRes.json();
        cmpSections = Array.isArray(cmp.sections) ? cmp.sections : [];
      }
      if (!state.ck && cmpSections[0]) state.ck = cmpSections[0].key;

      renderMetrics();
      renderCatSeg();
      renderSelects();
      renderTree();
      renderTable();
      renderCompareTabs();
      bind();
      applyHash();
    } catch (err) {
      $("metrics").innerHTML = `<p class="error">数据加载失败：${esc(err.message || err)}。请确认站点能访问 data/projects.json。</p>`;
    }
  }

  load();
})();
