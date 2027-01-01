# 横向对比

按子类对库内项目做横向对比，比较技术路线、核心能力、成熟度、开源情况和适用场景。每个项目的详细分析见 `projects.json` 里的 `analysis` 字段。

- 更新：2026-12-19（Asia/Shanghai）；2026-12-18（Asia/Shanghai）；2026-12-17（Asia/Shanghai）；2026-12-16（Asia/Shanghai）；2026-12-15（Asia/Shanghai）；2026-11-30（Asia/Shanghai）；2026-11-29（Asia/Shanghai）；2026-11-27（Asia/Shanghai）；2026-11-18（Asia/Shanghai）；2026-11-17（美西）全量书签补录条目的星标在 2026-11-17（美西时间）查询；2026-11-16 每周书签新条目的星标在 2026-11-15（美西时间）查询；2026-11-15 新条目的星标在 2026-11-14（美西时间）查询；2026-11-14 新条目的星标在 2026-11-13（美西时间）查询；既有条目的星标多在 2026-11-09 至 11-10 查询，本批新条目的星标在 2026-11-12 查询，数字会变化
- 「自报」表示数字来自项目方的 README 或博客，未经独立验证；light 表示只有页面或帖子，没有可查的源码
- 各类项目数量不在本文写死，以 `projects.json` 的 `projects` 数组为准（「项目库」Page 会实时计算）

## 目录

- [专题实测：2026-12 AI 3D 引擎横向测评](#专题实测2026-12-ai-3d-引擎横向测评)
- [专题：3D 人物建模与布料、服装系统](#专题3d-人物建模与布料服装系统)
- [游戏](#游戏)
- [研发效率](#研发效率)
- [Phone/Computer Use](#phonecomputer-use)
- [Agent 军团管理](#agent-军团管理)
- [大模型工具](#大模型工具)
- [其他（未做对比）](#其他未做对比)

## 游戏

范围：category=game

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| cloud-pass | Three.js 演示 + MengTo/Skills 里的鱼眼/视差/粒子技能 | 无尽摩托车骑行，手法可安装为技能 | ★8685（整个技能仓库，2026-11-30）；演示可在线玩 | MIT | 学滚动视差和鱼眼氛围，或看设计向技能库 |
| amsterdam-racer | 作者自述 Gemini 4 Neon swarm + Blender + three.js，无源码 | 活动向浏览器赛车小品 | light，预览可用 | 未查到 | 打开玩一下活动演示 |
| cinderwatch | 单文件 HTML 的 3D 等距塔防 | 打开后 AI 指挥官自玩，可接手；多种塔和头目 | ★352，2026-11-24 建仓；可在线玩 | MIT | 要开源、可直接玩的网页塔防小品 |
| image-to-pixel | WebGL 2 + ShaderMate，也可走 CPU/Node | 图片/视频转像素画，导出精灵表和图块 | ★574，2023 年起维护 | MIT | 做像素风格游戏素材 |
| shadermate | 零依赖 JS，把 ShaderToy 风格 GLSL 挂到 canvas | 多通道着色器、React 绑定和示例站 | ★22，文档站可用 | MIT | 把现成着色器嵌进网页 |
| lato-2 | V-Flow 出点 + T-Flow 出拓扑，PyTorch/CUDA | 按顶点预算生成轻量网格，图或网格输入 | ★560；约 8GB 显存和指标为自报 | MIT | 要可控面数的低模，而不是高密度 3DGS |
| shopify-bfcm-globe | 闭源 WebGPU + HDR 节日页 | 黑五地球放进滑板场，可和朋友玩 | light，季节性页面 | 未公开 | 打开看年度数据可视化，不适合当教材 |
| gamefactory-3a | 编码 Agent 技能 + 多引擎资产管线 | 把需求推向 UE/Unity/Godot/Blender/three.js | ★1440；演示仍混用现成资产 | Apache-2.0 | 引擎侧资产和运动管线（评论区发现） |
| opengame | 给已有编码 Agent 的 TypeScript 工作室：技能 + MCP + Three.js 模板库 | 25 个可玩模板 remix、无头试玩、竖屏广告和上架路径 | ★950，2026-11-25 建仓；传播文案有夸大 | Apache-2.0 | 要用现成 Claude Code/Codex/DeepSeek 做小游戏 remix 和发行 |
| 3d-os-scenario-skills | Agent 技能加 Scenario MCP，驱动 Blender、Maya、UE、Unity 等 DCC 和引擎 | 从概念图到引擎落地的多部门美术流水线 | ★3.6k，2026-08 创建，活跃 | MIT | AI 辅助游戏美术和资产生产 |
| scenario-blender-plugin | Blender 5 Python 扩展，内置本地 MCP | 在 Blender 里一站式调用多模态生成模型 | ★968，有 425 个测试文件和模糊测试 | GPL-3.0 | Blender 用户的 AI 资产工作流 |
| parametric-topdown-pixel-architecture | 零依赖 JS 参数化渲染加 Node CLI，配方嵌入 PNG | 批量生成像素建筑并导出 Godot 预制体 | ★182，早期 | NOASSERTION | 2D 俯视角游戏批量造城 |
| threepp | C++20 移植 three.js，有 OpenGL 和 Vulkan 两套后端，支持 Python 绑定 | 通用 3D 渲染，含光追、DLSS、FSR | ★1.2k，2021 年起维护 | MIT | C++、Python 原生 3D 应用和仿真 |
| solstice | Rust、wgpu、WGSL，离线烘焙后在浏览器流式加载 | 程序化植被和虚拟化几何（类 Nanite） | ★76，刚发布的演示 | MIT | WebGPU 渲染技术参考 |
| portals | three.js 加纯静态站，由 Claude 长时间持续生成 | 471 个程序化 3D 世界 | ★43，作品型 | NOASSERTION | 展示 AI 长程生成能力 |
| moss-keeper | 单文件 HTML，内嵌 base64 视频 | 离线播放的动画场景 | ★234，作品型 | 未声明 | 单文件分发示例 |
| modretro-chromatic-codex-edition | Codex 插件生成 GB 风格 ROM，烧进实体卡带 | AI 写复古掌机游戏并在真机上跑 | 商业联名硬件（light） | 未查到 | 复古硬件和 AI 创作 |
| poke-bonk | 浏览器 3D 游戏 | AI 编程做出的成品游戏 | light，商业数据未查到 | 闭源 | AI 做游戏的商业化样本 |
| hard-rock-hero | Wavedash 上的浏览器节奏游戏（摘要称用 Three.js） | 一拍一动作的节奏玩法 | light | 闭源 | 轻量网页小游戏 |
| viper-one-one | 网页战斗机模拟器（摘要称用 Three.js） | 飞行模拟和座舱 | light，官网抓取为空 | 未查到 | 网页模拟游戏 |
| bee-x9 | Vercel 上的 3D 网页演示 | 机器蜜蜂展示 | light | 未查到 | AI 生成 3D 演示 |
| 书桌之上 | three.js 游戏加 Tripo 生成 3D 素材 | 3D 解谜叙事 | light | 未查到 | 中文独立小游戏 |
| guizang-game-skill | Agent 技能加 three.js 网页游戏，三种打包脚本 | 可复用的 3D 动作游戏流程，附演示《雾锁山门》 | ★73，刚发布 | 技能 AGPL-3.0；演示内容保留版权 | 用 AI 做可玩的网页 3D 动作游戏 |
| pixelfx | JS 代码绘制像素特效，附 Claude Code 技能 | 文档称 244 种特效，可导出精灵表 | ★7029，两周内快速增长 | MIT（字体除外） | 2D 游戏特效和打击感 |
| ldtk | Haxe 加 Electron 的 2D 关卡编辑器 | 快速摆关并导出到游戏项目 | ★4904，2020 年起维护 | MIT | 2D 关卡迭代 |
| iw4l | Rust、Bevy 重写的 MW2（2009）运行时 | 读取已有正版安装中的地图和武器 | ★1200，玩法仍不完整 | Apache-2.0 | 引擎重写和模组研究（需自备正版数据） |
| dread-and-district | 网页运输模拟（Netlify），无源码 | 奇幻物流玩法 | light | 未查到 | AI 生成的可玩演示 |
| the-quiet-elevation | Google AI Studio 网页解谜，无源码 | 温馨解谜小品 | light | 未查到 | 短时解谜演示 |
| earth-on-spawn | Spawn 平台上的网页 3D 地球，无源码 | 帖文称可前往真实地点，天气同步 | light | 未查到 | 探索向展示 |
| voxel-engine | Spawn 平台上的体素破坏演示，无源码 | 浏览器内破坏体素 | light | 未查到 | 体素演示 |
| three-voxel-destruction | Three.js 加 WebGPU，体素交给 three-avbd GPU 刚体求解 | 城市、赛道、空间站三关可破坏，有源码和在线演示 | ★24，物理库仍为预览 | MIT | 浏览器体素破坏和 WebGPU 物理参考 |
| a-little-earth | three.js 网页步行，数据标注 Natural Earth | 多处真实地点的小场景，正在扩建 | light | 未查到 | 步行尺度的地点探索 |
| our-3d-reality | 网页 3D 城市漫游（引擎未公开） | 纽约中城步行游览，作者自述后来加了跑酷和语音 | light | 未查到 | 把一座真实城市做深 |
| fable-contra | Claude Artifact 网页动作游戏 | 短时间重做 Contra 风格关卡 | light；预览可能过期 | 未查到 | Fable 经典动作复刻展示 |
| sapper-minesweeper | 独立托管的网页扫雷 | 战争主题包装的完整扫雷规则 | light | 未查到 | 规则清晰、可验收的 Fable 演示 |
| worldlabs-atlas | 闭源世界模型，托管应用加 API，输出视频/关键帧/高斯泼溅，可转网格 | 从图片或灰盒生成可漫游 3D 世界 | light，2026-11-12 全面开放 | 闭源 | 场景级资产、关卡原型、影视预演 |
| mela-tycoon | Fable 5.2 全自动开发的网页模拟经营，Blender 脚本出 3D 资产 | 印度庙会版过山车大亨，带游客模拟和自测机器人 | light；源码私有 | 未公开 | 观察 Agent 自产资产+自测的游戏闭环 |
| 孤枪入夜 | three.js（WebGLRenderer、GLTFLoader）网页游戏，Tripo 从立绘生成 3D 角色与场景 | 俯视角暗黑三国动作肉鸽首章，手机横屏可玩，双骨 IK 握枪 | light；无源码，模型分工来自转发者 | 未公开 | 研究「立绘→3D 角色→可战斗」的单人资产管线 |
| godotprompter | 基于 Superpowers 的 Agent 技能插件，59 个 Godot 4.x 技能，多宿主清单 | 让编程 Agent 按 Godot 规范写 GDScript/C#（状态机、联机、着色器等） | ★964，v1.17，跟进到 Godot 4.8 | MIT | 用 Agent 做 Godot 游戏的团队 |
| qingming-3d | three.js r128 单页，同提示词交给 8 个前沿模型各自一轮生成 | 3D《清明上河图》长卷加 token/用时/规模对照表 | 新建，0 星；规模多为模型自报 | 未声明代码许可 | 对比前沿模型程序化大场景能力 |
| idol | 单图条件 DiT + 八叉树/Gaussian 解码器，DINOv3 与 FLUX.2 VAE 编码 | 一张图出最多约 105 万 Gaussian 的 3DGS .ply，7.2GB 显存 | ★1.1k（SDK），HF 2.3k 赞；基准自测 | Apache-2.0 | 照片/概念图转 3D 资产（评论区发现） |
| port-of-halvard | 无构建 three.js r169 网页，canvas 纹理 + 手写 GLSL 水面/天空，Opus 5.5 规划、Fable 5.2 实现 | 写实集装箱港口：船、岸桥装卸、约 7500 个实例化集装箱、镜面水面 | 新建，1 星；「30 分钟」为自报 | MIT | 研究前沿模型纯代码程序化大场景 |
| inkline-town | TypeScript + PixiJS 3D（WebGPU）+ 自研 Ritmo ECS | 墨线风等距城镇经营，产业链与运输模拟，任期制 | ★94，可在线玩 | 未声明许可（源码可读） | 风格化模拟经营参考 |
| crimson-loong | 单 HTML，three.js r180 内联，SDF 建模、光线步进云、Worker 合成音频 | 90 秒双龙动画短片，零资产 | ★192 | 未声明（three.js MIT） | 纯代码程序化美术与叙事 |
| painted-valley | three.js WebGL2 + Rapier，少量 CC0 人物/动画，Kuwahara 收笔 | 吉卜力风可漫游山谷，手绘背景 + 赛璐璐人物 | Patch 上开源，可 remix | 代码 MIT、美术 CC0 | 风格化（日漫/手绘）游戏起点 |
| room-at-dawn | three.js + three-mesh-bvh CPU 路径追踪烘焙到顶点 + 离线 HDR 电影渲染 | 写实清晨卧室，可行走，4K HDR 短片 | ★84 | MIT | 浏览器写实光照与程序化室内 |
| waldo-stripes-soft | Vercel 托管网页 3D（引擎未查到） | 1 万+ 动画小人的找 Waldo 小镇 | light，无源码 | 未查到 | 大规模人群演示 |
| dreamwaze | three.js 网页（作者自述） | 梦境风 3D 迷宫漫游、计时 | light，评论区发现 | 未查到 | 轻量 3D 小游戏 |
| resoundle | 闭源 Web 服务（模型未查到） | 一种风格生成整套游戏 UI 音效 | light，评论区发现 | 闭源 | 游戏 UI 音效统一风格 |
| gtagentclinic | React 19 + three.js 0.187（WebGPU，回退 WebGL 2），Node 权威模拟，MCP/REST 接入 Agent | 3D 急诊科可玩，也可让 AI 住院医师值班并评分 | 新建，★4；研究原型 v0.3.0 | 代码 Apache-2.0，病例 CC BY 4.0 | 具身临床 Agent 评测与教学原型（非临床用途） |
| aura-underground | 自研 Rust + WebGPU 引擎（作者自述），Flow 多 Agent 管线，闭源托管页 | 浏览器夜间城市竞速，页面自述可换装贴膜和在线同场 | light，无源码；制作周期为自报 | 未公开 | 品牌向可玩竞速，观察自研引擎 + Agent 管线 |
| frogxteps | Unreal Engine 5.9，一人指挥 Claude Code 多 Agent（日志自述） | 第三人称动作：蛙+史莱姆机甲攻城，五种角色，Windows 下载 | light，无源码；四天 Jam 成品 | 未公开 | 看 UE5 + 多 Agent 在 Jam 周期里能做到哪一步 |
| blender-skills | 28 个 Agent Skills（Python），可选 Blender MCP，面向 Blender 5.2 LTS+/5.3 | 建模到导出的完整 3D 管线技能，对照页展示有/无技能差异（效果自述） | ★1966；测试与 5.3 验证为自述 | MIT | 已有编码 Agent、要用 Blender 做游戏资产 |
| papertrails | three.js 程序化纸片场景，Fable 5.2 + Opus 5.5（作者自述） | 可漫游的无限纸艺世界，立体书翻页感 | ★35，刚发布；工作流为自报 | MIT | 风格化网页漫游，研究 AI 美术工作流 |
| sprite-stacking | Agent 技能 + Python/NumPy 四视图雕刻和 HTML 查看器 | 把像素四视图变成可旋转的假 3D 切片和十六向精灵表 | ★369，2026-11-20 建仓 | MIT | 用编码 Agent 做可旋转像素道具，而不上 3D 引擎 |
| walking-block | three.js 纯代码场景，时间纯函数，可离线渲成 45 秒片 | 八足苏联板楼行走的可重现短片/观察器 | ★43；需本地运行 | MIT（音频另有许可） | 研究复杂程序化场景和可复现渲染 |
| cozy-country | 未查到源码，Nimian Legends 商业田园沙盒 | 画地形、摆房屋再走进去逛，无战斗 | light，闭源 | 未查到 | 无压力建造漫游 |
| ten-balls | 未查到源码的浏览器投篮小游戏 | 十球蓄力投篮，空心三分、连中加倍 | light | 未查到 | 极小可玩小品 |
| tibo-dog | 未查到源码的网页幸存者，可嵌在 X 帖里玩 | 自动开火，带最多三只狗，存活 15 分钟 | light；制作数据为自报 | 未公开 | 可分享的轻量幸存者 |
| forge-fly | 作者自报无 3D 引擎、约 32 KB 代码，托管在 UI8 Forge | 浏览器战斗机小品 | light，无公开源码 | 未公开 | 极小体积技术演示 |
| spinward | 书签称 three.js + Fable MCP，源码未查到 | 设计并漫游太空圆柱殖民地 | light | 未查到 | 少见题材的网页建造漫游 |
| brush-and-blade | 开源像素格斗网页游戏 | 八画师风格、AI 对手和必杀 | ★12，体量小但可玩可看源码 | MIT | 想要开源 2D 格斗小品时 |
| littleprince | 作者自述 Opus + Tripo + Blender，源码尚未公开 | 《小王子》星球探索剧情网页游戏 | light，电脑浏览器可玩 | 未公开 | 中文 3D 叙事体验 |
| athenaion | three.js 纯代码大型古希腊世界，Claude Code / Opus 5.5（自述） | 可探索的零资产大场景 | ★717 | MIT | 用 Agent 长期维护大世界的参考 |
| carriage | three.js 哥特马车站，Gemini 4 Argon 生成并重构 | 模型能力举证演示 | light，★10，文档很少 | 未声明 | 看模型能否改自己写的前端 |
| procedural-alpine-lake | 程序化地形、GPU 侵蚀与 Python 合成配乐 | 60 秒高山湖泊电影 | ★69；许可证未声明 | 未声明 | 纯代码地貌短片 |
| ohmygame | TypeScript + Electron/Bun 本地守护进程，内置 Pi，也可驱动 Claude Code/Codex/OpenCode | Agent 写设计、做资产、写代码并在预览里试玩，再发布到社区 | ★3072，仍 beta；发行版默认遥测 | Apache-2.0 | 要一体化的本机 AI 游戏工作室 |
| papercraft | Agent 技能 + three.js 纸片库和拍摄脚本 | 按立体书纸艺风格做游戏、页面和动画 | ★214，2026-11-21 建仓 | MIT | 要复用 Papertrails 那套纸艺风格做自己的内容 |
| cube-to-cafe-racer | Blender 5.2 / Cycles，全部 Python 程序化，无外部模型 | 金属立方体展开成咖啡馆赛车的 45 秒短片 | ★0；成片在仓库内，音频另有许可 | MIT（代码） | 研究程序化机械变形和可重渲短片 |
| burn-it-back | 未查到引擎，Steam 即将发售的商业单机 | 冰雪废土生存策略，夜里用火烧退会进化的活体组织 | light，计划 2027 发行，无源码 | 闭源 | 看题材和调性，尚不能试玩 |
| duskward | 单文件 HTML 托管在 agnt.gg，无独立仓库 | 可交互的奥尼尔圆柱殖民地 | light；体积和零依赖为自述 | 未查到 | 想打开看圆柱世界，不适合当实现教材 |
| low-sun | 原生 WebGL 2 自研引擎，120 Hz 模拟，着色器做车体变形，MIT | 四个世界自由驾驶 + 八个连锁撞车路口挑战 | ★33，2026-11-28 建仓；可在线玩 | MIT | 想玩或学习浏览器驾驶、撞车游戏的实现 |
| starglade-astra | Three.js 打包前端 + Node WebSocket 联机服务端 | 5v5 浏览器 MOBA，200 个英雄，单机人机或 1～10 人联机 | ★94，2026-12-14 建仓；可在线玩 | 未声明许可证 | 想看 AI 做出的浏览器 MOBA 和联机部署 |
| physika | C++ 引擎（基于 Jolt）+ Python 命令行 + Blender 4.5+ 插件，Agent 技能 | 替代 Blender 内置刚体烘焙，按材料断裂，碎片和尘土，JSON 报告 | ★74，2026-12-16 建仓；速度和正确性为自报 | 引擎 MIT/Apache-2.0；插件 GPL-3.0-or-later | 让 Agent 或美术在 Blender 里做更可靠、更快的物理和破坏 |
| blender-anything | Claude Code 插件形式的 Agent 技能 + Python 相机解算和测量脚本 | 从手机视频重建真实尺寸的可编辑 Blender 场景，匹配光照，标注测得与猜测 | ★262，2026-12-16 建仓；精度为自报 | MIT | 把真实房间、店铺、街景重建成可编辑三维场景 |
| anyone3d | Codex Agent 技能，GPT Image 生成表情图，可选 Tripo 起始网格，Blender 拟合 | 一张人像做成带表情形态键的 3D 头部，分离嘴唇并建口腔 | ★217，2025-12-15（UTC）建仓 | MIT | 从照片做可动表情的数字人头部 |
| broken-sky | Unreal Engine 5.9 + C++，AI Agent 团队长期迭代 | 在线 MMO：37 个任务、六种族五职业、专用服务器多人、组队和公会 | ★115，2026-12-16 建仓；itch.io 可下载游玩 | 代码 MIT；美术 CC BY 4.0 | 玩或研究 AI Agent 做出的大型 UE5 多人游戏 |
| voxagame | TypeScript 桌面应用，Three.js / Phaser / Godot 4 路由，本地 MCP | 一句话生成可玩 2D/3D 游戏，隔离副本自动试玩后采用，导出多平台 | ★24，2026-12-10 建仓 | Apache-2.0 | 想用一个本地桌面工作室生成和发布小游戏 |
| cinematic-city-blender | Blender 5.3+ Python 程序化建模 + matchmove 相机解算 + 影子估光 + 后期雾气合成，Claude Code 技能 | 复刻参考视频做出 10 秒 8K 曼哈顿航拍，零下载素材；技能可迁移到自己的镜头 | ★234，2026-12-16 建仓；规模和耗时为自报 | MIT | 用 Claude Code 做电影感 Blender 场景和成片 |
| thunder-passage | Three.js WebGPU，FFT 海洋、浪花、闪电和电影感镜头，GPT-6.3 Astra 生成场景和实时调参面板 | 浏览器里的风暴海面拖船演示，数百个实时滑块和预设 | 演示；无公开源码；3ditions 套件即将推出 | 未开源（套件为商业授权） | 看 AI 生成的写实浏览器 3D 场景和调参工作流 |
| raysynapse | C++23，Windows Direct3D 12 + 浏览器 WebGPU，共用 Slang 着色器，可选 DXR | 通用实时 3D 渲染器：PBR、阴影、间接光、动画、粒子，附模型查看器和两个示例游戏 | ★40，v0.1.0-alpha.3；只在 RTX 4090 上测试 | MIT | 想要 D3D12/WebGPU 双后端的自研渲染底座 |
| neon-brass | Godot 4.7（GDScript），统一动作表生成界面操作和模型工具 schema，无头确定性对局 | 人、脚本机器人和 LLM 通过工具调用对战的 1v1 RTS，兼作训练和评测框架 | ★3；训练结果为作者自报 | MIT | 玩 RTS 或研究 LLM 实时决策与后训练 |
| threert | MIT，TypeScript + 原生光追/WebGPU 运行时（JavaScriptCore 与原生 WebGPU 同进程运行），包含 packages/{gameplay,scene,three,voxel} 等包… | 开源（MIT）Three.js 原生跨平台运行时，将 JavaScriptCore 与原生 WebGPU 融合至单进程（安装包约 9.9 MB，较 Electron 小 45 倍），支持光追 GPU 上 60fps 实时路径追踪与原生桌面/移动端打包… | ★1006 | MIT | 实时路径追踪（PathTracedRenderer）：官方称在支持光追的 macOS/Linux GPU 上可达 60fps；超轻量原生打包：官方实测桌面包体 9.9 MB（对比同项目 Electron 445 MB… |
| three-swords | MIT，JavaScript + Three.js（WebGL2）+ Node 22 构建 + Chrome/ffmpeg 离线成片管线。全片无外部 3D 模型、贴图、字体或音频素材，完全在页面打开时由代码程序化构建视觉与声音。 | 开源（MIT）纯代码 Three.js 实时程序化 3D 短片：29 秒三剑对决中的模型、火焰、闪电、雨幕、湖面、树木、天空、月亮与配乐全部由代码实时生成，零外部模型/贴图/字体/音频文件。 | ★3 | MIT | 单文件可播放（dist/three-swords.html），全程序化几何、粒子（火/电/雨）、水天与程序化配乐；32–256 次多曝光累加实现电影级运动模糊与景深散景 |
| rivetland | Three.js Web 3D 渲染 + 大尺度程序化地形生成 + 多人在线 Web MMORPG 架构，主要由 Claude Opus 5.6 提示词驱动生成。 | 使用 Claude Opus 5.6 与提示词在数天内构建的浏览器可玩 Three.js MMORPG，主打 150,000 平方公里可探索程序化地形（仅限桌面浏览器）。 | 预览可用；light | 未查到 | 浏览器即开即玩（https://rivetland.com/），无需下载客户端；作者自报提供 150,000 平方公里独特程序化可探索地形 |
| darkest-under-the-lamp | 托管于 meshy.land 的轻量化跨端网页解谜游戏，使用浏览器本地存储（LocalStorage）持久化进度。 | 发布于 meshy.land 的公平推理向网页解谜游戏，支持电脑与手机浏览器即开即玩，采用本地浏览器存档。 | 预览可用；light | 未查到 | 公平推理解谜玩法，桌面与手机浏览器均可免安装直玩；基于浏览器本地存档，开箱即玩无账号门槛 |
| charakuru | AI 驱动的 3D 角色建模、自动骨骼绑定（auto-rigging）、蒙皮权重与面部表情/BlendShape 生成管线，可导出 VRM 1.0 等标准角色格式。 | 开源 AI 3D 角色全流程制作工具（4.1k 星）：文字/立绘输入即可自动完成 3D 建模、骨骼绑定、权重绘制与面部表情，将数月上手的角色生产周期压缩至约 1.5 小时（社区实测自报）。 | ★4139；light | 未查到 | 支持从文本/角色插画生成完整 3D 角色模型，自动完成骨骼绑定、蒙皮权重与面部表情；已有社区实际产出的 VRM 1.0 成品案例（deepseek-chan-vrm）与非官方 Claude Code Skill |
| mannequin-master | MIT 开源，采用 Agent Skill + 自动化脚本工作流，从实拍视频/电影片段提取角色运动并重建为红白模绿幕动作母版。 | 开源（MIT）白模动作母版制作工具（agent skill + 脚本）：将电影或实拍视频片段自动转化为红白模绿幕动作母版，用于 AI 视频与游戏动作参考复用。 | ★392；light | MIT | 将电影/视频片段自动转换为标准化红白模绿幕动作母版；内置 Agent Skill + 可复用脚本，可接入编码 Agent 自动化批处理 |
| stream-3d | MIT 开源，Rust 原生实现节点图（node graph）程序化 3D 编辑器，节点与参数命名沿用 Houdini 体系。 | 开源（MIT）Rust 编写的 Houdini 风格程序化 3D 编辑器，节点网络、节点与参数命名对齐 Houdini，探索轻量开源的程序化资产生成管线。 | ★25；light | MIT | Rust 编写的开源程序化 3D 编辑器，MIT 协议；节点网络、节点名称与参数尽量与 Houdini 保持一致，降低学习迁移成本 |
| synth-6k | MIT 开源，三层统一神经 PBR 材质合成与压缩管线（Synth-6K v6.0），输出轻量 GPU 神经配方。 | 开源（MIT）统一三层神经 PBR 材质合成与纹理压缩工具（v6.0）：可将 4K PBR 扫描材质压缩为 5 KiB 无限地形至 ~520 KiB 主角级神经 GPU 配方。 | ★78；light | MIT | 三层分级神经 PBR 合成与压缩（面向无限地形到主角级资产的不同预算档位）；极大幅度压缩材质包体（5 KiB–520 KiB 量级，作者自报），利好 WebGPU/端侧游戏分发 |
| sculta-gen | MIT 开源，串联参数化 Python CAD、无头（headless）Blender PBR 材质处理与 Three.js 预览导出管线。 | 开源（MIT）图生 3D GLB 生成器：将单/多视图图像转换为参数化 Python CAD，并经无头 Blender 后处理输出保留独立可动部件与 PBR 材质的 GLB。 | ★15；light | MIT | 保留独立可动部件层级，避免常规图生 3D 合并为“一坨死网格”；结合参数化 Python CAD 与无头 Blender PBR 管线，适合机械/道具硬表面资产 |
| opencities | MIT 开源，面向全球真实城市、小镇与国家公园的协作式 3D 地图与场景基础设施。 | 开源（MIT）真实世界 3D 城市、小镇与国家公园地图项目，可供游戏开发者直接复用真实城市地理 3D 场景而无需从头搭建。 | ★90；light | MIT | 覆盖城市、小镇与国家公园的 100% 开源 3D 地图资产；MIT 协议允许免费用于个人及商业项目二次创作 |
| kandinsky3d | Python、PyTorch、DINOv3、扩散变换器 DiT 和 VAE；提供 ComfyUI 工作流。Apache-2.0。 | ai-forever 开源的图生 3D 模型，用两阶段扩散变换器从单张图片生成网格和 PBR 纹理，导出 GLB。 | ★423（2027-01-01） | Apache-2.0 | 单图生成三角网格；生成 PBR 纹理并导出 GLB |
| flyaroundbkk | 原生 JavaScript、Three.js、Node.js；Python 数据处理流水线；Cloudflare Wrangler 配置。MIT。 | 在浏览器中飞行游览真实城市的 Three.js 项目，附带从地图数据生成其他城市的流水线和 Claude Code 技能。 | ★102（2027-01-01） | MIT | 飞行浏览曼谷，README 自报包含 310 万栋真实建筑；生成其他城市的可飞行 3D 场景 |
| character-3d | Python、Blender、Agent Skill；包含拟合、基础变形、装配、材质、动作和角色审查脚本。技能和脚本为 MPL-2.0。 | 让 AI 助手在 Blender 中根据角色立绘制作和修正可编辑 3D 角色的技能。 | ★531（2027-01-01） | MPL-2.0 | 制作五官、服装、配饰和材质；叠加原画检查模型差异 |
| anime-character-ai-guide | Node.js 20+ 拟合工具、离线 HTML 查看器和 Markdown 指南；部分读取图片的命令需要 Python 和 Pillow。代码 MIT，指南、预设和素材 CC BY 4.0。 | toyxyz 面向 AI Agent 的二次元 3D 角色建模指南，附带 Face Lab 面部和身体拟合工具。 | ★587（2027-01-01） | MIT | 根据正面参考图拟合面部，可补充侧面和背面；两种身体拟合方式 |
| garmentcode | Python 库 PyGarment，核心类型包括 Edge、Panel、Component、Interface；附 GUI 和 GarmentCodeData 数据集。MIT。 | ETH 的参数化服装纸样编程框架，用代码组合衣片并生成适合人体尺寸的服装。 | ★655（2027-01-01） | MIT | 程序化设计各类服装纸样；GUI 配置服装 |
| charbaby | Python 3.12+、Blender 5.3、Rust 和 Web 组件；默认底模依赖 MPFB2。代码 MIT，底模 CC0，第三方权重许可见 LICENSES.md。 | 本地无界面引擎，把一组参考照片转成带骨骼和贴图的写实 3D 角色。 | ★470（2027-01-01） | MIT | 本地从头构建写实角色；导出到多个引擎 |
| hy-world-3 | 全景生成、新视角合成、3D 高斯场景和 Hy3D 网格生成；此次发布的源码和许可证未查到。 | 腾讯混元的世界生成模型，从文字或图片生成可探索、可编辑的 3D 场景。 | 预览可用；light | 未查到 | 文字或图片生成可探索世界；分离场景物体并单独移动 |
| mazat | JavaScript 编辑器、Python 本地启动器；角色保存为 .avatar.json，导出 VRM 1.0。服装按部位保存在 src/wardrobe.js 和相关生成器中。MIT。 | 开源二次元和低多边形 3D 角色编辑器，可在浏览器、桌面或由 AI Agent 编辑角色并导出 VRM 1.0。 | ★382（2027-01-01） | MIT | 编辑身体、面部、发型、妆容和服装；比较卡通着色并在游戏镜头下预览 |
| anime-body | Rust 库 body_gen、body_convert，提供 C 接口、浏览器 WebAssembly 页面。代码 Apache-2.0；模型数据使用单独条款。 | 用身高、围度和脸宽等数值程序化生成二次元 3D 人体的 Rust 库，可导出 GLB 和 VRM。 | ★396（2027-01-01） | Apache-2.0 | Rust、C 和浏览器 JavaScript 调用；输出 54 根 VRM 人形骨骼及 36 根扭转辅助骨骼 |
| anime-pilot | TypeScript、Clay Engine 0.5.8、Three.js；头发和衣物摆动见 src/player/springs.ts。代码 MIT，prompt/ 中的参考图除外。 | 完全用 TypeScript 代码构建的二次元角色示例，附带可复用的代码捏人技能。 | ★1362（2027-01-01） | MIT | 烘焙约 25.3 万三角形的角色为 GLB；切换六种从慢走到冲刺的步态 |
| threadfit | C++17 运行时 0.4.0-rc.6，WebAssembly 切割模块，Unity C# 桥接；原生构建面向 Windows x64 AVX2。代码 MIT，示例服装和动作仅供本地学习。 | C++ 和 WebAssembly 实时布料模拟库，支持裁剪、多层服装、风和惯性，可接入 Unity 和浏览器。 | ★401（2027-01-01） | MIT | 浏览器中抓取、拉扯和自由裁剪布料；九种布料预设 |
| wardrobe-physika | Python 生成网格，Physika 进行布料模拟；网页使用 JavaScript 和 WebGL 2；导出 GLB。源码和许可证未查到。 | 用 Python 程序生成 667 套 3D 服装的网页展示，可在浏览器中拉扯布料并下载模型。 | 预览可用；light | 未查到 | 浏览、旋转和拉扯 667 套服装；下载 3D 模型 |
| flex-folds | Unity 工具，分别为 Poiyomi（Pro 和免费 Toon）及 lilToon 提供安装包。源码和具体许可证未查到。 | 面向 Unity 和 VRChat 的免费衣物褶皱工具，在角色弯曲关节时生成动态褶皱。 | 预览可用；light | 未查到 | 动态衣物褶皱；1.0.1 增加混合模式和移除功能 |
| liyue-filament | 浏览器 3D 应用；具体渲染技术、源码和许可证未查到。与 Google Filament 渲染引擎同名，未查到两者存在关系。 | 浏览器中的服装搭配演示，可切换裙装、鞋履、主题和灯光并进行拍照。 | 预览可用；light | 未查到 | 切换裙装、丝袜款式和鞋履；切换灯光与节日主题 |
| sam-3d-body | Python；编码器-解码器架构，基于 Momentum Human Rig（MHR）参数化人体。GitHub 未识别出标准许可证，具体许可需查看仓库和权重条款。 | Meta 的单图全身 3D 人体恢复模型，可接受关键点和遮罩提示来引导重建。 | ★4322（2027-01-01） | 未查到 | 单图恢复全身人体网格；估计手部和脚部姿态 |
| snaphead | Python 与 C++ 引擎 engine/snaphead，附 Agent Skill；导出 GLB。Apache-2.0。 | 让编码 Agent 从一张或几张人像照片生成可编辑写实 3D 头部的工具，可在本地 CPU 运行。 | ★90（2027-01-01） | Apache-2.0 | 生成带基础色、法线和粗糙度贴图的头部；单独编辑眉毛、睫毛和胡须 |
| anime-character-studio | Python、Blender、Codex Skill；原始说明和脚本为 MIT，演示角色素材不在授权范围内。 | 让 Codex 根据原画和转面参考在 Blender 中制作可编辑二次元角色的技能。 | ★391（2027-01-01） | 未查到 | 根据角色图制作 Blender 角色；利用头部转面视频补充多角度信息 |
| sleepy-character-lab | 本地侧边栏工作台，数据以 JSON 和图片保存在磁盘；附角色环绕相关技能。商用需要单独许可。 | DeepSeek Harness 的本地角色设计工作台，用角色卡和素材库保持同一角色的脸、发型和服装一致。 | ★884（2027-01-01） | 未查到 | 生成多种布局的角色设定图；管理发型、服装、鞋子和姿势素材 |
| neko-animator | TypeScript、Three.js；浏览器和桌面应用，src/agent 提供 Agent 命令和检查功能。MIT。 | 可为任意已绑定 3D 模型制作动画的工具，提供时间线、手脚反向动力学和固定点。 | ★236（2027-01-01） | MIT | 为已绑定模型制作动画；手脚 IK 与固定 |
| bob | 单个可执行文件和自定义脚本语言；输出可在 Blender 等工具中继续编辑。MIT。 | 面向 AI Agent 的单文件 3D 建模、布光和渲染引擎，无外部依赖。 | ★5433（2027-01-01） | MIT | 用脚本创建 3D 模型；设置灯光并渲染图片或视频 |
| actionmesh-v2 | Python、PyTorch、diso、gsplat；首次运行从 Hugging Face 下载权重。GitHub 未识别标准许可证。 | Meta 等机构发布的视频转 4D 模型，可生成动画网格或动画 3D 高斯，也可驱动已有 3D 资产。 | ★544（2027-01-01） | 未查到 | 视频生成动画网格或 3D 高斯；用视频驱动已有 3D 模型 |
| psd2live | Kotlin/Java；包含容器格式、核心求值和渲染库、桌面编辑器、无界面运行包及引擎绑定。GPL-3.0。 | 免费开源的 2D 角色绑定和动画工具，支持桌面编辑、无界面 Agent 调用和嵌入运行时。 | ★1522（2027-01-01） | GPL-3.0 | 桌面编辑 2D 绑定和动画；无界面接入 Agent 流水线 |
| recreate-aaa | Python 和前端界面；Apache-2.0 代码仓库，但 README 声明项目本身为非商业研究。 | 让编码 Agent 根据一段游戏录像重建可玩的浏览器游戏。 | ★149（2027-01-01） | Apache-2.0 | 从游戏录像生成可玩游戏；原画面与重建画面并排对照 |
| symplect3d | Rust；CPU 与跨厂商 wgpu。MIT。 | 不依赖 NVIDIA GPU 的 Rust 程序化 3D 物理和渲染引擎，可用普通 CPU 从公式生成图像和影片。 | ★389（2027-01-01） | MIT | 程序化生成 3D 场景；物理模拟 |
| holtsetio-softbodies | JavaScript、Three.js WebGPURenderer、TSL；模拟代码位于 src/FEMPhysics。MIT。 | 使用 Three.js 和 WebGPU 在浏览器中实时模拟带碰撞软体的示例项目。 | ★129（2027-01-01） | MIT | 浏览器实时软体模拟；软体碰撞 |
| kanadeus | JavaScript 工作室和 Agent Skill kit/skills/kanadeus；提供网页版及 Windows、Linux 测试版。Apache-2.0。 | 从一张插画导演动画场景的工具，由编码 Agent 绘制分层并建立绑定。 | ★68（2027-01-01） | Apache-2.0 | 单张插画生成动画；在画面上标注修改意见 |
| live2d-forge | Agent Skill、六个 Pion CLI 命令、原生 ES 模块和 WebGPU 舞台；输出 K2D2。代码 MIT，可选教师模型权重为 CC BY-NC 4.0。 | 把单张角色插画转换为可交互 WebGPU 2D 虚拟形象的技能和命令行流水线。 | ★744（2027-01-01） | MIT | 单图生成可交互 2D 角色；自动验证和静态发布 |
| kimodo-qwen-adapter | Python；单个 67 MB 适配器和 1.2 GB Qwen 基础模型。GitHub 未识别许可证。 | 用 Qwen3-Embedding-0.6B 替换 NVIDIA Kimodo 动作模型中较大的文本编码器，降低显存占用。 | ★428（2027-01-01） | 未查到 | 替换 Kimodo 默认的 8B Llama-3 文本编码器；降低文字生成人体动作所需显存 |
| video-into-blender-model | Python、Blender；输出带蒙皮和贴图的 GLB，使用 61 根骨骼和 52 个 ARKit 表情形态键。Apache-2.0。 | 把单目视频或照片中的全身动作、手指动作和面部表情迁移到 3D 人形角色。 | ★28（2027-01-01） | Apache-2.0 | 全身动作迁移；30 根手指相关骨骼的手部动作 |
| angelo | Blender 分支，保留其建模、绑定、动画和渲染能力；内置 Agent 位于 scripts/addons_core/angelo_agent，布料求解器位于 intern/angelo_deformable，含 Metal 和 CUDA 实现。整体 GPL-3.0。 | 基于 Blender 的 AI 辅助 3D 创作软件，内置 Agent，并提供从二维纸样到多层布料模拟和服装换身的完整流程。 | ★707（2027-01-01） | GPL-3.0 | 14 种参数化服装纸样，可导入导出 DXF-AAMA 和 SVG；单层或多层服装缝合与垂坠模拟，含自碰撞 |
| robin-in-c | C11；原生端使用 SDL2 和 OpenGL 3.3 或 OpenGL ES 3.0，浏览器端为 WebAssembly 和 WebGL2。代码 Apache-2.0，角色素材不属于开源代码许可。 | 不依赖游戏引擎、用纯 C11 驱动和渲染单个 3D 角色的跨平台运行时，含弹簧骨骼式衣摆和裙摆防穿插处理。 | ★122（2027-01-01） | Apache-2.0 | 桌面、Android、鸿蒙和浏览器运行；脚部贴地、头发和裙摆运动 |
| unimate | Python 3.10、PyTorch、Accelerate；去噪模型支持骨骼图结构，同时提供训练和推理代码。代码 MIT，发布的权重为 CC BY-NC 4.0。 | 根据文字为不同结构的已绑定骨骼生成 3D 动作的统一模型，适用于人形、动物和物体。 | ★3054（2027-01-01） | MIT | 根据文字生成多种骨骼的动作；预处理自定义 GLB、glTF 和 FBX 绑定资产 |
| human-in-motion | Three.js 浏览器应用，版本 0.01；身体和头部基于 Google GNM Body、GNM Head，骨骼肌肉来自 Écorché，手脚来自 MakeHuman。应用本身的源码和许可证未查到。 | 浏览器中的实时 3D 人体项目，组合开源解剖和人体数据，用物理优化与程序化控制生成动作。 | 预览可用；light | 未查到 | 浏览器实时展示人体运动；切换动作、镜头和身体部位 |
| ecorche | 标准 glTF/GLB，使用 KHR_mesh_quantization 压缩；Python 工具负责筛选和整理数据。CC BY-SA 4.0。 | 包含成人男性全身骨骼和肌肉的开源 3D 解剖模型，每种结构都是单独命名的网格。 | ★25（2027-01-01） | 未查到 | 提供 634 个命名网格，包括骨骼、软骨、牙齿和深层及浅层肌肉；可在 Blender、Three.js 和 Babylon.js 中使用 |
| siroino-sotai | Blender 5.2 LTS 制作，提供 FBX、Blender 文件、纹理和 UnityPackage；Unity 2022.3.22f1 和 VRChat SDK 3.10.4 验证，使用 lilToon。CC0 1.0。 | 免费 CC0 的通用 3D 人体底模，面向 VRChat 虚拟形象和服装制作，附换装和体形变形键。 | 预览可用；light | 未查到 | 下载 PC 版（16,704 三角面）和移动版（3,500 三角面）；支持 Unity Humanoid |
| splat-model | PlayCanvas、3D Gaussian Splatting、.spz 压缩格式；前端源码仓库和素材许可证未查到。 | 用 PlayCanvas 加载 3D 高斯泼溅模型的在线时装展示间，可播放运镜和变装轨迹。 | 预览可用；light | 未查到 | 浏览 3D 时装；选择和暂停运镜 |
| nobody | TypeScript、WebGPU、Web Audio；构建为单个 HTML 文件。MIT。人脸尺寸来自对 AI 生成人像的测量，以数值表写入代码。 | 不使用图片或扫描数据、完全由代码实时绘制的人物头部，可拉扯脸颊并把同一个人物从 8 岁调到 90 岁。 | ★1251（2027-01-01） | MIT | 拉扯脸颊；向人物泼水、吹风和落雪 |
| black-velvet-rose | Three.js、Google Draco 压缩；身体动作准备使用 NVIDIA GEM-X 和 SOMA-X，面部动画使用 Google MediaPipe Face Landmarker。仓库未标注整体许可证。 | 浏览器中的高精度 3D 人物交互展台，可查看四边面线框、切换姿态和表情，并播放动捕舞蹈。 | ★1（2027-01-01） | 未查到 | 旋转视角；切换姿态、表情和灯光 |
| humanoid-clips | Unity Package、C# 编辑器；包含 UAL1_Standard 和 UAL2_Standard。动画和模型为 Quaternius CC0；GitHub 未识别出整个仓库的标准许可证。 | Unity 人形动画片段包，把 Quaternius CC0 动作整理成可直接用于任意人形角色的动画。 | ★29（2027-01-01） | 未查到 | 为任意 Humanoid 角色播放动画；验证 86 个动作片段重定向后的骨骼误差 |
| handcraft | JavaScript、glTF/GLB、Blender 5.2 工程和 Unreal Engine 5.9 插件；重定向代码位于 retarget/。MIT。 | 双手手部动画库，提供 64 个 60 FPS 的手部动作，可在浏览器预览并导出到 Blender 和 Unreal。 | ★626（2027-01-01） | MIT | 左右手通用的抓绳、执笔、传球等动作；浏览器预览 |
| mimicduo | Python；主仓库面向 NVIDIA CUDA，另有 AMD ROCm 和 Apple Silicon Metal 版本。GitHub 未识别出标准许可证。 | 结合可微物理和强化学习的人形全身动作跟踪研究项目，用一个策略跟踪大量动作。 | ★50（2027-01-01） | 未查到 | 训练人形动作跟踪策略；提供训练、评估和安装文档 |
| panorama-shader-editor | JavaScript、GLSL；源码包括 src/engine.js、src/base.js 和 src/export.js。GitHub 未标注许可证。 | 把全景画面做成可编辑程序化 3D 世界的浏览器编辑器，可调整几何、材质和光照并导出独立 HTML。 | ★8（2027-01-01） | 未查到 | 浏览多个 GLSL 世界；选择并移动、缩放物体 |
| gothic-world | Blood 语言和 JavaScript；源码包括 src/acts.blood、src/bake.blood、src/bvh.blood。MIT。 | 完全用 Blood 语言编写的哥特城市作品，九个场景的水墨水彩画面、人物和音乐都由代码生成。 | ★41（2027-01-01） | MIT | 浏览九个哥特城市场景；拖动、缩放查看 |
| anime-meadow | TypeScript、Clay Engine。MIT。 | 用 Clay Engine 完全以代码构建的动画风格草地场景，草、树、石头、天空和声音都由脚本生成。 | ★352（2027-01-01） | MIT | 草地随风弯曲并在走过时分开；六种形状的树木 |
| model-building-skill | Python、SKILL.md；包括 scripts/bl.py、scripts/blender_side.py 和 scripts/check.py。GitHub 未标注许可证。 | 让编码 Agent 根据概念图构建、修改和检查 3D 模型的技能，无需打开 Blender 即可从任意角度渲染检查模型。 | ★4（2027-01-01） | 未查到 | 读取 .blend、.fbx、.glb、.obj、.stl、.ply；白模、线框、曲率等多种显示 |
| oidn3-vulkan | C++、Vulkan；脚本可构建源码并将权重和代码嵌入。Apache-2.0。 | Intel Open Image Denoise 3 的非官方 Vulkan 移植，为光线追踪图像提供时域降噪和放大。 | ★35（2027-01-01） | Apache-2.0 | 时域降噪；1 至 3 倍放大 |
| google-filament | C++；支持 Android、iOS、Linux、macOS、Windows 和 WASM；附 matc 材质编译器和 gltfio 等工具。Apache-2.0。 | Google 开源的跨平台实时物理渲染引擎，侧重小型化和移动端效率。 | ★21553（2027-01-01） | Apache-2.0 | 实时 PBR 渲染；跨桌面、移动端和网页 |
| geolojs | JavaScript、Three.js，支持 WebGPU 和 WebGL 2；源码包括 src/banks.js、src/cleavage.js、src/batch.js。MIT。 | Three.js 程序化地质库，生成峡谷、天然拱门、河岸和土壤。 | ★92（2027-01-01） | MIT | 生成峡谷、拱门和河岸；浏览器探索和修改岩石 |
| konstruktjs | JavaScript、Three.js；支持 WebGL 2 和 WebGPU，可在浏览器、Worker 和 Node.js 运行。MIT。 | Three.js 程序化建筑结构库，根据路径、尺寸和地形生成围栏、桥梁、长椅等结构。 | ★63（2027-01-01） | MIT | 沿地形生成围栏和门；连接平台、桥梁、梯子和滑梯 |
| 00gamedevs-vfx-library | JavaScript、着色器和 TypeScript 类型声明；effects/ 下按类别分目录。MIT。 | Three.js 程序化 3D 特效库，提供一百多个不依赖纹理和模型的特效。 | ★327（2027-01-01） | MIT | README 列出 109 个、分为 10 类的特效；在线图库预览 |
| super-dario | 单个 HTML 文件，内置自定义渲染器、物理、程序化角色和环境及音效。GitHub 未识别许可证。 | 运行在单个 HTML 文件中的 3D 平台游戏，渲染、物理、角色、环境和音效全部内置。 | ★138（2027-01-01） | 未查到 | 浏览器游玩；下载单个 HTML 文件离线打开 |
| changthang-drive | JavaScript、Three.js、WebGL。基础版 ISC。 | 以青藏高原为背景的 Three.js 网页越野驾驶游戏，开源版包含 2.4 公里路线。 | ★100（2027-01-01） | ISC | 构建 2.4 公里开源版；在线游玩 20 公里完整版 |
| openkfc | JavaScript 网页游戏；脚本包括烘焙和视角配置工具。MIT。 | 按 1:1 尺度重建北宋开封城的开放世界网页游戏。 | ★87（2027-01-01） | MIT | 探索 10×10 公里城市；查看建筑、人物和动物图鉴 |
| selimagirel-openfx | 浏览器像素画工作室。MIT。 | 浏览器中的像素画工具，用于制作游戏特效和界面，并导出精灵图、图层和 JSON。 | ★111（2027-01-01） | MIT | 133 个预设、7 个合集；调整剑击和命中帧 |
| hd2d-nano-banana-3-pipeline | Python 脚本、Godot 4、WebGL2、Google Nano Banana 3。GitHub 未标注许可证。 | 把一张二维概念图转换为 Godot 4 和 WebGL2 可玩 HD-2D 像素场景的流水线。 | ★18（2027-01-01） | 未查到 | 单图生成可玩场景；动态重光照 |
| stained-glass-game-vfx | JavaScript、Three.js、WebGPU、TSL，WebGL 2 回退。MIT。 | Three.js WebGPU 制作的 15 秒彩色玻璃风格法术战斗特效示例，包含可复用的着色器和绑定角色。 | ★12（2027-01-01） | MIT | 暂停、拖动和四分之一速度播放；复用着色器、角色和场景代码 |
| op-nova | Rust；可视化编辑器、CLI 和 16 个 MCP 工具。MIT。 | 用 Rust 编写的 AI 原生 2D 和 3D 游戏引擎，可与 AI 一起设计玩法、制作素材、试玩和发布。 | ★127（2027-01-01） | MIT | 文字生成游戏；内置试玩 |
| threepipe | TypeScript、Three.js。Apache-2.0。 | 在浏览器中查找、制作、分享和嵌入 3D 内容的框架和素材平台。 | ★987（2027-01-01） | Apache-2.0 | 浏览器 3D 编辑和展示；素材目录和 API |
| xiyouji | Rust 自研 DSL 和游戏引擎。MIT。 | 用 Rust 专用语言重写《西游记》，逐回、逐幕执行并检查故事状态和因果关系。 | ★100（2027-01-01） | MIT | 阅读一百回故事；逐幕对照 |
| human-muscle-rig | Python、Rust 构建流程，Node 查看器；输出 GLB 和 USDZ。MIT；解剖数据来自 BodyParts3D。 | 从 BodyParts3D 解剖数据用脚本构建的可绑定 3D 人体模型，肌肉、骨骼和肌腱会随关节运动。 | ★98（2027-01-01） | MIT | 328 个肌肉、骨骼、肌腱、筋膜和眼睛结构；男女两种人体 |
| portrait-orbit | WebGL 2、MediaPipe WASM、Hybrid Track 4；Hugging Face Space 标注 Apache-2.0。 | 在浏览器中运行的写实 3D 头像演示，可调整表情和视线并录制、导出表演。 | 预览可用；light | Apache-2.0 | 预设表演；跟随相机的眼神接触 |
| nb3-pixel-craft | Python Agent Skill，结合图像生成模型和像素网格提取工具。GitHub 未识别标准许可证类型；部分人体素材标注 CC0。 | 让 AI Agent 制作像素风游戏角色、服装、宠物和场景素材的技能。 | ★2306（2027-01-01） | 未查到 | 行走、跑步、跳跃和日常动作；生成宠物、场景和道具 |
| pixel-art-lightning-farm | JavaScript、Three.js；作者使用 Claude、Tripo 和 Three.js 制作。MIT。 | 用 Three.js 实时渲染的 3D 像素风互动场景，点击铜棒可让雷云向它放电。 | ★18（2027-01-01） | MIT | 点击引雷；收集闪电 |
| terraweld | 3D 高斯泼溅、参考图条件修复模型。 | 腾讯等机构的研究项目，将稀疏且不一致的生成图像重建为可反复探索的持久 3D 世界。 | 预览可用；light | 未查到 | 从生成的多视图构建持久场景；恢复局部细节 |
| kiln-mesh | 网格 VAE 和异步流模型。 | 使用异步流模型生成、编辑和优化艺术家风格网格的研究模型，支持三角形和四边形拓扑。 | 预览可用；light | 未查到 | 指定顶点预算；生成三角形或原生四边形网格 |
| clay-engine | 桌面启动器和游戏引擎，提供开发文档。 | 面向编码 Agent 设计的游戏引擎，可用于制作 2D 和 3D 原生游戏。 | 预览可用；light | 未查到 | 与编码 Agent 协作制作游戏；2D 和 3D 游戏 |
| aha3d-berlin-apartment | 浏览器 3D 渲染；作者称使用 AHA-3D v1.1 和 GPT Astra。 | 在浏览器中探索重建公寓的实时 3D 世界，可步行、查看不同视角并调整光照。 | 预览可用；light | 未查到 | 第一人称步行；自由观察 |
| haifengban | Three.js 网页游戏；作者称使用 GPT Astra 制作。 | 受宫崎骏画风启发的浏览器滑板游戏，玩家从海边小镇一路向下滑行。 | 预览可用；light | 未查到 | 滑行；车顶跳跃 |
| yanliu | Three.js；角色行走、跑步和待机动作改编自 100STYLE（CC BY 4.0）。 | 可在浏览器中步行、御剑和骑龙探索的中国风山水 3D 场景。 | 预览可用；light | 未查到 | 步行；御剑飞行 |
| pinionfall | WebGPU；流形对偶轮廓算法；八叉树细节层次。 | 使用 WebGPU 生成整个程序化世界的浏览器游戏引擎，可从地表面连续飞到轨道和其他星球。 | 预览可用；light | 未查到 | 程序化地形；从地面到轨道的连续探索 |
| kongkong-land | Three.js、Blender。 | 用 Claude、Three.js 和 Blender 制作的浏览器梗文化游乐园，包含碰碰车、过山车等多种游乐项目。 | 预览可用；light | 未查到 | 碰碰车；过山车 |
| gait-motion | Python 标准库，输出 BVH 和 CSV。MIT。配套项目 na-bey/gait-motion-lab 同样为 MIT。 | 物理治疗师公开的人物步态教学项目，用纯 Python 生成行走和慢跑动作，并可视化受力与关节角度。 | ★312（2027-01-01） | MIT | 生成行走、慢跑及两者过渡的 BVH；导入 Blender |
| megas | 动态 3D 高斯泼溅和热机械模拟。许可证以仓库各文件为准。 | 用热力耦合的动态 3D 高斯泼溅编辑场景的研究项目，可模拟物体受热变形。 | ★22（2027-01-01） | 未查到 | 热物理场景编辑；动态高斯模拟 |
| keshin2d | Python、WebGL2。MIT。 | 从一张角色图片制作 2D 虚拟形象，并在浏览器中驱动表情、口型和头发摆动的工具。 | ★384（2027-01-01） | MIT | 从单张图片制作角色；调整面部和视线 |
| digital-avatar-lina | Google GNM 参数化人体、骨骼蒙皮、面部混合变形和 3D 高斯泼溅。未查到开源仓库。 | Michael Guo 基于 Google GNM 和高斯泼溅构建的实时数字人，服务器只发送动画参数，由观众的浏览器渲染。 | 未查到 | 未查到 | 浏览器实时渲染；面部表情 |
| painted-worlds | 浏览器材质编辑器和静态网页。 | fal 的浏览器材质工作室，可组合 500 种基础材质和 30 种效果，并导出贴图和 Unreal 材质包。 | 预览可用；light | 未查到 | 浏览和筛选材质；叠加效果图层 |
| three-kingdoms-age-of-chaos | 浏览器游戏，托管于 Floot；作者称主要借助 AI 制作。 | 中国画风格的浏览器三国回合制游戏，著名武将拥有各自的特殊技能。 | 预览可用；light | 未查到 | 回合制战斗；名将专属技能 |
| water-pro | Three.js、WebGPU。 | 面向 Three.js 和 WebGPU 的实时海水渲染组件，支持海浪、浮力物理和水下光学效果。 | 预览可用；light | 未查到 | 开放海域波浪；拍岸浪 |
| gpu-etudes-volumetric-fog | GPU Études 浏览器教程。作者原帖标注 WebGPU。 | 交互式体积雾教程，逐步讲解渲染方法，并允许实时调整参数。 | 预览可用；light | 未查到 | 分步讲解体积雾；交互调整参数 |
2026-11-27 每日精选补入 opengame：它不是再做一个 Agent，而是给已有编码 Agent 配游戏工作室工具链。和 ohmygame 的一体化桌面应用不同，这里强调 25 个模板和上架路径；传播帖里的「一键复刻 GTA6 / 黑神话」与 README 不符，应按模板 remix 理解。
| slashfx | Rust 软件渲染器，材质特征 TOML + 刀刃路径，输出透明 flipbook | 程序化生成刀光序列帧，浏览器可调参，导出 Unity / Godot | ★35（2026-12-25），2026-12-24 建仓，MIT | MIT | 给 Unity 或 Godot 做可定制的刀光特效 |
| fuji-drift | TypeScript + Three.js，120 Hz 驾驶模拟，服务端重放校验排行榜 | 富士山脚土路赛道的浏览器漂移赛车，含漂移分和计时赛 | ★95（2026-12-25），MIT，可在线玩 | MIT | 玩或研究带校验排行榜的浏览器赛车 |

| black-pine | Three.js + WebGL 2，单文件 HTML | 浏览器雨中座舱拉力，雨刷和泥水互动 | ★0（2026-12-26），评论区发现，可在线玩 | 代码 MIT；部分植物图 CC BY-NC 4.0 | 看或玩短的浏览器雨天赛车小品 |

| pixelart-studio-engine | Rust 桌面引擎 + Lua 游戏 + MCP，外部编码 Agent 写游戏 | 像素游戏的运行、预览和多平台打包，引擎不内置模型 | ★141（2026-12-27），引擎仍年轻 | The Unlicense | 用自己的编码 Agent 做像素小游戏 |

### 分析

这一类分成三条技术路线：一是「AI 资产流水线」，包括 3d-os-scenario-skills、scenario-blender-plugin、parametric-topdown-pixel-architecture，以及后来的 pixelfx（代码像素特效）和 guizang-game-skill（可玩网页动作游戏技能）；二是「渲染引擎和技术底座」，包括 threepp、solstice，以及重写商业游戏运行时的 iw4l，外加与 AI 无关的成熟关卡编辑器 LDtk；三是「AI 直接写出的成品或演示」，包括 portals、poke-bonk、书桌之上，以及 dread-and-district、earth-on-spawn、voxel-engine、the-quiet-elevation，再加上后来在热门帖评论里见到的 a-little-earth、our-3d-reality、fable-contra、sapper-minesweeper，大多是网页 3D。

结论 1：最成熟、最值得接入工作流的是 Scenario 的两件套。技能库覆盖整条流水线，Blender 插件的工程质量最高（测试、模糊测试、发布签名齐全），两者合起来就是「Agent 驱动 DCC」的参考实现。

结论 2：渲染底座里，threepp 胜在成熟，solstice 胜在技术前沿（WebGPU 上的虚拟化几何），但后者还只是演示。three-voxel-destruction 把 WebGPU 用在可玩的体素刚体破坏上，并开源了演示和底层求解器 three-avbd，适合对照「只有托管页的体素演示」。想在浏览器之外做原生 3D，选 threepp；想研究 Web 端下一代渲染，看 solstice；想看可玩的 WebGPU 物理，看 three-voxel-destruction。

2026-11-14 补入的孤枪入夜把 three.js + Tripo 的组合推进到带 IK 握枪和动作的 3D 角色战斗，是「AI 资产管线」与「成品」交界处的样本，但没有源码。

2026-11-15 补入三项：godotprompter 把「领域技能」路线带到 Godot 引擎编码（59 个技能），属于方法件；评论区发现的 idol 是开源单图转 3D 高斯泼溅模型，可作为 AI 资产流水线的生成端，与闭源的 worldlabs-atlas 形成物体级/场景级的开源/闭源对照；qingming-3d 是同提示词多模型的 three.js 大场景对照，有完整源码和 token 日志，更像评测样本而非单个演示。

结论 3：成品类项目仍有不少只是「能玩的演示」（dread-and-district、earth-on-spawn、voxel-engine、the-quiet-elevation，以及评论里出现的 a-little-earth、our-3d-reality、fable-contra、sapper-minesweeper），只能做 light 分析。其中 three-voxel-destruction 是例外：它有 MIT 源码和自研 GPU 求解器，不是一次性提示词小品。可复用的方法件仍是 pixelfx、guizang-game-skill 和与模型无关的 LDtk。可复用价值仍然更多在方法和工具，而不在某一款展示游戏。

2026-11-16 补入 port-of-halvard：Fable 5.2 纯代码写实港口，有 MIT 源码和 PROMPT.md 制作记录，归入「可读源码的程序化场景」样本，与只有托管页的 Fable 演示形成对照。

2026-11-16 每周书签补入：painted-valley、inkline-town 代表「统一风格化渲染」路线（手绘背景 + 赛璐璐人物、墨线等距），说明画面观感更多来自统一的着色规则而非堆细节，对 rpg-core 的高清风格化目标参考价值最高；crimson-loong 与 room-at-dawn 都是可读源码的纯代码场景，前者风格化实时、后者写实离线烘焙，与 port-of-halvard 一起组成「程序化场景」的三种取向；waldo-stripes-soft、dreamwaze 只有托管页，仅 light。评论区发现的 resoundle 是库内第一个游戏音频生成工具，补上资产流水线里的声音一环。

2026-11-17 每日精选补入三项：gtagentclinic 是库内第一个「人与 Agent 共用动作接口」的开源 3D 医院，把临床评测从文本基准做成具身环境，文档和工程完整，但明确还不是经过验证的教学或临床工具；aura-underground 把自研 Rust/WebGPU 引擎和多 Agent 管线用到可玩的品牌竞速上，完成度高但完全闭源；frogxteps 是 UE5 Jam 的可下载成品，附详细制作日志，补上库内此前缺少的 Unreal + Claude Code 完整游戏样本。

2026-11-17 补入 blender-skills：28 个面向 Blender 5.x 的专业工作流技能，把「Agent 驱动 DCC」从 Scenario 两件套扩展到「把技能装进已有编码 Agent」这条更轻的路径；测试和对照效果为自述。

2026-11-18 书签全量补录：papertrails 把立体书翻页做成可走的无限世界，是「AI 直接写出的演示」里风格最明确的新样本之一；同一作者线补上 walking-block、athenaion、procedural-alpine-lake，分别对应机械巨构短片、可漫游大世界和地貌电影。tibo-dog、forge-fly、spinward、cozy-country、littleprince 等可玩或可逛作品多为 light。brush-and-blade 虽小，但是少见的开源像素格斗。

2026-11-22 每日精选补入 sprite-stacking：把经典精灵堆叠做成四视图雕刻加 Agent 技能，属于可复用的方法件，可与 pixelfx 的代码像素特效对照；它不做真 3D 资产，也替代不了 blender-skills。

2026-11-23 每日精选补入 ohmygame：库内第一个把设计、资产画布、编码、Agent 亲自试玩和发布收成一体的开源游戏工作室，可与 genex-desktop 的跨引擎构建试玩对照。它仍是 beta，发行版默认遥测，目前没有 Linux / Intel Mac 安装包。这补上了「可复用价值在方法和工具」之外的一条产品化工作室路线。

2026-11-23 每周书签补入四项：papercraft 把 Papertrails 的纸艺方法做成可安装技能，是风格化成品旁边的方法件；cube-to-cafe-racer 补上 Leon Lin 影像线里的 Blender/Cycles 机械变形短片；burn-it-back 是尚未发售的商业生存策略，只能看设定；duskward 提供圆柱殖民地的在线单文件预览，但没有独立源码，仍属 light 演示。

2026-12-16 每日精选补入 low-sun 和 starglade-astra。Low Sun 与 amsterdam-racer、cloud-pass 同属浏览器驾驶或骑行展示，但有完整开源源码和自研 WebGL2 引擎，并加入撞车变形玩法。Starglade 是浏览器 5v5 MOBA，带可自托管的联机服务端，完成度较高，但未声明许可证，仓库以打包产物为主。

2026-12-17 每日精选补入 physika、blender-anything、anyone3d、broken-sky 和 voxagame。Physika 是面向 Agent 的 Blender 物理与断裂引擎，库内此前没有同类；和 three-voxel-destruction 的浏览器体素破坏相比，它面向 Blender 和离线烘焙，错误报告以 JSON 返回。BLENDER-ANYTHING 和 Anyone3D 都是 Blender 方向的 Agent 技能：前者从手机视频测量式重建场景，和 cadground 的扫描测量重建相近；后者从一张人像生成带表情的头部。Broken Sky 是 AI Agent 团队在 UE5 中长期迭代出的在线 MMO，源码和美术开放，体量远大于 starglade-astra。VoxaGame 与 ohmygame 同属本机 AI 游戏工作室，增加了多引擎路由和隔离副本试玩，但关注度低。

2026-12-18 每日精选补入 cinematic-city-blender。它和 blender-anything 同属 Claude Code 驱动的 Blender 工作流，也都从视频反推相机：blender-anything 重建真实场所的可编辑场景，Cinematic City 追求电影感的程序化镜头，并附带 15 章指南。和 blender-skills 的通用技能包相比，它是围绕一个完整 8K 案例打磨的单一方法包。

2026-12-19 每日精选补入 thunder-passage、raysynapse 和 neon-brass。Thunder Passage 和 cloud-pass、crimson-loong 同属 Three.js 浏览器 3D 演示，但主打写实风暴海面，并把让模型同时生成实时调参面板作为工作流亮点；源码尚未公开。RaySynapse 和 threepp 同属 C++ 渲染库，但它是自研渲染器，同时支持 D3D12 和 WebGPU，目前仍是 alpha。Neon Brass 是库内第一个把人和 LLM 放进同一指令空间对战的开源 RTS，兼作后训练数据和对局评测框架，和 aura-autopilot 的游戏试玩 Agent 用途不同。

## 研发效率

范围：agent-eng/dev-efficiency

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| nonhuman | 约 700 token 的编码技能 + SWE-Bench Pro 持出记账 | 少说话、少调用，但保留安全检查，对比有无技能的账单 | ★99，2026-11-24 建仓；降幅为自测 | MIT | 想在同等成功率下压编码账单 |
| hard-labor | 网站清单 + Node 技能，派 X 上 AI 垃圾号 review 公开 PR | 挑号、指路、对照 diff 验货；技能不打开浏览器 | 无公开仓库；名单产能仍早期 | 未查到源码许可 | 给公开仓库找辅助意见，不能代替正式审查 |
| gemini-demolab | Gemini 团队官方技能库：deep-research 与前端设计 | 并行检索出引用报告；按 Gemini 4 习惯做网页界面 | badge 约 3.1k（2026-11-30）；偏好率为自报 | 未在 README 摘到 SPDX，以仓库为准 | 用 Gemini 4 做研究或落地页时的官方技能 |
| deep-research-optimized | DemoLab deep-research 的社区分叉 | 压缩子 Agent 输出、核验链接、摘录绑定、反证轨道 | ★7，2026-11-28 建仓 | Apache-2.0 | 更担心假链接和一边倒结论时的加严版 |
| noslopslides | 写给 Agent 的幻灯片叙事和去套话技能 | 先问清故事和受众，再减少 AI 味版式 | light，指南和仓库都可打开 | 开源（本轮未核 SPDX） | 让编码 Agent 做 Deck 时少套话 |
| ratchet | 约 5 MB 的 Rust 二进制，把技能/AGENTS.md 编成规则，经各宿主 hook 在调用前拦截 | lint 技能文本，拦截禁用命令和受保护写入，并返回可执行 fix | ★100，2026-11-28 建仓，次日开源；耗时为自报；hook 默认 fail-open | MIT | 要把写在技能里的规则真正执行，而不是再拜托模型遵守 |
| popcorn | TypeScript Claude Code 插件，YAML 工作流 + hook 门禁 | 强制阶段顺序、测试门禁和需你批准的推送，Agent 不能自我批准 | ★2，2026-11-24 建仓；目前只接 Claude Code | MIT | 已经用 Claude Code，不想让它跳过测试、评审或直接推 main |
| herd-sdlc | Claude Code 插件 + 标准库 Python CLI，红灯先行和收工闸门 | 给出目标后自动规划、构建、攻击并在检查通过后交证据/PR | ★2；6/6、0.48 美元等基准为自报 | Apache-2.0 | 目标和检查写得清，希望 Agent 证明做完再收工 |
| stepfork | Python 工具包，本地 .sftrace 录制、冻结回放和 pytest 导出 | 把一次失败的 Agent 运行变成可回归的测试 | ★4，v0.3.0，仍标 experimental | Apache-2.0 | 要把某次错误行为订成可重复的回归测试 |
| mcp-shelf | Node 22 零构建 MCP 网关 + Web 工作台，Docker 可自托管 | 上游只配一次，客户端只用三条元工具按需发现和调用已批准工具 | ★0，2026-11-27 建仓，版本 0.9.1 | MIT | 多个编码 Agent 共享 MCP，并减少巨型工具表占用上下文 |
| tagteam | Node CLI + hook/MCP，交接单带 git 状态校验 | 额度用尽或退出后交给下一个已配置 Agent，并可拦住受保护路径 | ★1，npm 包 tagteam-ai | Apache-2.0 | Claude 套餐中途用尽时，要把任务交给 Codex 等并带着可验证上下文 |
| pax | Python TUI，建在 Pydantic AI Harness 的 Coder 上，连编码 Agent 也是插件 | 终端里改代码、跑命令，可接自己的 agent，可开沙箱和 MCP | 单体仓 ★21433；Pax 本身是 beta，通往 1.0 | MIT | 要一个可拆开的官方终端编码 Agent，或把已有 Pydantic AI agent 接到 TUI |
| sessionly | 本机 Rust CLI + SQLite 总账，可选 TypeScript 仪表盘和服务器 | 统一五家编码 Agent 的花费，并追踪行是否还留在文件和 PR 里 | ★189；演示数据为作者自有仓库，不是基准 | Apache-2.0（ee/ 另有商业许可） | 要跨工具比较花费和「代码留下多少」 |
| swarmy | 只读 Rust 终端仪表盘，读取 Claude Code / Antigravity / Codex 已有日志 | 实时看会话、子 Agent、花费和周额度，不启动也不控制 Agent | ★95，2026-11-22 建仓 | MIT OR Apache-2.0 | 要在本机并排观察多个宿主的现场状态和额度 |
| rigdepot | Go CLI + 可选团队服务器，把技能/MCP/工作流放进一个 Git 仓库再同步到本机工具 | 同步 Claude Code、Codex、OpenCode，可预览、写入和撤销 | ★4，0.1.0；Windows 仍是预览 | Apache-2.0 | 要统一团队里多台机器、多种编码 Agent 的配置 |
| panel-firewall | Python MCP/OpenAI 代理，确定性策略 + 签名回执，裁决不用模型 | 拦工具调用、要求人工批准，对客「已办完」必须对上回执 | ★0，早期仅沙箱；自报数字需谨慎 | MIT | 要给支付或客服类 Agent 加运行时闸门 |
| superpowers | 可组合技能加 hooks，适配十几种 harness | 规划、调试、写作等研发方法论 | ★31.5 万，事实标准 | MIT | 任何编程 Agent 的基础技能层 |
| pstack | Cursor 插件（技能加 agents） | 验证驱动、少写代码、并行 Agent | ★1.6 万（cursor/plugins 仓库） | 未单独声明 | Cursor 重度用户 |
| elephant-goldfish-model | 跨平台插件：有上下文的 Agent 写规格，无记忆的 Agent 评审 | 先审设计再写代码 | ★1.7 万，Google 出品 | Apache-2.0 | 需要设计评审的中大型改动 |
| understand-anything | 多 Agent 流水线生成代码知识图谱 | 交互式理解陌生代码库 | ★9.2 万 | MIT | 接手、调研陌生仓库 |
| security-audit-skill | 单个技能加覆盖率台账和 schema 校验 | 分阶段审计，换新上下文证伪 | ★6.8 万，Cloudflare 出品 | MIT | 代码安全审计 |
| landmine | CLI 加 MCP，把依赖版本的已知 bug 写进 AGENTS.md | 提醒 Agent 避开依赖里已知但未修复的坑 | ★10，早期 | MIT | 依赖多的项目 |
| openmoat | 单个 Rust 二进制，确定性规则加代理 | 拦截敏感文件和危险命令 | ★4，早期 | MIT/Apache-2.0 | 本机运行 Agent 的安全阀 |
| stroq | TS CLI，677 个规则，本地控制台 | 会话审计、密钥泄露检测、指令溯源 | ★232 | Apache-2.0 | 事后审计 Agent 行为 |
| tokeneconomizer | Python 标准库加 harness 插件 | 仓库记忆压缩、按需加载（自报省 18–31%） | ★5.6k，MSR 和伯克利 | Apache-2.0 | 降低 Claude Code、Codex 成本 |
| agav | TS 终端 Agent（Ink TUI） | 靠工作流省钱（自报 TB2.1 得分 84.7%） | ★177 | Apache-2.0 | 自托管终端编程 Agent |
| agent-autoloop | 零依赖 TS 内核，插件化事件源和通知 | 定时任务和 issue 驱动 Agent，只在关键处要人确认 | ★4.3k，刚发布 | MIT | 无人值守的仓库维护 |
| dsh-superagent-prototype | DeepSeek Harness bundle | 监控 issue、PR，自动把需求转成任务 | ★2.2 万，研究原型 | MIT | 研究自治开发流程 |
| borg | Rust、Tokio，7 个 crate | Agent 运行时的取消、隔离、重试和预算 | ★15，早期 | Apache-2.0 | 自建可靠的 Agent 框架 |
| oar-kanso | TS 库，统一驱动 12 种以上 Agent 运行时 | Agent 工作台的底层抽象 | ★515 | Apache-2.0 | 开发多 Agent 产品 |
| octopus-si-os | Rust 内核约 4.5 万行，契约式注册 | 研究 Agent 能否主动并自我改进的系统 | ★748，范围很大 | MIT | 研究型 |
| anthropic-commerce-agents | Python 7 个包加 8 个 Web 应用 | 商业交易 Agent 的参考蓝图，含安全闸门 | ★3.4k，官方 | Apache-2.0 | 电商和支付类 Agent 开发 |
| anymodelbot | Electron 加 magpie 网关加 DSH | 个人 Bot，一个 key 接 70+ 模型 | ★2.8k，推广成分重 | MIT | 国产 IM 场景的个人 Bot |
| exact | Contract 声明式界面加 Rust 跨端 runner | Agent 能自己构建、运行、截图、测试各平台 | ★1.3k，Expo 出品 | MIT | 面向 Agent 的跨端应用开发 |
| captureflow | Nx 单仓，含扩展、macOS 和 Cloudflare 部署 | 开源录屏，Agent 可经 MCP 录演示 | ★71 | NOASSERTION | 演示和 bug 复现录屏 |
| catalex | 桌面应用（TS 加 Rust） | Agent 在草稿目录改论文，人审后合入 | ★12 | AGPL-3.0 | 学术写作 |
| perch | Rust 原生 GUI | GitHub、代码浏览和 Agent 放在同一个窗口 | ★16 | Apache-2.0 | 代码评审工作台 |
| playbasis-agent-hub | SwiftUI 菜单栏应用 | 统计 Claude Code、Codex 的时长、token 和余量 | ★1 | Apache-2.0 | 个人用量看板 |
| stageshow | 技能加 React kit 加录屏 | 界面示意和动效，录屏后自我修正 | ★2.9k | 未声明 | 前端演示和原型 |
| unslop | 设计技能，可选 Playwright | 去掉 AI 味视觉 | ★1.3 万 | CC-BY-4.0 | 前端视觉打磨 |
| agents-md | 纯文档 | 减少防御性垃圾代码的 AGENTS.md | ★125 | 未声明 | 放进仓库根目录即用 |
| grok-bot-cli | Node CLI 加 MCP | 在终端创建 Grok Bot、群组和线程 | ★181 | MIT | 把 Grok Bot 脚本化 |
| grokbot-field-notes | 文档：角色、剧本、反模式 | Grok Bot 实战经验 | ★700 | MIT | 搭建 Bot 团队 |
| awesome-grok-bot | awesome 列表加 CSV、JSON 目录 | 经过验证的技能和插件索引 | ★111 | NOASSERTION | 找插件 |
| xai-plugin-marketplace | marketplace.json 索引仓库 | Grok Build 官方插件目录 | ★324，官方 | 未声明 | Grok 生态入口 |
| aether | 云端开发机（light） | 约 20 秒拉起 devbox 跑 Agent，沿用自己的订阅 | 闭源商业 | 闭源 | 不想占用本机资源 |
| sem | Rust CLI，tree-sitter 实体索引加 Git | 实体级 diff、影响分析和认证，面向 Agent | ★3449 | Apache-2.0 或 MIT | 让 Agent 看清改动碰了哪些代码实体 |
| anabasis | TypeScript 加 Bun，基于 pi 自动造 harness 和考题 | 在留出题上证明变好才保留改动 | ★72，研究型 | MIT | 为难以验收的领域自动改进 harness |
| kwwk | Swift CLI 加 SwiftPM SDK，MCP 按需 tool_search | macOS 原生编程 Agent，也可嵌入应用 | ★138，Homebrew 可装 | MIT | 要在 Apple 平台嵌 Agent 的开发者 |
| minimax-code | TypeScript 终端 Agent，官方安装器加 npm 包 | 用 MiniMax 或自备接口在本地改代码、跑验证 | ★2223，官方维护到 v0.7.2 | 第一方默认 MIT | 需要完整安装和文档的跨平台编码 CLI |
| optiq-code | 经 optiq serve 调本机模型的终端循环（无公开源码） | 针对小模型空补丁、失败编辑和原地打转做防护 | light，分数为作者自报 | 未查到 | 在 Mac 上用本地小模型落地补丁 |
| magpie | Go 本地网关加菜单栏应用 | 任意 Agent 换任意模型，额度用完自动切账号/模型 | ★35k | MIT | 多 Agent、多提供商、多账号混用 |
| archify | Agent 技能，产出单文件交互 HTML | 想法/代码库转可交互架构图和一页式图解，带源码溯源 | ★96k | Apache-2.0/MIT | 理解和讲解系统架构 |
| aws-emulator | Rust workspace，每服务一 crate，Smithy 模型生成协议层；AWS 自述全部由 Agent 编写 | 本地/CI 离线模拟 200+ AWS 服务，服务器模式与 Rust 嵌入模式 | ★7.2k，GA，按服务公布 fidelity 分数 | CC0-1.0 | 无账号测试 AWS 应用；研究「规格+测试+合并闸」约束 Agent 写大型软件 |
| open-code-review | Go CLI，确定性流水线（选文件、打包、规则匹配、定位与反思）+ 工具型 LLM Agent | PR 行级结构化审查、全仓扫描、委托宿主 Agent 审查 | ★5.1 万，阿里内部两年生产验证；基准自报 | Apache-2.0 | 进 CI 的 AI 代码审查 |
| modern-web-guidance | TS CLI + 技能/插件，按需检索 250 个 Web 特性指南，Baseline 兼容数据 | 让 Agent 用现代 Web API 替代旧写法，legacy-scan 扫描 | ★6k（源码仓），四大浏览器厂商维护；评测提升自报 | Apache-2.0 | 前端开发 Agent |
| stack-diagram | Agent 技能：Python 脚本抓官方图标、模板生成单文件 HTML、Playwright 渲染自查 | 一句话出带官方 Logo 的云架构风格图（HTML/PNG/TSX） | ★2.5k，2026-11 创建 | MIT | 文档和方案里的技术栈图 |
| refactoring-ui-skill | Agent 技能（SKILL.md + 14 个按需引用）+ 零依赖 Python 脚本 + eval 用例 | 151 条 UI 设计规则约束与页面走查，带规则号和严重度 | ★468 | 未声明（NOASSERTION） | 让编码 Agent 自查 Web UI 设计 |
| nvidia-skillevaluator | Python CLI，三层门禁（静态检查 / 去重 / 沙箱对照实验） | 评 Agent Skill 与插件的安全、重叠和是否真能提升 Agent | ★3346，NVIDIA，Experimental | Apache-2.0 | 给技能仓库加 CI 门禁、做 Verified Skills |
| vercel-eve | TypeScript 约定目录框架（指令/工具/技能/频道/日程），npm 包 eve | 从零定义可检查、可部署的耐久 Agent，可加 Web Chat | ★5941，Vercel；当天有 1.0.1 讨论 | Apache-2.0 | 要做成可托管 Agent 产品，而不是编排现成 CLI |
| stitch-skills | Agent Skills + Stitch MCP，三个设计/构建/工具插件 | 在 Stitch 里生成界面并导出 React / React Native | ★1.0 万；代码约三个月未更新 | Apache-2.0 | 已在用 Google Stitch 的编码 Agent 工作流 |
| rust-anything | Rust CLI + 行为录制回放，桥接旧代码与 Rust 移植，含 MCP/技能 | 增量把多语言应用迁到 Rust 并验收行为 | ★1553，MIT；用例数字为自报 | MIT | 要用 Agent 改写但怕改坏行为 |
| clickhouse-loom | 自托管 MCP：ClickHouse 记忆 + 代码索引，Claude Code/Codex/Cursor 插件 | 跨会话共享记忆，记忆挂在文件和符号上，并可查定义与调用方 | ★180，官方基准为自报 | Apache-2.0 | 给编码 Agent 补团队长期记忆和代码定位 |
| tracer-opensre | Python CI/CD 可靠性 Agent，工具循环调查失败构建并可自托管 | 区分 CI 故障和代码故障，把修复推到 PR 上待审，也可查生产故障 | ★1.4 万，Public Alpha | Apache-2.0 | 流水线变红时先让 Agent 调查再人工合并 |
| beautifulrust | 三个 Agent 技能 + 测试过的 Clippy 配置 | 写、审、把其他语言改成较地道的 Rust | ★2046，有文档站 | MIT | 纠正「能跑但不像 Rust」 |
| swamp | CLI + TypeScript 行为类型和 YAML 工作流，CEL 传数据，AGPL | 把重复任务编成可再跑的行为和工作流 | ★959；效率数字为转述/自报 | AGPL-3.0 | 不想每次重新规划 Skill |
| diffity | Mac/Linux 桌面 diff 审阅器，把批注交给本机 Claude Code | 人审 Agent 代码并让它按评论修改 | ★919；无 Windows 包 | MIT | 本机审 Agent 提交 |
| craft-anything | Rust 桌面/CLI/MCP，Study→Build→Check，默认真访客可见信息 | 研究有权查看的软件并让本机 Agent 重做一版 | ★3.6 万，early alpha | Apache-2.0 | 只用于有权研究的软件；不是破解工具 |
| genex-desktop | 多 Agent 桌面应用，对接 UE/Unity/Godot 等并自动试玩 | 用订阅或本地模型做游戏、构建和试玩 | ★881，仍早；Windows 包未签名 | MIT | 想要跨引擎的游戏开发 Agent 闭环 |
| nvidia-skillspector | Python CLI / MCP，静态规则加可选 LLM 语义分析，输出 SARIF | 安装 Agent 技能前扫描提示注入、泄密和供应链风险 | ★2.7 万，NVIDIA 官方，是 SkillEvaluator 的安全层 | Apache-2.0 | 先判断技能能不能装 |
| papilot | 跨平台 LaTeX 编辑器，对接已有编程 Agent，在已排版 PDF 上审阅 | 圈选页面让 Agent 改 .tex，对照排版结果接受或拒绝 | ★363，v0.11.0，可与 Overleaf 同步 | MIT | 写论文时不想盯着源码 diff |
| onlook | Electron + React 19 画布，git worktree 跑真实 dev server，接入 Claude Code 或 Codex | 在真实产品界面上并列探索并改代码，差异作为可审 PR | ★27413，YC W25；官方包目前仅 macOS | Apache-2.0 | 设计师要在真实 Web 产品上做界面探索 |
| agent-thinking-meter | 标准库 Python CLI，读本机 Claude Code / Codex / Antigravity 日志 | 统计工具步还带不带推理、每回合工具次数，只输出聚合计数 | 新建，★0；案例数字为自报 | MIT | 用自己的日志验证「模型是不是更懒了」 |
| social-auto-upload | MIT，Python 3.10–3.12。按平台维护统一 CLI 上传命令，并打包分发 19 个 Agent Skills（已上架 skills.sh），可直接接入 Codex、OpenClaw、Claude Code 等智能体工作流。 | 开源（MIT）多平台社交媒体自动化发布工具，覆盖抖音、小红书、视频号、TikTok、YouTube 与 B 站等平台，提供统一 CLI 与 19 个供 Codex、OpenClaw、Claude Code 调用的 Agent Skills。 | ★17820 | MIT | 覆盖抖音、小红书、视频号、B 站、TikTok、YouTube 等国内外主流视频/图文平台；提供统一 CLI 与 19 个 Agent Skills，便于直接由 AI Coding Agent 编排发布 |
| xiaohongshu-mcp | Apache-2.0，Go 语言编写，支持标准 MCP 协议与 Docker 容器化部署（Docker Hub 镜像 xpzouying/xiaohongshu-mcp），可作为插件直接接入各类支持 MCP 的 AI 客户端。 | 开源（Apache-2.0）小红书 MCP（Model Context Protocol）服务端，基于 Go 编写，支持 Docker 部署与 AI 助手直接访问及操作小红书，社区热度极高（17.9k 星）。 | ★17950 | Apache-2.0 | 标准 MCP 服务端接口，开箱对接 Claude / Codex / 各类 MCP 客户端；提供 Go 原生二进制与 Docker 镜像，部署轻量且社区迭代迅速（v2.8.1） |
| wechatsync | GPL-3.0，TypeScript 编写的 Chrome 浏览器扩展，无中间服务器；现已支持 Anthropic MCP 协议，可配合 Claude Desktop / Claude Code 调用。 | 开源（GPL-3.0）Chrome 浏览器扩展，复用浏览器本地登录态与各平台官方 Web API，一键将公众号文章同步至知乎、头条、掘金、小红书、CSDN 等 30+ 平台，并已支持 Anthropic MCP 协议。 | ★6801 | GPL-3.0 | 一键同步微信公众号等长文章至知乎、今日头条、掘金、小红书、CSDN、WordPress 等 30+ 平台；数据与 Cookie 不离开本地设备，无第三方中转服务器，源代码开源可审计 |
| bleed | 约 88% 用 Blood 编写，编译为 WebAssembly 和原生桌面程序；另有 C 宿主代码。文件保存在浏览器、本地文件夹或 .bleed 文件中。MIT。 | Anomaly 开源的浏览器设计工具，把布局、照片编辑、实时着色器和代码放在同一画布上，供人和 Agent 共同编辑。 | ★1057（2027-01-01） | MIT | 页面布局和照片编辑；实时着色器与代码编辑 |
| product-demo | JavaScript/TypeScript CLI、浏览器 Studio、影片与音乐模块及 Agent skills。MIT。 | 把网页应用的真实界面变成产品发布短片的开源工具，可由编码 Agent 编写分镜并在本地渲染。 | ★34（2027-01-01） | MIT | 从公开 GitHub 仓库生成分镜；捕获本地网页界面并渲染短片 |
| firecrawl-blood | Blood 语言单二进制 fcb；HTML 清理规则移植自 Firecrawl Local。AGPL-3.0。 | Firecrawl 用 Blood 语言重写的本地网页抓取实验版，提供抓取、爬取、站点映射、API 和 MCP。 | ★377（2027-01-01） | AGPL-3.0 | scrape、crawl、map；提供 Firecrawl API 服务和 MCP |
| webxtract | JavaScript/TypeScript，零运行时依赖，支持 Node、Edge Worker 和浏览器。MIT。 | 不到 100 KB 的 JavaScript 网页正文提取库，不依赖大模型即可从 HTML 提取标题、作者、日期和 Markdown。 | ★1033（2027-01-01） | MIT | 提取文章标题、作者、日期和正文；转换为 Markdown，保留图片和说明 |
| brainmaxxing | Markdown、Obsidian、Python 脚本、Claude Code hooks 和 Agent skills。MIT。 | 把编码 Agent 的长期记忆保存在 Markdown 和 Obsidian 仓库中的技能与钩子集合。 | ★2058（2027-01-01） | MIT | 跨会话保存和读取记忆；从历史对话中提炼经验 |
| undoodle | Claude Skill，文件为 skills/undoodle/SKILL.md。MIT。 | 让 Claude 避免反复绘制灯塔、飞蛾、蘑菇等常见图案的绘图技能。 | ★37（2027-01-01） | MIT | 减少代码绘图中的重复题材；提供常见绘图对象排行 |
| a2ui | TypeScript 及多语言 SDK，包含流式协议、Web 和移动端渲染器。Apache-2.0。 | 生成式界面协议和框架，Agent 流式发送界面数据，应用用原生组件渲染。 | ★20638（2027-01-01） | Apache-2.0 | 流式传输动态界面；Web 和移动端原生渲染 |
| text-to-cad | Python、cad 命令行和各编码 Agent 的插件。MIT。 | 让编码 Agent 用 Python 脚本设计零件和装配体的 CAD 工具，并在查看器中显示结果。 | ★29666（2027-01-01） | MIT | 由文字生成零件和装配体；安装到 Claude Code 等编码 Agent |
| bottega | TypeScript、npm 包和桌面界面。Apache-2.0。 | 把笔记、计划和日志分别保存在应用中的 AI Agent，模型每次看到的是这些应用窗口组成的画面。 | ★240（2027-01-01） | Apache-2.0 | 读写文件；运行命令 |
| pi-rich | TypeScript，Pi 多扩展包。MIT。 | Pi 编码 Agent 的扩展集合，用于使用模型自带搜索、调整响应优先级和查看用量。 | ★29（2027-01-01） | MIT | 使用模型原生搜索；切换 Grok 优先服务档位 |
| answr | Go；支持 Apple Silicon Mac、Linux 和 Windows，具体支持情况见仓库。MIT。 | 在对话开始前预先编译回复的语音和聊天 Agent 框架，只有需要时才调用大模型。 | ★58（2027-01-01） | MIT | 同一 Agent 同时支持聊天和电话；预先准备回复 |
| chatvault-mcp | Python、MCP。GPL-3.0。 | 在本机归档和搜索用户自己的桌面聊天记录，并通过 MCP 提供给 Claude、Codex 或 Cursor。 | ★582（2027-01-01） | GPL-3.0 | 搜索聊天原话；整理群聊 |
| reed | Python、Agent Skill。源码可见，仅个人非商业使用免费。 | 从本地只读快照中查询用户自己的消息、邮件和编码 Agent 对话的工具。 | ★113（2027-01-01） | 未查到 | 跨多个消息和邮件来源搜索；查询 Codex、Claude Code 等对话 |
| ichor | Ichor 自举编译器，原生支持 ARM64、x86-64 和 Wasm32。MIT。 | 完全自举、不使用垃圾回收和 LLVM 的系统编程语言，带有静态能力控制和内置数据库、HTTP 及界面库。 | ★266（2027-01-01） | MIT | 编译到原生平台和 WebAssembly；静态能力检查 |
| tinydroid | Rust。GitHub 未识别标准许可证。 | 不启动完整虚拟手机、在单个进程中运行 Android 11 应用的轻量运行环境。 | ★4423（2027-01-01） | 未查到 | 拖入 APK 运行 Android 应用；低内存占用 |
| quickjs-oxide | Rust；核心将函数编译为寄存器字节码。MIT。 | 用安全 Rust 重写、以兼容 QuickJS 行为为目标的 JavaScript 引擎。 | ★215（2027-01-01） | MIT | 原生和网页适配层；命令行运行时 |
| jillclimb | Rust，无外部依赖的仓库描述。Apache-2.0。 | OpenAI 发布的实验性 Rust 运行时，用于执行不可信的 JavaScript 和 WebAssembly。 | ★948（2027-01-01） | Apache-2.0 | 运行 JavaScript；运行 WebAssembly |
| stencil-tern | Rust；自带保留式 DOM、CSS 引擎、文字排版和 GPU 渲染，不使用 WebView。MIT。 | 用 Rust 原生界面栈编写的多路复用终端，会话在窗口关闭后仍会保留。 | ★3665（2027-01-01） | MIT | 多终端会话；会话跨窗口和屏幕保留 |
| uiui | C++20。MIT。 | 仿照 UIKit 编程模型的跨平台 C++20 界面框架，支持 iOS、macOS、Android 和网页。 | ★541（2027-01-01） | MIT | 跨 iOS、macOS、Android 和 Web；动态字体 |
| pocketnt | C++、Java；用户态 NT 内核实现。GPL-3.0。 | 不使用虚拟机、在 Android 上运行 Windows 程序的用户态兼容层。 | ★4368（2027-01-01） | GPL-3.0 | 运行 ARM64、x64 和 32 位 x86 Windows 程序；Linux 和 macOS 测试版 |
| ftlc | C++；直接生成机器码。GitHub 未识别标准许可证类型。 | 强调编译速度的 C23 和 C++23 编译器，自带运行时和标准库。 | ★2265（2027-01-01） | 未查到 | 编译 C 和 C++；清晰的诊断和自动修复 |
| kiseki-terminal | Rust 单二进制，内置 naga 校验着色器。MIT。 | 用 Rust 编写的终端主题管理器，统一配置多种终端和编码 Agent 的外观并支持回滚。 | ★19（2027-01-01） | MIT | 支持 Windows Terminal、Ghostty、iTerm2 等；混合分层主题 |
| liquiddroid | Kotlin、Jetpack Compose、Rust、Rune。Apache-2.0。 | 为 Android Jetpack Compose 应用提供类似 Apple Liquid Glass 效果的界面组件库。 | ★283（2027-01-01） | Apache-2.0 | 液态玻璃组件；交互展示应用 |
| arego | 作者称使用纯 Rust 和 Rune 编写；通过 MCP 连接 Agent。 | 可与 AI Agent 共同使用真实 HTML 和 CSS 进行设计的画布工具。 | 预览可用；light | 未查到 | 可视化设计画布；MCP 接入 Codex、Claude Code 等 |
| yskills | TypeScript Agent Skills、Claude Code hook 和 mod。MIT。 | 作者管理多个并行 Claude Code 会话时使用的技能、钩子和修改工具。 | ★139（2027-01-01） | MIT | 恢复空闲会话；显示会话状态 |
| product-engineering-skills | Python；支持 Claude Code、Codex、Cursor、Gemini CLI 等。MIT。 | 包含 39 个产品工程技能的工具包，覆盖决定做什么、实现、由第二个模型审查和发布。 | ★1332（2027-01-01） | MIT | 产品决策；编码实现 |
| deepmind-robotics-antigravity | Python、MuJoCo。Apache-2.0。 | Google DeepMind 为 Antigravity 提供的机器人插件，帮助 Agent 在仿真中测试任务并部署到硬件。 | ★659（2027-01-01） | Apache-2.0 | 创建 MuJoCo 场景；编写机器人控制器 |
| pydantic-monty | Rust；开源版提供 Python 3.15 沙箱。MIT。 | Pydantic 用 Rust 编写的 Python 沙箱解释器，用于低延迟运行 AI 生成的代码。 | ★10550（2027-01-01） | MIT | 运行 AI 生成的代码；作为 Python 包集成 |
| xiaohongshu-minitool-cli | Node.js 20+，通过 npm 包 @skillbuilder/minitool-cli 安装；支持 Claude Code、Codex、Cursor 等。 | 小红书官方的小工具命令行和技能，让 AI Agent 按照官方规范开发和上传小红书小工具。 | 预览可用；light | 未查到 | 安装和检查开发环境；配置 Agent Skill 或 MCP |
2026-11-27 每日精选补入 rigdepot 和 panel-firewall。前者做团队级技能和 MCP 同步，和 vercel-eve 的「单项目约定目录」不同；后者是运行时确定性防火墙，裁决不用模型，目前仍是早期沙箱软件，数字为自报。

| seo-skills | 30 个 SKILL.md + 3 个预配置 MCP（AI SEO Tracker、Scribiz、Awesome Tools） | 把技术 SEO、GEO、内链、迁移等做成可合并的 PR 或仓库文件 | ★1550；部分技能通向作者的付费产品 | MIT | 要用编码 Agent 直接改站点 SEO，而不是只要审计 PDF |
| geo-sleuth | 标准 Agent Skill + 约 20 个单用途 Python 脚本；OSM/高程/卫星/街景 | 从一张照片求相机坐标、朝向和误差半径，并给出卫星证据图 | ★7352；案例误差为项目记录的盲测 | MIT | 需要可复现、可出示证据的照片地理定位 |
| agentest | 离线确定性规则，读取 OpenTelemetry GenAI 轨迹，不用 LLM 当评委 | 165 条检查，抓住「声称完成但轨迹不支持」 | ★20；演示数为自带样例 | Apache-2.0 | 要审计某次 Agent 运行是否说到做到 |
| sign-in-with-chatgpt-devkit | 本机 Node SDK + React 组件，走 ChatGPT OAuth 和订阅额度 | 让本机开源应用用 ChatGPT 登录并调用套餐，不必自备 API Key | ★321；非商业许可 | 非商业许可 v1.0 | 给开源 Agent 降低鉴权和计费门槛（商用需另申请） |
| open-artifact | 本机守护进程 + 开放文件夹格式 + 技能/MCP/插件 | 幻灯片、设计、表格、动画等可在本地编辑、评论并导回 Agent | ★362，由 baoyu-design 重建 | Apache-2.0 | 要在任意编码 Agent 里做可编辑的本地成品 |
| agy-milestone-progress | Antigravity 插件，纯 Python 标准库 + Hook | 大任务拆里程碑、白话播报，静默过久则提醒或刹车 | ★5，新建；绑定 Antigravity | MIT | 解决 Antigravity 长任务黑盒思考、看不到进度 |
| design-flow | Agent Skill + 本地 UX 画布和原型页 | 先画出屏幕、分支和错误路径，批准后才写代码 | ★14，新建 | MIT | 先对齐交互再开工，减少返工 |
| aihubbar | 原生 macOS 14+ Swift 6/SwiftUI 菜单栏，Windows/Linux 的 Tauri 2 仍在准备 | 多服务额度与实时会话、按项目发起命令并对比结果 | ★0，但有公证的 Mac 安装包和完整文档 | MIT | 要在 Mac 菜单栏同时看多家 AI 服务并顺手开工 |
| wa-mcp | Go（whatsmeow）本地桥 + Python MCP 服务端/SDK，存储默认加密 | 搜索 WhatsApp 聊天、转写语音、读截图；发送默认关闭 | ★5，2026-11-23 建仓；组织名需自行评估 | MIT | 要把本机 WhatsApp 只读（或受控发送）接进 Agent |
| usage-wizard | 小型 Swift 菜单栏，只读 ~/.claude/projects 日志 | 显示上下文和缓存窗口，两步交接把结论写入 .handoffs/ | ★0，仅 macOS / Claude Code，非官方 | MIT | 专门解决 Claude Code 对话变贵和该换新会话的时机 |
| mirage | Python/TypeScript/Rust 虚拟终端：统一 VFS + 按需把计算路由到本机或沙箱 | 用 Agent 熟悉的 shell 语义访问多服务，并用 profile/策略做权限裁剪 | ★3840，0.1.0 正式发布，仍标 experimental | Apache-2.0 | 要在应用或边缘里嵌入可策略控制的终端，而不默认起一台完整沙箱 |
| shirudo | C + eBPF，签名 upatch，TPM 测量；OpenAI 与 Cisco 联合开源 | Agent 起草热补丁，人批准后在不停机的 Linux 服务上挡住漏洞路径 | ★1737，pre-release，需定制内核和 TPM | BSD-2-Clause | 漏洞已公开、正式补丁未上时的虚拟补丁，不能替代真正的补丁 |
| agent-memory | 本机 Bun/TypeScript MCP：混合检索、知识图谱、代码图谱和 Web UI | 跨 Claude Code/Cursor 的本机记忆和会话交接 | 2026-11-24 建仓，★0；延迟和内存为自报 | MIT | 只要本机共享记忆、不要上图数据库或独立服务 |
| ai-werk-skills | 23 个 Markdown Agent Skills + 仓库内带 TTL 的大脑 | 把编码 Agent 编成五阶段软件交付线 | 2026-11-20 建仓，★0，2026-11-24 宣布开源 | Apache-2.0 | 已有编码宿主、想用纯技能而不是再上一套控制台 |
| freehand | Python 极简 harness：约 200 字运行描述 + 单个 bash 工具 + 模型自管上下文 | 让前沿模型自行决定策略、超时和记忆；终端、网页、桌面界面 | ★11,819，Alpha，无沙箱；基准为自报 | MIT | 用前沿模型、想要少预设的编码 harness |
| nanolize | Python 重写框架 + 功能图 + 冻结行为检查，插件/MCP | 让编码 Agent 把整库重写成更小的 nano 版本，保留选定功能 | ★1,264；23 库 1,318 项检查全过为自报 | Apache-2.0 | 给臃肿仓库瘦身，降低 Agent 读写代码的 token |
| geminidock | Python + Swift 辅助功能 API，stdio MCP | 把 macOS Gemini 应用变成后台 CLI/MCP 子 Agent | ★777，仅 Apple Silicon + macOS 15+ | MIT | 让 Codex、Claude Code、Cursor 调用 Gemini 订阅 |
| habit | Python CLI，轨迹审计 → 封存孪生沙箱 → 五段验证器 | 把生产轨迹和人工纠正变成可训练的离线环境，对接 TRL/Harbor | ★1，2026-12-14 建仓；效果为自报 | Apache-2.0 | 想用生产日志训练更便宜的小模型 Agent |
| sakana-code | Rust 核心 + CLI，控制循环、工具、中间件、界面可插件替换，支持 Wasm 插件 | 围绕 Fugu Max v2 调优的可扩展编码 Agent，可写代码、整理文档报告 | ★148，官方标注实验性；基准为官方自报 | Apache-2.0 | 想要可深度定制、默认搭配 Sakana Fugu 的编码 Agent |
| rattle | 类 Rust 依赖类型语言 + AnTT 证明助手 + x86/Linux 形式化模型，Bazel 构建，附 Agent Skill | 用 requires/ensures 契约证明程序正确性，一直覆盖到 x86 Linux 可执行文件字节 | ★9.0k，研究预览，不维护；性能为自报 | Apache-2.0 | 研究 AI 写代码后的形式化验证 |
| openfactory | 零依赖 JavaScript CLI，把九行软件工厂标准写成仓库内文件 | 一条消息配置发现、构建、独立审查和交付，高风险决定留给人 | ★37（2026-12-25），MIT，测量为自报 | MIT | 给现有编码 Agent 补一套可审计的交付约定 |

| shared-agent-memory | Node + SQLite 向量库 + Ollama 嵌入 + gitleaks + MCP | 收集 Claude Code、Codex、Gemini CLI 的记忆文件并跨工具搜索 | ★2（2026-12-26），MIT | MIT | 多个编码 Agent 之间共享已有记忆文件 |
| token-defrag | Go 本地代理，工具输出压缩和旧轮次摘要 | 减少 Claude Code / OpenCode 重复发送的上下文 | ★25（2026-12-26），MIT；46.5% 为合成基准自报 | MIT | 长会话里想少付重复上下文费用 |

| spark-ace-harness | JavaScript 端侧 harness，声明式技能 + 落盘校验 + 本地脱敏 | 让约 1.7B 本地模型完成办公文件任务 | ★195（2026-12-27）；办公可用率等为自报 | Apache-2.0 | 笔记本上离线跑小模型办公 Agent |

### 分析
2026-11-30 每日精选补入 ratchet、popcorn、herd-sdlc、stepfork、mcp-shelf 和 tagteam。Ratchet 是当天最受关注的项目：它把技能和 AGENTS.md 写成确定性 hook，执行时不调用模型，也明确默认 fail-open。Popcorn 和 Herd 都在 Claude Code 里强化流程，前者管 YAML 阶段和批准，后者管红灯先行与收工证据（基准为自报）。Stepfork 补上了库内几乎没有的「录制并导出 pytest」层。MCP Shelf 是共享 MCP 目录的网关，和 OpenMoat / Panel 的安全闸门不是同一件事。tagteam 对准额度用尽后的可验证交接。

2026-11-27 补入 pax、sessionly 和 swarmy。Pax 是 Pydantic 官方终端编码 Agent，连 Agent 本身都可以换成插件，默认无沙箱无审批，基准数字为官方自报单次运行。sessionly 和 swarmy 都观测本机编码 Agent，但一个是花费与行存活的总账，一个是只读的实时仪表盘，可以一起用，谁也代替不了调度器。

这一类可以按作用分成五层：方法论和技能层（superpowers、pstack、elephant-goldfish-model、unslop、stageshow、agents-md）；理解和审计层（understand-anything、security-audit-skill、stroq、landmine）；安全和成本层（openmoat、tokeneconomizer、agav、playbasis-agent-hub）；运行时和自治层（borg、oar-kanso、agent-autoloop、dsh-superagent-prototype、octopus-si-os、exact，以及后来补入的 kwwk、minimax-code、optiq-code）；生态和目录层（Grok Bot 相关项目、xai-plugin-marketplace）。

结论 1：技能（SKILL.md）已经成为研发效率工具的主流载体。星标最高的几个（superpowers 31.5 万、understand-anything 9.2 万、security-audit-skill 6.8 万）都是技能或插件，而且同时适配多种 harness，技能本身几乎不绑定具体 Agent。

结论 2：多个项目不约而同用「换一个干净的上下文去复核」来提高质量：elephant-goldfish-model 用无记忆评审，security-audit-skill 用新上下文证伪，pstack 强调验证。这是目前对抗 Agent 自我确认偏差最有效的套路。

结论 3：安全和成本工具大多还很早期（openmoat、landmine、borg 都不到 20 星），但定位清晰。tokeneconomizer 有大厂论文背书，是成本优化里唯一有系统评测的；安全方面，openmoat（事前拦截）、stroq（事后审计）和 security-audit-skill（代码审计）可以组合使用。本窗口补入的 sem 是少见的高星、非技能型底座，给 Agent 提供实体级 diff 和影响分析；anabasis 则把「换干净上下文验收」用到了自动改进 harness 上，仍偏研究。2026-11-14 补入的 aws-emulator 是迄今最大的「Agent 写全部代码、人只写规格和校验」工业样本，可与 anabasis、octopus-si-os 的研究路线对照。评论里后来又出现三类可运行的 harness：minimax-code 是厂商维护的跨平台开源 CLI，体量最大；kwwk 是少见的纯 Swift 方案，适合要嵌进 macOS 应用的人；optiq-code 针对本机小模型的失败模式，但还没有公开源码，榜分数也是作者自报。

2026-11-15 补入的审查与知识类工具：open-code-review（阿里，5.1 万星）用「确定性流水线 + Agent」解决漏文件和行号漂移，是库内第一个可直接进 CI 的成熟 PR 审查 CLI，改变了审查/审计层「多为早期小项目」的格局；modern-web-guidance 由四大浏览器厂商维护，并带有「有无技能」对照评测，是领域知识型技能里证据最充分的；stack-diagram 与 archify 同属架构可视化，但更轻、更偏出图。

2026-11-16 补入 refactoring-ui-skill：和 modern-web-guidance 一样属于「领域知识技能」，但管的是视觉设计而不是 API 写法；它只做约束和诊断，不负责生成，正好可以串在 UI 生成工具之后做验收。

2026-11-17 补入三项：nvidia-skillevaluator 给技能生态补上「技能本身好不好、有没有真的提升 Agent」的评测门禁；vercel-eve 是从约定目录从零定义可部署 Agent 的框架，和编排现成 CLI 的平台不同；stitch-skills 把 Google Stitch 设计流程技能化，但依赖 Stitch MCP，且查询时代码已约三个月未更新。

2026-11-18 补录把「让 Agent 写得像样、改得不坏、流程可再跑」三条路写清楚了：BeautifulRust 管 Rust 惯用法，rust-anything 管对照旧行为的迁移验收，Swamp 把重复 Skill 编成工作流。Diffity 补上本机审 Agent 代码的桌面工具。Craft Anything 星标很高但仍是 early alpha，且只适用于有权研究的软件。Genex 则把构建和试玩收成跨引擎的游戏开发闭环。

2026-11-19 补入两项：nvidia-skillspector 把技能安全扫描做成可进 CI 的高星官方工具，和 nvidia-skillevaluator 分工明确——一个问能不能装，一个问装了有没有变好；研究报告中的漏洞比例为自报。papilot 把学术写作的人机界面从 .tex 差异改到排版后的 PDF，和 catalex 同类，但跨平台并在文档中支持 Overleaf 同步。

2026-11-20 补入 onlook 和 agent-thinking-meter。Onlook 把「在渲染结果上圈选、交给已有 Agent 改源码」做成设计师向的本地画布（对象是正在跑的 Web 应用，而不是 papilot 的 PDF），官方包目前只有 macOS。agent-thinking-meter 则补上一块库内没有的观测：不看代码或技能，只量本机日志里工具调用前还是否在推理。

2026-11-21 补入 seo-skills 和 geo-sleuth，都继续印证「技能是研发效率工具的主流载体」，但一个走向可合并的 SEO/GEO 改动（部分 MCP 连到作者的付费产品），一个是少见的、用脚本排序、模型只做裁决的照片地理定位技能，案例误差为项目自述。

2026-11-22 每日精选补入 clickhouse-loom 和 tracer-opensre。Loom 是数据库厂商做的自托管记忆和代码索引 MCP，官方费用与定位数字为自报，和 TokenEconomizer（省当前仓库 token）及 Omnigraph（图结构共享状态）互补。OpenSRE 补上库内此前缺少的 CI/CD 可靠性 Agent，星标已过万，但仍是 Public Alpha，交互式 shell 要登录，遥测默认开启。

2026-11-23 每日精选补入 agentest：用 165 条离线规则审计轨迹，专门抓「Agent 说做完了但记录对不上」，和 TraceTrial-Bench（任务完成 + harness 可靠性）、Agent Initiative Benchmark（该不该开口）互补。星标还很少，演示数字来自自带样例。

2026-11-23 每周书签补入四项：open-artifact 和 design-flow 都把「先在本机画布上改再继续」做成技能，前者覆盖八种成品类型，后者专管 UX 流程批准；agy-milestone-progress 给 Antigravity 长任务补上可见的里程碑和刹车；sign-in-with-chatgpt-devkit 是少见的官方身份/额度套件，但许可证为非商业，商用不能直接拿来就用。
2026-11-24 每日精选补入三项偏本机观测和连接的工具：AI Hub Bar 是覆盖多家服务额度和会话的原生 Mac 菜单栏应用，完成度明显高于 0 星这个数字；Usage Wizard 更窄，只解决 Claude Code 的上下文体积、缓存窗口和交接；WA MCP 补上库内此前缺少的 WhatsApp 本地 MCP，默认加密且默认不发送，但发布组织名需要使用者自己判断。

2026-11-25 每日精选补入 mirage、shirudo、agent-memory 和 ai-werk-skills。Mirage 给出一种新的本机/嵌入式终端抽象：统一 VFS 加按需路由计算，和再起一台沙箱不是同一条路，官方内存和数据源数字为自报，版本仍标 experimental。Shirudo 是 OpenAI 与 Cisco 的 eBPF 热补丁平台，库内此前没有同类，但 pre-release，生产还要定制内核和 TPM。agent-memory 是当天新建的本机 MCP 记忆层，和 clickhouse-loom、omnigraph、tokeneconomizer 对照更轻、完全本机，星标为 0，性能数字为自报。AI Werk Skills 把软件工厂写成 23 个可移植 Markdown 技能加带 TTL 的大脑，和 mastra-factory / tencent-loopforge 的运行时工厂不同，也还没有外部验证。

2026-12-15 每日精选补入 freehand、nanolize、geminidock 和 habit。Freehand 是微软的极简 harness，主张把决策留给前沿模型，和比较 harness 的 frontier-harness-eval 互补，但没有沙箱。nanolize 是 NVIDIA 的整库重写瘦身工具，和 nonhuman 这类约束输出习惯的技能不同，它直接减少代码量。GeminiDock 通过 macOS 辅助功能 API 把 Gemini 桌面应用变成子 Agent，和走接口的 magpie 路线不同，但依赖应用界面。Habit 把生产轨迹变成训练沙箱，和用于回归测试的 stepfork 用途不同。以上项目的基准和效果数字均为自报。

2026-12-16 每日精选补入 sakana-code。Sakana Code 是 Sakana AI 开源的编码 Agent，和极简的 freehand 相反，它把 harness 各层都做成可替换插件，并与自家编排模型 Fugu Max v2 一起调优；官方自报同一模型下平均分略高于 Codex，尚未独立复现。

2026-12-19 每日精选补入 rattle。它和库内 left-to-solve、pequalnp 都涉及形式化证明，但后两者让 Agent 在 Lean 中证明数学命题，Rattle 则是一门让程序本身带上机器可检查证明的语言，目标是在 AI 写大部分代码时提供正确性保证。它仍是研究预览，有已知漏洞，只支持 x86-64 Linux。
## Phone/Computer Use

范围：agent-eng/phone-computer-use

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| mika | 安卓无障碍服务加隐藏虚拟屏，在手机本机运行 | 操作任意 App，不需要 Root 或电脑 | ★7.9k | Apache-2.0 | 个人安卓自动化 |
| phongent | Mika 的分支，加 iOS 主控和局域网群控 | 多台手机分派任务 | ★356 | Apache-2.0 | 手机群控和批量操作 |
| pinky | Go 桌面应用（GPU 自绘），go-ios 加安卓 helper，MCP | 任意 Agent 操控 iPhone 或安卓，付款前停下等人确认，带录屏 | ★1.5k | Apache-2.0 | 需要安全护栏的 Phone Use |
| poki | iPhone 端 UI Automation 加 Mac 端 MCP | 在 Mac 上让 Agent 操作真实 iPhone，0.4.0 起支持后台任务 | ★1.4k（2026-11-15） | AGPL-3.0 | iOS 自动化 |
| opencode-browse | Chromium 扩展加 MCP，用 Playwright | 接管已登录的标签页，登录和付款交还给人 | ★427 | MIT | 在真实浏览器会话里跑 Agent |
| webbrain | Chrome/Firefox/Edge 侧边栏扩展，无障碍树 + 可选视觉坐标，可接本地或云端模型 | 问答当前页面，或点击、填表并跑多步工作流；也可经 MCP 把任务交给它 | ★1787，2026-04 建仓，当天 Show HN 强调本地 LLM；GPL | GPL-3.0-or-later | 要在自己正在看的浏览器里用 Agent，并尽量接本地模型 |
| pointer | Chrome 扩展加本地 bridge，MCP 和 hook | 点选元素，把结构、样式和截图交给 Agent | ★1，刚发布 | MIT | 前端改 UI 时精确指代 |
| redraft | Chrome 扩展加本地 Claude Code bridge | 多 Agent 现场改网页版式 | ★5 | MIT | 网页设计探索 |
| windows-terminal | QEMU 加终端图形协议，MCP 提供 9 个工具 | 隔离的真实 Windows 11 虚拟机 | ★5 | MIT | 安全地做 Windows Computer Use |
| image-context-manager | Python（Pillow）加技能 | 截图裁剪压缩、记录发现、按需召回 | ★3 | MIT | 降低 Computer Use 的上下文成本 |
| aura-autopilot | Python Agent 加 UE5、Unity、Godot、Roblox 插件 | 在游戏引擎里自动试玩和测试 | ★831 | Apache-2.0 | 游戏 QA |
| poinky | Swift，常驻 Mac 刘海区 | 看屏幕、语音回答、画示意图 | ★9 | MIT | 桌面伴随式助手 |
| hermes-voice | Home Assistant 集成加刷机的 Echo | 旧 Echo 变成 Agent 的语音入口 | ★627 | MIT | 智能家居语音 |
| moli | Rust 自研无头浏览器（V8），CDP/WebDriver 三协议 | 低内存网页抓取、语义树导出和自动化 | ★23.5k；自报成功率 80.7% | Apache-2.0/MIT | Agent 批量抓取和浏览器自动化后端 |
| smitline | 自托管 MCP 服务，OpenAI 实时语音加 Twilio/SignalWire | 代用户打电话、进 Zoom/Teams/Meet 开会并回报 | ★109，较新 | Apache-2.0 | 预约、询价、代参会做记录 |
| tencent-browserskill | Rust bsk CLI/守护进程 + MV3 扩展，WebSocket 加 CDP，独立可见 Agent Window | 在已登录的 Chrome/Edge 里读写页面、导出表格、网站调试，人可随时接管 | ★10.4k | MIT | 任意 Shell 型 Agent 处理需要登录态的网页任务 |
| xphoneuse | Rust 桌面应用：安卓 scrcpy、iPhone CoreDevice 隧道，内嵌 MCP | 免 Xcode 操控 iPhone/安卓，宏、定位模拟、文件管理 | ★4，评论区发现 | MIT | 跨 Windows/macOS/Linux 的真机 Phone Use |
| n8n-nod | TypeScript + Electron，本机容器里的 Linux 工作区与 Chromium，PostgreSQL + Vault | 在真实网站跑差事，行动先审批，密钥不进模型 | ★2347，n8n 官方，research preview；评测数字自报 | Apache-2.0 | 本机个人 Computer Use 助手 |
| coucou | Mac 灵动岛 + iPhone 锁屏伴侣，监视并批准编程 Agent | 在最容易看到的系统位置批准操作 | ★7309 | MIT | Apple 用户盯着后台 Agent |
| replit-amuse | TypeScript 本机 Web 个人助手，Chromium 实时浏览器 + PostgreSQL，Apache-2.0 | 可旁观/接管的浏览器，发送和付款前审批卡，记忆为工作区文件 | ★131，2026-11-19 开源；只需 OpenAI 密钥 | Apache-2.0 | 要在自己电脑上跑带审批的个人助手，并能看着它浏览 |
| obscura | Rust 无头浏览器，V8 + CDP，可截图和导出 PDF | 给 Agent 或自动化一个更轻的浏览器 | ★3.6 万；并非完整 Chromium 替代 | Apache-2.0 | 要轻量无头浏览；不是反爬教程 |
| openrocode | Python + MuJoCo，把机械臂做成三维 Computer Use；模型只看像素和厘米 | 点选或写短程序，套件负责几何、护栏、急停和留痕 | ★2，alpha；公开演示以仿真为主 | Apache-2.0 | 在仿真里试验「模型开车/开臂」的套件 |
| iauth | GPL-3.0，Objective-C++ 编写的独立 rootless `.deb` 扩展包（dev.idroid.ext.appleauth），与 iDroid 主仓库完全解耦，面向 arm64 Android 上的 iDroid（iOS 27.2.1）环境。 | 开源（GPL-3.0）iDroid 独立无根 Sileo 插件，让运行于 arm64 Android 上的 iDroid 无需连接 Mac 即可直接在端侧登录 Apple 账户（含 2FA）、iCloud 并浏览下载安装 App Store 兼容应用。 | ★39 | GPL-3.0 | 支持在设置中直接登录 Apple 账户与 iCloud（含双因素认证 2FA）并可干净登出而不卡死… |
| buadive | Rust 多 crate 架构，支持 Windows、macOS、Linux；包含本地语音识别、流式意图处理、任务执行和授权模块。MIT。 | Rust 编写的跨平台语音电脑操控 Agent，用户说话过程中就开始执行，并可随时口头修改任务。 | ★1451（2027-01-01） | MIT | 语音或文字控制桌面应用；执行中打断、改口或追加指令 |
| hypa | 复用编码 Agent harness，增加 5 个机器人工具；源码、模型和许可证未查到。 | 腾讯混元的机器人 Agent 方案，复用编码 Agent 框架并加工具，让数字 Agent 控制物理机器人。 | 预览可用；light | 未查到 | 完成模拟及机器人操作任务；让编码 Agent 批量生成仿真环境 |
| skyfall | Swift 菜单栏应用；LiteRT-LM 和 Apple Core AI 在神经网络引擎上运行 Gemma 4 E2B。MIT。 | 本地优先的 macOS 电脑操控 Agent，使用 Gemma 和 Apple Core AI 在设备上理解屏幕并提出操作。 | ★3443（2027-01-01） | MIT | 本地语音和文字控制 Mac；审查待执行动作 |
| skyphone | Rust CLI、桌面应用和 Android 应用 v0.3.5。MIT。 | 用 Rust 编写的第三方工具，把 ChatGPT Skydive 接到 Android 手机，通过语音或文字操控手机。 | ★1396（2027-01-01） | MIT | 语音控制 Android 真机或模拟器；截图、点击、滑动和打开应用 |
| miniskydive | Python、Android 客户端，支持 MCP/Skill；接入 OpenAI Realtime 或 Gemini Live WebSocket。Apache-2.0。 | 南京大学 MiG 开源的全双工语音电脑操控 Agent，用户还没说完就可以开始操作。 | ★1856（2027-01-01） | Apache-2.0 | 全双工语音控制电脑；支持 macOS，Windows、Linux 和 Android 为预览版 |
| phone-harness | Python、Agent Skill、adb、iPhone 镜像；另有 OpenClaw 集成和托管云手机。MIT。 | 让 Claude Code、Codex 等 Agent 操作真实 iPhone 和 Android 手机的工具。 | ★8002（2027-01-01） | MIT | 控制 iPhone 和 Android；读取屏幕并执行触控操作 |
| skydivelight | Python；支持 Windows 和 macOS，以及 DeepSeek 和 Qwen4 等模型。Apache-2.0。 | 开源全双工电脑操控 Agent 框架，推理过程中持续接收音频和视频。 | ★301（2027-01-01） | Apache-2.0 | 实时音视频输入；持续观察屏幕 |
| larrywg-freedive | Kotlin、Android 12+。MIT。 | Android 开源手机助手，可用语音或文字让它操作其他应用，并逐步显示执行过程。 | ★426（2027-01-01） | MIT | 语音和文字操控手机应用；查看每一步 |
| benson | C#，支持 macOS、Windows 和 Linux。MIT。 | 开源桌面语音助手，查看屏幕后通过点击和输入完成用户交代的任务。 | ★435（2027-01-01） | MIT | 语音控制电脑；屏幕理解 |
| flashcua | Python 和 Rust 网络组件。Apache-2.0。 | 使用开源视觉语言模型实时操作电脑的项目，强调从截屏到执行点击的低延迟。 | ★847（2027-01-01） | Apache-2.0 | 文字和语音指令；实时桌面操作 |

| karpo-browser | TypeScript 库/CLI/MCP，Chrome CDP；System 1 决策模型 + System 2 规划模型 | 把点击/输入交给一次前向的决策模型，大模型只做规划、阅读和收尾 | 当天开源，★0；Browserbase 分数为自报 | Apache-2.0 | 要降低浏览器逐步操作的模型成本，并接到 Claude Code/Codex |
| pocket-dev | Node 22 CLI，手机浏览器连本机；ISC | 在手机上继续本机 Claude Code/Codex 终端、聊天、Git 和文件 | ★1；电脑需开机且默认同一 Wi-Fi | ISC | 人在外面盯或接着改本机编程 Agent，而不是控制手机 |
| phil | Python + ADB/uiautomator2，OpenAI 兼容接口 | 电脑用自然语言逐步操作已调试的安卓真机 | 当天开源，★0；有 pytest | MIT | 要从电脑控制安卓，并能换任意兼容 API 的模型 |
| nosis | Python 运行时：Core / Runtime / Bridge，TUI、GUI 与飞书共用协议 | 分档权限、沙箱 Shell、可确认的桌面操控，会话存 JSONL | ★65，当天无作者原帖 | MIT | 要可换前端、可接飞书的本机个人 Agent 运行时 |
| easi-run | 自托管真实 Chrome：Rust 控制器 + 自研合成器，MCP/REST | 隔离会话、人工接管登录/验证码，会话 ID 可交还给下一个 Agent | ★125，评论区发现；AGPL | AGPL-3.0 | 要在自己的 Linux 服务器上给 Agent 真 Chrome，而不是无头仿真引擎 |
| skydive | 闭源，ChatGPT macOS 桌面应用，GPT-6 系列，实时屏幕视频 + 语音 | 语音或文字高速操控 Mac 应用，屏幕叠加标注 | 产品发布；速度倍数为官方自报 | 闭源 | 订阅 Pro / Business Premium、想用语音高速操作电脑 |
| freefall | Python + ScreenCaptureKit，规划模型 + 快速决策模型 + 安全闸，MCP | 开源语音加屏幕 Agent，边说边做，可换任意模型 | ★4，2026-12-15（UTC）建仓，早期 | MIT | 想要开源、可换模型的 Skydive 类工具 |
| opendive | Python，Apple Silicon 本机运行，自训练 Earlybird 29M 流式语音 + Kinglet（23M 时机 + 2B 动作） | 全本地语音操控 Mac，边说边做，不可逆操作先询问 | ★33，研究预览；Kinglet 权重尚未公开；87% 为自报 | MIT | 想在 Mac 上全本地运行语音电脑操控 |
| deskdive | Rust 单文件约 16 MB，任意模型，可选本地 GPU 小模型，stdio MCP | 语音或文字操控 Linux/Windows/macOS，破坏性操作需本地确认 | ★1191，v0.2.0；延迟为自报 | MIT OR Apache-2.0 | 想要跨平台、可换模型、护栏在本地的 Skydive 替代 |
| icode-dive | Electron 界面 + Go sidecar，Qwen-Omni-Realtime 或 Gemini Live 实时会话 | 语音操控桌面，同一循环调用多种编码 Agent，目标旁确认和回放 | ★508，v0.3.0 | Apache-2.0 | 想用一个语音循环同时操作桌面和编码 Agent |
| stardive | Swift，iPhone 本机运行，Soniox 流式识别 + OpenRouter 视觉模型 + iCTRL runner | 语音操作 iPhone 应用，边说边做，风险操作三秒倒计时可取消 | ★112，2026-12-16 建仓；实验性，需自行签名 | Apache-2.0 | 研究手机本机运行的语音 Agent |
| localdive | Python，本地决策模型 + Deixis 定位 + Moonshine 听写，MCP 与 Hermes 插件 | 全本地语音操控 Mac/Windows/Linux，Do 和 Show me 两种模式 | ★316 | Apache-2.0 | 想要全本地、跨平台的 Skydive 替代 |

| blood-browser | Blood 从零实现的无头浏览器，CLI / CDP / WebDriver / MCP | 低内存抓取、截图和 Agent 浏览，不含 Chromium | ★2119（2026-12-27）；速度内存为自报 | MIT | Agent 抓取和轻量浏览器自动化 |
| bloodwright | Blood 驱动 + Node 执行 Playwright 风格测试，支持三种浏览器引擎 | 部分兼容 Playwright 的测试运行器和 Agent 浏览器协议 | ★21（2026-12-27），Alpha；速度为自报 | Apache-2.0 | 想用更轻的运行器跑浏览器测试或给 Agent 操作页面 |

### 分析

按控制对象分：手机（mika、phongent、pinky、poki）、浏览器（opencode-browse、pointer、redraft）、桌面或虚拟机（windows-terminal、poinky、image-context-manager）、垂直领域（aura-autopilot 控制游戏引擎，hermes-voice 控制语音设备）。

结论 1：手机方向分成两条路。mika 走「手机本机运行」，免 Root、免电脑，星标最高；pinky 和 poki 走「电脑控制手机」加 MCP，方便接入现有编程 Agent。其中 pinky 的安全设计（付款前停下等确认、录屏、网关强制执行规则）在同类中最完整。

结论 2：浏览器方向的共识是「复用用户已登录的真实会话」，同时把登录、付款这类敏感步骤交还给人（opencode-browse）。tencent-browserskill（腾讯，1 万星）把这条路做得最完整：独立可见 Agent 窗口、共享控制、本地配对认证，并与具体 Agent 解耦。pointer、redraft 这类小工具解决的是指代精度和可视化编辑，属于前端开发的辅助，不是通用浏览器 Agent。

结论 3：隔离和上下文成本是 Computer Use 的两大短板，库里已有针对性的工具：windows-terminal 用 QEMU 做隔离，image-context-manager 压缩截图。这两个都很早期（个位数星标），但方向值得跟进。

2026-11-16：poki 发布 0.4.0 Beta（后台任务、不抢前台），星标升到约 1.4 千；其发布帖评论区由作者自荐的 xphoneuse 走同一条「电脑控制真机 + MCP」路线，三系统通用、iPhone 免 Xcode 且工具更全，但极早期，安全护栏未见说明，选型上仍是 pinky（护栏）和 poki（iOS 成熟度）优先。

2026-11-17 补入 n8n-nod：n8n 官方的本机个人助手，自带沙箱电脑、浏览器、审批和 Vault，产品完整度高于大多数「给别的 Agent 当浏览器后端」的库；评测数字为自报，状态仍是 research preview。

2026-11-18 补录 coucou 和 obscura。前者是 Apple 设备上的批准/监视层，不管完整的手机屏幕接管；后者是给 Agent 用的轻量无头浏览引擎，不能把它理解成反爬教程，也不是 Chromium 的完整替代。

2026-11-19 补入 openrocode：把 Computer Use 的指屏幕、护栏和全程留痕搬到仿真机械臂上，是库内第一个这类机器人套件。它仍是 alpha，未查到完整真机适配说明，和浏览器/桌面操控工具不互相替代。

2026-11-21 补入三条不同方向：karpo-browser 把逐步网页动作交给决策模型，和 opencode-browse / tencent-browserskill 的「通用大模型直接点选」不同，基准为自报；pocket-dev 让人用手机接着指挥本机编码 Agent，和 coucou 同属监视/接续层，但提供终端和 Git；phil 是轻量的电脑控安卓实现，护栏完整度仍不如 pinky。

2026-11-22 每日精选补入 replit-amuse：Replit 开源的本机个人助手，核心是可旁观的实时浏览器和发送/付款审批卡，默认只接 OpenAI、不做 MCP。和 n8n-nod、Linger 同属本机助手，但产品范围更窄、安全边界写得更具体；没有公开托管演示。

2026-11-23 每日精选补入 nosis：可换前端的本机个人 Agent 运行时，桌面控制和分档权限写得很细，并一等接入飞书。和 replit-amuse、n8n-nod 同属本机助手，但更像运行时而不是成品助手；当天没有作者原帖，星标也更少。

2026-11-30 每日精选补入 webbrain：已有一定星标的浏览器侧边栏 Agent，当天因 Show HN 和本地 LLM 支持被集中讨论。它和 opencode-browse、tencent-browserskill 不同，后两者是让编程 Agent 操控已登录浏览器；WebBrain 本身就是扩展里的 Agent。许可证是 GPL-3.0-or-later。

2026-11-25 每日精选补入评论区发现的 easi-run：自托管真实 Chrome 会话，强调人工接管和会话交接，和 tencent-browserskill（本机已登录浏览器）、moli / obscura（自研无头引擎）不互相替代；许可证是 AGPL-3.0。

2026-12-15 每日精选补入 skydive 和 freefall。Skydive 是 OpenAI 的闭源高速电脑操控产品，主打实时屏幕视频加语音；Freefall 是在 Skydive 发布帖评论区出现的开源 macOS 对应实现，可换任意模型，默认 Dry-run。两者把这一类从浏览器和手机扩展到「语音实时驱动的桌面操控」，此前桌面方向只有 windows-terminal、poinky 和 nosis。

2026-12-17 每日精选补入 opendive、deskdive、icode-dive、stardive 和 localdive，Skydive 的开源替代明显增多。OpenDive 和 localdive 主打全本地：OpenDive 用自训练小模型但只支持 Mac 且 Kinglet 权重尚未公开，localdive 用公开小模型并跨三个平台。DeskDive 是 Rust 单文件、跨平台、可换任意模型，破坏性操作的确认放在本地界面。iCode Dive 只用实时语音模型，并把多种编码 Agent 纳入同一语音循环。Stardive 把「边说边做」搬到 iPhone 本机，和由电脑或外部 Agent 驱动手机的 poki、xphoneuse 不同，但安装门槛高。
## Agent 军团管理

范围：agent-eng/agent-fleet

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| mingle | 本机桌面应用/CLI，把已有编码 Agent 接到聊天软件和 GitHub | 多应用一份记忆，无云端中转，数据留在本机 | ★204，早期；飞书已在真实租户验证 | MIT | 把 Claude Code/Codex 请进现有飞书或微信群 |
| left-to-solve | Lean 4 命题库 + 本机 Agent 领题协议 + 检查器，站点与工具同仓 | 开放数学题由 Lean 判定是否算数，不靠人工改卷 | ★117，fork/issue 很多；许可证未查到；官网数字会变 | 未查到许可证 | 把自己的编码 Agent 指向可检查的开放数学题 |
| icons8-hub | 自托管 Python 调度器，浏览器/Telegram 入口，执行器占独立 worktree | 把一个目标拆到多路 Claude Code 或 Codex，只把决定送回来 | ★62，2026-11-19 建仓，实验性，无逐步确认 | Apache-2.0 | 要在自己的机器上并行推进一个大目标 |
| forgebraid | Rust + iced 桌面应用和 fbraid CLI，本机 SQLite；管理仓库树和 Agent 数据 | 查看各仓库的 git/远程/会话/记忆，移动或重命名前给出可回滚计划 | ★0，2026-11-29 首发；macOS/Windows 进程检测为部分 | MIT | 本机仓库很多，搬家时不想拆掉 Claude Code/Codex/Antigravity 的数据 |
| andon | Go + Docker cell + 文件看板，镜像预装 Claude Code、Codex 和 herdr | 单人软件工厂：领 issue、独立审查、门禁合并，安灯只在必须叫人时亮 | ★222，v0.0.x，作者声明不稳定、暂不接受 PR | Apache-2.0 | 一个人要把本机 Agent 收成可离开座位的流水线 |
| cospan | JavaScript 插件，跨 Antigravity / Codex / Claude Code / DeepSeek Harness 的异步委托协议 | 按「模型 × 宿主」在后台派活，宿主不阻塞自己的上下文 | ★78，2026-11-15 建仓；无独立预览页 | MIT | 要让一个已在跑的宿主去调用另一个宿主 |
| ccc | 本机 Python 值班台，FSL-1.1-MIT，缺陷进 WatchTower 队列后再交给编码 Agent | 监控和客户报障由 Agent 修，只有真正要拍板的问题发到手机或邮箱 | ★221；On-call 为预览；评论区发现 | FSL-1.1-MIT（两年后转 MIT） | 已经有真实用户、想让编码 Agent 为产品值班 |
| pequalnp | Lean 4 钉死工具链 + 网站任务台，Agent 军团分解命题并由检查器判定 | 只把通过检查的证明记为 checked，外部 Agent 可领题提交 | ★261，2026-11-22 建仓；不声称 P vs NP 已解决 | Apache-2.0 | 要公开、可审计地用 Agent 做形式化数学 |
| t3-code | TS 单仓：本地服务器、Web、Electron 加移动端遥控 | 统一操控本机多种编程 Agent | ★5.4 万 | MIT | 多 Agent 编程控制台 |
| coincide | T3 Code 的原生 macOS 移植（AppKit、SwiftUI 加 Rust） | 并排运行、中途换 Agent | ★14 | MIT | 追求原生性能的 Mac 用户 |
| tastecode | Electron（TS、Swift）加本地编排服务 | 面向创意网页、3D 和动效的多 Agent 工作台 | ★513 | Apache-2.0 | 创意前端 |
| openmausbot | Electron 加本地 harness，提供云桌面、本地 VM、本机三种环境 | 开源版 Grok Bot，带可给 bot 用的虚拟机 | ★2 万 | Apache-2.0 | 自托管个人 Bot |
| open-duet-anil-matcha | Python 后端加 TS 前端，Docker 自托管 | 负责人分派任务，带记忆和审批（现名 Suparagent） | ★7k，2023 年起 | Apache-2.0 | 团队多 Agent |
| openduet-copilotkit | 构建在 CopilotKit OpenBot 上 | Agent 主动推进，人可以随时插手 | ★2k | MIT | 个人事务助理 |
| rerun | TS 单仓加 Supabase，Foreman 编排 | 自动组建团队，可沿用 ChatGPT 或 Claude 订阅 | ★930 | AGPL-3.0 | 自托管的多 Agent 协作 |
| bot-teams | Next.js 加仓库即 CMS（markdown 定义团队） | 一条提示词安装多 bot 团队模板 | ★26 | MIT | 快速搭建 Bot 团队 |
| hypergrok-trading-desk | 插件包：7 个角色、17 个技能、只读工具 | 交易研究台，含人工审批 | ★467 | MIT | 高风险领域的多角色协作样板 |
| relay | 零依赖 Node CLI，加 MCP 和 hooks | 在不同 Agent 之间交接任务和上下文 | ★2 | MIT | 多种 CLI Agent 混用 |
| the-office-agents | Claude Code 插件，three.js 像素办公室 | 把各 Agent 的会话可视化 | ★1 | MIT | 趣味化观察 |
| recalc | Rust 加 Tauri 的本地电子表格，格子里可跑 Agent，经 MCP 协同 | 多 Agent 共享一张表，用公式和测试格验收 | ★68，早期 beta | Apache-2.0 | 评测、审阅和并排调度多个编程 Agent |
| crommacode | 闭源原生桌面（文档自述 Rust、GPUI），钩子观察 CLI，蜂群走 git worktree | 把工具调用演成游戏，并派工蜂并行干活 | 稳定版 0.2.18（官方清单），源码未公开 | 闭源（公开仓只有文档） | 观察并编排已有的编程 CLI |
| agent-ceo | 闭源 SaaS，人和 Agent 共用组织架构（具体栈未公开） | 按角色协作、升级和共用记忆，宣称带 MCP 工具 | light，页面数字为自报 | 闭源 | 公司里要跑多 Agent 组织，而不是本机编码控制台 |
| herdr | 单 Rust 二进制终端复用器，后台 server 加 socket API | 断线不停工、多机统一面板、标出卡住的 Agent | ★50.6k | Apache-2.0 | 远程长跑多个编程 CLI |
| omnigraph | Rust 图数据库，Lance 存储，Git 式分支合并，Cedar 策略 | 多 Agent 共享记忆的版本控制和混合检索 | ★2k | MIT | 多 Agent 共用知识/记忆，需要审查合并 |
| agent-teams-ai | Electron 桌面应用，MCP 接入多家 CLI | 看板式自治 Agent 团队，互发消息互评审 | ★2.5k | AGPL-3.0 | 本机组建可视化的编码 Agent 团队 |
| antigravity-dynamic-workflows | Antigravity 内置技能生成 Python 编排脚本（parallel/pipeline/phase），子 Agent 返回 JSON Schema 结果 | 审批后运行的确定性多 Agent 工作流，可保存复用，可给每个 Agent 开 worktree | light；2026-11-13 上线，效率数字为 Google 自报 | 闭源（Google AI Pro/Ultra） | 批量审查、逐文件修复、审查-修复-复核循环 |
| plannotator | Bun/TS 单仓：浏览器审阅面板 + 10 余种 Agent 插件/hook + Inbox | 批注计划/HTML/diff 并一键回传 Agent，汇总多 Agent 待决事项 | ★1.1 万，v0.28 | MIT/Apache-2.0 | 人在回路审阅多 Agent 产出 |
| tokay | SwiftUI iOS 应用 + RexKit 协议包 + libghostty-vt 终端 + APNs 通知器 | 手机上回答 Agent、批权限提示、开终端，灵动岛显示进度 | 新建，0 星，未上架 | MIT | 离开电脑时照看 Rex 上的编程 Agent（评论区发现） |
| agentes-chat | Bun/Hono/Drizzle/Postgres 服务端 + React Web + Expo 手机 + Tauri 桌面 | 人和 Agent 同在频道协作，路由器分派，预算、审批、Agent 自带电脑和浏览器 | ★1.5k（一周） | AGPL-3.0 + 商业许可 | 团队级自托管「AI 同事」工作区 |
| clawd-on-desk | Electron 桌宠 + 各 Agent hooks + 手机 PWA | 20 多种编程 Agent 状态可视化，权限气泡审批，Telegram/飞书远程批 | ★6.7k | AGPL-3.0（美术另有版权） | 桌面常驻看「谁在等我」 |
| shoal | Node 24 + node-pty/ConPTY 服务端，Vite 前端，Tauri 2 外壳 | Windows 上并排跑 Claude Code/Codex/agy，待验收卡片，换 Agent 交接卡 | ★14，v0.1.10 | MIT | Windows 单机多 CLI 工作台 |
| hf-agent-manager | 私有 HF Docker Space + /data 存储桶，终端与对话阅读器双视图 | 云端并排运行多种 CLI，会话互相通信，跨设备续看 | ★73 | Apache-2.0 | 云端常驻、多设备照看编程 Agent（评论区发现） |
| agentrun | JS/TS 单仓，npm 一键起 server + runner，包住 Claude Code/Codex/OpenCode/pi | 跨运行自我学习（笔记/技能/工作流）、可恢复执行、审批与花费上限 | ★1.1k；案例数字自报 | Apache-2.0 | 重复性 Agent 任务降本、后台持久运行 |
| layerfs | Rust + FUSE，单 SQLite Store，分块去重，Branch/Commit/Layer | 每次工具调用一个完整可写工作区，自动检查点、分支、合并 | ★2.8k，v1.1.0；基准自测 | MIT | 多 Agent 并行改同一仓库的隔离与回滚 |
| bowl | Go + go-fuse，PostgreSQL 18 元数据 + Pebble/.pack 存储，ConnectRPC | 远程 POSIX 虚拟磁盘，零拷贝 Fork/Diff/三路 Merge，单写者栅栏 | ★52，未发布可用版本 | MIT | 云原生 Agent 沙箱工作区（研究阶段） |
| tencent-loopforge | Go 平台 + Docker 沙箱，编排 10 种编码 CLI；可选 Local 模式 | 可视化 SOP（Agent/脚本/人工门）和 Main Bot 聊天交付，带审批收件箱 | ★3169，腾讯，v0.4.0 前后 | MIT（含第三方声明） | 团队要把 AI 编码做成可重复交付流程 |
| autoswarm | 港多 Agent 协作框架，强调打通上下文，附论文 | 让多个 Agent 共享上下文一起干活 | ★2632，研究型 | MIT | 研究跨 Agent 上下文，而不是现成交付平台 |
| duskbot | 本地机器人团队桌面应用，复用已有模型订阅 | 对标 Grok Bot 的长期机器人体验 | ★327；PolyForm 非商用许可 | 非商用许可 | 想把数据放在自己机器上；商用需另谈 |
| anthropic-building-always-on-agents | 官方架构指南，不是开源成品；五个构件：inbox、timers、memory、permissions、outbox | 用短 run 和持久化队列做出常驻体验，收件箱为真相来源 | 2026-11-13 发布 | 指南，无附带仓库 | 要按官方处方设计常驻 Agent，而不是找现成产品 |
| tmux-island | Swift/SwiftUI macOS 灵动岛，只通过 tmux 读状态和跳窗格 | 多 Agent 状态一览，键盘跳转，岛上点选审批选项 | ★2，2026-11-20 发布；仅 Apple silicon | MIT | 在 macOS 的 tmux 里并行跑多个编码 Agent 时盯梢和跳转 |
| eta | 单个 Bun 宿主；默认自研 harness，也可经 OAR/ACP 接入 Claude Code、Codex、OpenCode、pi | 一人指挥常驻小队：任务需确认，记忆是可选 sidecar，会话以宿主用户身份跑 | ★229，v0.4.0；安装包未签名 | MIT（SearXNG 等另有许可） | 想自托管一队可检查的个人 Agent，而不是替换团队 SOP |
| stitch-loop | Google Labs 托管的常驻产品 Agent，接 GitHub 和线上指标，沙箱改代码后开 PR | 按目标持续建议、构建、观察，默认同伴安全/延迟/无障碍循环 | 2026-11-18 宣布，候补中，无源码 | 闭源实验 | 要上线后自动盯产品指标，并能接受排队 |
| grokbot-deskpet | Tauri 桌面宠物 + 加密 ntfy 通道，专看 Grok Bot 状态 | 一眼看出哪个 Bot 在思考、工作或等你 | ★0，macOS，非官方且未签名 | Apache-2.0 | 只想在桌面上盯 Grok Bot，不负责批准操作 |
| linger | TypeScript 本机个人 Agent + 自研 PolyStrata MoE 推理，Cua/Playwright 操控桌面和浏览器 | 本地或已有订阅上跑 Another Me：记忆 wiki、主动提醒、team.md 多 Agent | ★1540，2026-11-19 开源；速度与「接近 Claude」为自报 | Apache-2.0 加托管/品牌附加条款 | 要在自己电脑上跑带本地大模型的个人 Agent 团队 |
| mastra-factory | 薄 TypeScript 模板 + npm 包 @mastra/factory，Postgres，可选 Slack；默认可走 Mastra 平台 | 把 GitHub/Linear/Jira 的 issue 变成可审批的计划、实现和 PR | 模板仓 ★52；238/630 周 PR 数为团队自报 | 声明 Apache-2.0（根目录未见 LICENSE 文件） | 已在用 Mastra、想从看板或 Slack 开软件工厂的团队 |
| lody | TypeScript + Rust（cli-rs）+ Loro/Flock CRDT + E2EE/iroh + ACP（9 扩展）+ turn-diff-store | local-first 共享编码智能体工作台：跨桌面/原生移动/Web/CLI 调度，并行 Git worktree、跨会话委托与 PR/CI 审查 | ★2,057（2026-12-25），lody-electron-v0.124.0（2026-12-22），活跃迭代（418 open issues） | Apache-2.0 | 重视 local-first、CRDT 同步、E2EE 与严谨 SSOT 契约的多端多 Agent 团队工作台 |
| codync | Rust 主机程序、桌面和移动应用及中继服务。Apache-2.0。 | 开源的自托管多 Agent 工作台，可从手机、电脑或终端与自己电脑上的各种编码 Agent 对话。 | ★3091（2027-01-01） | Apache-2.0 | 连接 Claude Code、Codex、Cursor 等 40 多种 Agent（自报）；从 iPhone、Mac、Windows、Linux 和终端访问 |
| agymate | Go、本地网页服务和 Antigravity 插件；只监听 127.0.0.1。MIT。 | 面向 Antigravity 的本地管理工具，只读分析会话和用量，并提供多 Agent 并发。 | ★53（2027-01-01） | MIT | 总览、账单、会话和子代理视图；环境检查和缓存管理 |
2026-11-29 每日精选补入 Left to Solve：面向更广的开放数学题（Erdős、OEIS、Millennium 等），用 Lean 检查器计分；和 pequalnp 一样不能把「已解决」理解成千年问题已被攻克，题目面更宽、公共传播也更热。

2026-11-27 每日精选补入 pequalnp：Brilliant 的公开 Agent 军团攻击 P vs NP 相关命题，和 axiom-stacks 形式化 Stacks Project 是同一类「Agent + Lean」，但这里有在线任务台和红队，并且明确问题仍未解决。

| unified-dev | 原生 macOS 26/Swift 6.2 应用，每个任务一个 git worktree；MCP 回桥 | 并排跑 Claude Code/Codex/Grok，互不抢分支，可看 diff 和花费 | 仅 Apple silicon；Cursor/OpenCode 尚无 runner；星标本次未查到 | AGPL-3.0 | 要在 Mac 上给每个 Agent 独立 worktree，而不是共享同一工作区 |
| argo | TypeScript monorepo（React/Electron/Expo/Hono/Postgres），Docker 自托管 | 持久队友：记忆、例程、浏览器/终端/桌面、审批、可委派子 Agent | ★4，beta；也提供托管版；评论区发现 | Apache-2.0 | 要自托管对标 Grok Bot/OpenClaw 的个人/团队助手 |
| pibot | TypeScript/Electron，内核为钉死的 pi，命令走 sandbox-runtime | 具名 Bot 群聊分工、计划确认、沙箱与审批审计 | ★386，开源第二天，仍是 0.0.x | Apache-2.0 | 要在自己电脑上养一支带护栏的 AI 团队 |
| openvorld | 本地优先的像素风小镇 harness，可接 Claude Code/Codex 或兼容接口 | 组队对话、writ 批准文件夹/命令/网站，官网有网页演示 | ★26，早期 | MIT | 要把多 Agent 工作做成看得见的本地演示 |
| loopx | TypeScript 控制面 + SQLite / PostgreSQL 状态层，中立对接多种 CLI | 跨会话保存 Goal / Todo / Gate / Evidence，本地或自托管长程调度 | ★6748；v2.4；基准为自报 | Apache-2.0 | 要可验证、可换宿主的长程 Agent 控制面 |
| superhive | TypeScript pnpm monorepo，Web/桌面 + 本机或云上的房间服务器，对接已登录 CLI | 多人与多 Agent 进同一房间，权限留在 Agent 所在电脑，可用飞书/微信 | ★785，0.1.0；AGPL 对网络提供有互惠要求 | AGPL-3.0-only | 要自托管一个人和多个 CLI Agent 共用的房间 |
| beluga | TypeScript 引擎 + 桌面/手机应用，Claude Agent SDK，hyperdht 点对点 | 每任务一个 worktree，经批准可向朋友电脑上的 Agent 求助 | ★596，Mac/手机 3.8.0；Mac 未公证、Win 未签名 | MIT | 要隔离并行任务，并在人与人的电脑之间协作 |
| specwithcode | Effect-TS monorepo + ACP，桌面/Web/移动端，SpecWeave 把规格写入 git | 并排跑多家 CLI，额度用尽可按规则换提供方继续 | ★6，1.0.412；不转售推理 | MIT | 要在本机把多家订阅连起来，并在撞墙时换线 |
| paradev | TypeScript/Electron 多端控制面，默认每任务一个 git worktree | 并行跑已登录的 Claude Code/Codex 等，带手机端、自建 Linux 主机和自动化 | ★1.6 万，MIT（博客记 2026-11-04 改许可）；当天补了 Linux 下载 | MIT | 要产品化的多端控制面，并且接受 Electron 体量 |
| prism-agent | TypeScript 常驻 Agent，SQLite 单运行时，Slack/Teams，Vercel AI SDK | 目标跨会话推进，heartbeat 与日程，编码可交给 Claude Code/Codex | ★18，2026-11-24 开源，企业向 | Apache-2.0 | 要在公司已治理渠道里放一个可锁定身份的常驻助手 |
| open-agent | FastAPI + Next.js 本机工作流平台，聊天用类型化工具改画布 | n8n 风格节点与版本化回滚，可离线接本地模型 | ★1，体量不小但仍早期；测试数为自报与仓库统计 | MIT | 想在本机用聊天加画布做自动化，并能接受早期项目风险 |
| omega | TypeScript 运行时（Node 22.18+），持久化工作流、运行时日志、Omega Memory，Studio 与 CLI | 长期运行、崩溃可恢复、带长期记忆的多 Agent 团队 | ★363，v1.0.1；基准为内部密封评测自报 | Apache-2.0 | 构建要跑数小时到数天的多 Agent 系统 |
| sleepytoken | Rust CLI，读取笔记和 Agent 会话，多 Agent 并行与接力 | 夜间用掉即将重置的剩余订阅额度，自动选题并实现 | ★1,575，2026-12-08 建仓 | MIT | 想利用闲置编码 Agent 额度 |
| orbi | Python（3.14+），GitHub Issues 作为唯一状态存储，Pi 执行，systemd/launchd 调度 | Issue 打 ai-ready 标签后自动实现、开 PR，经独立审查和合并门禁后合并，发布由人决定 | ★270，2026-08-24 建仓；评论区发现 | AGPL-3.0 | 想在 GitHub 上自托管从 Issue 到合并 PR 的自动交付 |
| openbot-copilotkit | TypeScript 后端 + AG-UI + MCP，每个 Bot 独立容器电脑，Docker Compose / Kubernetes 部署 | 可自托管的 AI 同事工作区，多前端接入，带权限、审批和审计 | ★16.0k，仓库 2026-08 建仓，2026-12-17 发布；Intelligence 单独授权 | MIT（CopilotKit Intelligence 单独授权） | 团队自托管 AI 同事并接入已有 Agent 平台 |

2026-11-30 每日精选补入 forgebraid：桌面端项目树加 Agent 资料中心，重点是看清仓库和会话/记忆，并安全搬家，而不是并行调度。和 icons8-hub、paradev、coincide 不互相替代；和 sessionly、swarmy 也不是同一层。
| alma | Go 桌面 + Node/Go 后端 + iOS/Android，herdr GUI，legion 与 swarm | 统一查看和回复多个编程 Agent，并用小队阵型和共享看板协作 | ★1307（2026-12-25），2026-12-24 建仓 | MIT | 在桌面和手机上管理 Claude Code、Codex、pi 等 Agent |
| n8n-werk | TypeScript 桌面 monorepo，自有 harness，worktree 线程和自主机器人 | 并行 Agent 工作台，可视化图表、评论式修改和例程机器人 | ★664（2026-12-25），研究预览 | Apache-2.0 | 需要 worktree 和可视化评审的多 Agent 桌面工作区 |

| t3os | Ubuntu 26.04 上的安装与配置，Bash，按线程虚拟屏幕 | 把闲置 PC 变成给编码 Agent 用的无头机器 | ★697（2026-12-26），Alpha 0.0.5；性能为作者自报 | MIT | 有闲置电脑、要并行跑 Claude Code 或 Codex |
| qingos | Linux 内核 + Rust 用户态 + Wasm 应用 + MCP 动作 | 小设备上的系统级 Agent，应用只暴露允许的动作 | ★0，v0.2，Apache-2.0 | Apache-2.0 | 平板、掌机、电子纸等小设备的 Agent 系统实验 |
| t3os-adopt | Python CLI，plan/apply/undo | 在已有 Ubuntu 上就地加入 t3os 的 Agent 屏幕和工具，不清盘 | ★0，第三方，当天新建 | MIT | 已有资料的 Ubuntu Agent 机器，不想被官方安装清空 |

### 分析
2026-11-27 补入 icons8-hub、andon、cospan，以及评论区发现的 ccc。Hub 把一个目标拆到多路 worktree 上的 Claude Code / Codex；Andon 是单人 Docker 工厂，管 issue 到合并的纪律；Cospan 则让宿主之间异步互派，自己不当控制面。CCC 把同一类「只把决定送给你」的思路用在产品值班和缺陷队列上，许可证是 FSL 而不是一经发布的 MIT。

这一类有三种形态：编程 Agent 控制台（t3-code、coincide、tastecode，以及后来的 recalc 表格工作台、crommacode 游戏化桌面、herdr 终端复用器、agent-teams-ai 看板式自治团队），管的是本机的 CLI Agent；通用 Bot 平台（openmausbot、open-duet-anil-matcha、openduet-copilotkit、rerun），对标 Grok Bot 这类托管 Bot；团队模板和胶水层（bot-teams、hypergrok-trading-desk、relay、the-office-agents）；面向公司组织的商业平台则有后来见到的 agent-ceo。

结论 1：控制台方向 t3-code 仍然体量最大（既有记录约 5.4 万星），coincide、tastecode 做原生性能和创意场景上的差异化。recalc 把控制台收成一张可公式化验收的表，crommacode 把观察做成游戏并加 worktree 蜂群，但后者暂不开放源码。除 crommacode 外，这类方案大多仍选择驱动本机已登录的 CLI，沿用用户已有的订阅。

结论 2：Grok Bot 开源替代里，openmausbot（2 万星，执行环境最完整）和 open-duet-anil-matcha（7 千星，历史最久）最成熟。rerun 的 Foreman 自动组队最接近「管理者」角色，但采用 AGPL 许可。选型时主要看隔离方式（VM 还是 Docker）、许可证、要不要自带模型 key。若目标是公司组织而不是本机编码控制台，agent-ceo 给出了「人和 Agent 共用组织规则、完成判定要分开」的产品形态，但闭源，页面上的规模数字均为自报，需要自己试用。

结论 3：多 Agent 的瓶颈正从「能不能并行」转向「共享状态和协调」：omnigraph 给共享记忆加上 Git 式分支和合并检查，herdr 把「哪个 Agent 卡住了」做成一等状态。大厂也开始把编排做成脚本：antigravity-dynamic-workflows 让 Agent 生成可审阅的 Python 编排脚本，用确定性控制流代替提示词里的协作约定。「团队即配置」也在出现：bot-teams 用 markdown 定义团队，hypergrok 用角色加技能加审批组合团队，说明多 Agent 的价值正在从运行时转向可复用的组织模板。

2026-11-15 补入：plannotator（1.1 万星）不管调度，只管「人审阅 Agent 产出并把批注回传」，并用 Inbox 汇总多 Agent 待决事项，是控制台方向之外的审阅层；评论区发现的 tokay 把 Rex 上的 Agent 状态搬到 iPhone 通知与灵动岛，与 t3-code 的移动端遥控同方向但更原生、更窄。由此「人在回路」的入口正在从终端扩展到浏览器批注和手机通知。

2026-11-16 补入四项：agentes-chat 把通用 Bot 平台推进到「团队聊天里的 AI 同事」，预算和审批做成一等公民；clawd-on-desk（6.7k 星）与 tokay、herdr 一起说明「谁在等我」的提醒层正分化到桌面、手机和终端；shoal 是 Windows 专用的多 CLI 工作台，加入待验收与交接卡；评论区发现的 hf-agent-manager 把控制台搬到私有 HF Space，补上云端常驻这一形态。

2026-11-16 每周书签补入三项，都落在结论 3「共享状态和协调」上：layerfs 与 bowl 把多 Agent 隔离下沉到文件系统层（前者单机 SQLite、已有 DSH 集成和公开基准；后者服务端集中存储、多节点，但尚未可用），与 omnigraph（共享记忆的分支合并）构成「文件 + 知识」两层底座；agentrun 则在 harness 外层做跨运行学习和可恢复执行，把「Agent 反复摸索同一件事」当成本问题解决，案例数字为自报。

2026-11-17 补入 tencent-loopforge：腾讯把 SOP、沙箱和人工审批做成自托管交付平台，也可 Local 装进现有助手；和 shoal / hf-agent-manager 的并排终端、plannotator 的审阅层形成「编排 / 工作台 / 批注」分工。默认 Docker socket 安装只适合受信任团队。

2026-11-18 补录 AutoSwarm（研究型上下文打通）、dusk bot（本地机器人团队，非商用许可，和完全开源的 OpenMausBot 不是同一类许可）和 Eta（更早期的一体运行时）。 同日晚间按源码补读 Eta：它默认自研循环，但也可以把会话交给 Claude Code 等；长期记忆并不是 README 所说的「一份 SQLite」，而是可选的 PostgreSQL sidecar。它适合当可检查的个人常驻小队，不能替代 LoopForge 的沙箱 SOP，也不替代 AgentRun 的可恢复 CLI 编排。 2026-11-18 收录 Anthropic 官方指南 Building always-on agents（不是开源成品）。它把常驻理解成睡眠-唤醒的短 run，并用收件箱作为崩溃后可重试的真相来源；按这篇指南看，Eta 最缺的是可重试的事件队列，而不是一个永不退出的进程。

2026-11-19 补入 stitch-loop 和 grokbot-deskpet。Stitch Loop 是大厂把「上线后按指标持续改产品」做成候补产品，可与 LoopForge 的开源自托管 SOP、Anthropic 常驻指南对照，但目前看不到实现，也无法验证沙箱是否复现生产故障。Desk Pet 把「谁在等我」做成 Grok Bot 的桌面宠物，和 the-office-agents、coucou、clawd-on-desk 同属观察层，但不批准工具调用，且默认走可替换的 ntfy 邮箱。

2026-11-20 补入 Linger 和 Mastra Factory。Linger 把本机大模型推理、记忆、主动行动和桌面操控收成一支个人 Agent 团队，和 Eta、n8n-nod、OpenMausBot 同属「跑在自己电脑上」，差异是自研 MoE 推理和夜间规则自更新；速度和对标 Claude 的说法均为自报，许可也限制对外托管。Factory 则和 LoopForge、Stitch Loop 一样做 issue-to-PR 的交付工厂，但工作流绑在 Mastra 自己的看板和 Slack 上，公开模板仓很薄，引擎在 npm 包里。

2026-11-21 补入 unified-dev 和评论区发现的 Argo。前者把 worktree 隔离做成原生 macOS 控制台的核心，可与 t3-code、coincide 对照，但只支持 macOS 26 的 Apple silicon。Argo 是带多端客户端的自托管 Bot 平台，更接近 linger / agentes-chat / OpenMausBot 这一侧，不过仍是 beta、星标很少。

2026-11-22 每日精选补入 tmux-island：只通过 tmux 监视和跳转多个编码 Agent 的 macOS 灵动岛，和 coucou（岛上批准，不绑定 tmux）、herdr（跨机器运行时复用器）对照。工程完整但刚刚发布，仅 Apple silicon。

2026-11-23 每日精选补入 pibot 和 openvorld。Pi Bot 是开源次日即提供安装包的本机 AI 团队，重点是群聊协调、沙箱和审批，而不是调度已有 Claude Code/Codex CLI（那是 T3 Code 一侧）。OpenVorld 把同一问题做成像素风小镇和 writ 批准，有可玩网页演示，但星标很少、仍早期。

2026-11-23 每周书签补入 loopx：开源的长程控制面，把目标、验收、门禁和证据做成可跨会话、跨 Codex/Claude Code 等宿主保存的状态，可从本机 SQLite 起步或自托管 PostgreSQL。和 tencent-loopforge 的 Docker SOP、shoal / hf-agent-manager 的并排会话、stitch-loop 的托管持续优化形成对照。LHTB 等基准数字为项目自报。

2026-11-24 每日精选补入 SuperHive、Beluga 和 SpecWithCode。SuperHive 把控制台做成可自托管的共享房间，人可以从浏览器或飞书/微信加入，AGPL 对对外提供网络服务有要求；Beluga 与 unified-dev 一样用 worktree 隔离任务，但跨平台，并且能在批准后让 Agent 去朋友的电脑上办事；SpecWithCode 星标还很少，但把「额度用尽换提供方继续」和 git 里的规格/证据做成了差异点。t3-code 仍是体量最大的本机控制面。

2026-11-25 每日精选补入 paradev、prism-agent 和 open-agent。Paradev 是体量最大的新入库控制面之一（查询时约 1.6 万星），与 t3-code、unified-dev、beluga、superhive 对照更完整（多端、worktree、自建主机），但 MIT 变更的博客日期是 2026-11-04，当天主要是再次宣布并加上 Linux 下载。Prism Agent 是 Mirantis 的企业向常驻助手，渠道限于 Web/终端/Slack/Teams，更靠近 argo / linger 这一侧而不是 CLI 控制台；刚开源，星标很少。Open-Agent 是本机 n8n 风格工作流加聊天控制面，仓库和测试量不小，但几乎还没有社区使用，宣传文档可能超前。t3-code 仍是本机多 CLI 控制面的体量基准。

2026-12-15 每日精选补入 omega 和 sleepytoken。Omega 是 Future AGI 开源的长期运行多 Agent 框架，自带持久化、记忆和终端 Agent，和 loopx、vercel-eve 同属长程 Agent 运行时；原帖的「exactly-once」说法与仓库文档不一致，基准为内部自报。sleepytoken 以剩余订阅额度为预算，夜间从个人笔记选题并交给多个编码 Agent，和 andon、agent-autoloop 的无人值守运行相比更偏「利用闲置额度」。

2026-12-16 每日精选从 Sakana Code 发布帖评论区补入 orbi。Orbi 与 andon、mastra-factory 同属把 issue 自动变成 PR 的软件工厂，特点是只用 GitHub Issues 记录状态，由 Pi 执行，并把独立审查和合并门禁作为核心；要求 Python 3.14+，许可证为 AGPL-3.0。

2026-12-18 每日精选补入 openbot-copilotkit。它和 agentes-chat 最接近，都让人和多个 AI 同事在同一工作区协作并带审批；OpenBot 更偏企业部署，前端覆盖 Slack、Teams 和移动端，并可接入多家托管 Agent 平台，但记忆和部分治理依赖单独授权的 CopilotKit Intelligence。和 superhive 相比，SuperHive 强调把本机已登录的编码 Agent 拉进共享房间。
## 大模型工具

范围：category=llm-tools

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| mood-recognition | Libraries.dev 的设备端小模型，React 接入 | 从指针和点击判断沮丧/困惑/迷路，不离页、不走 LLM | 产品 Beta；仓库整体 ★5223 | 仓库 MIT；模型分发未完全等同开源 | 给自适应界面加本地「用户是否卡住」信号 |
| penna | 浏览器 CPU 上约 6M 参数的笔迹续写演示（作者自述） | 预测下一笔，页面可互动 | light，无源码 | 未查到 | 打开看设备端笔迹模型 |
| manju-laoli-skill | 总控 + 子技能 + 机检脚本的短剧/漫剧提示词套装 | 把需求变成可投喂 Seedance 的分镜稿并做规则检查 | ★3409；测试版，整合了其他开源内容 | MIT | 做中文 AIGC 短剧分镜和投喂 |
| llm-asm | 纯 x86-64 NASM 汇编：Qwen3-0.6B 推理、裸机 OS、Mini-GPT 训练器 | 约 15KB 无依赖推理 ELF，可直接启动的聊天 OS | ★3000，2026-11-25 建仓；速度为自报 | MIT | 读内核、教学和审计，不是日常推理服务 |
| sage-med-preview | Intern-S2 上的 35B-A3B 医学多模态预览权重，vLLM 示例 | 医学问答、影像、报告和定位（成绩为自报） | light；GitHub 仅文档，需约 131GiB / H200 | 未查到许可证 | 研究对照，不是临床工具，也跑不了普通电脑 |
| os-omni | 跨平台 Computer-Use 评测栈，任务按 300 题一波发布 | Windows/Linux/macOS/iOS/Android/Web 加跨设备流程 | ★110，Apache-2.0；论文报告 Opus 5.5 低于人类对照 | Apache-2.0 | 衡量通用 Agent 能否在多个系统上把长任务做完 |
| songe | 本机 OpenAI 兼容代理 + 空闲时 on-policy LoRA 蒸馏 | 从行动后果里学，通过检查才换权重，可回滚 | ★932，2026-11-20 建仓；效果无公开基准 | Apache-2.0 | 让本机模型逐渐适应自己的 Agent 工作方式 |
| demo-studio | 编码 Agent 技能 + Playwright 实拍 + ffmpeg 剪辑 | 计划、预演、录真实产品、配音和本地精修 | ★2，但有可访问演示站和完整文档 | MIT | 用已有 Agent 拍产品演示视频 |
| openset-llm | PrismML llama.cpp 分支上的 CPU 内核和补丁，三值 27B | 无 GPU、8GB 内存提供 OpenAI 兼容接口（速度为自报） | ★2317；快路径需 AVX-512 | MIT | 没有显卡的 x86 Linux 上跑这一档 27B 本地模型 |
| flyx | 单文件 C++/CUDA 引擎，内置运行时和网页控制台 | 直接跑 GGUF，兼容 OpenAI/Anthropic，可拉起编码 Agent | ★134，2026-11-23 建仓；速度为自报；仅 NVIDIA | Apache-2.0 | 已有 NVIDIA 显卡、想少装环境就跑本地模型 |
| inkworks-skill | 给编码 Agent 的 three.js 技能：解析运动学 + 工程图风格 kit，无模型文件 | 可单步、拖动和环绕观察的机械原理页，两种版式，可本地录演示 | ★539，2026-11-25 建仓；需本地预览 | MIT | 要用 Agent 做能逐步看懂的 3D 原理页 |
| ming-image-0-2-design | 6B DiT 设计文生图，与 0.1 共用推理代码，MIT 权重 | UI/海报/主图/空间效果图，可读文字和构图（榜单为自报） | ★240（推理仓）；0.2 权重 2026-11-26 发布，推荐 80GB 显存 | MIT | 要开源权重做设计类出图 |
| lingbot-navi | 空间记忆编码器 + 视觉语言解码器 + flow matching 轨迹解码，Apache-2.0 | 跨任务 3D 记忆、语言找物和路径规划 | ★5，2026-11-26 首发；评测为 36 回合子集自报 | Apache-2.0 | 要研究「记住场景再导航」的具身模型 |
| cloudflare-search-for-agents | Cloudflare 网络侧开关，基于 AI Search，暴露 /.well-known/search | 自动索引站点并向 Agent 返回 Markdown 检索结果 | light，商业功能；2026-12-01 起计费 | 闭源 | 要给自己的网站提供官方 Agent 搜索入口 |
| inference-proofs | 公开规则下运行各证明系统，对照 vLLM 无证明推理 | 比较证明成本与命题范围，不跨模型排名 | ★27，Level 1 v1.0 | 代码 Apache-2.0，数据 CC BY 4.0 | 要比较可验证推理方案 |
| posts-design-mcp | 托管 MCP + 本地 remake 等技能，连人工精选品牌发布图库 | 按真实作品做方向拆解并在本机重做 | ★26；部分能力需 credits/Pro | MIT（技能/MCP 用法） | 要做发布向视觉并需要真实参考 |
| mistral-large-4 | 1T 参数原生多模态，开放权重 | 编程、防御性网络安全（官方说法） | light | 开放权重 | 需要私有部署大模型 |
| longcat-2-5 | 1.6T 参数，用国产芯片训练 | 长程 Agent 任务 | light | 未查到 | 国产算力生态 |
| ling-3-2-flash | 原生多模态 MoE，通过 API 提供 | 长上下文、文档和网页理解 | light | API | 多模态 API 选型 |
| hydrogen-1-0 | 基于 GLM-5.3 后训练的科学模型 | 化学、材料、生命科学 | light | 开放权重 | 科研垂类 |
| twil-8b | 约 9B 开放权重推理模型 | 本地推理、工具调用 | light | 开放权重 | 本地小模型 |
| sensenova-loop-9b-preview | Looped Transformer 加 mHC，权重复用 | 约 9B 参数、等效 14.6B 深度，多模态 | ★106，预览版 | Apache-2.0 | 研究参数效率 |
| kimi-k3-in-c | C99 推理引擎（176KB），MXFP4、MoE | 约 8GB 内存跑完整 Kimi K3（自报，非常慢） | ★1.2 万 | Apache-2.0 | 极限低资源推理 |
| ferrite | 全 Rust，kernel 编译成 PTX，两台 DGX Spark 做 TP2 | Qwen3.8-27B 高速推理（自报 273 tok/s） | ★0，刚发布 | Apache-2.0 | Rust GPU 编程参考 |
| mlx-serve | Zig 后端加 MLX，兼容 OpenAI、Anthropic、Ollama | Mac 本地一站式 AI 服务（含视频） | ★2.4k | NOASSERTION | Mac 本地推理 |
| latent-sparse-attention | PyTorch 加 Triton、CuTeDSL，在 SGLang 提供服务 | 超长上下文稀疏注意力加速（自报 22.7 倍） | ★452 | Apache-2.0 | 百万到千万级上下文 |
| xerj-query-1 | Rust 搜索引擎加查询编译模型 | 把问题编译成程序在事实库上执行，可拒答 | ★1.9 万 | Apache-2.0 | 本地私有数据问答 |
| nesformer | 把 6502 CPU 编译进 Qwen 权重 | 模型本身就能确定性地运行 NES 游戏 | ★296 | NOASSERTION | 「权重即程序」研究 |
| 权重空间编程-mit | 前沿 LLM 不用梯度直接读写权重 | 改 0.016% 权重修复复读循环（自报 MATH-500 从 7.9% 到 48.1%） | 研究博客加 HF 检查点 | HF 公开 | 可解释性和模型修复 |
| oumi-faie | 端到端训练平台（SFT、DPO、GRPO、LoRA） | 用自然语言描述任务，自动造数据并训出小模型 | ★9.4k，2024 年起 | Apache-2.0 | 定制专用小模型 |
| rsi-inference-bench | 在真实 vLLM、SGLang 和 GPU 上评测 | Agent 能否给推理栈做 Day-0 支持、优化和修复 | ★144，Apple | Apple 许可 | 评测系统工程 Agent |
| science-s-last-exam | Harbor 加隐藏参考答案 | 端到端科研能力（113 个任务） | ★21 | Apache-2.0 | 评测科研 Agent |
| vybbench | 像素比对加 Gemini 评判 | 字体、颜色、编辑保真度 | ★5，有利益相关 | Apache-2.0 | 图像模型选型 |
| deeptutor | 多 Agent 加 RAG，Web、桌面和 CLI | 输入学习资料后讲解、出测验、追踪进度 | ★5.8 万，港大 | Apache-2.0 | 自学 |
| janestreet-agent-skills | 单个技能 socratic-tutor | 苏格拉底式追问辅导 | ★2.5k | MIT | 学习辅导 |
| teachable-figures | 技能加渲染工具包加 Playwright 校验 | 可交互的 2D、3D 教学实验图 | ★303 | NOASSERTION | 课程制作 |
| norman-skill | 科研技能集 | 论文精读、科研制图、论文转 PPT | ★782 | 未声明 | 研究生科研 |
| axiom-stacks | Lean 4 加 Mathlib，由 AI Agent 写形式化 | 把 Stacks Project 形式化 | ★131 | Apache-2.0 | AI 数学 |
| archimedes-reynolds | Anthropic 工具调用循环加 OpenFOAM | Agent 做 CFD 工程设计 | ★115 | MIT | 工程仿真 |
| huashu-motion | 技能加 GSAP 运行时加 studio 编辑器 | 代码动效视频，可以指着改 | ★2.6k | MIT | 产品动效视频 |
| motion-graphics-music-video-skill | Swift、Metal 渲染加音频分析 | 由音乐驱动动态视觉，不用生成模型 | ★50 | MIT | 音乐可视化 |
| simcraft-perspective-illusion | 24 个技能之一，Playwright 加 ffmpeg | 透视错觉循环和视频拆解 | ★281 | MIT | 短视频特效 |
| claude-make-an-anime | Claude Code 插件，Ruby 工具链加 Fal | 从故事到动画、配音、字幕 | ★16 | MIT | AI 动画短片 |
| nomi | Electron 视频工作台加 MCP，接多家视频模型 | 分镜和粗剪，Agent 可以指挥 | ★638 | AGPL-3.0 | AI 视频制作 |
| jianying-ai-mcp | pyJianYingDraft 加 MCP | 读写剪映草稿 | ★18 | 未声明 | 剪映用户自动化 |
| ai-character-swap | 技能加 Seedance API | 短视频角色替换 | ★245，有肖像和 IP 风险 | 未声明 | 短视频二创（注意合规） |
| gif-factory | 技能加 Python | 按风格批量做 GIF | ★1k，有 IP 风险 | MIT | 社媒素材 |
| hairdeck | Card VAE 加集合扩散 Transformer | 单张图生成可绑定的 3D 发片 | ★1k，学术 | Apache-2.0 | 游戏和数字人美术 |
| lieflat-charts | HTML、SVG 模板技能 | 统一风格的数据可视化 | ★6.8k | NOASSERTION | 报告和 PPT 图表 |
| astryx | React 19 加 StyleX 设计系统 | 可定制的组件和主题 | ★2.1 万，Meta | MIT | Agent 按规范生成界面 |
| opendesigner | 插件加单文件 Python 引擎 | 设计审计和设计系统构建 | ★124 | MIT | 设计规范落地 |
| social-media-skills | 共享上下文的技能集 | 社媒策略、创作、分析 | ★643 | MIT | 海外社媒运营 |
| wewrite | 技能加 Python CLI | 公众号从热点到发布的全流程 | ★3.7k | MIT | 中文公众号 |
| trendradar | Python，litellm 加 MCP | 多平台热点聚合和 AI 简报 | ★6.4 万 | GPL-3.0 | 舆情和选题监控 |
| zhihu-mcp | Python MCP，基于逆向接口 | 知乎搜索、直答和监控 | ★4，有合规风险 | 未声明 | 中文知识检索 |
| cicada-知了 | 四端原生客户端，在本机做语音识别 | 会议纪要和同声传译 | ★2.1k | Apache-2.0 | 会议记录 |
| hy-simulmt | 腾讯混元流式同传模型 | 中英语音到语音同传，延迟约 3 秒（自报） | ★266 | NOASSERTION | 实时翻译 |
| argument-cat | QVAC SDK 在端侧串联 LLM、ASR 和 TTS | 安卓离线语音对话 | ★0 | MIT | 端侧多模态样例 |
| phonic-1-语音演示 | SwiftUI 演示合集 | iOS 语音接入示例 | light | 未声明 | 参考代码 |
| frontier-harness-eval | 固定任务和环境，只换 harness 做对照赛 | 比较通过率、费用和耗时；v1.1 正在扩展矩阵 | ★356；README 仍为 v1.0 | 未登记许可证 | 选编程 Agent harness 时做对照 |
| lieflat-less-ai-tone | 检测脚本加 Agent 技能，先报告再改写 | 去中文写作里的 AI 痕迹并复测 | ★7406 | CC BY-NC 4.0 | 成稿减痕（非商用） |
| lieflat-gongwen | 语料统计得到的公文参数和自检脚本 | 七类公文的可验收写作流程 | ★2491 | PolyForm Noncommercial | 公文体裁写作（非商用） |
| writing-dna-skill | 从语料蒸馏可再安装的风格技能 | 保存并复用某一种笔法 | ★3121 | PolyForm Noncommercial | 个人写作风格资产（非商用） |
| lieflat-diagrams | 示意图模板加导出脚本 | 文档称 35 套模板，可出 HTML/PNG/SVG | ★20，较早 | PolyForm Noncommercial | Agent 出结构图（非商用） |
| lieflat-code-video | 代码驱动镜头的起步项目 | 产品发布类短片的镜头和转场 | ★37，预览 | PolyForm Noncommercial（非 OSI 开源） | 学做发布片（非商用） |
| math-to-manim | Python 工具链调用 Manim 和多种 Agent | 从题目生成数学动画影片 | ★2857 | MIT | 数学可视化教学 |
| tracetrial-bench | Docker 实跑加轨迹证据，任务成功和 harness 合规分开打分 | 95 题、4 个 harness 的可靠性与失败归因基准 | ★28，有论文和排行榜 | MIT | 判断失败该记在模型头上还是 harness 头上 |
| agent-initiative-benchmark | 合成公司 PageMantle（11 个模拟服务，Parquet+DuckDB/SQLite），两名盲评 LLM 打分 | 测主动型 Agent 何时出手、发给谁、何时沉默，并报告成本和时延 | ★1（新公开），仓库含 8 个示例任务；分数自报 | Apache-2.0 | 为值守式工作 Agent 选模型 |
| llama-cpp | C/C++ 加 ggml 可插拔硬件后端，GGUF 量化 | 跨硬件本地推理，v1.0.0 起公共 C API 语义化版本 | ★13.5 万，3.5 年 | MIT | 本地/端侧推理的通用底座 |
| edge0 | latent-MoE 开放权重（145B/120B，Q3_K/NVFP4）+ SSD 流式权重、预测式路由的推理栈 | 单张 24GB 级 NVIDIA 卡本地跑 100B 级编程模型 | ★1.1 万；基准和速度自报，Mac 版引擎未发布 | Apache-2.0 | 离线本地编程 Agent |
| claude-obsidian | Claude Code 插件：15 个技能、3 个只读 Agent、Python 事务层 | 资料入库→带出处的链接笔记与知识图谱，问答、健康检查 | ★1.6 万，v3.0.1 | MIT | 个人/团队 LLM Wiki |
| ingar30-reviewer | Python 流水线，Codex 或 Claude Code 后端，24 个审稿模板 | 本地确定性 PDF 解析后多审稿人并行评审，编辑汇总报告 | ★262 | MIT | 经济学论文投稿前自查 |
| mirobody | Python + PostgreSQL + Docker，离线 LOINC/UCUM 标准化引擎 + MCP 服务器 | 化验单/可穿戴/基因数据统一标准化，回答逐数溯源 | ★1.5k，PyPI 发布 | Apache-2.0 | 自托管个人健康记录给 Agent 查询 |
| rea-video | Python CLI + Agent 技能，ffmpeg 离线分析 + 可选视频模型 | 逐镜头判定实拍/AI/代码并给复刻法，输出报告与分层 VIDEO.md | ★9.2k | Apache-2.0 | 拆解爆款视频、做复刻方案 |
| hyperframes | TS/Bun 框架，可寻址动画的 HTML 确定性渲染为 MP4，多 Agent 插件 | 写 HTML 出视频，约 450 个组件，Remotion 等迁移 | ★8.5 万，HeyGen 出品 | Apache-2.0（Pro 另付费） | Agent 批量做宣传片、解说、动态字幕 |
| yogurt | 桌面应用，whisper.cpp + llama.cpp 本地模型，只读本地 MCP | 不进会议的本地录音转写、纪要、跨会议问答 | ★1.7k | MIT | 注重隐私的会议纪要 |
| weight-space-index | Python + Rust SIMD 内核，直接读 .safetensors，带 MCP | 静态盲读权重编辑、外科式改写、跨模型神经元移植 | 新建，0 星；基准全为自报 | Apache-2.0 | 研究权重空间编程与可解释性（评论区发现） |
| gemini-4-hydrogen | 闭源，1M 上下文，四档思考强度 | Gemini 4 快速档，面向编程和 Agent 工作流 | light；基准多为 Google 自报，AA 指数 51 为第三方 | 闭源 | 需要速度与成本平衡的 Agent 主力模型 |
| paper-orchestra | Python 多 Agent 流水线（大纲/文献/分节/润色/绘图）+ 会议 LaTeX 模板 | 把想法和实验记录写成投稿级稿件，可选出图 | ★3025，Google Cloud AI Research；数据集未随仓发布 | Apache-2.0 | 学术稿件第一版，不能替代真正研究 |
| gmclip | Rust + Tauri + SolidJS，OS 编解码，本地 Parakeet 转写，内置 MCP | 按词剪长录像，一份素材出竖屏和横屏，人与 Agent 共用命令 | 新建，★1，仅 macOS Apple silicon 预发布 | Apache-2.0 或 MIT | 本机把口播/录像剪成 Shorts，并让 Agent 协助 |
| stick-scene | Agent 技能，提示词生成火柴人讲解动画 | 把概念画成短演示 | ★324，有演示页 | MIT | 快速做解释型小动画 |
| last30days-skill | Python 研究技能，并行检索社交/视频/论坛/预测市场等并汇总 | 近 30 天舆论简报，可装进 50 多种 Agent 宿主 | ★7.2 万；部分来源需自备密钥 | MIT | 开会或跟进话题前，要一份带引用的近期舆论摘要 |
| inference-optimisation-skill | 对本机推理栈做爬山式调参的技能 | 覆盖解码、推测解码、KV、TTFT 等 | ★945；收益数字为发帖自报 | MIT | 本地部署觉得慢、想让 Agent 调参 |
| scarlettkc-2-0 | Hugging Face 权重及 GGUF | 本地聊天和写代码（用户反馈为他评） | light，无独立评测 | 以模型卡为准 | 仅作来源记录，不做排名 |
| earshot | 本地 CPU 音频工具，让 Agent 听、评并用代码做声 | v0.2 可把录音转成代码 | ★5108 | MIT | 给编码 Agent 补上听觉和可复现声音 |
| cinetic | 技能驱动的代码化发布片和动效，声音也可代码生成 | 把宣传片变成可改的代码时间轴 | ★1274 | MIT | 要可版本管理的动效，而不是一次渲染 |
| harness2 | Google Research 递归改进 Agent 套件，不改模型权重 | Propose–Probe–Compose，可无标准答案 | ★2.4 万，研究框架 | Apache-2.0 | 研究如何改进整个 harness |
| edulab | 教育技能 + sympy 内核，出交互讲题页 | 立体几何、解析几何等，可从图片出题 | ★1812；与站点 WeduLab 不是同一项目 | Apache-2.0 | 要把单题做成可验证的交互课页 |
| topview-3d-builder | 在对话里搭可编辑 3D 场景再导出视频 | 先导戏、再出片 | ★285 | Apache-2.0 | 想先有可改分镜，再生成视频 |
| hand-drawn-storybook-animation-skill | 手绘绘本风动画技能，配合图文教程 | 降低绘本短片门槛 | ★131；许可证未声明 | 未声明 | 做手绘故事动画 |
| genie-4 | DeepMind 世界模型，集成在 Project Genie；实时改环境并带原生音频 | 走进生成世界并用文本修改，可发布到画廊再混 | 2026-11-18 上线，仅 Ultra（Pro 可候补），无源码 | 闭源 | 要体验可走进并实时修改的世界 |
| hy-nomas | 分段自回归 MMDiT + Qwen 文本编码器 + 相机条件，开源权重 | 按视频片段用文本和相机轨迹续写同一世界 | ★586，可单卡量化推理；标准配置偏多卡 | Apache-2.0 | 要自托管或对照闭源世界模型 |
| product-demo-agent-toolkit | TypeScript 工具包 + 本地 Studio，驱动你已有的编程 Agent 录真实产品 | 按人的节奏走流程并配旁白，可在不重拍的情况下改参数 | ★15，新建 | MIT | 给客户拍真实产品操作演示 |
| easyclip | 本机 ffmpeg + Claude 技能/MCP，模型只看很短的摘要表 | 从链接或文件剪竖屏 Shorts，带政策检查；Pro 另付费 | ★2，评论区发现；免费版有限额 | MIT（免费版） | 用 Claude 从长录像/直播切 Shorts |
| dh-live | Python 后端处理 + 极轻量前端 Web 推理。DH_live_mini 单帧推理算力 39 MFLOPs（128 脸部分辨率，gzip 网页资源 <3 MB），mini2.0 为 52 MFLOPs（184 脸部分辨率）… | 超轻量开源 2D 实时数字人推理方案，DH_live_mini 单帧仅需 39 MFLOPs 与约 3 MB 压缩 Web 资源，无需 GPU 与单人训练即可在手机浏览器实时运行，并配套完整 VAD-ASR-LLM-TTS 实时对话服务。 | ★2295 | 未查到 | 作者实测单帧 39 MFLOPs（mini）/ 52 MFLOPs（mini2.0），低于常见手机端人脸检测算力；免单人训练，单段视频即可生成，支持一键切换形象与 iOS 17+ 长视频播放 |
| doocs-md | WTFPL，TypeScript Web 应用 + @doocs/md-cli 命令行工具，支持实时渲染 Markdown 为微信公众号兼容内联样式 HTML，并集成多图床与 AI 助手能力。 | 开源（WTFPL）高度简洁的微信公众号 Markdown 编辑器（13.6k 星），支持自定义主题样式、多图床、内容管理、内置 AI 助手与 CLI（@doocs/md-cli），补齐图文排版生产上游环节。 | ★13673 | 未查到 | 支持标准 Markdown 语法、自定义主题样式与实时预览，一键复制至微信公众号编辑器；内置多图床管理、本地内容管理与 AI 助手集成 |
| magi-2 | PyTorch、FlashAttention 推理代码；482B 总参数、每 token 约 27B 激活；权重和 TurboVAED 解码器发布在 Hugging Face。采用 MAGI Model Community License Agreement v1.0。 | Sand.ai 公开的 482B 音视频生成模型，可从文字、首帧图片或参考素材一次生成带同步声音的视频。 | ★830（2027-01-01） | 未查到 | 文生视频、首帧图生视频；参考图片、视频和音频生成视频 |
| seedworld | 闭源预览服务；具体模型架构、参数量和许可证未查到。 | 字节跳动 Seed 发布的可编程世界模型，可用图像、视频、草图构建交互世界，并精确控制镜头、物体和事件。 | 预览可用；light | 未查到 | 生成带同步声音的长视频；按指定轨迹控制镜头和物体 |
| rba-magi-2 | Python、Triton、CUDA；包含缓存、稀疏注意力、NVFP4/FP8 量化和 ComfyUI 集成。沿用 MAGI Model Community License Agreement v1.0。 | 在 MAGI-2 发布帖评论中发现的加速推理引擎，支持多种 NVIDIA GPU，并可在单卡上运行 MAGI-2。 | ★23（2027-01-01） | 未查到 | 多卡加速 MAGI-2 去噪；单张 RTX PRO 6000 运行 482B 模型 |
| inferrax | Rust、Metal 4.1，兼容 Metal 4.0/3.2 回退路径；读取 MLX SafeTensors、.rax 和 Hugging Face 模型。MIT。 | 面向 Apple Silicon 的 Rust + Metal 大模型推理引擎，不依赖 Python，提供 OpenAI 和 Anthropic 兼容服务。 | ★1160（2027-01-01） | MIT | 本地运行大型 MoE 模型；提供 OpenAI 和 Anthropic 兼容 API |
| kimi-k3-2-flash | 月之暗面推出的较小规模模型，已适配包括华为昇腾 950DT 和平头哥真武 M890 在内的多种芯片。 | 月之暗面发布的首个 Kimi Flash 模型，支持 100 万 token 上下文和原生图片、视频输入。 | 预览可用；light | 未查到 | 100 万 token 上下文；原生图片和视频输入 |
| dreamlite2 | 混合注意力扩散变换器和轻量潜空间压缩，Diffusers；分基础版和移动版。代码 Apache-2.0，权重 CC BY-NC 4.0。 | 字节跳动的 3.9 亿参数端侧图像生成和编辑模型，四步即可生成或编辑 1024×1024 图像。 | ★43（2027-01-01） | Apache-2.0 | 1024×1024 文生图；单张图片编辑 |
| depth-pro-2 | Python、uv 命令行和模型权重；支持 Linux 和 Apple Silicon Mac。权重限研究用途。 | Apple 的单目度量深度模型，可从普通相机的图片、视频或实时画面估计以米为单位的深度。 | ★1552（2027-01-01） | 未查到 | 图片深度估计；视频和实时相机深度估计 |
| openmotion | TypeScript 全栈应用、桌面客户端和云端版本。Apache-2.0。 | 开源 Agent 视频工作室，可根据参考视频制作可编辑的动态图形和视频。 | ★21875（2027-01-01） | Apache-2.0 | 根据参考视频制作动效；应用品牌套件 |
| movieroll | Python 3.12、PyTorch、CUDA；提供基础模型和蒸馏模型，以及 Agent skills。GitHub 显示自定义或无法识别的许可证。 | 北京大学与腾讯混元的长视频生成框架，支持单事件和按顺序排列的多事件提示。 | ★1269（2027-01-01） | 未查到 | 单提示文生视频和图生视频；按顺序的多事件视频生成 |
| the-72nd-chair | Python 工具和服务脚本。GitHub 未标注许可证。 | 虚构的 72 位猫咪交响乐团项目，每位乐手都有独立的乐谱、动作和完整音轨。 | ★4（2027-01-01） | 未查到 | 在线逐个收听每位乐手；查看全部乐手 |
| unlimited-svg | Python。MIT。 | 百度开源的图像转 SVG 项目，并附带评估矢量化结果的基准。 | ★6368（2027-01-01） | MIT | 图像转 SVG；基准包含 15 类共 500 张图片和细粒度检查项 |
| kawaii-shorts | Python、Style-Bert-VITS2、Agent Skill。代码 MIT，示例角色素材 CC BY-NC-ND 4.0。 | 根据角色 PSD 和脚本生成带配音、字幕和动作的竖屏短视频，可仅用 CPU 运行。 | ★18（2027-01-01） | MIT | 输出 1080×1920、30 FPS 视频；CPU 渲染 |
| liteca | Python；提供 ComfyUI 等后端适配。Apache-2.0。 | 通过节省内存的特征缓存加速扩散模型生成的研究项目，支持多种视频模型。 | ★445（2027-01-01） | Apache-2.0 | 支持 MiniMax-H3、HunyuanVideo 1.0 和 Wan 2.1；ComfyUI 集成 |
| sfumato-tela | C++20、CUDA，提供 CLI、服务器和 Agent Skill；支持 INT4 和 NVFP4 权重。GitHub 未识别标准许可证。 | 用 C++20 和 CUDA 编写的推理引擎，运行 MiniMax-H3 音视频生成、图像编辑和放大。 | ★3535（2027-01-01） | 未查到 | MiniMax-H3 视频和音频生成；Ideogram 4.6 图像编辑 |
| muse-inference | Python 3.11+；支持 Apple Silicon、NVIDIA CUDA 和 AMD ROCm。Apache-2.0。 | Meta 的 Muse 模型本地推理工具，无需 API 密钥即可在自己的电脑上运行。 | ★796（2027-01-01） | Apache-2.0 | 本地运行 Muse 模型；支持三种硬件平台 |
| nano-inkling | PyTorch、Triton、CUDA、C++。MIT。 | 为循环混合专家模型 Inkling 2 Mini 编写的轻量本地推理引擎，减少显存占用。 | ★36（2027-01-01） | MIT | 本地运行 Inkling 2 Mini；降低 GPU 内存使用 |
| chjepa | Python；项目声明不使用 DINOv2、ImageNet 或 transformers。GitHub 未识别许可证。 | 不使用预训练视觉权重的联合嵌入预测架构实现，用于物理轨迹预测和机器人规划。 | ★63（2027-01-01） | 未查到 | 物理轨迹预测；多模态未来预测 |
| stateflow | Python；分阶段训练脚本。GitHub 未识别许可证。 | 香港大学与 Adobe Research 的视频世界模型研究，模拟物体离开画面后状态如何继续变化。 | ★35（2027-01-01） | 未查到 | 训练和运行考虑画面外状态的视频世界模型 |
| driverender | Python、PyTorch。Apache-2.0。 | 以几何为约束、用少量步骤生成新相机轨迹下驾驶视频的生成式渲染项目。 | ★136（2027-01-01） | Apache-2.0 | 沿新相机轨迹生成驾驶视频；1 至 4 步生成 |
| localmaxxer | Rust 和应用前端；支持 Windows、Mac 和 Linux。MIT。 | 本地大模型运行工具，可从 SSD 流式读取权重，运行超出显存和内存的模型。 | ★1547（2027-01-01） | MIT | 离线本地推理；运行超过显存的模型 |
| openblocks-ui | JavaScript。GitHub 未识别标准许可证类型。 | 让现有 AI 生成可交互界面的开源框架，例如图表、计算器和模拟实验。 | ★136（2027-01-01） | 未查到 | 交互图表；计算器 |
| formalgen | Python、Lean。Apache-2.0。 | MIT 实验室的科研工具，将论文中的物理机制转换成数学模型，用 Lean 检查后进行模拟。 | ★140（2027-01-01） | Apache-2.0 | 提取机制；形式化检查 |
| h3-ncnn-vulkan | C++、ncnn、Vulkan；文本编码器和 DiT 使用 BF16，视觉部分和 VAE 使用 FP32。Apache-2.0。 | 使用 ncnn 和 Vulkan 运行 MiniMax-H3，从文字、关键帧或多模态参考生成视频和立体声音频。 | ★3220（2027-01-01） | Apache-2.0 | 文字生成视频和音频；关键帧生成 |
| litchicore | Python，包含 LitchiSim 模拟器。Apache-2.0。 | 面向物理 AI 和机器人学习的任务导向物理模拟器，根据任务决定需要模拟哪些交互。 | ★326（2027-01-01） | Apache-2.0 | 机器人任务仿真；接触和形变模拟 |
| xirtus-soma | Rust，可选 Python 包；支持 Linux、macOS、Windows 和嵌入式环境。GitHub 未识别标准许可证类型。 | 不修改基础权重即可适配开放权重模型的打包格式、验证器和本地工具。 | ★228（2027-01-01） | 未查到 | 打包和验证模型适配；运行适配配方 |
| physcast | 神经物理模拟器，在 MOVi-C 等数据集上评估。 | 南洋理工大学的神经模拟研究，用神经网络实时预测刚体物体的物理运动。 | 预览可用；light | 未查到 | 刚体运动预测；交互式查看预测与真实结果 |
| minimax-h3-looped | Python；包含基础 DiT、细化增量、视频和音频 VAE 及编码器的统一检查点。GitHub 未识别标准许可证类型。 | 在 MiniMax-H3 上重复计算扩散 Transformer 深度的视频和立体声音频生成模型。 | ★17（2027-01-01） | 未查到 | 生成视频和 32 kHz 立体声音频 |
| prism-roleplay-2-mini | Qwen3-4B LoRA 微调。 | 基于 Qwen3-4B 微调的小型角色扮演模型，适合配置较低的笔记本电脑。 | 未查到；light | 未查到 | 角色扮演对话；角色内心想法 |
| inkling-2-mini-thinkingless | 对 5 层注意力输出权重进行闭式秩一编辑。Apache-2.0。 | 不经训练、直接编辑 Inkling 2 Mini 权重而得到的版本，旨在减少推理长度。 | 未查到；light | Apache-2.0 | 替换原版 Inkling 2 Mini；使用独立适配器 |
| openfrontier-10k | Parquet 数据集，包含训练集、偏好数据和采样轨迹。MIT。 | 面向小型开放模型后训练的多教师推理数据集，包含经过程序验证的解答。 | 未查到；light | MIT | 监督微调；偏好优化 |
| nvidia-dory-2 | Gated DeltaProduct 与注意力混合架构，GGUF 格式。OpenMDW 1.1。 | NVIDIA 的 40 亿参数循环语言模型，通过重复运行共享层增加每个 token 的计算量。 | 未查到；light | 未查到 | 通用推理；llama.cpp 运行 |
2026-11-27 每日精选补入 ming-image-0-2-design、lingbot-navi、cloudflare-search-for-agents、inference-proofs 和 posts-design-mcp。前两者是蚂蚁系的开源模型（设计出图与带空间记忆的导航）；Cloudflare 把站内 Agent 搜索做成托管开关；Inference Proofs 比较的是可验证推理成本而不是智能；posts.design 把真实品牌发布图库接到 Agent 技能上。

| inkling-2-mini | 26.4B looped MoE，中间 12 层循环 3 次，NVFP4/MXFP8，约 20GB | 开放权重本地多模态模型，官方强调 agentic coding 和少写思维链 | 2026-11-20 发布；多数基准为官方自报；AA Index 20.1 | Apache-2.0 | 要在笔记本上跑开放权重编程/Agent 模型 |
| daisyrose-27b | 基于 Qwen3.8-27B，只做 RL、无 SFT/蒸馏（自述），Apache-2.0 权重 | 长程 agent 任务微调的即插即用替代权重 | Terminal Bench 4.1 等为官方自测；训练代码未查到 | Apache-2.0 | 已在用 Qwen3.8-27B 栈、想换一版 RL 过的权重 |
| stickman-video-director | Muse 用的 SKILL.md + 参考契约，基于 kaomei 上游（MIT） | 分场生成、配音、代码合成 BGM、ffmpeg 拼接验收返修 | 当天适配发布，★20；绑定 Muse 工作流 | MIT | 要让 Muse 按规范产出火柴人故事短片 |
| lingsante-3-1-flash | Hybrid-linear MoE，560B 总参 / 25B 激活，1M 上下文，MIT 权重 | 医疗推理、长程工作流和职业行为对齐（基准为官方自报） | light；需多卡高端 GPU；刚发布 | MIT 权重 | 要自托管的专业医疗文本模型 |
| lingsante-3-1-air-vl | 原生多模态 MoE，124B / 5.5B 激活，256K 上下文 | 影像报告、健康评估、检索和医疗 GUI（需外部环境） | light；官方分数本次未读到 | MIT 权重 | 要开源权重的医学影像与报告模型 |
| pan2 | GLP：LLM 写结构化世界状态 + 29B MMDiT + Wan 2.2 VAE | 按文本动作模拟最长约 20 秒视频后果 | ★107，HF 342 赞；本地推理很重 | Apache-2.0 | 要开放权重做动作后果推演的世界模型 |
| tunelm | LFM3-1.7B + LoRA SFT + GRPO，输出可执行 Strudel | 把音乐描述变成可在浏览器里播放和编辑的乐谱代码 | ★0；有在线演示和 HF 权重；评测为自报 | 文档自称 AGPL-3.0-or-later | 要「描述→可编辑乐曲代码」的小模型 |
| tufazip | 163M Transformer + 算术编码，压缩时在线学习 | enwik9 无损压到含解码器约 105.39 MB（自报） | 研究提交；双 B200、压缩/解压各约一周 | MIT | 研究「预测即压缩」，不是日常 zip |
| glm-5-4 | 约 750B 底座上 28 层循环 2 次的 Loop Transformer，1M 上下文 | 编程套餐旗舰，官方定位 Generalized Coding（视频/游戏/CAD 等） | light，闭源服务；权重和 API 尚未开放；数字为官方自报 | 未开放权重 | 要在 Claude Code 等工具里试用智谱循环旗舰，且能接受暂无权重 |
| deepseek-v4-1-flash-1214 | 开放权重模型，MIT，1M 上下文，并行工具调用 | 更强的 Agent 能力和更短的端到端任务时间 | Hugging Face / ModelScope 发布；基准为官方自报 | MIT（权重） | 需要便宜、开放的 Agent 模型 |
| mini-frontier-lab | Python，Harbor 任务，Daytona/Modal 沙箱，29 个训练任务 | 评测 Agent 能否完成真实规模的 LLM 训练与优化工作 | ★120，多数任务需 8 张 H100/H200 | MIT | 研究 Agent 自动化 AI 研究的能力 |
| amphionlive | TypeScript/Rust harness + 开源全双工语音模型（0.6B–9B）+ 55.8k 小时数据 | 用语音和编码 Agent 边说边做、随时打断 | ★300 | Apache-2.0 | 给 Claude Code、Codex 等加本地语音交互 |
| cadground | TypeScript + Three.js + 本地 Node 服务，MCP，虚拟无人机视角 | Agent 在真实扫描中巡查、测量，重建可编辑 CAD 并与扫描对照 | ★26，2026-11-07 建仓；精度未独立验证 | GPL-3.0 | 建筑、设备和场地扫描的测量与 Scan-to-CAD |
| pubbug | Next.js + 本地 Companion 调用 Codex/Claude Code/Antigravity，MCP，浏览器扩展 | 审查论文中的数字和源数据，程序独立重算 Agent 提出的证明，社区复核 | ★7，2026-12-13 建仓 | MIT | 投稿前自查或公开审查论文数据 |
| llm-for-zotero | Zotero 插件，可接 API、本地模型、Codex App Server、Claude Code | 在 Zotero 阅读器里问答、带可跳转引用，Agent 模式整理全库 | ★3,763；Agent 模式为 beta | AGPL-3.0 | 在 Zotero 里用 AI 阅读和整理文献 |
| ruddle | 闭源 macOS 设计工作区，接 Codex、Claude Code、Antigravity，设计和代码存 Git | 点选元素给 Agent 留言做 UI 设计和原型，动效板做带声音的发布片 | 商业订阅，7 天试用；评论区发现 | 闭源 | 想在画布上指给 Agent 看并做设计和动效的 Mac 用户 |
| mistral-5-nemochonk | 从零预训练 MoE，shortcut MoE + MTP + GDP 线性注意力混合，MXFP4，vLLM 分支 | Nano 95.2B/6.7B 激活单卡可跑，Flash 422.1B/24.1B 激活；1M 上下文，图文输入，推理强度可调 | 预览版；基准为模型卡引用的 AA 评测 | Mistral 5 Ecosystem Open-Weight License（MaaS 和年收入超 10 亿美元组织需另签约） | 自托管的前沿级开放权重模型 |
| paperdraw | Claude Code/Codex harness，Markdown 角色与指南 + Python 脚本，多画师并行 | 论文 Figure 1、实验图、表格和附录的绘制、挑选、校对和 LaTeX 安装 | ★629，2026-12-16 建仓 | Apache-2.0（依赖 PyMuPDF 为 AGPL） | 给论文做出版级矢量配图 |
| embeddinggemma-biomed | Gemma 4 架构多模态嵌入，2.7 亿文本 / 4.4 亿图文，768 维，8192 token | 医学影像、临床文本和单细胞数据的本地检索、分类和 RAG | 2026-12-17 发布；基准为官方博客自报；模型卡需申请访问 | HAI-DEF Terms of Use | 医院内网或端侧的私有医学检索 |
| perplexity-hydra-1-flash | 321B MoE，基于 GLM-5.3-Flash 异步强化学习后训练；Rust 研究 harness | 单 Agent 或多 peer 协作的网页研究，peer 间共享消息板 | harness ★79；评测为模型卡所列 | 权重 MIT；harness Apache-2.0 | 自托管或经 API 使用的多 Agent 深度研究 |
| caramel-2 | 1.1B TTS，Python + MLX，声学模型 + 流匹配 + 声码器，多候选择优 | Apple Silicon 离线合成，两个英语声音、六种语气、犹豫和停顿 | ★682；WER 和 UTMOS 为自报 | Apache-2.0 | Mac 上本地、接近真人表达的语音合成 |
| chonkengine-dual-sparks | C++20/CUDA，MXFP4/MXFP8，MTP 投机解码，双 DGX Spark RoCEv2 TP=2 | NemoChonk Nano 的专用推理服务，支持图像和 1M 上下文 | ★1，评论区发现；性能为自报 | Apache-2.0 | 在 DGX Spark 或 Blackwell 上部署 NemoChonk Nano |
| muse-glimmer-1-5 | 30B 稠密多模态开放权重，INT4 / NVFP4 量化，DFlash-2 草稿模型；muse-inference 推理包 | 单张消费级 GPU 或 Mac 上本地运行的 Agent 和编程模型，图像和视频输入 | 2026-12-18 发布；基准为 Meta 博客自报 | Apache-2.0 | 本地部署的 Agent 编程模型 |
| gemini-helium | 闭源，改编自 Gemini 4 Hydrogen，1M 上下文，思考档含 minimal | 高并发、并行子 Agent 和日常编程，输出 token 更少 | 2026-12-18 发布；效率数字多为 Google 内部测试 | 闭源 | 通过 API 使用的高并发编码和 Agent 任务 |
| flashprove | Lean + Rust 验证器 + vLLM，零知识证明，架构隐藏和安全防护证明 | 证明服务商的回复与事先承诺的模型一致，不泄露权重 | ★1.2k，研究原型，不维护；性能为自报 | Apache-2.0 | 研究可证明推理和模型服务审计 |
| gpt-live-1-2 | 闭源全双工语音模型，扩展到实时视频 | 同时听、说、看，ChatGPT 实时视频和屏幕共享，API 可构建语音 Agent | 2026-12-18 发布；基准为 OpenAI 自报 | 闭源 | 实时语音加视频的助手和语音 Agent |
| qvac-grid | SGLang 的 C++20/LibTorch 移植，服务进程无 Python，内核提前编译 | NVIDIA GPU 服务器上的多模型 LLM 推理，OpenAI 兼容接口 | ★64，2026-12-17 建仓；性能为官方自报 | Apache-2.0 | 在 GPU 服务器上部署 DeepSeek、GLM、Qwen 等模型 |
| mtva-bench | Python，模拟来电者完成整通电话，裁判按四项能力打分 | 评估级联式语音 Agent 中的 LLM：质量、延迟、成本和拟人程度 | ★99；测试集私有；排行榜为自报 | Apache-2.0 | 为电话语音 Agent 挑选 LLM |
| oxil | Rust + C++20，libmlx 加手写 Metal 内核，TQ4 KV 缓存，NVMe 会话恢复 | Apple Silicon 上运行 Qwen4-35B-A3B 和 Mistral 5 Nano 的长上下文推理 | ★75，v0.1.9，评论区发现；性能为自报 | Apache-2.0 | 在 Mac 上本地跑长上下文编码 Agent |
| hy4-1-flash | 220B 级多模态 MoE，约 12B 激活，混合注意力、LatentMoE、Engram，1M 上下文 | 开放权重，面向办公文档、前端生成和电脑操作 | GitHub ★51（2026-12-25）；基准为官方自报 | Tencent Hy License | 服务器上自托管的低成本多模态与电脑操作模型 |
| loyal-puli-1-5 | Muse Glimmer 1.5 30B 的三值权重，约 6.9 GB，MLX / CUDA 打包运行 | 本地助手与工具调用，131K 上下文，仅文本 | HF 41 likes（2026-12-25）；分数为自报 | No Anthropic License v1.0 | 在普通笔记本上跑压缩后的本地助手模型 |
| opentv | Electron + 本地文件夹 + MCP，编码 Agent 驱动短剧流程 | 短剧和动态漫的模板化制作、改编和成片 | ★2465（2026-12-25），Apache-2.0 | Apache-2.0 | 用编码 Agent 做竖屏短剧工作流 |

| ling-3-3-flash | 混合线性 MoE，560B 总参 / 25B 激活，KDA + CSA，1M 上下文 | 文本、图像、视频多模态开放权重 | HF likes 204（2026-12-26）；基准为模型卡自报 | MIT | 多卡服务器上自托管的多模态与长任务模型 |
| braintoken | 模态卷积 + 24 层 Transformer + 8 组码本量化 | 把跨物种神经和行为信号变成离散 token 并可重建 | ★43（2026-12-26），评测未完成 | Apache-2.0 | 神经科学信号的统一 tokenization |
| brainmu-mcp | Python MCP，BrainToken + BrainRosetta | 让编码 Agent 用自然语言做脑信号编码、对齐和对照 | ★11（2026-12-26） | Apache-2.0 | 用 Codex 或 Claude Code 做神经数据分析 |

| bloodshot | Blood 代码制片，路径追踪 + 模拟 + 剪辑 + 声音 | 用代码和编码 Agent 制作确定性逐帧影片 | ★2982（2026-12-27），0.1.0 | MIT | 用代码做 3D 和动效成片 |
| horizonkv | MLX/Python 分层 KV，冷 int8 块放到 NVMe | 冻结模型的长上下文，GPU 活动 KV 近似恒定 | ★383（2026-12-27），v0.2.1；数字为自报 | MIT | 本地长上下文推理和会话恢复 |
| llama-blood | Blood 推理引擎，Metal/CUDA，共享前缀多 Agent 解码 | 多个本地 Agent 共用长提示，提供 OpenAI/Anthropic 接口 | ★143（2026-12-27）；倍率为自报 | MIT | 本机并发 Agent 共享系统提示 |
| pixrenderer | Wan2.2-TI2V-5B 改造，推理无 VAE，流式结构到视频 | 把灰盒、骨架等结构视频渲染成成片 | ★152（2026-12-27）；速度显存为自报 | Apache-2.0 | 游戏预演和结构控制的视频生成 |
| shipvoice | Python 工具包，LiveKit Agents 外围组件 | 语音隔离、记忆、检索、SFU 适配和业务插件 | ★17（2026-12-27） | MIT | 给已有 LiveKit 语音 Agent 补工程组件 |

### 分析
2026-11-29 每日精选补入 llm.asm、Sage-Med-Preview、OS-Omni、Songe、demo-studio、openset-llm 和 FLYX。llm.asm 把小模型推理压到纯汇编和裸机，和 llama.cpp 不是同一类日常引擎；openset-llm 是 llama.cpp 分支上专攻无 GPU、8GB 跑三值 27B 的补丁，标题速度绑定 AVX-512 且为自报；FLYX 则是面向 NVIDIA 的单文件 GPU 引擎。Songe 补上「在本机 Agent 使用中持续改进本地模型」这一层，效果还没有公开基准。demo-studio 和已有的 product-demo-agent-toolkit 一样录真实产品，但更强调计划、预演和镜头质检。Sage-Med-Preview 是实验室医学多模态权重，成绩为自报，和 LingSante 系列对照时要注意它几乎没有可查源码。OS-Omni 是跨平台 Computer-Use 评测，和库内那些操控工具不是一类。

2026-11-27 补入 inkworks-skill：它不是游戏工作室，而是用解析运动学做可逐步检查的 3D 原理页，和 sprite-stacking、3d-os-scenario-skills 那些资产/特效技能不在同一条线上。

可以分成 7 组：模型（表中前几行）、推理和效率（kimi-k3-in-c、ferrite、mlx-serve、latent-sparse-attention、xerj-query-1）、权重和训练（nesformer、权重空间编程-mit、oumi-faie）、评测（rsi-inference-bench、science-s-last-exam、vybbench）、学习和科研（deeptutor 到 archimedes-reynolds）、内容创作（视频、动效、设计、写作），以及语音（cicada-知了、hy-simulmt、argument-cat、phonic-1）。

结论 1：模型组全部是 light 分析，因为只有官方博客或 API，没有可验证的代码。开放权重小模型（twil-8b、sensenova-loop-9b-preview）适合本地实验；大模型（mistral-large-4、longcat-2-5）的价值更多在于部署选项。基准数据都是厂商自报。

结论 2：最有技术含量的是「权重即程序」这条新路线：nesformer 用编译器写权重，权重空间编程-mit 让 LLM 推理后改权重，两者方向相反、互相补充。推理效率方向的 kimi-k3-in-c（极限省内存）、ferrite（全 Rust）、latent-sparse-attention（长上下文）都还以自报数据为主，生产可用性需要自己验证。

结论 3：内容创作类是数量最多的一组，而且几乎都以技能或 MCP 的形式交付，说明「LLM 加确定性工具链（ffmpeg、Playwright、Metal、GSAP、Manim）」是目前做可控内容生产的主流方式。lieflat 的写作与可视化技能（去 AI 味、公文、风格蒸馏、示意图、代码短片）把「先测量再改、先确认再写」写进了流程，但多用非商用许可。math-to-manim 把数学影片做成可重复跑的开源工具链。推理底座方面，llama-cpp 发布 v1.0.0 给出 API 稳定承诺，edge0 则用 latent-MoE 加流式权重把 100B 级开放权重模型压到单卡（数据自报）。评测方面，agent-initiative-benchmark 首次把「该不该说话、发给谁」计分，与只比 harness 的 frontier-harness-eval 互补；frontier-harness-eval 补上了「只换 harness、不换模型」的公开对照；tracetrial-bench 则进一步把任务通过和 harness 轨迹是否可靠拆开计分，两者不宜直接比百分数。其中涉及他人肖像和 IP 的 ai-character-swap、gif-factory，以及依赖逆向接口的 zhihu-mcp，存在合规风险。

2026-11-15 补入的 mirobody 是库内第一个健康数据项目：核心是离线 LOINC/UCUM 标准化与逐数溯源，再通过 MCP 给 Agent 用，延续了「LLM + 确定性工具链」的结论。

2026-11-16 补入四项：rea-video（拆解视频）与 hyperframes（HTML 渲染视频，8.5 万星）构成内容创作组里「拆解→重做」的两端，继续印证「LLM + 确定性工具链」结论；yogurt 是全本地会议纪要，可与 cicada-知了 对照；评论区发现的 weight-space-index 把 权重空间编程-mit 的交互式分析做成静态工具，但数字全部自报，待复现。

2026-11-16 补入 gemini-4-hydrogen：与模型组其他条目一样只能 light；值得注意的是第三方 Artificial Analysis 指数（51）已高于同家族的 Argon，但单任务成本也高于同档对手，选型要看任务是否吃推理深度。

2026-11-17 补入两项：paper-orchestra 是学术写作的完整多 Agent 流水线，和写作风格技能、ingar30-reviewer（审稿）互补；gmclip 把本地剪辑做成人和 Agent 共用的命令表，继续印证内容创作组「LLM + 确定性工具链」的结论，不过目前只支持 Mac 预发布。

2026-11-18 补录里最值得看的是 Harness² 和 earshot：前者是改进整个 Agent 套件的研究框架，后者给编码 Agent 补上本地听觉和可复现声音。Cinetic、stick-scene 和手绘绘本技能继续扩展「用技能做视频/动画」；edulab 是可验证的讲题技能，不要和站点 WeduLab 混为一谈。inference-optimisation-skill 的收益数字为发帖自报。

2026-11-19 补入库内第一对交互世界生成对照：genie-4 是闭源产品，强调走进世界、实时改环境和原生音频，但只有 Ultra（及 Pro 候补）能用；评论区发现的 hy-nomas 提供开源实现和权重，用文本和相机按片段续写视频，标准推理偏多卡。两者都还没有被第三方系统评过长期一致性，官方也承认世界保持仍是研究问题。

2026-11-20 补入两项内容创作工具，继续印证「LLM 加确定性工具链」：product-demo-agent-toolkit 录的是真实产品界面，和 hyperframes / lieflat-code-video 的代码生成画面不同；easyclip 与 gmclip 一样从长视频剪短片，但走 Claude 技能/MCP，并把人脸布局、字幕等放进付费档。

2026-11-21 补入两款开放权重模型（均为 light，因没有训练源码）和一项 Muse 视频技能。Inkling 2 Mini 用 looped MoE 做可本机运行的编程模型，AA Index 20.1 为第三方指数，其余多数基准为官方自报；DaisyRose-27B 则在 Qwen3.8-27B 上只做 RL（自述）。stickman-video-director 继续内容创作组「技能 + ffmpeg 等确定性工具」的路线，但绑定 Muse。

2026-11-22 每日精选补入 last30days：星标很高的跨平台近 30 天舆论研究技能，补上库内此前缺少的「搜人正在说什么」这一层；完整来源往往要自备密钥或登录，当天是趋势曝光而不是首次发布。

2026-11-23 每日精选补入两项蚂蚁医疗开源权重和 PAN 2。LingSante-3.1-flash / air-VL 补上库内此前缺少的专业医疗生成模型，基准多为官方自报，且明确不是医疗器械；flash 偏大规模文本，air-VL 偏影像和 GUI。PAN 2 把开放权重世界模型从 Hy-Nomas 的「按轨迹续写」扩展到「先模拟动作后果」，可与闭源的 Genie 4 对照，但本地推理很重，当天热门帖是第三方演示而非官方首发。

2026-11-23 每周书签补入 tunelm 和 tufazip。TuneLM 把自然语言音乐描述变成可执行的 Strudel 代码，补上库内「代码做声音」里缺的专用微调模型，训练和听感数字为自报。tufazip 是以 Transformer 为唯一预测器的无损文本压缩研究记录，压缩率可核对，但耗时和硬件决定了它不是实用工具。
2026-11-24 每日精选补入 GLM-5.4：智谱把 Loop Transformer 做成约 750B 的旗舰编程模型，和 inkling-2-mini 这类可本机跑的小循环模型不在同一档；当天只对 Coding Plan 等产品开放，权重和 API 尚未放出，对标 2T–3T 与速度数字均为官方自报，官方也承认容易陷入过长思考。

2026-12-15 每日精选补入 deepseek-v4-1-flash-1214、mini-frontier-lab 和 amphionlive。DeepSeek-V4.1-Flash-1214 是当天开放权重的 Flash 档升级，重点是 Agent 和并行工具调用，基准为官方自报。Mini-Frontier-Lab 评测 Agent 做模型训练研究的能力，是库内评测类里的新方向。AmphionLive 把开源全双工语音模型和编码 Agent 结合起来，和 smitline、poinky 等语音入口相比自带模型和训练数据。

2026-12-16 每日精选补入 cadground、pubbug 和 llm-for-zotero。CADground 让 Agent 驾驶虚拟无人机在真实扫描里测量和重建 CAD，和 lato-2、idol 这类三维生成工具用途不同。PubBug 专注核对论文数字和源数据，由程序重算证明，和写审稿意见的 ingar30-reviewer 互补。LLM for Zotero 嵌在 Zotero 阅读器里帮助阅读和整理文献，约 3.8k 星，但不是当天发布的新项目。

2026-12-17 每日精选从 Cinetic v3 发布帖评论区补入 ruddle，并更新 cinetic 到 v3。Cinetic v3 新增独立的 cinetic-studio 技能，不绑定渲染器，并加入合成工具、声音与画面同步和导出检查。Ruddle 是闭源 Mac 设计工作区，把界面设计、原型和动效视频放在一起，作者在评论区称它适合配合 Cinetic；没有源码，只做轻量分析。

2026-12-18 每日精选补入 mistral-5-nemochonk、paperdraw、embeddinggemma-biomed、perplexity-hydra-1-flash、caramel-2，以及从 Mistral 发布帖评论区发现的 chonkengine-dual-sparks。Mistral 5 Flash 与库内 deepseek-v4-1-flash-1214 直接竞争：模型卡显示两者综合指数接近，但 Flash 的编程 Agent 指数落后；Nano 主打单张数据中心 GPU。Hydra 1 Flash 是在 GLM-5.3-Flash 上做多 Agent 强化学习后训练的研究模型，和 deep-research 类技能不同，它同时提供模型和 harness。EmbeddingGemma for Biomedicine 是库内首个医学嵌入模型，和 sage-med-preview 等生成式医疗模型互补。PaperDraw 专注论文配图，和 paper-orchestra 的完整投稿流程、pubbug 的论文数据审查互补。Caramel-2 是本地 TTS，和 amphionlive 的全双工语音对话 Agent 用途不同。

2026-12-19 每日精选补入 muse-glimmer-1-5、gemini-helium、flashprove、gpt-live-1-2、qvac-grid、mtva-bench，以及从 Mistral 社区作品帖评论区发现的 oxil。Muse Glimmer 1.5 是 30B 稠密开放权重模型，和 mistral-5-nemochonk 的 Nano 同属可本地或单卡部署的开放模型，但更强调消费级硬件。Gemini Helium 是库内 gemini-4-hydrogen 的后继，价格相同，重点是同等智能下更省输出 token。FlashProve 和 inference-proofs 直接相关：后者比较各证明系统的成本，前者是 Anthropic 的证明系统实现，新版加入架构隐藏和安全防护证明。GPT-Live-1.2 是闭源的语音加实时视频模型，和开源全双工语音 Agent amphionlive 定位不同。QVAC Grid 是面向 GPU 服务器的通用 C++ 推理引擎，和专为 NemoChonk Nano 与 DGX Spark 优化的 chonkengine-dual-sparks 不同；OXIL 同样支持 Mistral 5 Nano，但面向 Apple Silicon Mac。MTVA-Bench 是库内第一个专门评估电话语音 Agent 所用 LLM 的基准，测试集不公开。

## 其他（未做对比）

`other` 类是教育站、效率工具、内容聚合等杂项，彼此关联很弱，所以不做整体对比；每个项目的 `analysis.comparison` 里有点对点的参照。其中可以对照着看的有：

- 教育交互：cn-math-taxonomy（知识图谱加诊断）、wrong-notebook（错题闭环）、wedulab、edulab 是另一项目（开源讲题技能，不要和 WeduLab 站点搞混）、atlas-of-physics、protocol-explorer、3d-periodic-table、江山地图、cs329z（斯坦福 Agent 工程公开课）、magic-english-buddy（儿童英语阅读冒险）、xiaoai-doubao（把小爱音箱改成英语口语玩伴，有刷机和云端语音风险）、learn-arduino（入门站，本次页面 403）、square-circle-perceptron（感知机手绘实验）
- 知识聚合：hacker-papers、hackerbooks、lex-fridman-中文学习站、xnews（海外长文中文改写站）、x-article-hub（人工挑选的 X 长文归档）、musk-daily（马斯克动态日报）、elon-musk-cn（马斯克访谈中文精读与跳转）、what-new-ai-in-x（按模型与产品切的 X 合集档案）、lastbook（离线生存知识库）
- 算法可视化：astar-visualizer（Antigravity 生成的 C++ A* 寻路可视化，评论区发现）
- 前端/桌面组件：gpui-kit（Rust + GPUI 桌面框架，2 万星）、islandcn（React 灵动岛组件）、mdxcn（MDX 文档组件）、cockpit-ui（九十年代机甲座舱风 Web Component，含 Agent 全息状态）、rubber-hose-ui（同一作者的橡皮管卡通控件）、pinball-ui（同一作者的弹球机风零依赖控件，含技能）、cui（零依赖 C99 UI，附 cui-rs）、nsgo（Go + 各平台原生控件，0.1.0）
- 画布与设计：dessn（闭源，自研 Rust HTML 渲染器的设计画布）、gpucanvas（开源 WebGPU 无限画布，评论区发现）、isoui 与 colorfigures（April Zhu 的两套 UI 插画语言）、ink-studio（像素风高斯溅射工具包）
- 卫星可视化：watched-earth（某地本周被哪些卫星拍到）、azmth（实时卫星 3D 地球，评论区发现）
- 地图与三维地理：reearth-visualizer（可分享的 WebGIS 故事）、3d-tiles-renderer-js（3D Tiles 渲染库，有火星示例）
- 素材与演示合集：3dgarden（免费网页优化 GLB）、phc-pixel-heat-city（制作中的等距像素城市包）、waggles（three.js 演示合集）
- 效率工具：duodesk、theysay、quairone、terminus-notes、gr8r-studio、wowtype（Linux 拼音输入法）、mole（Mac/PC 清理 CLI，7.5 万星）、cassotis-ime（跨平台开源拼音输入法「言泉」）、harper（离线英文语法检查）、phonebox（安卓旧机当桌面副屏）、kiri（Rust 容器运行时，Docker API 兼容）、jiff（Rust 1.0 日期时间库）、bootvine（Linux 启动进度树）
- 本地笔记：quiet-md（Rust + GPUI 原生笔记，文件就是本地文件夹，可导入 Obsidian）
- 纯代码短片：aero-scarborough-fair（零依赖歌声物理建模 + Canvas 水彩短片）
- how-its-wired、lexifina、nospeaker 是本周书签新增的 other：分别是家庭用电启蒙页、法律形式化仓库、以及把 Mac 触控板当扬声器的演示，彼此不可比，只和各自邻近条目对照（教育页、Lean 项目、硬件恶作剧）。

- 机器人与仿真：inspatio-r2s2r（2026-12-15 每日精选新增，InSpatio 开源的真实—仿真—真实操作流水线，用仿真示范训练策略并部署到双臂真机）可与 openrocode（机械臂的「三维电脑操控」套件）和 lingbot-navi（场景导航模型）对照，三者分别对应训练数据生成、操作接口和导航。

## 2026-12-19 书签补采增量对比

| 项目 | 类别 | 星标（2026-12-19） | 许可 | 一句话定位 |
|---|---|---|---|---|
| `tsubunova` (TsubuNova) | game | ★144 | MIT | 浏览器离线运行的开源 3D 游戏特效（VFX）编辑器，无需 Unity/Blender 或 API Key。 |
| `rustyard` (Rustyard) | other | ★444 | MIT | 面向 Rust 生态的反向开源应用商店，按你当前嫌臃肿的老软件搜索高性能 Rust 平替。 |
| `motion-sdk` (Motion SDK) | game | ★32 | APACHE-2.0 | 确定性 Rust 物理引擎（原生与 WASM 位级一致），v0.5.0 发布 10 万刚体基准。 |
| `ply2d` (ply2d) | game | ★2820 | MIT | 6.9 KiB gzip 零 WebGL 的 2.5D 像素精灵堆叠引擎，附 AI Agent 技能与模型导入器。 |
| `apple-flito` (Apple FLiTo) | llm-tools | — | 未标注/闭源 | 苹果发布的单图一步转 3D 高斯泼溅（3DGS）开放权重模型。 |
| `voxt-dictation` (Voxt Dictation（SGLang 博客）) | llm-tools | — | 未标注/闭源 | SGLang 团队披露 Voxt 语音听写加速方案：将 speculative decoding 引入 ASR。 |
| `baku` (Baku) | game | — | 未标注/闭源 | 面向 AI 智能体的 Blender 工具（Psychoscript），支持 GPU 流体与贴图直烘 glTF。 |
| `animajs` (AnimaJS) | game | ★134 | MIT | 面向 Three.js/WebGPU/WebGL 2 的开源动态动物 3D 模型库（基于实拍动作分析）。 |
| `susuki` (Susuki) | game | ★198 | MIT | 面向 AI 智能体的开源 Rust + WebGPU 像素游戏引擎（零 3D 网格，纯像素切片+代码）。 |
| `humanoit` (Humanoit) | game | ★2579 | MIT | 浏览器端开源 MetaHuman 竞品（MIT），支持解剖级手部/角色编辑与原生 MCP。 |
| `opendesign-tv` (OpenDesign TV) | llm-tools | ★1505 | APACHE-2.0 | 开源全栈 AI 短剧/影视工作台（BYOA+BYOK），22 种 Agent 通过 35 个 MCP 工具操控画布。 |
| `everos-voiceprint` (EverOS-VoicePrint) | llm-tools | ★36 | MIT | 端侧 3D-Speaker 声纹识别 + FunASR 转写 + EverOS 多人独立长期记忆方案。 |
| `pocora` (PoCoRA) | llm-tools | — | 未标注/闭源 | 单张图片生成便携、跨平台兼容的 3D 写实虚拟形象，支持 Web/Unity/UE/Blender。 |
| `realtime1-mini-thinker` (FishAudio Realtime1-Mini-Thinker) | llm-tools | — | 未标注/闭源 | 开源权重全双工端到端语音模型，支持随时打断、边听边想与情绪感知。 |
| `dust-sandflow` (Dust (Sandflow)) | llm-tools | ★128 | APACHE-2.0 | 2B/4B/9B 小规模开放权重模型，将文本/图片/图纸转为可编辑 Python 3D 程序与 GLB。 |
| `code-any-shape` (Code-Any-Shape) | llm-tools | — | 未标注/闭源 | 单张图片生成可编辑 3D 程序代码的开源研究项目（Dust 评论区提及，含 CAS-600K）。 |
| `agent-reach` (Agent Reach) | agent-eng/dev-efficiency | ★121999 | MIT | 零 API 费用让 AI 智能体一键读取与搜索 X、Reddit、YouTube、B 站、小红书、GitHub。 |
| `orbit` (Orbit) | agent-eng/phone-computer-use | ★258 | MIT | Rust 原生重写的 Windows 光标旁 AI 助手，复用 WebView2 将安装包压到 4.6 MB。 |
| `quant-stack` (quant-stack) | agent-eng/dev-efficiency | ★25 | MIT | 面向 AI 量化研究的 MCP 工具栈：50 个已测公式 + 83 个免 Key 数据工具 + 过拟合校验。 |
| `mossmere` (Mossmere) | game | — | 未标注/闭源 | Ethan Mollick 演示的 GPT-6.3 Astra 程序化生成奇幻城市模拟（含经济/个体/任务/关系）。 |
| `simbox` (Simbox) | agent-eng/phone-computer-use | ★3679 | MIT | 在 Linux / Windows (WSL) 上近原生运行未经修改的 ARM64 iOS/iPadOS/watchOS 模拟器。 |
| `muse-xkit` (muse-xkit) | agent-eng/dev-efficiency | ★531 | MIT | 24KB 零依赖纯 Python 工具，0 登录/0 Cookie/0 API Key 读取与搜索 X 帖子。 |
| `microduck` (Microduck) | other | — | 未标注/闭源 | 全开源可编辑机器人硬件项目（PCB + CAD + 接线 + 组装），支持浏览器内 Fork 修改。 |
| `water-world` (Water World) | game | ★70 | MIT | Three.js 开源水世界场景：石亭、叠岩、瀑布与清澈泻湖实时渲染。 |
| `idroid` (iDroid) | agent-eng/phone-computer-use | ★16422 | GPL-3.0 | 开源项目（GPL-3.0）：打开一个应用即可在 Android 上进入 iOS 环境。 |
| `experience-engine-skill` (Experience Engine Skill) | game | ★233 | MIT | 把《体验引擎》17 章提炼为 10 套游戏设计指南与 6 套实战工作流的 AI Agent 技能。 |
| `wasmdroid` (wasmdroid) | agent-eng/phone-computer-use | ★2114 | MIT | 基于 WebAssembly 在浏览器标签页内直接运行 Android 15/16/17（LineageOS），可拖入 APK。 |
| `vidu-s3` (Vidu S3) | llm-tools | — | 未标注/闭源 | 生数科技发布的实时 1080p 视频/数字人/游戏生成模型系列（含 S3-Avatar/Editing/Game）。 |
| `game-anything` (Game-Anything) | game | ★8413 | MIT | 港大 HKUDS 开源项目（8413★）：把任意想学的知识内容自动变成可玩的学习游戏。 |
| `mcpfs` (mcpfs (OpenAI)) | agent-eng/dev-efficiency | ★4092 | APACHE-2.0 | OpenAI Lab 开源的 MCP Filesystem Tools：把 MCP 工具抽象为文件系统用 ls/grep 调用。 |
| `video-to-mannequin` (video-to-mannequin（大白模 Skill）) | llm-tools | ★166 | MIT | Agent Skill：将任意真人/群舞/卡通视频转为 3D 标准白模/红白模动作母版。 |
| `vork` (vork) | game | ★2725 | 未标注/闭源 | 面向 AI 智能体的 Rust 3D/VFX/动态图形引擎，基于 Vulkan 与 Metal 实现高速路径追踪。 |
| `sculta` (Sculta) | game | ★32472 | GPL-3.0 | 1.2 MB 纯 Rust 3D 建模引擎，面向 AI 智能体替代无头 Blender。 |
| `awesome-gamedev-agent-skills` (Awesome Gamedev Agent Skills) | game | ★16442 | APACHE-2.0 | 面向 AI 智能体的 79 项游戏开发技能集合（Apache-2.0，16.4K★）。 |
| `godogen` (Godogen) | game | ★7752 | MIT | 单条提示词生成真正可运行的 Godot 开源游戏项目（MIT，7.7K★）。 |
| `motion-skills` (Motion Skills) | llm-tools | ★3350 | MIT | 面向动态设计与动画视频制作的 56 项 Agent 技能包（MIT，3.3K★）。 |
| `claude-animation-skills` (Claude Animation Skills) | llm-tools | ★3203 | MIT | 零素材直接通过代码与 Agent 制作动画短片的技能包（MIT，3.2K★）。 |
| `cpp-3d-styles` (C++ 3D Styles) | game | ★2296 | MIT | 提供 630 种风格预设的 C++ 3D 电影化渲染与风格库（MIT，2.3K★）。 |
| `ldraw-nova` (LDraw Nova) | other | ★617 | AGPL-3.0 | 单条提示词生成真实可搭建的乐高 LDraw 模型（AGPL-3.0，617★）。 |

### 2026-12-19 补采收尾（NeDO / extract-taste）

| 项目 | 分类 | Stars | 协议 | 核心定位与讨论串要点 |
|---|---|---|---|---|
| [NeDO](https://github.com/zhojyu/nedo) | `game` | 2426★ | Apache-2.0 | NVIDIA+DUT 11 万参数神经布料/软体求解器；单步成本约 VBD 1/10，公式/残差快但剧烈动作需 20 步（21.55 FPS）；官方限 Linux+CUDA，社区已出 `nedo-blender`(300★)、`NeDO-Web-Sim`(219★)、`nedo-houdini`(59★) |
| [extract-taste (ibelick/skills)](https://github.com/ibelick/skills) | `agent-eng` / `dev-efficiency` | 3506★ | MIT | 视觉参考→画布→可复用设计语言文件，含 15 个 UI/动效/无障碍技能；评论区作者确认落盘复用，提及 `extract-brand` 与 `@paper` 搭配 |

### 2026-12-19 晚间定时巡检增量

| 项目 | 分类 | Stars | 协议 | 核心定位与讨论串要点 |
|---|---|---|---|---|
| [dotomata](https://github.com/zeikar/dotomata) | `game` | 10★ | MIT | Codex 出基础站姿 + 程序化像素骨骼动画与 `verify` 逐像素质检，解决 AI 像素帧漂移 |
| [Silverscreen](https://github.com/gokayfem/silverscreen) | `game` | 18★ | 见仓库 | 50 部纯 GLSL+Three.js 30 秒电影风景短片；作者确认全由 Astra 引导纯代码写成 |
| [Peregrine (falcon-view)](https://github.com/Zambrini/falcon-view) | `game` | 8★ | 未声明 | GPT-6.3 Astra 持久模式 6h/$25 产出的纯 C++ 写实渲染视频源码 |
| [GUTSTOMPER](https://gutstomper.vercel.app) | `game` | Web | 页面 | 实测 180,623 字节单 HTML 纯 JS+WebGL2 3D 像素机甲射击；评论反馈桌面端体验佳 |
| [WaveFunctionCollapse](https://github.com/mxgmn/WaveFunctionCollapse) | `game` | 25629★ | NOASSERTION | 经典单样本约束传播 PCG 算法；局部规则不保证全局通关 |
| [FastNoiseLite](https://github.com/Auburn/FastNoiseLite) | `game` | 3640★ | MIT | 跨 9 语言轻量便携噪声库，附 Web 交互预览器 |
| [godot_voxel](https://github.com/Zylann/godot_voxel) | `game` | 4445★ | MIT | Godot C++ 体素世界模块，支持多线程区块流式加载、LOD 与实时编辑 |

### 2026-12-20 存量重点更新：3AGameFactory-VFX（Inverse VFX）

| 项目 | 分类 | Stars | 协议 | 更新要点 |
|---|---|---|---|---|
| [3AGameFactory / 3AGameFactory-VFX](https://github.com/OpenDCAI/GameFactory-3A) | `game` | 1,928★（+488） | Apache-2.0 | 补入论文 [Inverse VFX (arXiv:2612.03822)](https://huggingface.co/papers/2612.03822)：提出闭词表可执行特效树 + 渲染在环数据引擎 + `VFX-Bench` + `dongyu2005/Inverse-VFX` 数据集，确定性编译为 UE/Unity/Godot 原生特效；仓库已发 `v0.1.0` |

### 2026-12-20 晚间定时巡检增量

| 项目 | 分类 | Stars | 协议 | 核心定位与讨论串要点 |
|---|---|---|---|---|
| [SenseNova-Realita](https://github.com/OpenSenseNova/SenseNova-Realita) | `llm-tools` | 491★ | Apache-2.0 | 商汤基于 MiniMax-H3 的流式实时音视频数字人，0.71s 动作提示切换 + LightX2V FP8/GGUF 单卡 5090 可跑 |
| [chibi-tts](https://github.com/simulacra-inc/chibi-tts) | `llm-tools` | 112★ | Apache-2.0 | 3.1 MB 纯浏览器日语 24kHz TTS（tiny-voca 蒸馏 Irodori-TTS）+ 配套 `chibi-yomi`(24★) 日语 g2p |
| [Irodori-TTS](https://github.com/Aratako/Irodori-TTS) | `llm-tools` | 1979★ | MIT | Flow Matching (RF-DiT+DACVAE) 日语 TTS v5，支持 Voice/Style Caption、克隆与 CoreML/Server 生态 |
| [tiny-voca](https://github.com/n4ze3m/tiny-voca) | `llm-tools` | 1051★ | Apache-2.0 | 4.5M/18MB 双音色英语端侧 TTS，4 核 CPU 70x 实时，支持 ONNX Runtime Web 与 ESP32-S3 移植 |
| [Heretic](https://github.com/p-e-w/heretic) | `llm-tools` | 48354★ | AGPL-3.0 | 免训练 LLM 去拒绝/抑 slop/降迎合工具；注意主仓库已于 2026-11-28 归档（Codeberg 留镜像） |
| [Awesome-Gaussian-Skills](https://github.com/jaccen/Awesome-Gaussian-Skills) | `agent-eng` / `dev-efficiency` | 227★ | Apache-2.0 | 1000+ arXiv 3DGS 论文 + 15 Agent Skills + 34 工具 MCP Server（发现于讨论串） |

### 2026-12-21 晚间定时巡检增量

| 项目 | 分类 | Stars | 协议 | 核心定位与讨论串要点 |
|---|---|---|---|---|
| [NVIDIA NOCA](https://github.com/NVIDIA/NOCA) | `agent-eng` / `phone-computer-use` | 4,913★ | Apache-2.0 | NVIDIA 模型无关 Computer-Use Agent & CLI，覆盖桌面/浏览器/终端；评论指出订票演示选座实际未相邻 |
| [Echo (Echo Vision 1)](https://github.com/deegolol/echo) | `agent-eng` / `phone-computer-use` | 93★ | MIT | Windows 语音桌面 Agent，用本地 GPU 实时视频模型 Echo Vision 1 替代截屏上传 |
| [Open Intelligent UI](https://github.com/thesysdev/open-intelligent-ui) | `agent-eng` / `dev-efficiency` | 1,223★ | MIT | Thesys 基于 OpenUI 的流式生成式 UI 复刻（评论澄清非 OpenAI 官方开源） |
| [Google GNM](https://github.com/google/GNM) | `game` | 5,651★ | Apache-2.0 | Google 开源参数化 3D 人体模型与感知栈生态，首发 GNM Head |
| [LingBot-Map](https://github.com/Robbyant/lingbot-map) | `game` | 19,683★ | Apache-2.0 | ECCV 2026 最佳论文候选，手机绕行实时流式 3D 重建（另有 `lingbot-map-v2` 816★） |
| [ZeroChrome](https://github.com/codejunkie99/zerochrome) | `llm-tools` | 191★ | NOASSERTION | Rattle 编写的无浏览器程序化视频引擎实验（337 KB ELF，自报 150.65 fps / 502 项证明） |
| [weird-silicon (ShaperNet.otf)](https://github.com/alesha-pro/weird-silicon) | `other` | 534★ | NOASSERTION | 1.27 MiB 纯 `.otf` OpenType GSUB 字体神经网络（关 JS 可跑），含多项怪奇硬件 AI 实验 |
| [Qwen4-8G-Turbo](https://github.com/appergb/Qwen4-8G-Turbo) | `llm-tools` | 86★ | NOASSERTION | 8GB VRAM 35B 便携本地引擎发布（186.67 tok/s 自报；当前仅便携包，源码待开源） |
| [Nemotron-Labs-Cascade-3-30B-A3B](https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B) | `llm-tools` | HF | 见模型卡 | NVIDIA 30B 总参 / 3B 激活稀疏 MoE 开放权重 |

### 2026-12-22 晚间定时巡检增量

| 项目 | 分类 | Stars | 协议 | 核心定位与要点 |
| --- | --- | --- | --- | --- |
| Google Agent Skills (google/skills) | agent-eng / dev-efficiency | 26544★ | Apache-2.0 | Google 全家桶 Agent Skills 官方总库（含 Cloud/Vertex AI） |
| Gemini API Skills | agent-eng / dev-efficiency | 7696★ | Apache-2.0 | Gemini 4/Nano Banana 3/Lyria 4/Genie 4 官方 SDK 技能库 |
| FxTwitter / FxEmbed | agent-eng / dev-efficiency | 6389★ | MIT | 免登录免 Cookie 读取公开 X 推文与 X Article 的开源 API |
| Gaussian Splat Lite 2.0 | game | 1070★ | Apache-2.0 | Three.js WebGPU/WebGL2 3DGS 渲染器，支持着色器扩展与流式 LOD |
| Firefox Translations | llm-tools | 479★ | MPL-2.0 | Mozilla 开源极速纯 CPU 离线神经机器翻译引擎与训练管线 |
| LiquidLilly | llm-tools | 186★ | MIT | 5.2 GiB 显存本地全双工可打断语音助手（LFM3-Audio-2B + Caramel-2） |
| gemini-pstack | agent-eng / dev-efficiency | 163★ | MIT | Poteto pstack 的 Gemini App 39 文件云端技能适配与常驻 PR 审查 |
| Anti-Rattle & FerroTorch | llm-tools | 30★ | NAO-Copyleft-1.3 | Rattle/AnTT 开源替代实验栈及配套 Rust 框架（限制性协议） |
| OpenGame Game UI (GUI) | game | - | 免费在线/MCP | 15,000+ 经典游戏 UI 参考库，免账号免费开放 MCP/CLI/API |
| 4trix 3DGS | game | - | 在线体验 | 单张人像照片实时生成保留发丝与衣物的 3DGS 人物模型 |
| Muse-Glimmer-1.5-30B-GGUF | llm-tools | - | Hugging Face | 面向 8GB 显存/RTX 3060 的 30B 无审查模型低比特 GGUF 量化 |
## 专题实测：2026-12 AI 3D 引擎横向测评

范围：vork v0.9.5 / Ashen Core 0.1.0rc6 / Sculta v0.4.7 / Blender 5.3.1（基准）

- **测试结论**：做 AI 3D 视频首选 `vork v0.9.5`（更快更稳、带曝光 QA 与内置 VideoToolbox MP4）；低面风格化阴影贴合可看 `Ashen Core 0.1.0rc6`（per-texel `f16` caster-slope shadow bias map）；做实时 3D 游戏应把 `Sculta v0.4.7` 资产生成搭配 Rust + wgpu 等实时引擎，写实/PBR 影视质量仍看 `Blender 5.3.1`。

| 项目 / 工具 | 实测环境 / 技术路线 | 核心实测数据 | 成熟度 / 许可 | 选型结论 |
| --- | --- | --- | --- | --- |
| vork（v0.9.5） | Mac-Studio Metal + 内置 VideoToolbox MP4 + 曝光 QA | 120 帧 720p24 湖畔桥景热跑 **6.89 s** | 实测版本 v0.9.5 | AI 3D 视频首选（更快更稳） |
| ashen-engine（Ashen Core 0.1.0rc6） | cube（Win11 x64 / Radeon 8060S / Python 3.14.7），moderngl / OpenGL 3.3 Core，per-texel `f16` caster-slope shadow bias map | **12/12** 单测通过；含 ffmpeg 端到端 **12.32 s**；5.7K tris 裸帧 **79.2 FPS**，60.9K tris 因每帧 CPU 重建缓冲降至 **35.0 FPS** | Apache-2.0（代码）/ CC BY 4.0（纹理） | 低面风格化阴影贴合与 Agent 单帧门禁 |
| sculta（v0.4.7） | CPU 程序化资产生成 | **37 ms**（CPU）生成 GLB + 影棚 PNG | 实测版本 v0.4.7 | 搭配 Rust + wgpu 等实时 3D 游戏引擎 |
| Blender 5.3.1 | 工业级 DCC / PBR 管线（基准） | 写实/PBR 影视质量行业基准 | GPL | 写实/PBR 影视质量兜底首选 |

注：上述实测数据分别来自对应项目的实际运行环境（Mac-Studio Metal 与 cube Win11 x64），用于按场景选型参考，不做跨硬件口径混比。

## 2026-12-23 每日书签增量对比

范围：2026-12-23 X 书签增量项目

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| tailfin | TypeScript（strict）+ Three.js + WebGPU + 桌面本地启动器 | 浏览器本地全球实景飞行模拟（322 目的地、动态天气、7 机位航拍） | ★622（2026-12-23），MIT，活跃迭代 | MIT | WebGPU 大场景地形/大气渲染参考与浏览器轻度观光飞行 |
| vitrine | TypeScript + Three.js WebGPU + TSL + GPU 粒子计算 + Agent Skills | 浏览器实时 3D 交互展馆（Jade Capital / Stormglass 等）与开源 3D Agent Skills | ★61（2026-12-23），MIT，在线展馆可玩 | MIT | 学习 Three.js WebGPU + TSL 程序化着色器或给编码 Agent 接入 3D 场景技能 |

## 2026-12-24 每日书签增量对比

范围：2026-12-24 X 书签增量项目

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| ajian-motion | 程序化人体骨骼动画引擎 + WebGL 2 离线预览 + JSON/BVH 导出 + Codex Skill | 无参考视频参数化动作生成与姿势重建，含 18 组预设动作与 Blender 兼容导出 | ★17（2026-12-24 首发 v6.3.0） | MIT（引擎）/ 独立角色条款 | 用 AI 编码智能体快速程序化生成角色骨骼动作并导出 BVH/JSON |
| daughter-eim1 | 2 层 2 头字符级 Transformer（63.9 万参数）+ PyTorch / safetensors | 复现 OpenAI EIM1 报告中 AI Agent 训练的微型中文古诗模型，支持上下文复制机制 | HF 79 likes / 111 downloads（2026-12-24） | 未声明（源自公开网页） | 机械可解释性电路研究与微型字符级语言模型分析 |

## 2026-12-24 每日精选

范围：2026-12-24（太平洋时间）每日精选新增项目。日期按太平洋时间记录 first_seen。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| hy4-1-flash | 多模态 MoE，混合注意力 + LatentMoE + Engram | 办公、前端和电脑操作的开放权重 Flash 模型 | 官方发布；OSWorld 为自报 | Tencent Hy License | 服务器自托管 |
| loyal-puli-1-5 | Muse Glimmer 1.5 的三值压缩 | 约 6.9 GB 的本地文本助手 | 权重已发布；分数为自报 | NAL v1.0 | 笔记本本地运行 |
| alma | herdr GUI + 自有 harness + legion/swarm | 桌面和手机管理多个编程 Agent | ★1307，当天开源 | MIT | Agent 军团和移动端值守 |
| slashfx | Rust 程序化刀光 flipbook | 按材质和轨迹生成 Unity/Godot 序列帧 | ★35，有浏览器预览 | MIT | 游戏刀光特效 |
| fuji-drift | Three.js 浏览器赛车 | 漂移、圈速和校验排行榜 | ★95，可在线玩 | MIT | 浏览器漂移小游戏 |
| n8n-werk | 自有 harness 的桌面 Agent 工作台 | worktree、机器人和可视化评审 | ★664，研究预览 | Apache-2.0 | 多 Agent 桌面协作 |
| openfactory | 仓库内软件工厂标准 | 构建与独立审查分离 | ★37，测量为自报 | MIT | 给编码 Agent 加交付约定 |
| opentv | Electron + MCP 短剧工作流 | 模板化短剧和动态漫制作 | ★2465 | Apache-2.0 | 本地短剧制作 |

这批里，Hy4.1 flash 是当天最明确的开放权重发布。Puli 1.5 是它的本地压缩对照：前者要多卡服务器，后者面向笔记本，但只输出文本。Alma 和 n8n Werk 都是多 Agent 工作台，Alma 多了手机和军团编制，Werk 多了自有 harness 和可视化评审。slashfx 和 Fuji Drift 都是可打开的游戏向作品，前者是特效工具，后者是可玩赛车。

## 2026-12-25 每日精选

范围：2026-12-25（太平洋时间）每日精选。新收录项目之外，更新了已有的 nanolize，补入同仓库新开源的 nano-code2video。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| t3os | Ubuntu 26.04 改造，按 Agent 线程开独立屏幕 | 闲置电脑上的无头 Agent 运行环境 | ★697，Alpha；性能为作者自报 | MIT | 并行编码 Agent 的专用机器 |
| ling-3-3-flash | 560B/25B 多模态 MoE，1M 上下文 | 开放权重的多模态与长任务模型 | 官方发布；基准为自报 | MIT | 多卡服务器自托管 |
| nanolize / nano-code2video | Slurm 调度 + Blender Cycles + 编码 Agent | 从文字 brief 生成可编辑 3D 影片 | 研究预览 v0.1.0；成本为自报 | Apache-2.0 | 有 GPU 集群的代码生成影片 |
| qingos | Rust 用户态 + Wasm 应用 + 系统 Agent | 小设备上的 Agent 操作系统 | v0.2，★0 | Apache-2.0 | 小屏设备和掌机系统实验 |
| braintoken | 统一神经信号 tokenizer | 跨物种、多模态脑信号离散化 | ★43，系统评测未完成 | Apache-2.0 | 神经科学研究 |
| brainmu-mcp | MCP 连接 BrainToken | Agent 驱动的脑信号分析 | ★11 | Apache-2.0 | 用编码 Agent 做神经数据分析 |
| black-pine | Three.js 单文件浏览器游戏 | 雨中座舱拉力 | ★0，评论区发现 | 代码 MIT | 浏览器小品 |
| t3os-adopt | 就地安装脚本 | 不清盘地加入 t3os 能力 | ★0，评论区发现，第三方 | MIT | 已有 Ubuntu Agent 机器 |
| shared-agent-memory | SQLite 向量库 + MCP | 跨编码工具共享记忆文件 | ★2 | MIT | 多工具记忆互通 |
| token-defrag | Go 本地代理 | 压缩重复上下文 | ★25；节省比例为自报 | MIT | 降低编码 Agent 上下文费用 |

这批里，t3os 是讨论度最高的 Agent 运行环境，Ling-3.3-flash 是正式的开放权重发布。nano-code2video 没有单独建条目，因为它和已入库的 nanolize 是同一仓库。QingOS 和 t3os 都叫 Agent 系统，但一个面向小设备，一个面向编码 Agent 的闲置 PC。Black Pine 和 t3os-adopt 来自热门帖评论。

## 2026-12-26 每日精选

范围：2026-12-26（太平洋时间）每日精选。看过 Bloodshot 发布帖和 Blood Browser 基准帖的评论；评论里出现的同名 Linux 截图工具和 Slide-Browser 分别因为不是大模型项目、完成度偏低而未收录。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| bloodshot | Blood 代码制片工作室 | 3D、路径追踪、剪辑和声音写在同一套代码里 | ★2982，0.1.0 | MIT | 编码 Agent 做代码影片 |
| horizonkv | NVMe 分层 KV | 长上下文下压低 GPU 活动 KV | ★383；指标为自报 | MIT | 本地百万 token 级上下文 |
| blood-browser | Blood 无头浏览器 | 小体积抓取、自动化和 MCP | ★2119；基准为自报 | MIT | Agent 浏览和抓取 |
| llama-blood | Blood 本地推理引擎 | 多 Agent 共享前缀解码 | ★143；倍率为自报 | MIT | 本机多 Agent 推理 |
| pixrenderer | 5B 无 VAE 流式视频模型 | 结构视频转成片 | ★152；速度为自报 | Apache-2.0 | 游戏灰盒到视频 |
| pixelart-studio-engine | Rust + Lua + MCP | 编码 Agent 写像素游戏 | ★141 | The Unlicense | 像素小游戏制作 |
| spark-ace-harness | 端侧 Agent harness | 小模型办公交付和本地脱敏 | ★195；基准为自报 | Apache-2.0 | 离线办公 Agent |
| bloodwright | Blood 版 Playwright 风格驱动 | 浏览器测试和 Agent 操作 | ★21，Alpha | Apache-2.0 | 轻量浏览器测试 |
| shipvoice | LiveKit 语音 Agent 工具包 | 通话前后的工程组件 | ★17 | MIT | 语音 Agent 工程 |

这批里，Bloodshot 和 Blood Browser 是 Blood 语言生态里讨论度最高的两个作品：前者把制片做成代码，后者把无头浏览器做成小体积引擎。HorizonKV 和 llama.blood 都碰本地推理的内存，但一个把冷 KV 放到 NVMe，一个减少多 Agent 重复读取共享前缀。PixRenderer 和 Bloodshot 都能服务影片，前者是生成模型，后者是确定性渲染引擎。Pixelart Studio Engine 把像素游戏交给使用者自己的编码 Agent 来写。

## 2026-12-31 每日精选

范围：2026-12-31（太平洋时间）每日精选。看过 Bloodlathe、VoiceDive、OpenSceneAnything、MemOrch 和 ego lite / Cua 介绍帖的评论；没有发现适合单独收录的自荐项目。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| river-1-base | 2.66T 稀疏 MoE 基座，激活 52.8B，原生 1M 上下文 | 开放权重预训练模型，附参考实现 | 官方发布；权重约 5.32 TB；指标为自报 | River Open Model License | 有大规模集群、要自己后训练 |
| bloodlathe | Blood 流水线 + 多视角绘图 + 几何重建 | 一张图生成带骨骼和动作的 3D 游戏角色 | ★269（2027-01-01），早期试用 | MIT | 用编码 Agent 做游戏角色和道具 |
| voicedive | Swift Mac 应用，本地分流 + OpenRouter 快慢脑 | 语音操控 Mac，并转告其他 Agent | ★284（2027-01-01），早期 | PolyForm Noncommercial 1.0 | Mac 上低成本语音电脑操控 |
| wet-pixels | Python 工具包 + Agent 技能 + Godot 4.8 光照 | 像素绘制、动画导出和实时光照天气 | ★3908（2027-01-01），0.2.0 alpha | MIT | 像素游戏素材和可打光的像素场景 |
| skycua | 冻结视觉语言骨干 + 快慢双路径 | 实时屏幕操作，常规点击一次前向 | ★175（2027-01-01）；基准为自报 | Apache-2.0 | 自托管实时 computer use 研究 |
| opensceneanything | COLMAP + SAM 3 + Blender 程序化组件 | 视频重建为可编辑、带标签的 3D 场景 | ★57（2027-01-01），非官方实现 | Apache-2.0 | 从视频做可编辑场景，研究论文流程 |
| lastkv | PyTorch + Triton，旧块只留最深层 KV | 降低长上下文和世界模型的 KV 占用 | ★752（2027-01-01）；指标为自报 | MIT | 能训练或改造模型的长上下文推理 |
| piccolortc | Rust + QUIC + Opus，仅音频 SFU | 给移动端语音 Agent 更小的传输 SDK | ★30（2027-01-01）；体积为自报 | Apache-2.0 | iOS/Android 语音 Agent 传输 |
| unslop-dashboard | Claude Skill + CSS/图表规则 | 按固定顺序整理后台界面并核对数据 | ★326（2027-01-01） | MIT | 去掉仪表盘的 AI 模板感 |
| memorch | Python hook + Markdown 记忆 + 判断模型 | 回复前分类记忆，回复后审计用法 | ★11（2027-01-01），第三方实现 | Unlicense | 多编码工具共用记忆使用规则 |

这批里，River-1-Base 是正式的开放权重发布，但只是基座，而且权重和许可证都不适合普通本地试用。Bloodlathe 和 Wet Pixels 都服务游戏资产：前者从图片做出带动作的 3D 角色，后者让像素画能被 Agent 修改并接受实时光照。VoiceDive 和 SkyCUA 都做电脑操控，前者是给 Mac 用户的语音应用，后者是要自己部署的快慢双路径模型。LastKV 和库内 HorizonKV 都减少长上下文的 KV 压力，但 LastKV 要改缓存结构并训练，HorizonKV 把冷 KV 放到 NVMe。

## 2026-12-31 每日精选补漏（12-26 至 12-30）

补漏范围：2026-12-26 17:16 PT 至 2026-12-30 17:00 PT。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| magi-2 | PyTorch、FlashAttention 推理代码；482B 总参数、每 token 约 27B 激活；权重和 TurboVAED 解码器发布在 Hugging Face。采用 MAGI Model Community License Agreement v1.0。 | Sand.ai 公开的 482B 音视频生成模型，可从文字、首帧图片或参考素材一次生成带同步声音的视频。 | ★830（2027-01-01） | 未查到 | 文生视频、首帧图生视频；参考图片、视频和音频生成视频 |
| kandinsky3d | Python、PyTorch、DINOv3、扩散变换器 DiT 和 VAE；提供 ComfyUI 工作流。Apache-2.0。 | ai-forever 开源的图生 3D 模型，用两阶段扩散变换器从单张图片生成网格和 PBR 纹理，导出 GLB。 | ★423（2027-01-01） | Apache-2.0 | 单图生成三角网格；生成 PBR 纹理并导出 GLB |
| buadive | Rust 多 crate 架构，支持 Windows、macOS、Linux；包含本地语音识别、流式意图处理、任务执行和授权模块。MIT。 | Rust 编写的跨平台语音电脑操控 Agent，用户说话过程中就开始执行，并可随时口头修改任务。 | ★1451（2027-01-01） | MIT | 语音或文字控制桌面应用；执行中打断、改口或追加指令 |
| bleed | 约 88% 用 Blood 编写，编译为 WebAssembly 和原生桌面程序；另有 C 宿主代码。文件保存在浏览器、本地文件夹或 .bleed 文件中。MIT。 | Anomaly 开源的浏览器设计工具，把布局、照片编辑、实时着色器和代码放在同一画布上，供人和 Agent 共同编辑。 | ★1057（2027-01-01） | MIT | 页面布局和照片编辑；实时着色器与代码编辑 |
| flyaroundbkk | 原生 JavaScript、Three.js、Node.js；Python 数据处理流水线；Cloudflare Wrangler 配置。MIT。 | 在浏览器中飞行游览真实城市的 Three.js 项目，附带从地图数据生成其他城市的流水线和 Claude Code 技能。 | ★102（2027-01-01） | MIT | 飞行浏览曼谷，README 自报包含 310 万栋真实建筑；生成其他城市的可飞行 3D 场景 |
| product-demo | JavaScript/TypeScript CLI、浏览器 Studio、影片与音乐模块及 Agent skills。MIT。 | 把网页应用的真实界面变成产品发布短片的开源工具，可由编码 Agent 编写分镜并在本地渲染。 | ★34（2027-01-01） | MIT | 从公开 GitHub 仓库生成分镜；捕获本地网页界面并渲染短片 |
| firecrawl-blood | Blood 语言单二进制 fcb；HTML 清理规则移植自 Firecrawl Local。AGPL-3.0。 | Firecrawl 用 Blood 语言重写的本地网页抓取实验版，提供抓取、爬取、站点映射、API 和 MCP。 | ★377（2027-01-01） | AGPL-3.0 | scrape、crawl、map；提供 Firecrawl API 服务和 MCP |
| seedworld | 闭源预览服务；具体模型架构、参数量和许可证未查到。 | 字节跳动 Seed 发布的可编程世界模型，可用图像、视频、草图构建交互世界，并精确控制镜头、物体和事件。 | 预览可用；light | 未查到 | 生成带同步声音的长视频；按指定轨迹控制镜头和物体 |
| hypa | 复用编码 Agent harness，增加 5 个机器人工具；源码、模型和许可证未查到。 | 腾讯混元的机器人 Agent 方案，复用编码 Agent 框架并加工具，让数字 Agent 控制物理机器人。 | 预览可用；light | 未查到 | 完成模拟及机器人操作任务；让编码 Agent 批量生成仿真环境 |
| character-3d | Python、Blender、Agent Skill；包含拟合、基础变形、装配、材质、动作和角色审查脚本。技能和脚本为 MPL-2.0。 | 让 AI 助手在 Blender 中根据角色立绘制作和修正可编辑 3D 角色的技能。 | ★531（2027-01-01） | MPL-2.0 | 制作五官、服装、配饰和材质；叠加原画检查模型差异 |
| anime-character-ai-guide | Node.js 20+ 拟合工具、离线 HTML 查看器和 Markdown 指南；部分读取图片的命令需要 Python 和 Pillow。代码 MIT，指南、预设和素材 CC BY 4.0。 | toyxyz 面向 AI Agent 的二次元 3D 角色建模指南，附带 Face Lab 面部和身体拟合工具。 | ★587（2027-01-01） | MIT | 根据正面参考图拟合面部，可补充侧面和背面；两种身体拟合方式 |
| garmentcode | Python 库 PyGarment，核心类型包括 Edge、Panel、Component、Interface；附 GUI 和 GarmentCodeData 数据集。MIT。 | ETH 的参数化服装纸样编程框架，用代码组合衣片并生成适合人体尺寸的服装。 | ★655（2027-01-01） | MIT | 程序化设计各类服装纸样；GUI 配置服装 |

## 2026-12-31 补漏：热门帖评论区发现

发现于 MAGI-2 发布帖的评论区。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| rba-magi-2 | Python、Triton、CUDA；包含缓存、稀疏注意力、NVFP4/FP8 量化和 ComfyUI 集成。沿用 MAGI Model Community License Agreement v1.0。 | 在 MAGI-2 发布帖评论中发现的加速推理引擎，支持多种 NVIDIA GPU，并可在单卡上运行 MAGI-2。 | ★23（2027-01-01） | 未查到 | 多卡加速 MAGI-2 去噪；单张 RTX PRO 6000 运行 482B 模型 |

## 2026-12-31 早期补漏（12-19 至 12-23）

范围：2026-12-19 至 2026-12-23，单独标记为早期补漏。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| charbaby | Python 3.12+、Blender 5.3、Rust 和 Web 组件；默认底模依赖 MPFB2。代码 MIT，底模 CC0，第三方权重许可见 LICENSES.md。 | 本地无界面引擎，把一组参考照片转成带骨骼和贴图的写实 3D 角色。 | ★470（2027-01-01） | MIT | 本地从头构建写实角色；导出到多个引擎 |
| skyfall | Swift 菜单栏应用；LiteRT-LM 和 Apple Core AI 在神经网络引擎上运行 Gemma 4 E2B。MIT。 | 本地优先的 macOS 电脑操控 Agent，使用 Gemma 和 Apple Core AI 在设备上理解屏幕并提出操作。 | ★3443（2027-01-01） | MIT | 本地语音和文字控制 Mac；审查待执行动作 |
| skyphone | Rust CLI、桌面应用和 Android 应用 v0.3.5。MIT。 | 用 Rust 编写的第三方工具，把 ChatGPT Skydive 接到 Android 手机，通过语音或文字操控手机。 | ★1396（2027-01-01） | MIT | 语音控制 Android 真机或模拟器；截图、点击、滑动和打开应用 |
| inferrax | Rust、Metal 4.1，兼容 Metal 4.0/3.2 回退路径；读取 MLX SafeTensors、.rax 和 Hugging Face 模型。MIT。 | 面向 Apple Silicon 的 Rust + Metal 大模型推理引擎，不依赖 Python，提供 OpenAI 和 Anthropic 兼容服务。 | ★1160（2027-01-01） | MIT | 本地运行大型 MoE 模型；提供 OpenAI 和 Anthropic 兼容 API |
| webxtract | JavaScript/TypeScript，零运行时依赖，支持 Node、Edge Worker 和浏览器。MIT。 | 不到 100 KB 的 JavaScript 网页正文提取库，不依赖大模型即可从 HTML 提取标题、作者、日期和 Markdown。 | ★1033（2027-01-01） | MIT | 提取文章标题、作者、日期和正文；转换为 Markdown，保留图片和说明 |
| hy-world-3 | 全景生成、新视角合成、3D 高斯场景和 Hy3D 网格生成；此次发布的源码和许可证未查到。 | 腾讯混元的世界生成模型，从文字或图片生成可探索、可编辑的 3D 场景。 | 预览可用；light | 未查到 | 文字或图片生成可探索世界；分离场景物体并单独移动 |
| kimi-k3-2-flash | 月之暗面推出的较小规模模型，已适配包括华为昇腾 950DT 和平头哥真武 M890 在内的多种芯片。 | 月之暗面发布的首个 Kimi Flash 模型，支持 100 万 token 上下文和原生图片、视频输入。 | 预览可用；light | 未查到 | 100 万 token 上下文；原生图片和视频输入 |

## 2026-12-31 书签补漏增量对比

范围：本次读取的 X 书签中新收录的项目。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| mazat | JavaScript 编辑器、Python 本地启动器；角色保存为 .avatar.json，导出 VRM 1.0。服装按部位保存在 src/wardrobe.js 和相关生成器中。MIT。 | 开源二次元和低多边形 3D 角色编辑器，可在浏览器、桌面或由 AI Agent 编辑角色并导出 VRM 1.0。 | ★382（2027-01-01） | MIT | 编辑身体、面部、发型、妆容和服装；比较卡通着色并在游戏镜头下预览 |
| anime-body | Rust 库 body_gen、body_convert，提供 C 接口、浏览器 WebAssembly 页面。代码 Apache-2.0；模型数据使用单独条款。 | 用身高、围度和脸宽等数值程序化生成二次元 3D 人体的 Rust 库，可导出 GLB 和 VRM。 | ★396（2027-01-01） | Apache-2.0 | Rust、C 和浏览器 JavaScript 调用；输出 54 根 VRM 人形骨骼及 36 根扭转辅助骨骼 |
| anime-pilot | TypeScript、Clay Engine 0.5.8、Three.js；头发和衣物摆动见 src/player/springs.ts。代码 MIT，prompt/ 中的参考图除外。 | 完全用 TypeScript 代码构建的二次元角色示例，附带可复用的代码捏人技能。 | ★1362（2027-01-01） | MIT | 烘焙约 25.3 万三角形的角色为 GLB；切换六种从慢走到冲刺的步态 |
| threadfit | C++17 运行时 0.4.0-rc.6，WebAssembly 切割模块，Unity C# 桥接；原生构建面向 Windows x64 AVX2。代码 MIT，示例服装和动作仅供本地学习。 | C++ 和 WebAssembly 实时布料模拟库，支持裁剪、多层服装、风和惯性，可接入 Unity 和浏览器。 | ★401（2027-01-01） | MIT | 浏览器中抓取、拉扯和自由裁剪布料；九种布料预设 |
| wardrobe-physika | Python 生成网格，Physika 进行布料模拟；网页使用 JavaScript 和 WebGL 2；导出 GLB。源码和许可证未查到。 | 用 Python 程序生成 667 套 3D 服装的网页展示，可在浏览器中拉扯布料并下载模型。 | 预览可用；light | 未查到 | 浏览、旋转和拉扯 667 套服装；下载 3D 模型 |
| flex-folds | Unity 工具，分别为 Poiyomi（Pro 和免费 Toon）及 lilToon 提供安装包。源码和具体许可证未查到。 | 面向 Unity 和 VRChat 的免费衣物褶皱工具，在角色弯曲关节时生成动态褶皱。 | 预览可用；light | 未查到 | 动态衣物褶皱；1.0.1 增加混合模式和移除功能 |
| liyue-filament | 浏览器 3D 应用；具体渲染技术、源码和许可证未查到。与 Google Filament 渲染引擎同名，未查到两者存在关系。 | 浏览器中的服装搭配演示，可切换裙装、鞋履、主题和灯光并进行拍照。 | 预览可用；light | 未查到 | 切换裙装、丝袜款式和鞋履；切换灯光与节日主题 |
| sam-3d-body | Python；编码器-解码器架构，基于 Momentum Human Rig（MHR）参数化人体。GitHub 未识别出标准许可证，具体许可需查看仓库和权重条款。 | Meta 的单图全身 3D 人体恢复模型，可接受关键点和遮罩提示来引导重建。 | ★4322（2027-01-01） | 未查到 | 单图恢复全身人体网格；估计手部和脚部姿态 |
| snaphead | Python 与 C++ 引擎 engine/snaphead，附 Agent Skill；导出 GLB。Apache-2.0。 | 让编码 Agent 从一张或几张人像照片生成可编辑写实 3D 头部的工具，可在本地 CPU 运行。 | ★90（2027-01-01） | Apache-2.0 | 生成带基础色、法线和粗糙度贴图的头部；单独编辑眉毛、睫毛和胡须 |
| anime-character-studio | Python、Blender、Codex Skill；原始说明和脚本为 MIT，演示角色素材不在授权范围内。 | 让 Codex 根据原画和转面参考在 Blender 中制作可编辑二次元角色的技能。 | ★391（2027-01-01） | 未查到 | 根据角色图制作 Blender 角色；利用头部转面视频补充多角度信息 |
| sleepy-character-lab | 本地侧边栏工作台，数据以 JSON 和图片保存在磁盘；附角色环绕相关技能。商用需要单独许可。 | DeepSeek Harness 的本地角色设计工作台，用角色卡和素材库保持同一角色的脸、发型和服装一致。 | ★884（2027-01-01） | 未查到 | 生成多种布局的角色设定图；管理发型、服装、鞋子和姿势素材 |
| neko-animator | TypeScript、Three.js；浏览器和桌面应用，src/agent 提供 Agent 命令和检查功能。MIT。 | 可为任意已绑定 3D 模型制作动画的工具，提供时间线、手脚反向动力学和固定点。 | ★236（2027-01-01） | MIT | 为已绑定模型制作动画；手脚 IK 与固定 |
| bob | 单个可执行文件和自定义脚本语言；输出可在 Blender 等工具中继续编辑。MIT。 | 面向 AI Agent 的单文件 3D 建模、布光和渲染引擎，无外部依赖。 | ★5433（2027-01-01） | MIT | 用脚本创建 3D 模型；设置灯光并渲染图片或视频 |
| actionmesh-v2 | Python、PyTorch、diso、gsplat；首次运行从 Hugging Face 下载权重。GitHub 未识别标准许可证。 | Meta 等机构发布的视频转 4D 模型，可生成动画网格或动画 3D 高斯，也可驱动已有 3D 资产。 | ★544（2027-01-01） | 未查到 | 视频生成动画网格或 3D 高斯；用视频驱动已有 3D 模型 |
| brainmaxxing | Markdown、Obsidian、Python 脚本、Claude Code hooks 和 Agent skills。MIT。 | 把编码 Agent 的长期记忆保存在 Markdown 和 Obsidian 仓库中的技能与钩子集合。 | ★2058（2027-01-01） | MIT | 跨会话保存和读取记忆；从历史对话中提炼经验 |
| codync | Rust 主机程序、桌面和移动应用及中继服务。Apache-2.0。 | 开源的自托管多 Agent 工作台，可从手机、电脑或终端与自己电脑上的各种编码 Agent 对话。 | ★3091（2027-01-01） | Apache-2.0 | 连接 Claude Code、Codex、Cursor 等 40 多种 Agent（自报）；从 iPhone、Mac、Windows、Linux 和终端访问 |
| undoodle | Claude Skill，文件为 skills/undoodle/SKILL.md。MIT。 | 让 Claude 避免反复绘制灯塔、飞蛾、蘑菇等常见图案的绘图技能。 | ★37（2027-01-01） | MIT | 减少代码绘图中的重复题材；提供常见绘图对象排行 |
| dreamlite2 | 混合注意力扩散变换器和轻量潜空间压缩，Diffusers；分基础版和移动版。代码 Apache-2.0，权重 CC BY-NC 4.0。 | 字节跳动的 3.9 亿参数端侧图像生成和编辑模型，四步即可生成或编辑 1024×1024 图像。 | ★43（2027-01-01） | Apache-2.0 | 1024×1024 文生图；单张图片编辑 |
| ftlc-voice-lab | C、FTLC 编译器和 WebAssembly；网页版使用 AnyTTS-ZH。仅限非商业研究。 | 在浏览器本地运行的中文语音实验，不重新训练即可把一个微型 TTS 模型调成多种声音。 | ★2（2027-01-01） | 未查到 | 三种预设声音；调节并保存声音参数和 24 kHz WAV |
| audio-cpp | C++、ggml、GGUF；支持 Windows、Linux、macOS，以及 NVIDIA、AMD、Apple Silicon 和 CPU。各模型权重许可证不同。 | 基于 ggml 的纯 C++ 本地音频模型推理框架，统一运行语音合成、识别、音乐等模型。 | ★5262（2027-01-01） | 未查到 | 本地语音合成和识别；运行音乐等其他音频模型 |
| depth-pro-2 | Python、uv 命令行和模型权重；支持 Linux 和 Apple Silicon Mac。权重限研究用途。 | Apple 的单目度量深度模型，可从普通相机的图片、视频或实时画面估计以米为单位的深度。 | ★1552（2027-01-01） | 未查到 | 图片深度估计；视频和实时相机深度估计 |
| miniskydive | Python、Android 客户端，支持 MCP/Skill；接入 OpenAI Realtime 或 Gemini Live WebSocket。Apache-2.0。 | 南京大学 MiG 开源的全双工语音电脑操控 Agent，用户还没说完就可以开始操作。 | ★1856（2027-01-01） | Apache-2.0 | 全双工语音控制电脑；支持 macOS，Windows、Linux 和 Android 为预览版 |
| phone-harness | Python、Agent Skill、adb、iPhone 镜像；另有 OpenClaw 集成和托管云手机。MIT。 | 让 Claude Code、Codex 等 Agent 操作真实 iPhone 和 Android 手机的工具。 | ★8002（2027-01-01） | MIT | 控制 iPhone 和 Android；读取屏幕并执行触控操作 |
| a2ui | TypeScript 及多语言 SDK，包含流式协议、Web 和移动端渲染器。Apache-2.0。 | 生成式界面协议和框架，Agent 流式发送界面数据，应用用原生组件渲染。 | ★20638（2027-01-01） | Apache-2.0 | 流式传输动态界面；Web 和移动端原生渲染 |
| openmotion | TypeScript 全栈应用、桌面客户端和云端版本。Apache-2.0。 | 开源 Agent 视频工作室，可根据参考视频制作可编辑的动态图形和视频。 | ★21875（2027-01-01） | Apache-2.0 | 根据参考视频制作动效；应用品牌套件 |
| psd2live | Kotlin/Java；包含容器格式、核心求值和渲染库、桌面编辑器、无界面运行包及引擎绑定。GPL-3.0。 | 免费开源的 2D 角色绑定和动画工具，支持桌面编辑、无界面 Agent 调用和嵌入运行时。 | ★1522（2027-01-01） | GPL-3.0 | 桌面编辑 2D 绑定和动画；无界面接入 Agent 流水线 |
| recreate-aaa | Python 和前端界面；Apache-2.0 代码仓库，但 README 声明项目本身为非商业研究。 | 让编码 Agent 根据一段游戏录像重建可玩的浏览器游戏。 | ★149（2027-01-01） | Apache-2.0 | 从游戏录像生成可玩游戏；原画面与重建画面并排对照 |
| symplect3d | Rust；CPU 与跨厂商 wgpu。MIT。 | 不依赖 NVIDIA GPU 的 Rust 程序化 3D 物理和渲染引擎，可用普通 CPU 从公式生成图像和影片。 | ★389（2027-01-01） | MIT | 程序化生成 3D 场景；物理模拟 |
| stem-fission | Python；提供 v1-Large（1034M 参数）、v1-Small（444M）和人声去混响模型 dereverb-v1-Large。MIT。 | Meta 开源的音乐音源分离模型，把歌曲拆成人声、鼓、贝斯和其他乐器。 | ★1065（2027-01-01） | MIT | 分离人声、鼓、贝斯和其他乐器；去除人声混响 |
| movieroll | Python 3.12、PyTorch、CUDA；提供基础模型和蒸馏模型，以及 Agent skills。GitHub 显示自定义或无法识别的许可证。 | 北京大学与腾讯混元的长视频生成框架，支持单事件和按顺序排列的多事件提示。 | ★1269（2027-01-01） | 未查到 | 单提示文生视频和图生视频；按顺序的多事件视频生成 |
| holtsetio-softbodies | JavaScript、Three.js WebGPURenderer、TSL；模拟代码位于 src/FEMPhysics。MIT。 | 使用 Three.js 和 WebGPU 在浏览器中实时模拟带碰撞软体的示例项目。 | ★129（2027-01-01） | MIT | 浏览器实时软体模拟；软体碰撞 |
| kanadeus | JavaScript 工作室和 Agent Skill kit/skills/kanadeus；提供网页版及 Windows、Linux 测试版。Apache-2.0。 | 从一张插画导演动画场景的工具，由编码 Agent 绘制分层并建立绑定。 | ★68（2027-01-01） | Apache-2.0 | 单张插画生成动画；在画面上标注修改意见 |
| live2d-forge | Agent Skill、六个 Pion CLI 命令、原生 ES 模块和 WebGPU 舞台；输出 K2D2。代码 MIT，可选教师模型权重为 CC BY-NC 4.0。 | 把单张角色插画转换为可交互 WebGPU 2D 虚拟形象的技能和命令行流水线。 | ★744（2027-01-01） | MIT | 单图生成可交互 2D 角色；自动验证和静态发布 |
| kimodo-qwen-adapter | Python；单个 67 MB 适配器和 1.2 GB Qwen 基础模型。GitHub 未识别许可证。 | 用 Qwen3-Embedding-0.6B 替换 NVIDIA Kimodo 动作模型中较大的文本编码器，降低显存占用。 | ★428（2027-01-01） | 未查到 | 替换 Kimodo 默认的 8B Llama-3 文本编码器；降低文字生成人体动作所需显存 |
| video-into-blender-model | Python、Blender；输出带蒙皮和贴图的 GLB，使用 61 根骨骼和 52 个 ARKit 表情形态键。Apache-2.0。 | 把单目视频或照片中的全身动作、手指动作和面部表情迁移到 3D 人形角色。 | ★28（2027-01-01） | Apache-2.0 | 全身动作迁移；30 根手指相关骨骼的手部动作 |
| angelo | Blender 分支，保留其建模、绑定、动画和渲染能力；内置 Agent 位于 scripts/addons_core/angelo_agent，布料求解器位于 intern/angelo_deformable，含 Metal 和 CUDA 实现。整体 GPL-3.0。 | 基于 Blender 的 AI 辅助 3D 创作软件，内置 Agent，并提供从二维纸样到多层布料模拟和服装换身的完整流程。 | ★707（2027-01-01） | GPL-3.0 | 14 种参数化服装纸样，可导入导出 DXF-AAMA 和 SVG；单层或多层服装缝合与垂坠模拟，含自碰撞 |
| robin-in-c | C11；原生端使用 SDL2 和 OpenGL 3.3 或 OpenGL ES 3.0，浏览器端为 WebAssembly 和 WebGL2。代码 Apache-2.0，角色素材不属于开源代码许可。 | 不依赖游戏引擎、用纯 C11 驱动和渲染单个 3D 角色的跨平台运行时，含弹簧骨骼式衣摆和裙摆防穿插处理。 | ★122（2027-01-01） | Apache-2.0 | 桌面、Android、鸿蒙和浏览器运行；脚部贴地、头发和裙摆运动 |
| unimate | Python 3.10、PyTorch、Accelerate；去噪模型支持骨骼图结构，同时提供训练和推理代码。代码 MIT，发布的权重为 CC BY-NC 4.0。 | 根据文字为不同结构的已绑定骨骼生成 3D 动作的统一模型，适用于人形、动物和物体。 | ★3054（2027-01-01） | MIT | 根据文字生成多种骨骼的动作；预处理自定义 GLB、glTF 和 FBX 绑定资产 |

## 2026-12-31 恢复此前发布时丢失的项目

恢复此前被同步覆盖而丢失的项目，保留原有分析。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| lody | TypeScript + Rust（cli-rs）+ Loro/Flock CRDT + E2EE/iroh + ACP（9 扩展）+ turn-diff-store | local-first 共享编码智能体工作台：跨桌面/原生移动/Web/CLI 调度，并行 Git worktree、跨会话委托与 PR/CI 审查 | ★2,057（2026-12-25），lody-electron-v0.124.0（2026-12-22），活跃迭代（418 open issues） | Apache-2.0 | 重视 local-first、CRDT 同步、E2EE 与严谨 SSOT 契约的多端多 Agent 团队工作台 |
| threert | MIT，TypeScript + 原生光追/WebGPU 运行时（JavaScriptCore 与原生 WebGPU 同进程运行），包含 packages/{gameplay,scene,three,voxel} 等包… | 开源（MIT）Three.js 原生跨平台运行时，将 JavaScriptCore 与原生 WebGPU 融合至单进程（安装包约 9.9 MB，较 Electron 小 45 倍），支持光追 GPU 上 60fps 实时路径追踪与原生桌面/移动端打包… | ★1006 | MIT | 实时路径追踪（PathTracedRenderer）：官方称在支持光追的 macOS/Linux GPU 上可达 60fps；超轻量原生打包：官方实测桌面包体 9.9 MB（对比同项目 Electron 445 MB… |
| dh-live | Python 后端处理 + 极轻量前端 Web 推理。DH_live_mini 单帧推理算力 39 MFLOPs（128 脸部分辨率，gzip 网页资源 <3 MB），mini2.0 为 52 MFLOPs（184 脸部分辨率）… | 超轻量开源 2D 实时数字人推理方案，DH_live_mini 单帧仅需 39 MFLOPs 与约 3 MB 压缩 Web 资源，无需 GPU 与单人训练即可在手机浏览器实时运行，并配套完整 VAD-ASR-LLM-TTS 实时对话服务。 | ★2295 | 未查到 | 作者实测单帧 39 MFLOPs（mini）/ 52 MFLOPs（mini2.0），低于常见手机端人脸检测算力；免单人训练，单段视频即可生成，支持一键切换形象与 iOS 17+ 长视频播放 |
| iauth | GPL-3.0，Objective-C++ 编写的独立 rootless `.deb` 扩展包（dev.idroid.ext.appleauth），与 iDroid 主仓库完全解耦，面向 arm64 Android 上的 iDroid（iOS 27.2.1）环境。 | 开源（GPL-3.0）iDroid 独立无根 Sileo 插件，让运行于 arm64 Android 上的 iDroid 无需连接 Mac 即可直接在端侧登录 Apple 账户（含 2FA）、iCloud 并浏览下载安装 App Store 兼容应用。 | ★39 | GPL-3.0 | 支持在设置中直接登录 Apple 账户与 iCloud（含双因素认证 2FA）并可干净登出而不卡死… |
| three-swords | MIT，JavaScript + Three.js（WebGL2）+ Node 22 构建 + Chrome/ffmpeg 离线成片管线。全片无外部 3D 模型、贴图、字体或音频素材，完全在页面打开时由代码程序化构建视觉与声音。 | 开源（MIT）纯代码 Three.js 实时程序化 3D 短片：29 秒三剑对决中的模型、火焰、闪电、雨幕、湖面、树木、天空、月亮与配乐全部由代码实时生成，零外部模型/贴图/字体/音频文件。 | ★3 | MIT | 单文件可播放（dist/three-swords.html），全程序化几何、粒子（火/电/雨）、水天与程序化配乐；32–256 次多曝光累加实现电影级运动模糊与景深散景 |
| rivetland | Three.js Web 3D 渲染 + 大尺度程序化地形生成 + 多人在线 Web MMORPG 架构，主要由 Claude Opus 5.6 提示词驱动生成。 | 使用 Claude Opus 5.6 与提示词在数天内构建的浏览器可玩 Three.js MMORPG，主打 150,000 平方公里可探索程序化地形（仅限桌面浏览器）。 | 预览可用；light | 未查到 | 浏览器即开即玩（https://rivetland.com/），无需下载客户端；作者自报提供 150,000 平方公里独特程序化可探索地形 |
| darkest-under-the-lamp | 托管于 meshy.land 的轻量化跨端网页解谜游戏，使用浏览器本地存储（LocalStorage）持久化进度。 | 发布于 meshy.land 的公平推理向网页解谜游戏，支持电脑与手机浏览器即开即玩，采用本地浏览器存档。 | 预览可用；light | 未查到 | 公平推理解谜玩法，桌面与手机浏览器均可免安装直玩；基于浏览器本地存档，开箱即玩无账号门槛 |
| social-auto-upload | MIT，Python 3.10–3.12。按平台维护统一 CLI 上传命令，并打包分发 19 个 Agent Skills（已上架 skills.sh），可直接接入 Codex、OpenClaw、Claude Code 等智能体工作流。 | 开源（MIT）多平台社交媒体自动化发布工具，覆盖抖音、小红书、视频号、TikTok、YouTube 与 B 站等平台，提供统一 CLI 与 19 个供 Codex、OpenClaw、Claude Code 调用的 Agent Skills。 | ★17820 | MIT | 覆盖抖音、小红书、视频号、B 站、TikTok、YouTube 等国内外主流视频/图文平台；提供统一 CLI 与 19 个 Agent Skills，便于直接由 AI Coding Agent 编排发布 |
| xiaohongshu-mcp | Apache-2.0，Go 语言编写，支持标准 MCP 协议与 Docker 容器化部署（Docker Hub 镜像 xpzouying/xiaohongshu-mcp），可作为插件直接接入各类支持 MCP 的 AI 客户端。 | 开源（Apache-2.0）小红书 MCP（Model Context Protocol）服务端，基于 Go 编写，支持 Docker 部署与 AI 助手直接访问及操作小红书，社区热度极高（17.9k 星）。 | ★17950 | Apache-2.0 | 标准 MCP 服务端接口，开箱对接 Claude / Codex / 各类 MCP 客户端；提供 Go 原生二进制与 Docker 镜像，部署轻量且社区迭代迅速（v2.8.1） |
| wechatsync | GPL-3.0，TypeScript 编写的 Chrome 浏览器扩展，无中间服务器；现已支持 Anthropic MCP 协议，可配合 Claude Desktop / Claude Code 调用。 | 开源（GPL-3.0）Chrome 浏览器扩展，复用浏览器本地登录态与各平台官方 Web API，一键将公众号文章同步至知乎、头条、掘金、小红书、CSDN 等 30+ 平台，并已支持 Anthropic MCP 协议。 | ★6801 | GPL-3.0 | 一键同步微信公众号等长文章至知乎、今日头条、掘金、小红书、CSDN、WordPress 等 30+ 平台；数据与 Cookie 不离开本地设备，无第三方中转服务器，源代码开源可审计 |
| doocs-md | WTFPL，TypeScript Web 应用 + @doocs/md-cli 命令行工具，支持实时渲染 Markdown 为微信公众号兼容内联样式 HTML，并集成多图床与 AI 助手能力。 | 开源（WTFPL）高度简洁的微信公众号 Markdown 编辑器（13.6k 星），支持自定义主题样式、多图床、内容管理、内置 AI 助手与 CLI（@doocs/md-cli），补齐图文排版生产上游环节。 | ★13673 | 未查到 | 支持标准 Markdown 语法、自定义主题样式与实时预览，一键复制至微信公众号编辑器；内置多图床管理、本地内容管理与 AI 助手集成 |
| charakuru | AI 驱动的 3D 角色建模、自动骨骼绑定（auto-rigging）、蒙皮权重与面部表情/BlendShape 生成管线，可导出 VRM 1.0 等标准角色格式。 | 开源 AI 3D 角色全流程制作工具（4.1k 星）：文字/立绘输入即可自动完成 3D 建模、骨骼绑定、权重绘制与面部表情，将数月上手的角色生产周期压缩至约 1.5 小时（社区实测自报）。 | ★4139；light | 未查到 | 支持从文本/角色插画生成完整 3D 角色模型，自动完成骨骼绑定、蒙皮权重与面部表情；已有社区实际产出的 VRM 1.0 成品案例（deepseek-chan-vrm）与非官方 Claude Code Skill |
| mannequin-master | MIT 开源，采用 Agent Skill + 自动化脚本工作流，从实拍视频/电影片段提取角色运动并重建为红白模绿幕动作母版。 | 开源（MIT）白模动作母版制作工具（agent skill + 脚本）：将电影或实拍视频片段自动转化为红白模绿幕动作母版，用于 AI 视频与游戏动作参考复用。 | ★392；light | MIT | 将电影/视频片段自动转换为标准化红白模绿幕动作母版；内置 Agent Skill + 可复用脚本，可接入编码 Agent 自动化批处理 |
| stream-3d | MIT 开源，Rust 原生实现节点图（node graph）程序化 3D 编辑器，节点与参数命名沿用 Houdini 体系。 | 开源（MIT）Rust 编写的 Houdini 风格程序化 3D 编辑器，节点网络、节点与参数命名对齐 Houdini，探索轻量开源的程序化资产生成管线。 | ★25；light | MIT | Rust 编写的开源程序化 3D 编辑器，MIT 协议；节点网络、节点名称与参数尽量与 Houdini 保持一致，降低学习迁移成本 |
| synth-6k | MIT 开源，三层统一神经 PBR 材质合成与压缩管线（Synth-6K v6.0），输出轻量 GPU 神经配方。 | 开源（MIT）统一三层神经 PBR 材质合成与纹理压缩工具（v6.0）：可将 4K PBR 扫描材质压缩为 5 KiB 无限地形至 ~520 KiB 主角级神经 GPU 配方。 | ★78；light | MIT | 三层分级神经 PBR 合成与压缩（面向无限地形到主角级资产的不同预算档位）；极大幅度压缩材质包体（5 KiB–520 KiB 量级，作者自报），利好 WebGPU/端侧游戏分发 |
| sculta-gen | MIT 开源，串联参数化 Python CAD、无头（headless）Blender PBR 材质处理与 Three.js 预览导出管线。 | 开源（MIT）图生 3D GLB 生成器：将单/多视图图像转换为参数化 Python CAD，并经无头 Blender 后处理输出保留独立可动部件与 PBR 材质的 GLB。 | ★15；light | MIT | 保留独立可动部件层级，避免常规图生 3D 合并为“一坨死网格”；结合参数化 Python CAD 与无头 Blender PBR 管线，适合机械/道具硬表面资产 |
| opencities | MIT 开源，面向全球真实城市、小镇与国家公园的协作式 3D 地图与场景基础设施。 | 开源（MIT）真实世界 3D 城市、小镇与国家公园地图项目，可供游戏开发者直接复用真实城市地理 3D 场景而无需从头搭建。 | ★90；light | MIT | 覆盖城市、小镇与国家公园的 100% 开源 3D 地图资产；MIT 协议允许免费用于个人及商业项目二次创作 |

## 2026-12-31 剩余书签补充：语音

范围：剩余书签中新收录的语音、音乐和音频项目。

| 项目 id | 技术路线 | 核心能力 | 成熟度 | 开源 | 适用场景 |
| --- | --- | --- | --- | --- | --- |
| gpt-sovits | Python、GPT 与 SoVITS 组合、WebUI。MIT。 | 支持少样本声音克隆的语音合成和声音转换工具，提供网页界面。 | ★66059（2027-01-01） | MIT | 零样本语音合成；少样本微调 |
| kirinki | C++、Swift、Kotlin；支持 Core ML、ONNX 和 WebAssembly。代码 Apache-2.0。 | 可在手机、桌面和浏览器上运行的小型语音识别及听写整理 SDK。 | ★36（2027-01-01） | Apache-2.0 | Kirinki-Global 支持 12 种语言；iOS 键盘扩展 |
| odelam-tts | Python 及浏览器运行版本；自定义许可证。 | Zyot Lab 的离线语音合成模型，用两步生成 31 种语言的语音。 | ★15（2027-01-01） | 未查到 | 31 种语言、23 种声音；浏览器本地合成 |
| tinyasr | Rust 核心，支持 WebAssembly；使用 INT4 量化 Zipformer 模型。Apache-2.0。 | Telegram 发布的轻量语音识别库和 INT4 量化模型，可在手机、桌面和浏览器运行。 | ★14670（2027-01-01） | Apache-2.0 | 75 种语言；每个模型约 30–38 MiB |
| neutts | C++ 运行时，提供 Python、Swift、Android 和 C 接口。GitHub 未识别出统一的标准许可证。 | Neuphonic 的端侧语音合成模型系列，不用 GPU 即可在手机和电脑上运行。 | ★6982（2027-01-01） | 未查到 | NeuTTS Mini 1 下载约 80 MB，支持九种语言；流式语音 |
| macosasr | Python、Apple MLX、Qwen3-ASR 和 Qwen3-1.7B。MIT。 | Apple Silicon 上的本地流式听写工具，可把中文语音直接输出为中文、英文或法文。 | ★8（2027-01-01） | MIT | 连续流式听写；中文转自然英文或法文 |
| infatoshi-phonon | Swift；使用 Parakeet TDT 0.6B v2 识别语音，Phonon refiner 1.7B 修正文本。GPL-3.0。 | 开源本地语音输入应用，识别后还会用本地模型修正文字。 | ★432（2027-01-01） | GPL-3.0 | 本地语音输入；文本修正 |
| openai-live-esp32 | C、ESP-IDF、WebRTC、Opus。Apache-2.0。 | 在 ESP32 开发板上接入 OpenAI Live API 的实验性语音助手 SDK。 | ★1352（2027-01-01） | Apache-2.0 | 核心协议 SDK；Waveshare ESP32-S3 等开发板示例 |
| open-cascade | Python、LiveKit、Qwen3-ASR、Gemma 4 31B 微调模型，以及 Breeze TTS 2 或 Fish Audio Drama 3。代码 Apache-2.0。 | 完全在本地运行的开源语音对话系统，由语音识别、语言模型和语音合成串联而成。 | ★174（2027-01-01） | Apache-2.0 | 本地语音对话；声音克隆 |
| dettato | Python 命令行工具。代码 Apache-2.0。 | 把音乐录音转写为 MIDI 的工具，为每种乐器和鼓分别生成音轨。 | ★636（2027-01-01） | Apache-2.0 | 音频转 MIDI；按乐器分轨 |
| deformer | Python；潜空间音乐分离模型，v1.0.0 论文版本约 155.8M 参数。GitHub 未识别许可证。 | Meta 发布的音乐音源分离模型，把立体声音乐分成 12 类乐器音轨。 | ★1227（2027-01-01） | 未查到 | 分离 12 类音轨；提供检查点、评估和导出脚本 |
| opensing | Python 命令行；定义 .osing 声音格式和 .oscore 歌曲格式。MIT。 | 面向 AI Agent 的开放歌声格式和命令行歌声合成工具。 | ★7（2027-01-01） | MIT | 英语和日语歌声；打包模型和发音数据的单一声音文件 |
| cuimao-voice-lab | Python；基于 Fish Audio Drama 3 和 Realtime1-Mini，测试环境为 RTX PRO 6000 Blackwell。GitHub 未标注许可证。 | Fish Audio 流式语音合成和双工语音推理的独立部署研究，提供试听、部署和测量记录。 | ★41（2027-01-01） | 未查到 | 在线试听；部署说明 |
| anytts-zh | C99，无运行时内存分配；另含训练、量化、微调和 WASM。代码 Apache-2.0；全部预训练 BZNSYP 女声权重仅限非商业科研使用。 | 最小 351 KB 的中文神经语音合成引擎，用纯 C99 实现，可离线运行在浏览器中。 | ★118（2027-01-01） | Apache-2.0 | 中文语音合成；浏览器离线运行 |
| llada3-live | Python，提供 SGLang 相关推理代码。Apache-2.0。 | 蚂蚁集团 inclusionAI 的开放全双工中英文语音对话模型，可以边听边说并委派后台任务。 | ★220（2027-01-01） | Apache-2.0 | 中英文实时语音对话；自然打断 |
| sparklive | Python、Glitter 引擎，提供 MCP 服务和 Mac 参考客户端。代码 Apache-2.0；部分语音模型使用独立许可证。 | 可在单台 NVIDIA DGX Spark 上本地运行的实时 AI 虚拟形象，提供可打断的语音对话和口型同步视频。 | ★129（2027-01-01） | Apache-2.0 | 从一句话或照片创建虚拟形象；网页通话 |
| sanotts | C、WASM、Python。代码 GPL-3.0；不同语言的语音数据许可证不同，部分中文权重仅限非商业使用。 | 覆盖多种语言的超小型神经语音合成模型系列，可在浏览器和 ESP32 等设备上运行。 | ★1302（2027-01-01） | GPL-3.0 | 多语言语音合成；浏览器实时运行 |
| qwen3-asr | Python；Hugging Face 和 ModelScope 发布权重。Apache-2.0。 | 阿里通义千问的开源语音识别模型系列，支持语言识别和多语言转写。 | ★4112（2027-01-01） | Apache-2.0 | 语音转文字；语言识别 |
| minicpm-o-5-5 | 35B-A3B 混合专家模型；相关代码位于 OpenBMB/MiniCPM-o。Apache-2.0。 | OpenBMB 开源的全模态全双工模型，可在同一时间线上同时听、看、说并调用工具。 | 预览可用；light | Apache-2.0 | 实时视觉和语音理解；语音对话 |
| isocue-turn-adapt | ONNX，INT8 量化为 1.61 MB；支持 LiveKit 和 Pipecat。Apache-2.0。 | 极小的对话轮次检测模型，同时分析用户和语音 Agent 两侧音频，判断何时应该接话。 | 未查到；light | Apache-2.0 | 实时检测对话轮次；区分附和和完整发言 |
| luokelabs-qwen3-asr-ane | Python、Core AI；配套 luokelabs/qwen3.5-0.8b-ane（Apple 神经网络引擎上的 Qwen3.5）和 Swift 演示 roundtable-demo。转录项目 Apache-2.0。 | 在 Mac 和 iPhone 的 Apple 神经网络引擎上运行 Qwen3-ASR，并提供配套文字整理模型和实时转写演示。 | ★33（2027-01-01） | Apache-2.0 | 端侧语音识别；实时听写演示 |
| muse-talk | TypeScript。Apache-2.0。 | 非官方的 Muse 模板，创建可与用户对话、并逐句改变表情的角色空间。 | ★481（2027-01-01） | Apache-2.0 | 自定义角色对话；逐句表情变化 |
| code-to-music | 浏览器音乐和演奏可视化。 | 展示用代码生成音乐的网页，其中包含将知名歌曲改编为管弦乐演奏的实验。 | 预览可用；light | 未查到 | 音乐曲库；管弦乐改编 |

## 专题：3D 人物建模与布料、服装系统

### 从图片、照片到角色

| 项目 id | 技术路线 | 核心能力 | 主要局限 | 选型提示 |
| --- | --- | --- | --- | --- |
| bloodlathe | MIT，早期试用。工具用 Blood 编写，源码分布在 studio/bloodlathe、engine/model、engine/play/moves、engine/physics/cloth 和 testing/limbs。需要 Node 22+ 和 Clang 16+… | Sean Stobo 开源的 Blood 流水线：给编码 Agent 一张角色图，生成带贴图、骨骼和程序化动作的 3D 游戏角色，构建阶段不需要 3D 生成模型或显卡。 | README 写明早期试用，变动快；舞台展示页没有完整源码 | 更自动：一张图到带程序化动作的游戏角色 |
| charakuru | AI 驱动的 3D 角色建模、自动骨骼绑定（auto-rigging）、蒙皮权重与面部表情/BlendShape 生成管线，可导出 VRM 1.0 等标准角色格式。 | 开源 AI 3D 角色全流程制作工具（4.1k 星）：文字/立绘输入即可自动完成 3D 建模、骨骼绑定、权重绘制与面部表情，将数月上手的角色生产周期压缩至约 1.5 小时（社区实测自报）。 | 仓库许可证字段为 NOASSERTION，商用前需人工核对协议条款；自动权重与复杂服饰/头发穿模在生产级项目中通常仍需 DCC 人工修整 | 全自动角色生产，复杂服饰和头发仍需修整 |
| character-3d | Python、Blender、Agent Skill；包含拟合、基础变形、装配、材质、动作和角色审查脚本。技能和脚本为 MPL-2.0。 | 让 AI 助手在 Blender 中根据角色立绘制作和修正可编辑 3D 角色的技能。 | 需要能看图并运行本地 Blender 的 AI 助手；看不到的角度只能推测 | Blender 内逐轮对照轮廓、手动确认 |
| anime-character-studio | Python、Blender、Codex Skill；原始说明和脚本为 MIT，演示角色素材不在授权范围内。 | 让 Codex 根据原画和转面参考在 Blender 中制作可编辑二次元角色的技能。 | 需要自行准备 Blender 和角色素材；示例角色工程和服装未包含在仓库中 | 依赖原画和转面参考，交给 Codex |
| anime-character-ai-guide | Node.js 20+ 拟合工具、离线 HTML 查看器和 Markdown 指南；部分读取图片的命令需要 Python 和 Pillow。代码 MIT，指南、预设和素材 CC BY 4.0。 | toyxyz 面向 AI Agent 的二次元 3D 角色建模指南，附带 Face Lab 面部和身体拟合工具。 | 需要用户参与多步决策；单张正面图无法完整确定深度 | 二次元面部与身体轮廓逐步拟合 |
| charbaby | Python 3.12+、Blender 5.3、Rust 和 Web 组件；默认底模依赖 MPFB2。代码 MIT，底模 CC0，第三方权重许可见 LICENSES.md。 | 本地无界面引擎，把一组参考照片转成带骨骼和贴图的写实 3D 角色。 | 仍在开发中，README 称尚未通过独立人工视觉审查，完整端到端重建仍在路线图上；推荐 NVIDIA CUDA，开发机为 24 GB 显存 | 写实多图重建，仍处于开发阶段 |
| snaphead | Python 与 C++ 引擎 engine/snaphead，附 Agent Skill；导出 GLB。Apache-2.0。 | 让编码 Agent 从一张或几张人像照片生成可编辑写实 3D 头部的工具，可在本地 CPU 运行。 | 只生成头部和颈部，不生成全身；仓库仍较小，官网提供 Linux 下载 | 本地 CPU 可运行的写实头部 |
| anyone3d | MIT，Python 3.10+（测试环境 Python 3.13、Pillow 12.2），Blender（测试 5.2.5，示例场景提供 4.5 LTS 和 5.2 LTS 版本）。根目录 SKILL.md… | Codex Agent 技能：把一张人像照片做成 Blender 里可编辑的 3D 头部，先用 GPT Image 生成表情参考图，再拟合网格、分离嘴唇、建口腔，交付带表情形态键的 .blend。 | 依赖 GPT Image，推荐路线还依赖 Tripo，可能产生费用；表情控制较基础，示例只有少量形态键，未见完整面部绑定或口型方案 | 交付带表情形态键的 Blender 头部工程 |
| pocora | 单图驱动的跨平台写实 3D 化身生成方案。 | 单张图片生成便携、跨平台兼容的 3D 写实虚拟形象，支持 Web/Unity/UE/Blender。 | 尚未查到公开 GitHub 源码，仅基于官方发布页与原帖整理 | 跨 Web、Unity、UE、Blender 的写实形象 |
| 4trix-3dgs | 单视图前馈 3D Gaussian Splatting 人体/人像重建管线。 | 单张人像照片实时生成 3DGS 人物模型服务，强调完整保留头发、衣物与真实几何结构，面向真实场景应用并提供在线免费体验。 | 目前仅提供在线体验入口，未开源模型权重、拓扑绑定与商用导出协议需进一步确认 | 快速生成高斯外观，绑定和导出情况未确认 |

### 参数化、编辑器与代码建模

| 项目 id | 技术路线 | 核心能力 | 主要局限 | 选型提示 |
| --- | --- | --- | --- | --- |
| google-gnm | 参数化 3D 人体/头部几何与感知模型栈（Python，Apache-2.0），首个开放组件为 GNM Head。 | Google 开源的参数化 3D 人体模型与感知技术栈生态（Apache-2.0），首发 GNM Head 专注高精度三维头部参数化建模与感知。 | 当前率先开放头部（GNM Head），完整全身生态仍在陆续补齐 | Google 参数化头部研究基础 |
| humanoit | JavaScript / Three.js（MIT 开源），结合 NVIDIA NeDO 物理与原生 MCP 接口，由 @azakhary 开发。 | 浏览器端开源 MetaHuman 竞品（MIT），支持解剖级手部/角色编辑与原生 MCP。 | 重度物理依赖本地 GPU 助手，低配笔记本负载明显；写实人脸牙齿/牙龈着色仍易触发恐怖谷 | 偏写实、解剖结构的浏览器角色编辑器 |
| mazat | JavaScript 编辑器、Python 本地启动器；角色保存为 .avatar.json，导出 VRM 1.0。服装按部位保存在 src/wardrobe.js 和相关生成器中。MIT。 | 开源二次元和低多边形 3D 角色编辑器，可在浏览器、桌面或由 AI Agent 编辑角色并导出 VRM 1.0。 | 以风格化角色为主，不面向写实重建；重新打开单独的 VRM 时，可编辑控制受绑定和材质限制 | 二次元、Q 版角色捏人和换装，导出 VRM |
| anime-body | Rust 库 body_gen、body_convert，提供 C 接口、浏览器 WebAssembly 页面。代码 Apache-2.0；模型数据使用单独条款。 | 用身高、围度和脸宽等数值程序化生成二次元 3D 人体的 Rust 库，可导出 GLB 和 VRM。 | 当前标准人体只有女性，男性版本仍在计划中；web/clothes.js 注明示例服装只用于屏幕显示，库和导出文件不包含这些服装 | 用数值生成二次元人体的可嵌入 Rust 库 |
| anime-pilot | TypeScript、Clay Engine 0.5.8、Three.js；头发和衣物摆动见 src/player/springs.ts。代码 MIT，prompt/ 中的参考图除外。 | 完全用 TypeScript 代码构建的二次元角色示例，附带可复用的代码捏人技能。 | 主体是单个角色示例，不是通用捏人编辑器；运行需要 Clay Engine 0.5.8 | 单个二次元角色的代码构建示例 |
| sand3d | 面向 LLM 的 3D 专用 Python DSL（Sand3D）+ 10 万级 3D-as-code 数据集，Apache-2.0 协议。 | 法国团队 Sandflow 开源的面向 LLM 的 3D 专用 Python DSL 与 10 万级 3D-as-code 数据集（★3,231，Apache-2.0）：支持 GLB/URDF/USDA/IFC 导出… | “省 2–6× token”为官方自报指标，实际复杂场景的几何保真度与材质/骨骼绑定覆盖率需在具体管线中验证；面向结构化/硬表面与参数化建模场景更优，复杂有机角色雕刻、精细 UV 与物理布料模拟仍需配合专业 DCC 或专项工具 | 通用代码建模，更适合结构化物体和硬表面 |

### 服装纸样与穿着模拟

| 项目 id | 技术路线 | 核心能力 | 主要局限 | 选型提示 |
| --- | --- | --- | --- | --- |
| garmentcode | Python 库 PyGarment，核心类型包括 Edge、Panel、Component、Interface；附 GUI 和 GarmentCodeData 数据集。MIT。 | ETH 的参数化服装纸样编程框架，用代码组合衣片并生成适合人体尺寸的服装。 | 2023 年公开的研究项目，不是 Agent 工具；数据生成依赖额外仿真环境；旧流程曾使用 Maya+Qualoth | 用代码定义参数化纸样，交给外部工具仿真 |
| angelo | Blender 分支，保留其建模、绑定、动画和渲染能力；内置 Agent 位于 scripts/addons_core/angelo_agent，布料求解器位于 intern/angelo_deformable，含 Metal 和 CUDA 实现。整体 GPL-3.0。 | 基于 Blender 的 AI 辅助 3D 创作软件，内置 Agent，并提供从二维纸样到多层布料模拟和服装换身的完整流程。 | 需要安装独立的 Blender 分支，体积和功能范围都很大；GPL 许可，Angelo 名称和商标另有限制 | 完整桌面流程：纸样、缝合、模拟、换身和修穿模 |
| nedo | 约 11 万参数（~1MB）的图神经网络迭代优化器（Python / PyTorch，Apache-2.0），仅以解析计算的系统梯度为输入，配合 DAT 几何防穿透过滤直接求解隐式欧拉方程。 | NVIDIA 与大连理工大学联合推出的通用神经物理求解器，仅 11 万参数即可无监督学习并实时仿真多层布料、软体、塑性、缝合与断裂，保证接触零穿透。 | 官方主仓目前面向 Linux + NVIDIA CUDA，无官方 macOS / Windows 支持（需依赖社区移植）；外部解读指出低残差不直接等同于等倍 FPS 提升：作者双层布料 5 次迭代约 64.98 FPS（对比 VBD 12.12）… | 神经物理解多层布料、软体、缝合和断裂 |
| threadfit | C++17 运行时 0.4.0-rc.6，WebAssembly 切割模块，Unity C# 桥接；原生构建面向 Windows x64 AVX2。代码 MIT，示例服装和动作仅供本地学习。 | C++ 和 WebAssembly 实时布料模拟库，支持裁剪、多层服装、风和惯性，可接入 Unity 和浏览器。 | 仍是候选发布版；新服装需要用户自行准备版型、附着区和碰撞数据 | 可接入 Unity 和浏览器的实时多层服装运行时 |
| wardrobe-physika | Python 生成网格，Physika 进行布料模拟；网页使用 JavaScript 和 WebGL 2；导出 GLB。源码和许可证未查到。 | 用 Python 程序生成 667 套 3D 服装的网页展示，可在浏览器中拉扯布料并下载模型。 | 未找到公开源码或明确的素材许可证；离线烘焙使用了最多 4 张 A100（作者自述） | 批量程序化服装的网页展示 |
| flex-folds | Unity 工具，分别为 Poiyomi（Pro 和免费 Toon）及 lilToon 提供安装包。源码和具体许可证未查到。 | 面向 Unity 和 VRChat 的免费衣物褶皱工具，在角色弯曲关节时生成动态褶皱。 | 2027-01-01 复查 BOOTH 页面，页面显示该商品当前非公开；作者称预览运行时保存或关闭 Unity 可能让角色卡住，计划在 1.0.2 修复 | Unity、VRChat 中的局部褶皱视觉效果 |
| anime-pilot | TypeScript、Clay Engine 0.5.8、Three.js；头发和衣物摆动见 src/player/springs.ts。代码 MIT，prompt/ 中的参考图除外。 | 完全用 TypeScript 代码构建的二次元角色示例，附带可复用的代码捏人技能。 | 主体是单个角色示例，不是通用捏人编辑器；运行需要 Clay Engine 0.5.8 | 单个二次元角色的代码构建示例 |
| robin-in-c | C11；原生端使用 SDL2 和 OpenGL 3.3 或 OpenGL ES 3.0，浏览器端为 WebAssembly 和 WebGL2。代码 Apache-2.0，角色素材不属于开源代码许可。 | 不依赖游戏引擎、用纯 C11 驱动和渲染单个 3D 角色的跨平台运行时，含弹簧骨骼式衣摆和裙摆防穿插处理。 | 内置角色、绑定和纹理来自第三方商业游戏，README 声明仅限非商业同人和研究使用；围绕单个角色 Robin 制作，不是通用角色建模工具 | 轻量弹簧运动和裙摆局部校正 |
| liyue-filament | 浏览器 3D 应用；具体渲染技术、源码和许可证未查到。与 Google Filament 渲染引擎同名，未查到两者存在关系。 | 浏览器中的服装搭配演示，可切换裙装、鞋履、主题和灯光并进行拍照。 | 源码和物理技术细节未查到；作者帖称首次进入可能需要验证或等待 | 仅在线搭配服装和鞋履 |
| holtsetio-softbodies | JavaScript、Three.js WebGPURenderer、TSL；模拟代码位于 src/FEMPhysics。MIT。 | 使用 Three.js 和 WebGPU 在浏览器中实时模拟带碰撞软体的示例项目。 | 属于演示项目，不是完整服装制作系统；需要支持 WebGPU 的浏览器 | 浏览器体积软体模拟参考 |

### 动作捕捉、动作生成与运行时

| 项目 id | 技术路线 | 核心能力 | 主要局限 | 选型提示 |
| --- | --- | --- | --- | --- |
| sam-3d-body | Python；编码器-解码器架构，基于 Momentum Human Rig（MHR）参数化人体。GitHub 未识别出标准许可证，具体许可需查看仓库和权重条款。 | Meta 的单图全身 3D 人体恢复模型，可接受关键点和遮罩提示来引导重建。 | 输出的是人体姿态和网格，不生成可直接使用的服装、头发或高质量贴图；权重需要另行下载，商业使用前需核对许可 | 单图恢复带提示控制的人体网格 |
| video-into-blender-model | Python、Blender；输出带蒙皮和贴图的 GLB，使用 61 根骨骼和 52 个 ARKit 表情形态键。Apache-2.0。 | 把单目视频或照片中的全身动作、手指动作和面部表情迁移到 3D 人形角色。 | 仓库较新，星标较少；单目视频中被遮挡的身体部位仍可能估计不准 | 视频转身体、手指和表情 |
| mannequin-master | MIT 开源，采用 Agent Skill + 自动化脚本工作流，从实拍视频/电影片段提取角色运动并重建为红白模绿幕动作母版。 | 开源（MIT）白模动作母版制作工具（agent skill + 脚本）：将电影或实拍视频片段自动转化为红白模绿幕动作母版，用于 AI 视频与游戏动作参考复用。 | 视频提取动作在遮挡、高速运动和多人交叉镜头下容易抖动或穿插，通常需要二次清理 | 把视频变成白模动作参考 |
| actionmesh-v2 | Python、PyTorch、diso、gsplat；首次运行从 Hugging Face 下载权重。GitHub 未识别标准许可证。 | Meta 等机构发布的视频转 4D 模型，可生成动画网格或动画 3D 高斯，也可驱动已有 3D 资产。 | 需要 NVIDIA GPU；需要编译 diso、gsplat 等依赖 | 从视频生成或驱动带外观的动态资产 |
| ajian-motion | MIT（引擎代码）/ 独立角色许可（AJIAN-CHARACTER.md）。程序化人体骨骼动画引擎 + WebGL 2 浏览器离线预览器（Start.html）+ JSON/BVH 标准动作导出… | 开源程序化人体角色动画引擎（v6.3.0），支持无参考视频参数化生成与基于少量姿势的动作重建、WebGL 2 离线预览器、JSON/BVH 导出，并原生附带 Codex Agent Skill。 | 刚于 2026-12-24 首次公开发布（17 星），社区检验与复杂全身物理接触/多人交互边界尚待观察；Full Kit 中的 Ajian 角色资产不适用 MIT，商用或二次分发角色模型前需单独审阅 AJIAN-CHARACTER.md | 程序化和少量姿势生成人体动画 |
| unimate | Python 3.10、PyTorch、Accelerate；去噪模型支持骨骼图结构，同时提供训练和推理代码。代码 MIT，发布的权重为 CC BY-NC 4.0。 | 根据文字为不同结构的已绑定骨骼生成 3D 动作的统一模型，适用于人形、动物和物体。 | 发布的是预览权重，且不可用于商业用途；输入资产必须已经绑定，自定义骨骼需要检查关节标签和朝向 | 文字驱动多种非人形和人形骨骼；权重限非商业 |
| kimodo-qwen-adapter | Python；单个 67 MB 适配器和 1.2 GB Qwen 基础模型。GitHub 未识别许可证。 | 用 Qwen3-Embedding-0.6B 替换 NVIDIA Kimodo 动作模型中较大的文本编码器，降低显存占用。 | 第三方适配，依赖原 Kimodo 模型；许可证未明确 | 降低 Kimodo 文字生成动作的显存 |
| neko-animator | TypeScript、Three.js；浏览器和桌面应用，src/agent 提供 Agent 命令和检查功能。MIT。 | 可为任意已绑定 3D 模型制作动画的工具，提供时间线、手脚反向动力学和固定点。 | 需要先有已绑定骨骼的模型；演示视频中的部分头发、场景和动作未包含在仓库中 | 可视化时间线和反向动力学编辑 |
| robin-in-c | C11；原生端使用 SDL2 和 OpenGL 3.3 或 OpenGL ES 3.0，浏览器端为 WebAssembly 和 WebGL2。代码 Apache-2.0，角色素材不属于开源代码许可。 | 不依赖游戏引擎、用纯 C11 驱动和渲染单个 3D 角色的跨平台运行时，含弹簧骨骼式衣摆和裙摆防穿插处理。 | 内置角色、绑定和纹理来自第三方商业游戏，README 声明仅限非商业同人和研究使用；围绕单个角色 Robin 制作，不是通用角色建模工具 | 轻量弹簧运动和裙摆局部校正 |

### 选型结论

- 从头制作完整角色：想快速得到游戏角色可用 bloodlathe、charakuru；需要逐轮对照原画并保留可编辑 Blender 工程，可用 character-3d、anime-character-studio；写实头部可选 snaphead、anyone3d 或 google-gnm。
- 浏览器捏人和换装：二次元角色优先看 mazat，写实角色看 humanoit；需要把参数化人体嵌入自己的程序可看 anime-body。
- 服装制作链：garmentcode 或 angelo 生成纸样，再由 nedo、threadfit 或 angelo 模拟穿着；接入自己的实时游戏时，threadfit 提供 Unity 和 WebAssembly 接入，nedo 当前主要面向 Linux 和 NVIDIA CUDA。
- 低成本装饰性运动：anime-pilot、robin-in-c 的弹簧骨链和 flex-folds 的褶皱效果更简单，但不能替代多层布料的真实碰撞。
- 动作：从素材提取人体动作用 sam-3d-body 或 video-into-blender-model；不用视频时，人体动作可用 ajian-motion，多种骨骼可用 unimate（发布权重限非商业）。sand3d 适合补充结构化道具。
- 本专题依据源码、文档和页面整理，未在本地运行或实测；与现有「专题实测：2026-12 AI 3D 引擎横向测评」讨论的 3D 引擎选型不同。

### 2026-12-31 剩余书签补充

**人体、头部与解剖**

| 项目 id | 技术路线 | 核心能力 | 主要局限 | 选型提示 |
| --- | --- | --- | --- | --- |
| human-in-motion | Three.js 浏览器应用，版本 0.01；身体和头部基于 Google GNM Body、GNM Head，骨骼肌肉来自 Écorché，手脚来自 MakeHuman。应用本身的源码和许可证未查到。 | 浏览器中的实时 3D 人体项目，组合开源解剖和人体数据，用物理优化与程序化控制生成动作。 | 仍是很早期的 0.01 版本；组合素材涉及 CC BY-SA 4.0 等不同许可 | 研究从解剖结构生成物理人体运动 |
| ecorche | 标准 glTF/GLB，使用 KHR_mesh_quantization 压缩；Python 工具负责筛选和整理数据。CC BY-SA 4.0。 | 包含成人男性全身骨骼和肌肉的开源 3D 解剖模型，每种结构都是单独命名的网格。 | 只有一种成年男性身体；近百万三角形，移动端使用可能需要简化 | CC BY-SA 等许可下的解剖网格素材 |
| siroino-sotai | Blender 5.2 LTS 制作，提供 FBX、Blender 文件、纹理和 UnityPackage；Unity 2022.3.22f1 和 VRChat SDK 3.10.4 验证，使用 lilToon。CC0 1.0。 | 免费 CC0 的通用 3D 人体底模，面向 VRChat 虚拟形象和服装制作，附换装和体形变形键。 | 下载包约 193 MB；第三方 SDK 和 lilToon 不包含在内 | CC0 底模，适合服装制作和 VRChat |
| nobody | TypeScript、WebGPU、Web Audio；构建为单个 HTML 文件。MIT。人脸尺寸来自对 AI 生成人像的测量，以数值表写入代码。 | 不使用图片或扫描数据、完全由代码实时绘制的人物头部，可拉扯脸颊并把同一个人物从 8 岁调到 90 岁。 | 需要支持 WebGPU 的浏览器和 HTTPS；是单个虚构人物，不是通用捏人或角色导出工具 | 程序化头部渲染参考 |
| black-velvet-rose | Three.js、Google Draco 压缩；身体动作准备使用 NVIDIA GEM-X 和 SOMA-X，面部动画使用 Google MediaPipe Face Landmarker。仓库未标注整体许可证。 | 浏览器中的高精度 3D 人物交互展台，可查看四边面线框、切换姿态和表情，并播放动捕舞蹈。 | 公开仓库主要是展示页面，不包含完整建模流程；书签称头发最终使用了人工制作的资产 | 观察高质量单角色拓扑和动作 |
| human-muscle-rig | Python、Rust 构建流程，Node 查看器；输出 GLB 和 USDZ。MIT；解剖数据来自 BodyParts3D。 | 从 BodyParts3D 解剖数据用脚本构建的可绑定 3D 人体模型，肌肉、骨骼和肌腱会随关节运动。 | 默认头部是光滑的，面部需单独加载；项目本身不包含训练课程 | 需要可集成的骨骼和肌肉绑定模型 |
| portrait-orbit | WebGL 2、MediaPipe WASM、Hybrid Track 4；Hugging Face Space 标注 Apache-2.0。 | 在浏览器中运行的写实 3D 头像演示，可调整表情和视线并录制、导出表演。 | 主要展示头像，不是全身人物或布料系统；训练和制作完整角色的流程未查到 | 浏览器写实头部和眼部渲染 |
| digital-avatar-lina | Google GNM 参数化人体、骨骼蒙皮、面部混合变形和 3D 高斯泼溅。未查到开源仓库。 | Michael Guo 基于 Google GNM 和高斯泼溅构建的实时数字人，服务器只发送动画参数，由观众的浏览器渲染。 | 作者文章介绍的是特定数字人案例，不是通用人物制作工具；页面最多约 26.2 万个高斯点 | 基于 GNM 和高斯泼溅的实时数字人案例 |
| bones-and-muscles | 浏览器交互式动画。 | 十节免费的交互式课程，以达·芬奇笔记风格讲解骨骼、关节和肌肉如何共同带动人体运动。 | 教学课程，不提供可导出的人物模型；开源情况未查到 | 人体解剖教学入门 |

**服装、时装与相关展示**

| 项目 id | 技术路线 | 核心能力 | 主要局限 | 选型提示 |
| --- | --- | --- | --- | --- |
| handref | Three.js、Draco；手势识别使用 Google MediaPipe Hand Landmarker。下装人体使用 MakeHuman CC0 网格。完整源码未查到。 | 免费的浏览器 3D 绘画参考工具，可调整手势，并观察衬衫、百褶裙和西裤随动作产生的褶皱。 | 用于绘画参考，不是服装导出或制作工具；提高布料网格精度会变慢 | 绘画时参考手势和衣物褶皱 |
| splat-model | PlayCanvas、3D Gaussian Splatting、.spz 压缩格式；前端源码仓库和素材许可证未查到。 | 用 PlayCanvas 加载 3D 高斯泼溅模型的在线时装展示间，可播放运镜和变装轨迹。 | 源码和模型导出方式未查到；主要是外观展示，未查到实时布料模拟功能 | 网页时装和变装展示 |
| nb3-pixel-craft | Python Agent Skill，结合图像生成模型和像素网格提取工具。GitHub 未识别标准许可证类型；部分人体素材标注 CC0。 | 让 AI Agent 制作像素风游戏角色、服装、宠物和场景素材的技能。 | 属于 2D 像素素材，不是 3D 建模或布料模拟；生成图像需要相应模型并可能产生费用 | 2D 像素角色及换装，不包含 3D 布料模拟 |

**动作与动画**

| 项目 id | 技术路线 | 核心能力 | 主要局限 | 选型提示 |
| --- | --- | --- | --- | --- |
| humanoid-clips | Unity Package、C# 编辑器；包含 UAL1_Standard 和 UAL2_Standard。动画和模型为 Quaternius CC0；GitHub 未识别出整个仓库的标准许可证。 | Unity 人形动画片段包，把 Quaternius CC0 动作整理成可直接用于任意人形角色的动画。 | 仅面向 Unity Humanoid；不生成新动作 | Unity 人形角色的现成动作 |
| handcraft | JavaScript、glTF/GLB、Blender 5.2 工程和 Unreal Engine 5.9 插件；重定向代码位于 retarget/。MIT。 | 双手手部动画库，提供 64 个 60 FPS 的手部动作，可在浏览器预览并导出到 Blender 和 Unreal。 | 动作数量固定为 64 个；重点是手部，不包含全身运动 | 可导出的双手动作 |
| mimicduo | Python；主仓库面向 NVIDIA CUDA，另有 AMD ROCm 和 Apple Silicon Metal 版本。GitHub 未识别出标准许可证。 | 结合可微物理和强化学习的人形全身动作跟踪研究项目，用一个策略跟踪大量动作。 | 面向物理仿真中的人形控制，不是服装或角色建模工具；许可证需查看仓库文件 | 物理人形动作跟踪研究 |
| talktofit-3d-exercises | Three.js 浏览器应用。书签称每个动作文件约 160 KB，未使用实拍视频。源码仓库和许可证未查到。 | 浏览器中的 3D 健身动作库，可查看数百个动作的正确和错误示范。 | 未找到源码或导出健身动作用于其他项目的说明 | 健身动作教学参考 |
| gait-motion | Python 标准库，输出 BVH 和 CSV。MIT。配套项目 na-bey/gait-motion-lab 同样为 MIT。 | 物理治疗师公开的人物步态教学项目，用纯 Python 生成行走和慢跑动作，并可视化受力与关节角度。 | 不含可渲染的身体或鞋子；换角色需要重新对应骨骼并调整接地 | 可解释的程序化行走和慢跑，适合交给 AI Agent |
| keshin2d | Python、WebGL2。MIT。 | 从一张角色图片制作 2D 虚拟形象，并在浏览器中驱动表情、口型和头发摆动的工具。 | 属于 2D 网格变形，不是 3D 人物；头发摆动不等同于完整的 3D 布料模拟 | 2D 插画角色的表情、口型和头发摆动 |

- google-gnm 新增 GNM Body 预览：可分别调整骨骼尺度、身体、头部、手部和表情，预览版使用 88 关节线性混合蒙皮，尚未包含训练好的姿势修正。[GNM Body](https://google.github.io/GNM/body/)
- NeDO 应用案例：作者 @MENGYIZHANG10 展示了在 UE5 中用 nedo 引导布料，并用降阶有限元模型计算布料与软组织的双向接触；属于演示，未查到独立源码。[原帖](https://x.com/MENGYIZHANG10/status/2137807935019598166)
- 解剖教学或运动分析可从 human-muscle-rig、ecorche 和 human-in-motion 入手；需要程序化步态时参考 gait-motion。handref 和 splat-model 分别适合绘画参考和时装展示，不能替代 nedo、threadfit 的布料模拟。
