# X 推文 / 短串草稿：2026-12 AI 3D 引擎横向实测

> 状态：**草稿（待用户确认，未自动发布）**

## Tweet 1（主帖 / 钩子）
最近把几款热门 AI 3D 工具全拉到实机上跑了一遍，不看 README 吹牛，直接给结论与实测数据：

- 做 AI 3D 视频首选 **vork v0.9.5**
- 低面风格化阴影贴合看 **Ashen Core 0.1.0rc6**
- 实时 3D 游戏走 **Sculta v0.4.7 + Rust/wgpu**
- 写实/PBR 影视质量，还是 **Blender 5.3.1** 稳

详细数据👇（1/3）

## Tweet 2（硬核数据）
实测成绩（各自实机环境，绝不虚标）：

1. **vork v0.9.5**（Mac-Studio / Metal）：120 帧 720p24 湖畔桥景热跑 **6.89s**，自带曝光 QA + 内置 VideoToolbox MP4。
2. **Ashen Core 0.1.0rc6**（Win11 x64 / Radeon 8060S / Python 3.14.7）：12/12 单测通过，含 ffmpeg 端到端 **12.32s**；5.7K tris 裸帧 **79.2 FPS**，60.9K tris 因每帧 CPU 重建缓冲掉到 **35.0 FPS**。
3. **Sculta v0.4.7**：CPU **37ms** 生成 GLB + 影棚 PNG。（2/3）

## Tweet 3（点评 + 链接占位）
几个反直觉的观察：
- Ashen 的每纹素 `f16` caster-slope shadow bias map 很巧妙，但高面数下每帧 CPU 重建缓冲是明显瓶颈；
- AI 3D 工具正在分层：极速资产生成（Sculta）≠ 实时渲染器（Rust+wgpu）≠ 离屏短片管线（vork / Ashen）。

完整专题对比与收录数据：
- 对比页：`[对比链接占位：https://kingbright.github.io/x-daily-ai-watch/]`
- Ashen Engine：`https://github.com/nkieswetter/ashen-engine`
- 项目观察总仓：`https://github.com/KingBright/x-daily-ai-watch`（3/3）
