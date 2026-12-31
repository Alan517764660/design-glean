// 设计周刊资料库 · 数据源
// 每周新增：往 issues / tools / articles 里各追加条目，重新构建即可。

export interface Issue {
  id: string;
  newsletter: string;
  no: string;
  date: string;
  title: string;
  cover?: string;
  file: string;
  lead: string;
  points: string[];
}
export interface Tool {
  name: string;
  cat: string;
  use: string;
  url: string;
  src: string;
  /** 能力标签：只用于左侧筛选栏，卡片上不展示 */
  tags?: string[];
  /** 状态标记：开源 / 免费 / 付费 / 预告 / 无链接 */
  flags?: string[];
}
export interface Article {
  title: string;
  by: string;
  point: string;
  url: string;
  src: string;
}
export interface MonthReport {
  month: string;
  title: string;
  summary: string;
  highlights: string[];
}
export interface Dataset {
  updated: string;
  range: string;
  issues: Issue[];
  tools: Tool[];
  articles: Article[];
  monthly: MonthReport[];
}

export const DATA = {
  updated: "2026-12-31",
  range: "2026-09-01 → 2026-12-24",

  issues: [
    {
      id: "dex-377", newsletter: "DEX 周刊", no: "#377", date: "2026-12-24",
      title: "Arc已死", cover: "https://images.quaily.com/SOrm04BZ-dhyfwxmiA5WuSh8wnqpNyUjt2KUT0qYHUs/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/qdxhp0m2.webp", file: "mail/dex-377-2026-12-24.md",
      lead: "本期围绕设计师自制的多厂商 AI 用量查询工具展开，同时收录设计系统、Agent 技能、Mac 工具与 AI 时代的设计流程。",
      points: ["AI 用量与 Agent", "Mac 与设计工具", "AI 设计流程"]
    },
    {
      id: "dex-376", newsletter: "DEX 周刊", no: "#376", date: "2026-12-18",
      title: "SkyDive", cover: "https://images.quaily.com/m2NC2AGirTlqE6U1juTXp6f9kO8o7tk5O0QW9cVx2IQ/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/1wmh7gpy.webp", file: "mail/dex-376-2026-12-18.md",
      lead: "本期聚焦 OpenAI Skydive 让 ChatGPT 实时查看并操作 Mac 的新能力，同时收录图标、设计系统、动效与可编程 3D 工具。",
      points: ["AI 操作电脑", "图标与设计系统", "3D 与动效"]
    },
    {
      id: "dex-375", newsletter: "DEX 周刊", no: "#375", date: "2026-12-09",
      title: "Juice-1", cover: "https://images.quaily.com/ePgNs--uDEkyMlvk49YGxtUL5OLgEeNw2ihz6Vf_QLo/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/qm9hovy4.webp", file: "mail/dex-375-2026-12-09.md",
      lead: "Variant 团队发布面向设计品味的 Juice 模型，周刊记录了早期用户对生成质量的质疑；本期同时关注动效组件、字体资源和设计检查工具。",
      points: ["AI 设计质量", "动效与字体", "设计检查"]
    },
    {
      id: "dex-374", newsletter: "DEX 周刊", no: "#374", date: "2026-12-03",
      title: "今年黑五有点无聊", cover: "https://images.quaily.com/g2kpJg5scvgohEd7026rnRrFJkGPj2tH3NDb8gAAX7c/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/jolhml8e.webp", file: "mail/dex-374-2026-12-03.md",
      lead: "本期从 AI 整理黑五优惠的实践出发，关注设计系统检查、动效组件与设计素材，并收录轻量视频剪辑、工作区管理及设计 IDE。",
      points: ["设计系统", "创作工具", "品牌与原型"]
    },
    {
      id: "dex-373", newsletter: "DEX 周刊", no: "#373", date: "2026-11-24",
      title: "UI SDK", cover: "https://images.quaily.com/JcATIMRmsJI3rl1j_EEjnmGSNfv3R_qBUUP7NHHus2o/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/q3vh40gp.webp", file: "mail/dex-373-2026-11-24.md",
      lead: "本周主线是 Vercel Labs 的 UI SDK：不是又一套组件库，而是面向 agent 的交互行为积木、无样式组件加 Agent 可读写的操作接口；封面还撞上 Docker 的品牌焕新。",
      points: ["UI SDK", "Agent 组件", "Docker 换新"]
    },
    {
      id: "dex-372", newsletter: "DEX 周刊", no: "#372", date: "2026-11-19",
      title: "Devin Bots", cover: "https://images.quaily.com/8jQbEELyXU2vUuxkjkMPXXJxW5X_RTHZ0cyLOFp9apk/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/18xho54m.webp", file: "mail/dex-372-2026-11-19.md",
      lead: "本周最惊艳的是 Devin 的 Bot 产品：前 Shopify 的 Eric Hu 带队、Porto Rocha 协作，品牌、bot 形象、网站与宣传片都很完整；Figma 也终于补上 3D Transforms。",
      points: ["Devin Bots", "Figma 3D 变换", "Vitrum 图标"]
    },
    {
      id: "dex-362", newsletter: "DEX 周刊", no: "#362", date: "2026-09-01",
      title: "独立开发者新三件套", cover: "https://images.quaily.com/Xz7fV325Vl9CEwsuLzj3QPjnO_b9aaI_X0JlNTyCv7A/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/j2oh5485.webp", file: "mail/dex-362-2026-09-01.md",
      lead: "独立开发者的「新三件套」从笔记、记账、todo 变成了录屏、AI 套壳和终端。Vercel 开源 vgpu（WebGPU shader 工具链），Mac 上冒出一批本地录屏/截图工具。",
      points: ["录屏截图上位", "WebGPU 动效", "个人开发工具化"]
    },
    {
      id: "dex-363", newsletter: "DEX 周刊", no: "#363", date: "2026-09-08",
      title: "Readmate", cover: "https://images.quaily.com/TzyBynAB6rNO1tnPXlnViBmN4pRBwEQpQi3ospCPox0/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/ql4h3orm.webp", file: "mail/dex-363-2026-09-08.md",
      lead: "资源侧 Orbkit 给 AI agent 的状态展示提供 WebGL shader orb，bloub 复刻 Grok Bot 的 logo 动画并可导出 PNG/GIF；产品侧 Mac 本地沟通工具 Comms 把反馈整理成结构化简报交给 agent。",
      points: ["agent 状态可视", "Grok Bot 复刻", "Mac 沟通工具"]
    },
    {
      id: "dex-364", newsletter: "DEX 周刊", no: "#364", date: "2026-09-16",
      title: "Sketch 团队的新产品", cover: "https://images.quaily.com/ocMAvc225SeQ07_-cSp2Cj02j_sTJN07hhuFrbEId7g/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/qr3h27y9.webp", file: "mail/dex-364-2026-09-16.md",
      lead: "Sketch 创始人带来的 Elyx 公开：可读、适合 AI 处理的 .elyx 设计语言 + 原生跨平台编辑器 + CLI 与 agent 技能。资源侧 Sky — Solaris 是可编程的天空与太阳光照组件。",
      points: ["设计即代码", ".elyx 格式", "shader 平台"]
    },
    {
      id: "dex-365", newsletter: "DEX 周刊", no: "#365", date: "2026-09-28",
      title: "Personal Agent", cover: "https://images.quaily.com/p_-og_g-7ONxyoY0ANFaP3YCRNPwoTbytQ0KUFBfe_E/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/qm9ho2po.webp", file: "mail/dex-365-2026-09-28.md",
      lead: "主线是个人 agent：Opus 5.5 做动效视频很强，Compositor、Powermove 这类可接 agent 的创作工具冒出来。资源侧 Spectrum UI 是给 AI 深度优化过的动画组件库，可通过 MCP 接入 Cursor。",
      points: ["个人 agent", "动态图形工具", "组件库接 MCP"]
    },
    {
      id: "dex-366", newsletter: "DEX 周刊", no: "#366", date: "2026-10-09",
      title: "个人 agent、云端电脑、AI 电脑", cover: "https://images.quaily.com/jw7GIZ6rDL7AGmHjt-X2awfGpGZp2tLhXrmSgm9pU6A/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/j2oh564e.webp", file: "mail/dex-366-2026-10-09.md",
      lead: "个人 agent、云端电脑、AI 电脑三条线：AirBuild 在云端开发 iOS，magpie 用 Go 编译出完整网关。字体端有免费的 Timeless Type Family 与 Paper Mono 1.0。",
      points: ["云端电脑", "个人 agent", "字体与排版"]
    },
    {
      id: "dex-367", newsletter: "DEX 周刊", no: "#367", date: "2026-10-14",
      title: "压缩和解压缩", cover: "https://images.quaily.com/eyj6WFbuHJDHpB4YDz9Ad10ae_znNd0q-ZX55mIdZsw/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/103hroyw.webp", file: "mail/dex-367-2026-10-14.md",
      lead: "作者感叹人与人的交流正变成压缩和解压缩。资源侧 Anatomy 用一句话生成可转动的等距立体机器装置图，Design systems for agents 让 agent 一句话生成整套设计系统。",
      points: ["skill 生态", "agent 设计系统", "项目变画布"]
    },
    {
      id: "dex-368", newsletter: "DEX 周刊", no: "#368", date: "2026-10-20",
      title: "Unscroll", cover: "https://images.quaily.com/1SLlSaTXNAzcvSkp-WZwfPxvNhhJI-UDE9rdxNuRxng/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/jxgho7gz.webp", file: "mail/dex-368-2026-10-20.md",
      lead: "设计软件与设计圈的边界在融化：Figma 画布支持 markdown，一个 Claude Desktop 足以做出精美产品。人们要的不是更专业的软件，而是更划算的 token 套餐；Vibe Coding 平民化，开源共建却在变冷。",
      points: ["工具即 token 套餐", "设计软件边界消失", "开源协作退潮"]
    },
    {
      id: "dex-369", newsletter: "DEX 周刊", no: "#369", date: "2026-10-28",
      title: "Wonder 2.0", cover: "https://images.quaily.com/UBQ-9on6aSEbv8OsK4u3HA67HE83x0E-mTbu_iQZKCA/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/jynhmd03.webp", file: "mail/dex-369-2026-10-28.md",
      lead: "Wonder 彻底改造成 agent 工具：可导入代码仓库、可自带模型、免费额度多。同期 Arc 宣布 2026-12-22 关停，Notion 大更新翻车，Claude Duet 开始测试。",
      points: ["设计工具 agent 化", "Arc 落幕", "skill 生态成型"]
    },
    {
      id: "dex-370", newsletter: "DEX 周刊", no: "#370", date: "2026-11-04",
      title: "Rewind Echo", cover: "https://images.quaily.com/mWQX-C0Q9XboSd-pD0ESmbJHo_f8kEbH4NQIusdmWwk/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/j2oh50op.webp", file: "mail/dex-370-2026-11-04.md",
      lead: "《The Interface Is Disappearing》：重心从屏幕转向行为、权限与交接，新 UX 三步是意图 → 行动 → 结果。工具上，Doop、desigma 在开源方向对标 Paper 与 Figma。",
      points: ["界面在消失", "开源设计工具", "agent skill 当产品设计"]
    },
    {
      id: "dex-371", newsletter: "DEX 周刊", no: "#371", date: "2026-11-10",
      title: "Mainframe 也要做设计软件了", cover: "https://images.quaily.com/_VV10SzDgcXQizKauzIYpArnwgcUBpfqYFF5Up556MQ/rs:fill:868:536:1:0/f:webp/dpr:2/plain/https://static.quaily.com/media/14yh8gm5.webp", file: "mail/dex-371-2026-11-10.md",
      lead: "设计工具形态定为「agent + rich canvas」：Paper 能直接编辑 HTML/CSS，Mainframe、Weavo 长在真实画布上，F13 直接出可编辑 SVG。",
      points: ["agent + rich canvas", "自然语言直出矢量", "个人软件"]
    },
    {
      id: "aigc-193", newsletter: "AIGC Weekly", no: "#193", date: "2026-10-20",
      title: "Meta Muse 双模型 + Gemini 4 Argon", file: "mail/aigc-193-2026-10-20.md",
      lead: "AI 资讯周报（非设计专刊）。Meta 发 Muse Wonder / Muse Wonder Full / Muse Spark Open，Google 正式发 Gemini 4 但口碑差；DeepSeek 开源 V4.1 Flash。",
      points: ["模型混战", "agent 基础设施", "AI 与组织效率"]
    },
    {
      id: "aigc-194", newsletter: "AIGC Weekly", no: "#194", date: "2026-10-27",
      title: "黑色十月：互联网最脆弱的时候", file: "mail/aigc-194-2026-10-27.md",
      lead: "付费墙，仅约 19% 可见。PHP 两个 9.2 分 RCE 漏洞被提前公开，全球 70% 站点受影响；同日几十万次攻击尝试。另有 Block 的 Dessa 语音模型。",
      points: ["供应链安全", "漏洞公开时机", "语音交互"]
    },
    {
      id: "aigc-195", newsletter: "AIGC Weekly", no: "#195", date: "2026-11-03",
      title: "Anthropic 上市前宁静的一周", file: "mail/aigc-195-2026-11-03.md",
      lead: "付费墙。Anthropic 递交 S-1：2026 上半年营收 163 亿美元、Q2 单季 116 亿且盈利 9.7 亿；累计融资 1411 亿只烧了 94 亿；叙事是「虚拟同事」。",
      points: ["AI 公司财务", "To B 叙事", "科研进展"]
    },
    {
      id: "aigc-196", newsletter: "AIGC Weekly", no: "#196", date: "2026-11-10",
      title: "DeepSeek Harness 的造鱼运动", file: "mail/aigc-196-2026-11-10.md",
      lead: "付费墙。DSH Create Mode 上线后日活 154 万、插件 3.5 万+、每天 92T token，「蓝色大飞鱼」在 B 站/抖音出圈；另一半是 AI 泡沫与数据中心暂停潮。",
      points: ["agent 平台生态", "Meme 驱动增长", "AI 泡沫"]
    },
    {
      id: "lobster-169", newsletter: "Design Lobster", no: "#169", date: "2026-11-09",
      title: "Don't worry AI is cute!!!", file: "mail/designlobster-169-2026-11-09.md",
      lead: "AI agent 的「毛绒化」：Meta 的 Jolly、Dots 的 Iggy/Todd、Grok bots 的大眼睛。毛绒＝宠物与毯子，先给熟悉感；但软包会盖住弹簧与结构。第二案例 Tamagotchi。",
      points: ["可爱化设计", "产品权力", "拟人化风险"]
    },
    {
      id: "uxmag-1022", newsletter: "UX Magazine", no: "10-22", date: "2026-10-22",
      title: "AI Activates Service Design", file: "mail/uxmag-2026-10-22.md",
      lead: "Invisible Machines S7E19：服务蓝图必须存在两种保真度——人能签字的压缩版、agent 能执行的水化版。另配 Fritz Haber 的悲剧与一篇沙龙到底在卖什么。",
      points: ["服务设计", "双保真度蓝图", "agent 可执行"]
    },
    {
      id: "uxmag-1105", newsletter: "UX Magazine", no: "11-05", date: "2026-11-05",
      title: "The Shareholder Is the Member", file: "mail/uxmag-2026-11-05.md",
      lead: "S7E20 访谈 Alliant 前 CFO Mona Leung：客户与股东是同一批人，本身就是一种 AI 战略。另配 agent 记忆三部曲、企业 AI 的「Baloney Detection Kit」。",
      points: ["长期主义与 AI", "agent 记忆≠学习", "怀疑工具"]
    },
    {
      id: "ridd-1103", newsletter: "Ridd / Dive", no: "11-03", date: "2026-11-03",
      title: "soft-close drawer", file: "mail/ridd-2026-11-03.md",
      lead: "Shopify 的 Derek Briggs 盘点「我们上线的 5 件最爱」；资源推荐 skeleton 加载态、Karri Saarinen 的《Someone behind the software》；电台聊给 agent 用的设计系统。",
      points: ["设计系统为 agent 服务", "加载态细节", "幕后的人"]
    },
    {
      id: "ridd-1111", newsletter: "Ridd / Dive", no: "11-11", date: "2026-11-11",
      title: "breadcrumb trails", file: "mail/ridd-2026-11-11.md",
      lead: "专栏「我停不下来的那个问题」；资源：Designing with HTML、iOS 设计与 AI 深潜、Design Zeitgeist；灵感：Wealthsimple 设计更新、Dia 的主题强度旋钮。",
      points: ["HTML 作为设计媒介", "主题强度控制", "个人网站审美"]
    },
    {
      id: "creativerly-376", newsletter: "Creativerly", no: "#376", date: "2026-10-26",
      title: "Let's get back into it!", file: "mail/creativerly-2026-10-26.md",
      lead: "停更后复出的一期，以链接策展为主：Capacities 新增循环任务、TinyStart 启动器、Logseq 拆版本、前 Pinterest 团队做的 Extra，以及「现在做设计师意味着什么」。",
      points: ["工具策展", "生产力软件", "设计师身份"]
    }
  ],

  tools: [
    // ── 设计工具 / 画布 ──
    { name: "Wonder 2.0", cat: "桌面与小工具", use: "彻底改造成 agent 驱动的设计工具，可导入代码仓库、自带模型，免费额度多", url: "https://wonder.design/", src: "dex-369", tags: ["原型"], flags: ["免费"] },
    { name: "Mainframe", cat: "Agent 与开发", use: "押注 agent 的设计工具，新一轮入局者", url: "https://mainframe.app/", src: "dex-371", tags: ["组件与系统"] },
    { name: "Hera", cat: "设计工具", use: "一个 AI 原生创意画布，把生图、设计和动效放在同一块可编辑图层画布上，还能同时指挥多个 agent。", url: "https://hera.video/", src: "dex-371", tags: ["AI 生图", "动效"] },
    { name: "F13", cat: "设计工具", use: "一个用自然语言生成可编辑 SVG 矢量图的模型项目，面向数据可视化和信息图，官方说首个模型即将公开发布。这个看起来非常牛逼！", url: "https://www.f13.com/", src: "dex-371", tags: ["图表可视化"] },
    { name: "Orcanva", cat: "设计工具", use: "一个免费开源的缩略图与社交图设计编辑器，浏览器里就能抠图，自带 40 种字体和实时协作画布。", url: "https://www.orcanva.app/", src: "dex-371", tags: ["字体", "抠图", "协作"], flags: ["开源", "免费"] },
    { name: "Antidraw", cat: "设计工具", use: "一款给 coding agent 用的产品设计与原型画布，免费开源。", url: "https://antidraw.com/", src: "dex-371", tags: ["原型"], flags: ["开源", "免费"] },
    { name: "Weavo", cat: "设计工具", use: "一个在真实画布上用 AI agent 做设计的工具，点选画框后用自然语言改布局和文字，还能在画框里直接文生图。", url: "https://weavo.design/", src: "dex-371", tags: ["AI 生图"] },
    { name: "Doop", cat: "设计工具", use: "刚发现这个开源版的 Paper 替代品，完成度和手感还真是不错啊。其实现在的设计软件不过就是一个和 agent 对话的桥梁，谁都能做没什么门槛了，就看后期能不能持续迭代了。", url: "https://doop.design/", src: "dex-370", tags: ["原型"], flags: ["开源"] },
    { name: "Blueprint", cat: "设计工具", use: "一个用自然语言生成半色调、抖动、Op Art 等生成设计工具的平台。这个想法真不错啊，做成付费平台，肯定有不少人有这种需求。", url: "https://blueprint.page/", src: "dex-370", tags: ["配色"] },
    { name: "ascente", cat: "设计工具", use: "Abduzeedo 做的一个浏览器设计编辑器，把矢量、字体、着色器和动效放在同一画布，还带 MCP 让 Claude、Cursor 直接改图层。", url: "https://ascente.design/", src: "dex-370", tags: ["动效", "字体"] },
    { name: "MagicOS（Magic Patterns）", cat: "设计工具", use: "设计 agent 画布：PRD、文档、图片、GitHub 代码同项目，多方案并排，可交 Claude Code/Cursor/Codex", url: "https://www.magicpatterns.com/magicos", src: "dex-368", tags: ["笔记与文档"] },
    { name: "Tenor", cat: "设计工具", use: "一个用对话迭代正在运行的 React 界面的网页工具，可以把 coding agent 做出来的 UI 或参考图带进去细调组件，还能导出到 Figma 和 Claude Code。", url: "https://tenor.design/", src: "dex-369", tags: ["原型"] },
    { name: "desigma", cat: "设计工具", use: "还有一个用 Rust 写的开源设计工具，看名字就知道是针对 Figma 了。", url: "https://github.com/deepfounder-ai/desigma", src: "dex-370", tags: ["原型"], flags: ["开源"] },
    { name: "Rikyū", cat: "设计工具", use: "一个用对话出品牌设计的网页工具，能做 logo、网站、3D、视频等，还支持 MCP，日本人做的东西还是挺好的。", url: "https://rikyu.ai/", src: "dex-369", tags: ["3D", "音频视频"] },
    { name: "Paper", cat: "设计工具", use: "支持富文本编辑 HTML/CSS 的设计工具，agent + rich canvas 的代表", url: "", src: "dex-371", tags: ["原型"], flags: ["无链接"] },

    // ── Agent 与开发 ──
    { name: "Hallmark", cat: "Agent 与开发", use: "一个给 Claude Code、Codex、OpenCode 用的设计 skill，内置 48 套主题，会先问素材再搭页面，并用浏览器 linter 自查有没有 AI 味的烂设计。", url: "https://www.usehallmark.com/", src: "dex-369", tags: ["灵感与参考"] },
    { name: "Shift Nudge 16 Design Principles", cat: "Agent 与开发", use: "一套给 Claude、Codex 和 Cursor 用的免费设计评审 skill，看完界面会指出间距和对比问题，并建议一个十分钟内能试的改动。", url: "https://shiftnudge.com/skill", src: "dex-371", tags: ["灵感与参考"], flags: ["免费"] },
    { name: "Tinycharts", cat: "Agent 与开发", use: "April Zhu 做的一套给 Claude 用的手绘交互图表 skill，免费版 9 种图，Pro 28 种还能中文出图，背后是可点击的 statechart。", url: "https://april-zhu.com/tinycharts", src: "dex-371", tags: ["压缩", "图表可视化"], flags: ["免费"] },
    { name: "Stageshow", cat: "Agent 与开发", use: "Benji Taylor 开源的一套给 coding agent 用的 skill 仓库，", url: "https://benji.org/stageshow", src: "dex-371", tags: ["动效"] },
    { name: "unslop", cat: "Agent 与开发", use: "Damir 做的一个 Claude skill，把 vibecode 出来的 AI 味界面改成更像人工设计过的样子。", url: "https://github.com/heydamir/unslop", src: "dex-370", tags: ["组件与系统"] },
    { name: "reanimate", cat: "Agent 与开发", use: "Niaz 做的一个 Claude Code skill，对着别人站上的动画录屏、重建再逐帧对比，多轮修到时间和像素接近。", url: "https://reanimate.niazmorshed.dev/", src: "dex-370", tags: ["动效", "截图录屏"] },
    { name: "Textures", cat: "Agent 与开发", use: "Textures 是一个轻量的在线图像滤镜实验工具，通过叠加颗粒、纹理和触感效果，帮助设计师快速把普通图片处理成更具材质感与视觉个性的作品。", url: "https://textures.dev/", src: "dex-370", tags: ["组件与系统"] },
    { name: "/interface-bts", cat: "Agent 与开发", use: "nomanjack 做的一个 Claude Code skill，会把项目里的真实交互定格成规格海报，标出时长、曲线和尺寸，用 npx skills add 就能装。", url: "https://iamnoman.com/interface-bts", src: "dex-369", tags: ["动效"] },
    { name: "dimensional-drawing", cat: "Agent 与开发", use: "把 UI 组件画成苹果配件式的尺寸标注图，配 motion skill", url: "", src: "dex-369", tags: ["动效", "组件与系统"], flags: ["无链接"] },
    { name: "IconMCP", cat: "Agent 与开发", use: "一个有 6248 个原创描边和实心图标的图标库，还带可按语义搜索的 MCP 服务器，供编程 agent 使用，免费，采用 MIT 许可。", url: "https://iconmcp.com/", src: "dex-371", tags: ["图标"], flags: ["开源"] },
    { name: "Interface Lineage", cat: "Agent 与开发", use: "设计师 Johannes Mutter 做的一个界面模式与原则图书馆，拆解了 500 多个经典交互并串成谱系，全文免费可读，付费会员还能用 MCP 接给 Claude 或 ChatGPT。", url: "https://interfacelineage.com/", src: "dex-370", tags: ["灵感与参考"] },
    { name: "marked.dev", cat: "Agent 与开发", use: "一个收藏界面交互与动效参考的库，可从 X、Pinterest 等保存，通过 MCP 读你的收藏。没什么技术含量，只是做成了可登录的平台。", url: "https://marked.dev/", src: "dex-370", tags: ["动效", "灵感与参考"] },
    { name: "F*cking Good Libraries", cat: "Agent 与开发", use: "创意开发资源库（React 组件、shader、动效、图表），可描述手感找工具，接 MCP", url: "https://fglibs.com/", src: "dex-368", tags: ["动效", "组件与系统", "图表可视化"] },
    { name: "Inflight", cat: "Agent 与开发", use: "嵌进原型的反馈工具，一行 script，元素级评论/视频回复，反馈可经 MCP 交给 coding agent", url: "https://inflight.co/", src: "dex-368", tags: ["原型", "音频视频"] },
    { name: "Browse", cat: "Agent 与开发", use: "OpenCode 推出的一个给 coding agent 用的真实浏览器 MCP，带 Chromium 扩展。", url: "https://opencode.ai/product/browse", src: "dex-371", tags: ["开发者工具"] },
    { name: "Offhand MCP", cat: "Agent 与开发", use: "一个免费的远程 MCP 服务，让 Claude、Dot、Muse、Grok Bot 等不同 agent 共用一份任务清单、互相派活。", url: "https://offhandapp.com/", src: "dex-368", tags: ["开发者工具"], flags: ["免费"] },
    { name: "tryboxi", cat: "Agent 与开发", use: "一个在本机跑一次性 microVM 沙箱的工具，只支持 Apple Silicon 的 macOS 14+，新建沙箱大约几十毫秒，免费开源。", url: "https://tryboxi.xyz/", src: "dex-369", tags: ["图标"] },
    { name: "Composio", cat: "Agent 与开发", use: "一个让 AI 连上 1500 多个应用的平台，目前你在各家 Bot 产品里面看到的连接器，基本都是用他们家的。", url: "https://composio.dev/", src: "dex-369", tags: ["开发者工具"] },
    { name: "shop.dev", cat: "Agent 与开发", use: "Shopify 推出的一套给应用和 agent 用的购物接口，不用 API key 就能搜索数百万家店铺的 10 亿多件商品。", url: "https://shop.dev/", src: "dex-368", tags: ["开发者工具"] },
    { name: "Expand Fetch", cat: "Agent 与开发", use: "给 AI 用的网页抓取工具", url: "https://expand.ai/", src: "aigc-193" },
    { name: "Past.dev", cat: "Agent 与开发", use: "多个 agent 共享的长期记忆", url: "https://past.dev/", src: "aigc-193" },
    { name: "Earshot", cat: "Agent 与开发", use: "让 AI agent 听懂音频", url: "https://github.com/Leonxlnx/earshot", src: "aigc-193", tags: ["音频视频"] },
    { name: "Reason Network", cat: "Agent 与开发", use: "让多个 agent 在局域网中协作", url: "https://reasonmachines.com/network", src: "aigc-193", tags: ["协作"] },

    // ── 字体与视觉素材 ──
    { name: "Geist Serif", cat: "设计工具", use: "Vercel 展示衬线，高对比、同 x-height、4 种点形", url: "", src: "dex-370", tags: ["字体"], flags: ["无链接"] },
    { name: "Explore Google Fonts", cat: "字体与视觉", use: "一个按氛围和字形探索 Google Fonts 的交互工具，把字体放在 Fancy/Tech/Bold/Handmade 四象限里，方向键移动标记就能换最近的字体，", url: "https://tfam.io/type", src: "dex-370", tags: ["字体"] },
    { name: "Leon Sans 2.0", cat: "字体与视觉", use: "设计师 Jongmin Kim 开源的一款几何无衬线可变字体，字重从 100 到 900 连续可调，收录 470 个字形，用 SIL OFL 1.1 授权。", url: "https://github.com/cmiscm/leonsansfont", src: "dex-369", tags: ["字体"] },
    { name: "Anyway.Fonts", cat: "字体与视觉", use: "一个更照顾中文的网页字体预览工具，输入一句话、勾上「只看不缺字的」就能筛出能完整显示它的本机字体，还支持最多四款字体并排或重叠对比，字体文件只在浏览器本地解析、不会上传。", url: "https://anyway.fm/fonts/", src: "dex-368", tags: ["字体"] },
    { name: "tokenizer-mono", cat: "字体与视觉", use: "George Mandis 做的一套等宽彩色字体，输入时会按分词器给 token 上色，共 28 款，分别对应 cl100k、o200k、Llama、Qwen 等，", url: "https://github.com/georgemandis/tokenizer-mono", src: "dex-371", tags: ["字体"] },
    { name: "Lettra", cat: "字体与视觉", use: "JOYCO 做的一套给 Three.js 用的表现型文字库，支持自定义材质和 TSL 动效，效果太棒了。", url: "https://lettra.dev/", src: "dex-371", tags: ["3D"] },
    { name: "Kubai Icons", cat: "字体与视觉", use: "Kubai087 推出的一套开源动态图标库，共 2871 个，也可以使用 skill 创建自定义图标。", url: "https://icons.kubai.design/", src: "dex-371", tags: ["图标"], flags: ["开源"] },
    { name: "Gradientora", cat: "字体与视觉", use: "一套付费渐变与材质素材库，收了 1100 多个手绘和 AI 渐变，还带实时 shader 工具以及 Figma、Framer 插件。", url: "https://gradientora.com/", src: "dex-371", tags: ["渐变"], flags: ["付费"] },
    { name: "Gradient Background Generator", cat: "字体与视觉", use: "Backgrounds Supply 做的一个免费网页渐变生成器，有 20 多种实时 shader 模式，可导出无水印的 PNG、MP4 或 WebM，最高支持 4K。", url: "https://backgrounds.supply/gradient-lab", src: "dex-370", tags: ["渐变"] },
    { name: "Get Gradients", cat: "字体与视觉", use: "一个免费的 WebGL2 渐变视觉引擎，支持 Painterly、噪声、网格等多种生成器。", url: "https://getgradients.com/", src: "dex-369", tags: ["渐变"], flags: ["免费"] },
    { name: "mmeshy", cat: "字体与视觉", use: "免费网页网格渐变编辑器，直线/圆弧/画笔，导出高清", url: "https://mmeshy.com/", src: "dex-368", tags: ["渐变"], flags: ["免费"] },
    { name: "ascii-sharks", cat: "字体与视觉", use: "stackedlol 开源的一个用 TypeScript 在 canvas 上画 ASCII 鲨鱼和鱼的组件库。最近特别流行这种 ASCII 动画，已经烂大街了。", url: "https://github.com/stackedlol/ascii-sharks", src: "dex-369", tags: ["组件与系统"] },
    { name: "88x31", cat: "字体与视觉", use: "A90 放出的一套 30 个复古网页按钮 GIF，提供 88×31、176×62、352×124 三种尺寸，如果你和我一样是老登，90 年代上网肯定天天看这些图。", url: "https://a90.com/experiments/88x31/", src: "dex-371", tags: ["灵感与参考"] },
    { name: "Appllama", cat: "字体与视觉", use: "一个收录 1860 多款顶流 iOS 应用共 85800 多屏的设计库，按 onboarding、paywall 和流程分类，每周还会加新应用。", url: "https://appllama.io/", src: "dex-371", tags: ["灵感与参考"] },

    // ── 组件与设计系统 ──
    { name: "Looseleaf", cat: "组件与设计系统", use: "Kevin T. Ngo 做的一套手绘风 shadcn/ui 组件库，共 123 个可拷贝进项目的 React 组件，底下仍是 Radix。", url: "https://kevintngo.github.io/looseleaf/", src: "dex-371", tags: ["组件与系统"] },
    { name: "Interfere Design System", cat: "组件与设计系统", use: "Interfere 把自家产品用的设计系统公开了，涵盖颜色、圆角、阴影、字体等基础规范和 33 个组件。", url: "https://design.interfere.com/", src: "dex-369", tags: ["字体", "组件与系统"] },
    { name: "Sunbeam design system", cat: "组件与设计系统", use: "AstraFoundry 放出的品牌设计系统，强调暖色墨水和单一黄点缀。", url: "https://astrafoundry.si/design", src: "dex-371", tags: ["组件与系统", "灵感与参考"] },
    { name: "Glisse", cat: "组件与设计系统", use: "又一个把 Apple Liquid Glass 搬到网页上的组件库。", url: "https://glisse.kelvinzhang.com/", src: "dex-369", tags: ["组件与系统"] },
    { name: "Free Charts (Mebius)", cat: "组件与设计系统", use: "62 个图表组件，React/Vue，基于 ECharts", url: "https://www.mebius.design/freebies/charts", src: "dex-370", tags: ["组件与系统", "图表可视化"], flags: ["免费"] },
    { name: "Gauge UI", cat: "组件与设计系统", use: "可组合仪表盘组件，shadcn 一条命令装", url: "https://www.gauge-ui.dev/", src: "dex-368", tags: ["组件与系统"] },
    { name: "affectUI", cat: "组件与设计系统", use: "AI 产品/SaaS 用的 React 页面区块，单文件无依赖", url: "https://www.affectui.com/", src: "dex-368", tags: ["组件与系统"] },
    { name: "SortUI 2.0", cat: "组件与设计系统", use: "支持 agent 与 MCP 的 UI 资源（付费升级）", url: "", src: "dex-369", tags: ["组件与系统"], flags: ["付费", "无链接"] },

    // ── 桌面与小工具 ──
    { name: "quiet.md", cat: "桌面与小工具", use: "一款用 Rust 和 GPUI 画的本地笔记应用，百万字文档也流畅，兼容飞书文档格式，免费开源。", url: "https://quiet.md/", src: "dex-371", tags: ["笔记与文档"], flags: ["开源", "免费"] },
    { name: "SOOTY", cat: "桌面与小工具", use: "另一款用 Rust 和 GPUI 写的 Mac 原生素材库，本机 AI 按描述搜图，十万张约 0.14 秒打开，买断制。", url: "https://sooty.app/", src: "dex-371", tags: ["灵感与参考"] },
    { name: "magpie", cat: "桌面与小工具", use: "一款把 Instagram、X、TikTok 等收藏汇总成视觉资料库的 Mac 应用。看这名字我还以为是那个路由产品，可能是故意蹭人家的名字吧。", url: "https://getmagpie.me/", src: "dex-371", tags: ["灵感与参考"] },
    { name: "Dawn", cat: "桌面与小工具", use: "一款原生 Mac 应用，把 agent 写出的 Markdown 文件渲染成可编辑页面。", url: "https://getdawn.co/#mac", src: "dex-370", tags: ["笔记与文档"] },
    { name: "pngdeer", cat: "桌面与小工具", use: "一个把 PNG 压成 PNG 或 WebP 的工具，同质量中位图比 TinyPNG 还小 8–12%。", url: "https://github.com/heydeer/pngdeer", src: "dex-370", tags: ["压缩"] },
    { name: "1git", cat: "桌面与小工具", use: "原生 macOS Git 客户端，用 GPUI 渲染，支持多仓库分标签、AI 提交草稿等。", url: "https://git.1bye.dev/", src: "dex-370", tags: ["开发者工具"] },
    { name: "Blob0", cat: "桌面与小工具", use: "一款 macOS 上的 S3 兼容存储客户端，可以像操作本地文件夹一样浏览、上传、预览和分享 Cloudflare R2、Amazon S3、MinIO 等存储桶里的文件。", url: "https://blob0.com/", src: "dex-368", tags: ["开发者工具"] },
    { name: "Slinky", cat: "桌面与小工具", use: "一款免费开源的 Mac 应用，专门存 API key、各项目的 .env 变量和备份恢复码。设计还可以。", url: "https://slinkyfiles.com/", src: "dex-368", tags: ["开发者工具"], flags: ["开源", "免费"] },
    { name: "Type Case", cat: "桌面与小工具", use: "一款免费的 macOS 字体管理器，可以添加多个字体源文件夹而不挪动原文件，支持启用和停用字体、建自定义合集，还能把字体授权信息写成 Finder 标签。", url: "https://typecase.app/", src: "dex-368", tags: ["字体"], flags: ["免费"] },
    { name: "SlashVibe", cat: "桌面与小工具", use: "一款给 AI agent 用的实体控制器，带独立小屏、摇杆和按键，能并排查看 20 多个 agent 会话、批准权限请求，还内置麦克风做语音提示，兼容 macOS 和 Windows，", url: "https://slashvibe.ai/", src: "dex-368", tags: ["开发者工具"] },
    { name: "Scrawl", cat: "桌面与小工具", use: "Kit Langton 做的一款录屏工具，按 ⌥⇧S 就能边说边点边画，把屏幕上的问题打包成一份精简记录粘给 AI 编程 agent，语音在本地转写。", url: "https://scrawl.kitlangton.com/", src: "dex-369", tags: ["截图录屏", "音频视频"] },
    { name: "Droppen", cat: "桌面与小工具", use: "一个让 agent 继续在你电脑上跑、手机端还能看进度、答问题和开终端的工具。", url: "https://droppen.app/", src: "dex-369", tags: ["开发者工具"] },
    { name: "Clonk", cat: "桌面与小工具", use: "把 coding agent 组成团队的 Mac 应用", url: "https://www.clonk.ai/", src: "dex-368", tags: ["开发者工具"] },
    { name: "Orgo", cat: "桌面与小工具", use: "一个给 AI agent 用的云端 Linux 桌面，几秒就能起一台带 Chrome 的虚拟机。", url: "https://www.orgo.ai/", src: "dex-369", tags: ["开发者工具"] },
    { name: "Maritime", cat: "桌面与小工具", use: "又一个给 agent 按需开电脑的云平台，登录进去后台做得相当不错，看起来比其他几个都更好。", url: "https://maritime.sh/", src: "dex-371", tags: ["开发者工具"] },
    { name: "Mailfolio", cat: "桌面与小工具", use: "一个免费的网页写信工具，可视化编辑主题和正文，能一键打开 Gmail 带草稿，或复制成 HTML，草稿存在本地浏览器、不用账号。", url: "https://mailfolio.io/", src: "dex-369", tags: ["图表可视化"] },
    { name: "Input", cat: "桌面与小工具", use: "一款邮件客户端，刚完成 Sequoia 领投的 350 万美元融资。", url: "https://www.input.so/", src: "dex-370", tags: ["笔记与文档"], flags: ["付费"] },
    { name: "Hex", cat: "桌面与小工具", use: "Opencode 也推出了自己的本地语音听写工具。", url: "https://anoma.ly/hex/", src: "dex-370", tags: ["音频视频"] },
    { name: "Crest", cat: "桌面与小工具", use: "一款由 Arc 老用户做的独立浏览器，目前还是早期测试版。", url: "https://crestbrowser.com/", src: "dex-368", tags: ["浏览器"] },
    { name: "Kaze", cat: "桌面与小工具", use: "又一个很像 Arc 的浏览器，内置 agent 在独立标签工作。", url: "https://kaze.build/", src: "dex-370", tags: ["浏览器"] },
    { name: "Ardia", cat: "桌面与小工具", use: "这个也是类似 Arc 的浏览器。", url: "https://github.com/mantrakp04/ardia", src: "dex-369", tags: ["浏览器"] },
    { name: "Zigzag", cat: "桌面与小工具", use: "一款约 18 MB 的免费开源 Mac 轻量浏览器，用系统自带 WebKit，侧边栏分空间管理标签，还能从 Arc 一键导入。", url: "https://zigzagbrowser.com/", src: "dex-371", tags: ["浏览器"] },
    { name: "Facet", cat: "桌面与小工具", use: "一款免费的 Mac 原生浏览器，用 Liquid Glass 界面，侧栏能跑 Claude Code 和 Codex，还支持 Chrome 扩展和触控手势。", url: "https://facet.surf/", src: "dex-371", tags: ["浏览器"] },
    { name: "TrellisWM", cat: "桌面与小工具", use: "一款 Mac 上的「分形」窗口管理器，能把真实的窗口一层层嵌套停靠在一起，双指捏合就能缩放整个桌面，看 demo 确实很不错。", url: "https://trelliswm.app/", src: "dex-368", tags: ["开发者工具"] },
    { name: "Bonsai³", cat: "桌面与小工具", use: "一款 iPhone 和 iPad 应用，会把你最近 90 天的 GitHub 提交记录一格一格堆成一棵 3D 体素盆景，提交越勤树长得越茂盛，还能放进主屏幕小组件里随时看。", url: "https://bonsaicubed.app/", src: "dex-368", tags: ["3D"] },
    { name: "Lissin", cat: "桌面与小工具", use: "一款 iPhone 应用，你描述一个话题、问题或给几个来源，它就会自己调研、写稿并配音成播客、故事、歌曲或深度节目，还能设成每天或每周更新的连续节目。", url: "https://lissin.com/", src: "dex-368", tags: ["音频视频"] },
    { name: "Badgey", cat: "桌面与小工具", use: "一款把 iPhone 变成胸牌的应用，挂绳倒过来或放胸口口袋都能让名字朝外，还能用二维码分享。", url: "https://badgey.marcoluthi.com/", src: "dex-369", tags: ["灵感与参考"] },
    { name: "Rainbrand", cat: "桌面与小工具", use: "agent 用的品牌层：生成品牌上下文、出简报、按规范检查", url: "https://www.rainbrand.com/", src: "dex-368", tags: ["组件与系统"] },
    { name: "recent.design", cat: "桌面与小工具", use: "Dive 推荐的设计师作品更新源", url: "", src: "ridd-1103", tags: ["灵感与参考"], flags: ["无链接"] },
    { name: "TinyStart", cat: "桌面与小工具", use: "macOS 上极快的启动器", url: "", src: "creativerly-376", tags: ["压缩"], flags: ["无链接"] },
    { name: "Design Zeitgeist", cat: "桌面与小工具", use: "Tom Johnson 整理的酷个人网站合集", url: "", src: "ridd-1111", tags: ["灵感与参考"], flags: ["无链接"] },

    // ── AI 模型与平台 ──
    { name: "Gemini 4 Carbon", cat: "AI 模型与平台", use: "AA Intelligence Index v5.0 排名第一，主打网络安全与长程任务", url: "", src: "dex-370", flags: ["无链接"] },
    { name: "Meta Muse Wonder", cat: "AI 模型与平台", use: "1M 上下文，$4/$20 每百万 token；Muse Wonder Full 仅订阅可得", url: "", src: "aigc-193", flags: ["付费", "无链接"] },
    { name: "Muse Spark Open", cat: "AI 模型与平台", use: "Meta 开源模型，816B 总参数/42B 激活，1M 上下文，自部署需 700GB 显存", url: "", src: "aigc-193", flags: ["开源", "无链接"] },
    { name: "LongCat-2.5", cat: "AI 模型与平台", use: "美团的大模型，1.6 万亿总参数、每 token 激活 480 亿", url: "", src: "dex-370", flags: ["无链接"] },
    { name: "Particle-1", cat: "AI 模型与平台", use: "基于 DeepSeek V4.1 Flash 后训练，软件工程任务省约 45% token", url: "", src: "dex-370", flags: ["无链接"] },
    { name: "Ideogram 矢量模型", cat: "AI 模型与平台", use: "首个矢量模型：文生可编辑 SVG + 图片转矢量", url: "", src: "dex-369", tags: ["AI 生图"], flags: ["无链接"] },
    { name: "Canva Craft", cat: "AI 模型与平台", use: "设计向图像生成，2K 分辨率，30+ 画幅", url: "", src: "dex-369", tags: ["AI 生图"], flags: ["无链接"] },
    { name: "HeyGen Video 1", cat: "AI 模型与平台", use: "2K/30 秒视频生成，约 $0.01/秒", url: "", src: "dex-369", tags: ["音频视频"], flags: ["付费", "无链接"] },
    { name: "OXR", cat: "AI 模型与平台", use: "1.3B 文档解析模型，输出带版面坐标的 Markdown/JSON", url: "", src: "dex-369", tags: ["笔记与文档"], flags: ["无链接"] },
    { name: "Flint", cat: "AI 模型与平台", use: "本地编程 MoE，400 亿总/25 亿激活，M4 Pro 125+ token/s，Apache 2.0", url: "", src: "dex-369", flags: ["开源", "无链接"] },
    { name: "Dessa", cat: "AI 模型与平台", use: "Block 的一个小研究实验室推出了只靠人类语音训练的全双工对话模型，能边听边说、带情绪和打断，还能在 M4 Max 及以上的 MacBook Pro 本地跑。", url: "https://block.xyz/dessa", src: "aigc-194", tags: ["音频视频"] },
    { name: "SubQ Snap 1.1", cat: "AI 模型与平台", use: "Subquadratic 推出的一个多模态决策模型，上下文窗口到 384k token，面向企业工作流里的路由、分类和工具调用，定价约每百万 token 0.04 美元，", url: "https://subq.ai/", src: "dex-369", flags: ["付费"] },
    { name: "OpenCode 2.0", cat: "AI 模型与平台", use: "这个开源编程 agent 发布了一次大版本更新，TUI、网页和桌面端改成共用一个后台服务。", url: "https://anoma.ly/notes/opencode-2-0/", src: "dex-368", tags: ["开发者工具"] },
    { name: "AgentReady", cat: "AI 模型与平台", use: "ora.ai 联合 Vercel、Stripe、Google 等发起的一份开放规范，基于 25 万次真实 agent 运行总结网站该怎么做才能被 AI age…", url: "https://www.agentready.org/", src: "dex-369", tags: ["开发者工具"] },
    { name: "Harness（Autonomous）", cat: "AI 模型与平台", use: "agent 指挥中心：免费应用 + $149 控制器 + $299 Pro", url: "https://www.autonomous.ai/harness", src: "dex-368", tags: ["开发者工具"], flags: ["免费", "付费"] },
    { name: "Ardor", cat: "AI 模型与平台", use: "又一个一个自带云端电脑的 AI agent，免费版可用，付费版每月 20 到 100 美元。", url: "https://ardor.cloud/", src: "dex-368", tags: ["开发者工具"], flags: ["付费"] },
    // ── 归档补充 #362–#367 ──
    { name: "vgpu", cat: "Agent 与开发", use: "Vercel 发布了 vgpu，一套面向 WebGPU Shader 的跨环境工具链，给了很多例子，把这东西扔给 agent 就能做出很多非常高级的动效。", url: "https://vgpu.sh/", src: "dex-362", tags: ["开发者工具"] },
    { name: "Textures", cat: "设计工具", use: "Textures 是一个轻量的在线图像滤镜实验工具，通过叠加颗粒、纹理和触感效果，帮助设计师快速把普通图片处理成更具材质感与视觉个性的作品。", url: "https://texture.fayaz.workers.dev/", src: "dex-362", tags: ["组件与系统"] },
    { name: "Shotbase", cat: "桌面与小工具", use: "Shotbase 把截图、录屏、网页捕捉与后期编辑整合在一个 Mac 应用中，还能通过完全运行在本地的 AI 自动命名、添加标签、生成摘要并搜索素材。", url: "https://shotbase.com/", src: "dex-362", tags: ["截图录屏"] },
    { name: "Screenflare", cat: "桌面与小工具", use: "ChatWise 作者的新作，Screenflare 是一款完全在 Mac 本地运行的录屏与截图工具，会自动缩放点击位置、平滑光标并添加背景，同时支持字幕、裁剪、变速、隐私模糊、多窗口录制和最…", url: "https://screenflare.app/", src: "dex-362", tags: ["截图录屏"] },
    { name: "Prequel", cat: "桌面与小工具", use: "Prequel 是一款面向 Mac 的电影感录屏工具，会根据点击与输入自动生成缩放镜头、构图摄像头并删减空白段落，所有录制与编辑均在本地完成。", url: "https://prequel.sh/", src: "dex-362", tags: ["截图录屏"] },
    { name: "Shift", cat: "字体与视觉", use: "Shift 是一款免费、开源且跨平台的字体编辑器，目标是提供快速易用的桌面字体设计体验，并承接新的 Rust 字体工具生态。", url: "https://www.shift.graphics/", src: "dex-362", tags: ["字体"], flags: ["开源", "免费"] },
    { name: "mo1", cat: "设计工具", use: "看到大神做了这个基于 Three.js 和可复用模块的实时 3D 动效编辑器，期待一下。", url: "https://mo1.app/", src: "dex-362", tags: ["3D", "动效"] },
    { name: "Orbkit", cat: "组件与设计系统", use: "一个面向 AI Agent 状态展示的免费 WebGL Shader Orb 集合，使用 React、TypeScript 与 shadcn 构建。", url: "https://orbkit.zzzzshawn.cloud/", src: "dex-363", flags: ["免费"] },
    { name: "bloub", cat: "设计工具", use: "有人复刻了一个 Grok Bot logo 动画的 SVG 小工具，支持导出 PNG 和动画 GIF，并可选择适合浅色界面的白色背景或适配不同场景的透明背景。", url: "https://bloub.vercel.app/", src: "dex-363", tags: ["动效"] },
    { name: "playgrnd", cat: "设计工具", use: "一个收录多款免费浏览器创意工具的实验站，可生成背景、纹理、海报、图案和徽章；所有处理均在本地完成，内容不会上传或存储。", url: "https://www.playgrnd.tools/", src: "dex-363", tags: ["灵感与参考"], flags: ["免费"] },
    { name: "Burp", cat: "设计工具", use: "LotteFiles 旗下的 AI 视频与动态设计编辑器，输入一句创意即可生成品牌视频，还能通过对话修改场景、天气、镜头和节奏，并导出 MP4、GIF 或 4K 成片。", url: "https://www.burp.com/", src: "dex-363", tags: ["音频视频"] },
    { name: "Comms", cat: "桌面与小工具", use: "一款 macOS 本地沟通工具，可同时记录屏幕、语音和标注，将设计反馈、Bug 报告或润色要求整理成结构化简报，再发送给 Claude Code、Cursor、Codex 等 Agent 执行…", url: "https://trycomms.app/", src: "dex-363", tags: ["截图录屏", "音频视频"] },
    { name: "Nimble", cat: "桌面与小工具", use: "一款原生 macOS 版 Git 客户端，可识别当前编辑器或 AI 对话对应的仓库，用 AI 编写提交信息，并在不中断工作流的情况下完成暂存、提交和推送。", url: "https://gitnimble.com/", src: "dex-363" },
    { name: "Zoah", cat: "设计工具", use: "Opacity 改名叫 Zoah 了，大概是前不久发布了宣传视频，被其他同名公司发律师函了吧。", url: "https://zoah.com/", src: "dex-363", tags: ["音频视频"] },
    { name: "Sky — Solaris", cat: "组件与设计系统", use: "这个做得真好，一套可编程的天空与太阳视觉组件，可模拟雾霾柔化、折射压扁、云层条纹、镜头眩光和光斑，并允许开发者实时调整曝光、饱和度与太阳高度等参数。", url: "https://solaris.cuvii.dev/sky/", src: "dex-364", tags: ["组件与系统"] },
    { name: "OpenShaders", cat: "组件与设计系统", use: "OpenShaders 是面向网页创作者与开发者的着色器资源和展示平台，主张让 Shader 成为开放的 Web 创作媒介，方便探索、分享并将实时图形效果应用到网页项目中。", url: "https://openshaders.com/", src: "dex-364", tags: ["渐变"] },
    { name: "tldraw flash", cat: "设计工具", use: "tldraw 竟然也出动画工具了，基于他们的无限画布的动画创作软件，可绘制对象、录制拖拽运动、在时间线剪辑片段，并导出最高 4K、60 fps 的 MP4，这赛道竞争太激烈了。", url: "https://flash.tldraw.com/", src: "dex-364", tags: ["动效"] },
    { name: "Tangerine", cat: "桌面与小工具", use: "上周这个设计火出圈了，一个本地运行的 Mac 文件转换器，通过拖放完成图片、视频、PDF 和文本转换，并提供压缩、裁剪、去元数据、合并及二维码读取等工具。", url: "https://tangerineformac.com/", src: "dex-364", tags: ["压缩", "音频视频"] },
    { name: "Spacefast", cat: "Agent 与开发", use: "Automattic 推出的智能体发布层，可从对话、终端、GitHub 或压缩包快速发布静态站点和全栈应用，类似于 here.how。", url: "https://spacefast.com/", src: "dex-364", tags: ["压缩"] },
    { name: "Lapis One", cat: "Agent 与开发", use: "为智能体设计的独立 Debian 电脑，提供远程终端、聊天、KVM、加密存储、USB、GPIO 与全天候运行能力，目前处于预购阶段并计划于 2026 年 10 月开始首批发货。", url: "https://www.pamir.ai/", src: "dex-364" },
    { name: "Spectrum UI", cat: "组件与设计系统", use: "挺喜欢这套动画 React 组件库，针对 AI 深度优化过的，细节也还行。", url: "https://ui.spectrumhq.in/", src: "dex-365", tags: ["动效", "组件与系统"] },
    { name: "Compositor", cat: "桌面与小工具", use: "面向 Mac 的免费开源图像合成编辑器，定位为 Photoshop 替代，支持图层、蒙版与常用修图工具。", url: "https://robbietilton.com/compositor", src: "dex-365", tags: ["动效"], flags: ["开源", "免费"] },
    { name: "Powermove", cat: "设计工具", use: "设计很好看的动态图形编辑器：真实图层与关键帧、可撤销编辑，可接入 Codex/Claude Code，界面可按模组热重载改写。", url: "https://trypowermove.com/", src: "dex-365" },
    { name: "Onlight", cat: "桌面与小工具", use: "从 Mac 菜单栏控制 Philips Hue 灯的原生应用，网站效果太棒了。", url: "https://www.onlig.ht/", src: "dex-365", tags: ["3D"] },
    { name: "ZenNotes", cat: "桌面与小工具", use: "以本地普通 Markdown 文件为库的笔记应用，支持全平台，TUI 都特别好看，当然如果你不熟悉 vim 还是不要尝试。", url: "https://zennotes.org/", src: "dex-365", tags: ["笔记与文档"] },
    { name: "Gramotion", cat: "设计工具", use: "一个用于制作动态图形的工具，目前处于上线与等待名单阶段。", url: "https://gramotion.video/", src: "dex-365", tags: ["动效"] },
    { name: "Timeless Type Family", cat: "字体与视觉", use: "Timeless 推出了 Grotesk、Sans、Serif、Text 四款可变字体和配套斜体，个人和商业用途都免费。", url: "https://www.timeless.co/type", src: "dex-366", tags: ["字体"], flags: ["免费"] },
    { name: "Paper Mono", cat: "字体与视觉", use: "Paper 开源了一款免费的等宽字体 Paper Mono，之前就发布了，现在是 1.0 正式版。", url: "https://paper.design/mono", src: "dex-366", tags: ["字体"], flags: ["开源", "免费"] },
    { name: "shader-effects-inc/shaders", cat: "组件与设计系统", use: "shader-effects-inc 开源了 WebGPU 特效组件库 Shaders，200 多种渐变，本来之前还想团购的，买断价格 399 美金，但是付费的话人们都不太想花钱，", url: "https://github.com/shader-effects-inc/shaders", src: "dex-366", tags: ["渐变", "组件与系统"], flags: ["开源"] },
    { name: "AirBuild", cat: "Agent 与开发", use: "最近在尝试这个软件，可以在云端开发 iOS。", url: "https://air.build/", src: "dex-366", tags: ["开发者工具"] },
    { name: "magpie", cat: "设计工具", use: "一款把 Instagram、X、TikTok 等收藏汇总成视觉资料库的 Mac 应用。看这名字我还以为是那个路由产品，可能是故意蹭人家的名字吧。", url: "https://usemagpie.ai/", src: "dex-366", tags: ["灵感与参考"] },
    { name: "ArtCraft", cat: "设计工具", use: "有人做了一套 Adobe 全家桶，现在 AI 时代像复刻什么都变成了可能，但护城河早就不是技术了。", url: "https://getartcraft.com/apps", src: "dex-366", tags: ["动效"] },
    { name: "Search", cat: "桌面与小工具", use: "Office Commun 做的一款极简 Mac 浏览器，基于 WebKit，只有 6.1MB，免费。", url: "https://officecommun.com/search", src: "dex-366", flags: ["免费"] },
    { name: "Rex by Superlogical", cat: "Agent 与开发", use: "Ghotty 作者的新产品 Rex 开始公开测试，它能直接替换你现在的终端，支持持久会话、流畅的远程连接和程序活动状态。", url: "https://www.superlogical.com/updates/public-testing-beginning", src: "dex-366" },
    { name: "Anatomy · A skill for Claude Code", cat: "Agent 与开发", use: "Ryan 做的一个 skill，你用一句话说出一个概念，就可以生成一台实现它的机器，画成可以转动、按压的等距立体互动图。", url: "https://skills.wheresryan.sh/anatomy", src: "dex-367" },
    { name: "Design systems for agents", cat: "组件与设计系统", use: "Arlan Marat 做的一套免费、可安装的设计系统，专门给 agent 用，安装它 的 skills 后可以一句话生成一套非常完善的设计系统了。", url: "https://design.how/", src: "dex-367", tags: ["组件与系统"], flags: ["免费"] },
    { name: "Spirograph", cat: "设计工具", use: "一个浏览器里的万花尺绘图玩具，可以切换齿轮在内侧还是外侧，还能模拟雕刻效果。", url: "https://spirograph-eight.vercel.app/", src: "dex-367" },
    { name: "Forge", cat: "设计工具", use: "UI8 推出的一款 Mac 应用，能把本地的 Vite 或 Next 项目变成一张无限画布，每个路由都是一个画框，可以直接调用 Claude Code、Codex、Cursor 等 agent…", url: "https://ui8.ai/forge/", src: "dex-367", tags: ["原型"] },
    { name: "komo", cat: "设计工具", use: "一个能给任意网站加上 Figma 式批注的工具，团队可以钉评论、一起讨论，还能把上下文交给 agent 去改。", url: "https://komo.offbr.co/", src: "dex-367" },
    { name: "Ambi", cat: "桌面与小工具", use: "发现一个设计非常出色的新品，一个围绕生活与工作场景的 ambient AI，能跨手机、手表和电脑记住上下文、推进任务和例行事项，不需要你反复写提示词，目前开放早鸟，硬件明年上市。", url: "https://www.ambi.ai/en", src: "dex-367", tags: ["笔记与文档"] },
,
    // ── 自动同步 ──
    { name: "Vitrum", cat: "设计工具", use: "Volkan Akyel 推出的一个免费网页工具，把 SVG 或 PNG 标志做成玻璃、金属或彩色的 3D 图标，可导出透明 PNG、给 three.js 用的 GLB，", url: "https://usevitrum.com/studio", src: "dex-372", tags: ["3D", "图标"], flags: ["免费"] },
    { name: "Sprint", cat: "AI 模型与平台", use: "前 Stripe 创意总监、OpenAI 早期设计师 Ludwig Pettersson 推出的一个 AI 图像和视频画布，把生图、视频、样式库和可复用预设放在同一块图层画布上，", url: "https://sprint.app/", src: "dex-372", tags: ["AI 生图", "音频视频"] },
    { name: "Soon", cat: "桌面与小工具", use: "设计师 Ojas Ray 做的一款 iPhone 倒数小组件应用，一次买断 2.99 美元，可把重要日期放到主屏幕和锁屏，还带提前提醒和可分享的倒数卡片。", url: "https://soon.day/", src: "dex-372", flags: ["付费"] },
    // ── 自动同步 ──
    { name: "devl", cat: "组件与设计系统", use: "一套给 shadcn 用的免费 React 组件、区块和完整页面库，基于 coss ui 搭建，一共保留了 277 个、砍掉 35 个，可用 shadcn CLI 一条命令把单个文件装进项目，", url: "https://devl.dev/", src: "dex-373", tags: ["组件与系统"], flags: ["免费"] },
    { name: "Monohud", cat: "组件与设计系统", use: "Joshua Guo 做的一套给游戏和沉浸式界面用的科幻风 React 组件库，交互和无障碍能力建立在 Base UI 上，可用 npm 安装，演示站里有一个能直接上手的舰桥界面。", url: "https://jshguo-labs.github.io/monohud/", src: "dex-373", tags: ["组件与系统"] },
    { name: "Solid Bits", cat: "组件与设计系统", use: "David Haz 做的一套给 SolidJS 2.0 用的开源动画组件库，从 React Bits 移植而来，一共 217 个组件，分成文字动画、动画、组件、微交互和背景五类。", url: "https://solid-bits.dev/", src: "dex-373", tags: ["动效", "组件与系统"], flags: ["开源"] },
    { name: "Ingot UI", cat: "组件与设计系统", use: "一套给仪表盘用的 React 和 Figma 组件库，共 9 套设计系统，免费的 Loopo 有 370 个组件可永久使用，专业版把 React 组件扩到 2600 多个，", url: "https://ingotui.com/", src: "dex-373", tags: ["组件与系统"], flags: ["免费"] },
    { name: "Echo UI", cat: "组件与设计系统", use: "Noor 做的一套开源、给 AI agent 用的 React 设计系统，建立在 Base UI 上，可用 npx echo-ui-cli 安装，也能从心情板生成风格，", url: "https://echo-ui.com/", src: "dex-373", tags: ["组件与系统"], flags: ["开源"] },
    { name: "RicoUI Blocks", cat: "组件与设计系统", use: "一套带设计观点的动画 React 组件，目前有 15 个，基于 React 和 Tailwind CSS 4，可复制源码或用命令安装，自身代码采用 MIT 许可，可用于商业项目。", url: "https://blocks.ricoui.com/", src: "dex-373", tags: ["动效", "组件与系统"], flags: ["开源"] },
    { name: "Goeist", cat: "字体与视觉", use: "Aniket Pawar 在 Shadcn Labs 做的一套从 Geist 圆角化而来的开源字体，包含 Sans、Mono 和 Serif，保留了原来的比例、间距和 OpenType 特性，", url: "https://github.com/shadcn-labs/goeist-font", src: "dex-373", tags: ["字体", "组件与系统"], flags: ["开源"] },
    { name: "Allo", cat: "字体与视觉", use: "Josh Puckett 做的一套免费开源字体，从 Inter 4.1 全部重绘，有字重、圆润度和光学尺寸三条可变轴，共 606 个字形。", url: "https://allo.joshpuckett.me/", src: "dex-373", tags: ["字体"], flags: ["开源", "免费"] },
    { name: "Organize", cat: "字体与视觉", use: "Ertekin Erdin 做的一套免费开源窄体无衬线字体，从 Thin 到 Black 共 9 个字重，也提供可变字体，一共 806 个字形，覆盖西文、中欧和越南语等，", url: "https://ertekin.xyz/fonts/organize", src: "dex-373", tags: ["字体"], flags: ["开源", "免费"] },
    { name: "ShieldFont", cat: "字体与视觉", use: "一套和丹麦字厂 Playtype 合作的开源字体，用 ShieldFont Optik 的 6 个字重把网页里的词换成诱饵，让抓取训练数据的程序读到另一套意思，人眼仍看到原文。", url: "https://shieldfont.org/", src: "dex-373", tags: ["字体"], flags: ["开源"] },
    { name: "Scandinavian design", cat: "Agent 与开发", use: "Eric Zakariasson 做的一个 Cursor 技能，用来给界面套上克制的北欧视觉：黑白底、无衬线字和宽松留白。", url: "https://scandinavian-design.vercel.app/", src: "dex-373", tags: ["灵感与参考"] },
    { name: "Pocket City", cat: "Agent 与开发", use: "April Zhu 做的 Skills，能把世界上任意地点画成 150 到 250 米见方的等轴测小城，会读取地图、尽量保持著名建筑完整，还会查街道做法、季节和节日。发现这位设计师很有天赋，", url: "https://april-zhu.com/pocketcity", src: "dex-373", tags: ["灵感与参考"] },
    { name: "Plotter", cat: "Agent 与开发", use: "Pasquale Vitiello 做的一套可编辑的蓝图风 SVG 图库，还带给 coding agent 用的技能，能按同一套视觉规则画出新的说明图，", url: "https://plotter.pasqualevitiello.com/", src: "dex-373", tags: ["图标"] },
    { name: "Energy Icons", cat: "字体与视觉", use: "Sam Passmore 做的一套免费开源图标库，重点覆盖能源、气候和基础设施，一共 2063 个图标，每个都有两种光学尺寸和两种字重，以描边 SVG 发布。", url: "https://energyicons.com/", src: "dex-373", tags: ["图标"], flags: ["开源", "免费"] },
    { name: "Trazo", cat: "字体与视觉", use: "Aditya Ojha 做的一套手绘蜡笔风 SVG 贴纸，一共 83 个，可用 npm 安装 trazo-stickers，在 React 或 Vue 里改颜色和角度。", url: "https://trazo.akoder.xyz/", src: "dex-373", tags: ["图标"] },
    { name: "Brand Kit", cat: "设计工具", use: "Baked Design Studio 做的一个免费工具，贴上网站地址就会只提取站点里真实存在的颜色、字体、标志和原话，生成给 agents 用的设计说明、品牌说明和技能文件。", url: "https://baked.design/ai-brand-kit/", src: "dex-373", tags: ["字体"], flags: ["免费"] },
    { name: "dusk bot", cat: "Agent 与开发", use: "可以说是除了 Devin Bots 以外最好看的 bot 产品了，个人使用免费，可跑在 Mac、Windows 和 Linux 上，支持接入自己的 agent，也提供了云端。", url: "https://dusk.bot/", src: "dex-373", tags: ["开发者工具"], flags: ["免费"] },
    { name: "IconSwapper", cat: "桌面与小工具", use: "图标大神自己也发布产品了，可以把任意应用图标叠上画作和着色器，还能做成会随应用状态变化的 Live Icon，比如显示 Claude、ChatGPT 的用量，或 Spotify、", url: "https://iconswapper.app/", src: "dex-373", tags: ["图标"] },
    { name: "Gui", cat: "Agent 与开发", use: "一款在真实网页上改界面的 Mac 应用，选中元素后用口语告诉 coding agent 要改什么，它就会去改代码。", url: "https://usegui.com/", src: "dex-373", tags: ["原型"] },
    { name: "Result", cat: "Agent 与开发", use: "Savio Martin 做的一款在 iPhone 上直接干活的个人 AI agent，目前免费。", url: "https://result.dev/", src: "dex-373", tags: ["开发者工具"], flags: ["免费"] },
    { name: "nurb", cat: "桌面与小工具", use: "一款用口语描述零件、让 AI 当场建模并检查能否打印的 Mac 应用。", url: "https://nurb.app/", src: "dex-373", tags: ["3D"] },
    { name: "Sunstill", cat: "桌面与小工具", use: "Dominik Martin 做的一款把墙上阳光做成实时壁纸的 Mac 应用，之前我写过一篇文章深入分析这个效果的原理。", url: "https://sunstill.app/", src: "dex-373", tags: ["动效"] },
    { name: "Park", cat: "桌面与小工具", use: "一款把每个网页做成卡片、铺在画布上的 Mac 浏览器。", url: "https://parkweb.co/", src: "dex-373", tags: ["灵感与参考"] },
    { name: "Canapé", cat: "桌面与小工具", use: "Henrik Ruscon（Alcove 和 Klack 的作者）做的一款把正在播放的音乐放到桌面和锁屏上的 Mac 应用。", url: "https://trycanape.com/", src: "dex-373", tags: ["灵感与参考"] },
    { name: "Medalsmith", cat: "设计工具", use: "一款把涂鸦、照片或 SVG 做成有金属和珐琅质感的 3D 勋章应用。", url: "https://medalsmith.app/", src: "dex-373", tags: ["3D"], flags: ["开源"] },
    { name: "Fovea", cat: "Agent 与开发", use: "一款从 Mac 刘海栏里跟你自己的 Claude Code 和 Codex 说话的应用，按 fn 和 control 开始听，可以把屏幕上的内容拖进去。", url: "https://www.hellofovea.com/", src: "dex-373", tags: ["开发者工具"] },
    { name: "Parallel", cat: "Agent 与开发", use: "Outpace Studios 推出的产品，页面上几乎只有一句口号：并行地构建任何东西。", url: "https://useparallel.dev/", src: "dex-373", tags: ["开发者工具"] },
    { name: "Found", cat: "桌面与小工具", use: "Baked 创始人 Nick 做的一个给设计工作室用的跟进助手，每天早上告诉你谁在等回复、哪笔款还没收到、你答应过什么，也能从语气里判断谁不高兴，并起草回复但要你自己点发送。", url: "https://gofound.app/", src: "dex-373", tags: ["笔记与文档"] },
    { name: "Sailmode", cat: "桌面与小工具", use: "一款即将推出的远程桌面应用，专为 iPhone Duo 打造，也能用在 iPhone 和 iPad 上。", url: "https://sailmode.app/", src: "dex-373", tags: ["灵感与参考"], flags: ["预告"] },
    // ── 自动同步 ──
    { name: "outtrue", cat: "组件与设计系统", use: "Jakub Krehel 推出的一套 Oxlint 规则，用来检查 React 和 Tailwind 代码有没有偏离设计系统。", url: "https://github.com/jakubkrehel/outtrue", src: "dex-374" },
    { name: "FX", cat: "组件与设计系统", use: "Motion+ 的 React 特效组件，使用 WebGPU 为可交互内容添加视觉效果。", url: "https://motion.dev/docs/react-fx", src: "dex-374" },
    { name: "Pikaicons", cat: "字体与视觉", use: "更新了 web 版。", url: "https://icon.pikaicons.com/", src: "dex-374" },
    { name: "gokayfem/glsl-studies", cat: "设计工具", use: "gokayfem 开源的一套程序化图形 GLSL 习作，一共 307 个，覆盖地形、体积、毛皮、纤维等二十多个系列。", url: "https://github.com/gokayfem/glsl-studies", src: "dex-374" },
    { name: "Helix Mono", cat: "字体与视觉", use: "基于 JetBrains Mono 的免费等宽字体，提供六种字重。", url: "https://helixdb.github.io/helix-mono/", src: "dex-374" },
    { name: "designs.here", cat: "设计工具", use: "一套可直接复制的界面设计素材，免费部分有 44 个设计、8 个页面区块和 17 个动态背景。", url: "https://designs.here/", src: "dex-374" },
    { name: "Mood recognition (beta)", cat: "组件与设计系统", use: "一套在浏览器里本地运行的情绪识别库，根据指针移动、点击、滚动和打字方式判断用户是沮丧、困惑还是迷路。", url: "https://libraries.dev/mood-recognition", src: "dex-374" },
    { name: "Cards — design system studio", cat: "字体与视觉", use: "可调整颜色、字体和圆角的开源设计系统，支持 shadcn/ui 安装方式。", url: "https://cards.uidesigncourse.com/", src: "dex-374" },
    { name: "UI style guides", cat: "设计工具", use: "汇集不同时代界面设计规范的参考资料库。", url: "https://aresluna.org/ui-style-guides/", src: "dex-374" },
    { name: "Editroom", cat: "桌面与小工具", use: "免费开源的轻量 Mac 视频剪辑应用，支持 4K 预览和 AI 辅助剪辑。", url: "https://robbietilton.com/editroom", src: "dex-374" },
    { name: "IconJar", cat: "字体与视觉", use: "图标管理工具，3.0 内置供 Claude 和 Codex 使用的本地 MCP 服务。", url: "https://geticonjar.com/", src: "dex-374" },
    { name: "Scenes for Mac", cat: "桌面与小工具", use: "一次买断的 Mac 工作区管理应用，快速切换应用、窗口与工作场景。", url: "https://scenesmac.com/", src: "dex-374" },
    { name: "Berry eReader", cat: "组件与设计系统", use: "一次买断、无需注册且无广告的 iPhone 电子阅读器。", url: "https://berryreader.com/", src: "dex-374" },
    { name: "AlignCanvas", cat: "设计工具", use: "浏览器动态设计工具，将图片放入 3D 模板并导出循环视频。", url: "https://aligncanvas.com/", src: "dex-374" },
    { name: "hard-labor", cat: "设计工具", use: "把 X 上刷空洞评论的 AI 账号派去帮你 review PR。", url: "https://hardlabor.ai/", src: "dex-374" },
    { name: "Fiddle", cat: "组件与设计系统", use: "连接代码库与无限画布的设计 IDE。", url: "https://fiddle.is/", src: "dex-374" },
    // ── 自动同步 ──
    { name: "OpenMono", cat: "字体与视觉", use: "Anomaly 为 OpenCode 制作的免费等宽字体，基于 Iosevka，采用 SIL OFL 1.1 许可。", url: "https://openmono.com/", src: "dex-375" },
    { name: "Kobra", cat: "组件与设计系统", use: "一套 120 多个可直接放入项目的 shadcn/ui 动效组件，自带微交互和无障碍支持。", url: "https://kobra.systems/", src: "dex-375" },
    { name: "Jiggicons", cat: "字体与视觉", use: "带动画与空间音频的 SVG 图标库，收录 6039 个图标。", url: "https://jiggicons.com/", src: "dex-375" },
    { name: "The OpenAEO skill", cat: "Agent 与开发", use: "Jam 推出的一个免费 Claude Code 技能，用来审计网站在 AI 搜索里的表现。", url: "https://openaeo.spreadjam.com/", src: "dex-375" },
    { name: "Mirai", cat: "桌面与小工具", use: "Mirai Labs 推出的一款在本机运行的 Mac AI 助手。", url: "https://trymirai.com/", src: "dex-375" },
    { name: "Appy", cat: "桌面与小工具", use: "把启动器、剪贴板、截图、本地语音输入和 AI 菜单收在同一个快捷键里。", url: "https://appy.sh/", src: "dex-375" },
    { name: "Skala", cat: "设计工具", use: "Bjango 多年前剧透的这个设计软件终于发布了？", url: "https://bjango.com/mac/skala/", src: "dex-375" },
    { name: "Rotara", cat: "桌面与小工具", use: "一款按项目分开窗口的原生 Mac 应用。", url: "https://getrotara.app/", src: "dex-375" },
    { name: "QuotaView", cat: "Agent 与开发", use: "又一个把 agent 通知放在灵动岛里的产品，免费开源。", url: "https://quotaview.app/", src: "dex-375" },
    { name: "DopeDrop", cat: "桌面与小工具", use: "Noman 做的免费原生 Mac 小应用，给 AirDrop 加上动画。", url: "https://www.dopedrop.app/", src: "dex-375" },
    { name: "Linen", cat: "设计工具", use: "一个按用量付费的 AI 界面设计工具。", url: "https://linen.ai/", src: "dex-375" },
    { name: "Scootch", cat: "设计工具", use: "一个免费开源的 React 设计检查器，设计师在浏览器里改间距、字体和颜色。", url: "https://www.scootch.dev/", src: "dex-375" },
    { name: "Resend Studio", cat: "设计工具", use: "Resend 要做新的产品了，还不确定是什么，网站也没有透露更多内容。", url: "https://resend.studio/", src: "dex-375", flags: ["预告"] },
    // ── 自动同步 ──
    { name: "Ductus", cat: "字体与视觉", use: "把手写字制作成字体的网页工具，完成字母书写后可导出 OTF。", url: "https://ductus.sorenblank.com/", src: "dex-376" },
    { name: "EveryIcon", cat: "字体与视觉", use: "免费的 SVG 图标搜索站，可跨 21 个开源图标库检索。", url: "https://everyicon.dev/", src: "dex-376" },
    { name: "Primitive Icons", cat: "字体与视觉", use: "收录 2518 个图标，提供 outline、solid、duotone、inverse 和 spark 五种风格。", url: "https://icons.primitive8.cc/", src: "dex-376" },
    { name: "Wonder Icons", cat: "字体与视觉", use: "Wonder 免费开源了他们的图标库，一共 328 个。", url: "https://wonder.design/icons", src: "dex-376" },
    { name: "Book of Shapes", cat: "设计工具", use: "Nikolaj Sokolowski 做的一个生成式 SVG 图案合集，按网格、放射、流动等 8 类收了 142 个图案。", url: "https://bookofshapes.com/", src: "dex-376" },
    { name: "OpenMotion", cat: "组件与设计系统", use: "杭州智慧力量做的一个开源 UI 微交互资料库。", url: "https://yogupro.github.io/open-motion/", src: "dex-376" },
    { name: "materia-ui", cat: "组件与设计系统", use: "一套仿 1997 年 PlayStation《最终幻想 VII》界面的 React 19 组件库。", url: "https://www.materia-ui.com/", src: "dex-376" },
    { name: "extract-taste", cat: "Agent 与开发", use: "将网站、图片或视频参考还原成包含配色、字体和组件的研究画布。", url: "https://x.com/Ibelick/status/2128766346716500384", src: "dex-376" },
    { name: "Mentha", cat: "组件与设计系统", use: "基于 Base UI 的 React 设计系统，附带 Tailwind CSS v4 颜色体系。", url: "https://www.mintlify.design/", src: "dex-376" },
    { name: "ultra-text", cat: "组件与设计系统", use: "Makio64 做的一个给 Three.js 用的文字库，能把用 CSS 排好的 HTML 文字直接渲染成清晰的 3D WebG", url: "https://ultra-text.makio.io/", src: "dex-376" },
    { name: "Dither Shader", cat: "组件与设计系统", use: "Praveen Kumar 发布的一个 Figma 插件，能直接在 Figma 里给图片、界面稿和品牌素材加上复古科技感的抖动效", url: "https://www.figma.com/community/file/1673462506064907726/dither-shader", src: "dex-376" },
    { name: "Inkfolk", cat: "设计工具", use: "一个开源头像生成器，同一个名字或 ID 总会生成同一张脸，有 Folks 彩色肖像和 Ink 黑墨肖像两种手绘风格。", url: "https://ink-folk.vercel.app/", src: "dex-376" },
    { name: "uPic", cat: "桌面与小工具", use: "一款原生上传工具，非常老牌的产品，最近复活了。", url: "https://upic.svend.cc/", src: "dex-376" },
    { name: "Thymer", cat: "组件与设计系统", use: "一个把写作、大纲和数据库合在一起的编辑器，设计看起来很清爽。", url: "https://thymer.com/", src: "dex-376" },
    { name: "Monodrive", cat: "桌面与小工具", use: "用 Rust 编写的原生文件管理器。", url: "https://monodrive.app/", src: "dex-376" },
    { name: "Angelo", cat: "Agent 与开发", use: "基于 Blender 的开源 3D 应用，支持手动操作及 Claude Code、Codex 等编程助手。", url: "https://angelo.studio/", src: "dex-376" },
    { name: "Stitch Loop", cat: "设计工具", use: "Google Labs 对 Stitch 设计工具的新版探索。", url: "https://stitch.google.com/loop/#id=I0_1796798309326&amp;_gfid=I0_1796798309326", src: "dex-376" },
    // ── 自动同步 ──
    { name: "iPhone Duo Wallpaper I", cat: "桌面与小工具", use: "一套给 iPhone Duo 内外屏准备的壁纸包，一共 10 组。", url: "https://luojiayi.gumroad.com/l/iPhoneDuoWallpaperI", src: "dex-377" },
    { name: "Numen", cat: "桌面与小工具", use: "一个卖桌面壁纸的网站，目前有 Halcyon、Arcadia、Auster 和 Velum 四套，每套 12 张、售价 17 英", url: "https://numen.supply/", src: "dex-377" },
    { name: "Artifacts SDK", cat: "组件与设计系统", use: "Cloudflare 提供的 TypeScript SDK 与 React 组件，用于构建交互式 Artifacts。", url: "https://artifacts.cloudflare.app/", src: "dex-377" },
    { name: "Liquid Glass", cat: "组件与设计系统", use: "moerat 做的一个 React 组件库，玻璃效果则交给后台线程用 WebGL2 绘制，在 Chromium、WebKit 和", url: "https://moerat.dev/liquid-glass", src: "dex-377" },
    { name: "drawably", cat: "组件与设计系统", use: "一个手绘风格的 UI 控件库，每次打开页面都会重新生成笔画，鼠标悬停时控件还会再画一遍。", url: "https://www.drawably.dev/", src: "dex-377" },
    { name: "Readout", cat: "字体与视觉", use: "Tom Creighton 做的一款可变字体，专门用来在正文里显示数据，把「72%」这样的数值直接画成进度条。", url: "https://tomcreighton.github.io/readout/", src: "dex-377" },
    { name: "Geist Mono Highlight", cat: "字体与视觉", use: "Shu 做的一款基于 Geist Mono 的彩色字体，不用脚本或额外标记，只靠 CSS 就能给代码块和文本框加上语法高亮。", url: "https://geist-mono-highlight.vercel.app/", src: "dex-377" },
    { name: "cinetic", cat: "Agent 与开发", use: "动效设计 skills，可根据视频 brief 生成脚本、动画节奏与音乐同步方案。", url: "https://github.com/Leonxlnx/cinetic", src: "dex-377" },
    { name: "Bencho Skill", cat: "Agent 与开发", use: "一个教 AI 编程 agent 做出更好界面的设计技能。", url: "https://bencho.dev/skill", src: "dex-377" },
    { name: "icon-design", cat: "Agent 与开发", use: "让 Agent 按现有视觉风格补画、修正并检查应用图标。", url: "https://github.com/Jaksenc/icon-design", src: "dex-377" },
    { name: "UI Journey Review", cat: "设计工具", use: "界面流程审查 skills，把真实的浅色和深色界面截图排在可以平移缩放的画布上，再用两个不依赖第三方库的脚本生成一个静态文件夹。", url: "https://ui-journey.bymona.dev/", src: "dex-377" },
    { name: "Puffle", cat: "Agent 与开发", use: "最近特别流行的 那个短片风格，已经有很多人做成了 skills，其实根本不需要，给 agent 原视频参考就能复刻了。", url: "https://github.com/andyhuo520/puffle-brand-cut", src: "dex-377" },
    { name: "AI Prompts for Building Better UI", cat: "设计工具", use: "Emil 更新了一个提示词合集，收了 16 条用来把界面做得更好的提示词，覆盖打磨细节、去掉多余文字、性能和复查。", url: "https://aiforui.dev/prompts", src: "dex-377" },
    { name: "Murmur", cat: "设计工具", use: "Deepanshu Mishra 做的一个免费的网格渐变生成器。", url: "https://murmur.dipxsy.app/", src: "dex-377" },
    { name: "Logo Grid", cat: "设计工具", use: "One Design 推出的一个在浏览器里按网格做 logo 的工具，可以从方形、三角形、六边形、黄金比例圆和生命之花等 27 ", url: "https://one.design/logo-grid", src: "dex-377" },
    { name: "Riceapple", cat: "桌面与小工具", use: "一款给 Mac 准备的桌面美化应用，一套主题能同时改窗口、壁纸和编程工具的配色，还带五种原生平铺布局和一条 Liquid Gla", url: "https://riceapple.app/", src: "dex-377" },
    { name: "StableBar", cat: "桌面与小工具", use: "免费开源的原生 macOS 菜单栏应用，提供七套主题并支持自定义布局。", url: "https://stablebar.app/", src: "dex-377" },
    { name: "ScrollCapture", cat: "桌面与小工具", use: "将网站滚动过程录制为流畅视频并导出 ProRes .mov 文件的 Mac 应用。", url: "https://scrollcapture.app/", src: "dex-377" },
    { name: "Alice", cat: "桌面与小工具", use: "一款把一天里说过的话、去过的地方、日程、照片和花销收成一条时间线的应用。", url: "https://alice.ursb.me/", src: "dex-377" },
    { name: "Friends.dev", cat: "Agent 与开发", use: "让编程 Agent 多人实时协作，并在本机开发环境中同步光标、评论和修改。", url: "https://friends.dev/", src: "dex-377" },
    { name: "Darkline", cat: "桌面与小工具", use: "Anomaly 推出的一款免费开源 PDF 阅读和编辑器。", url: "https://anoma.ly/darkline/", src: "dex-377" },
    { name: "Inspect", cat: "Agent 与开发", use: "Ramp 推出的协作式云端编程 Agent。", url: "https://inspect.com/", src: "dex-377" },
    { name: "Moonstone", cat: "Agent 与开发", use: "管理运行在 Mac 或云端虚拟机上的 OpenClaw 与 Hermes Agent 的原生应用。", url: "https://moonstone.chat/", src: "dex-377" },
  ],

  articles: [
    { title: "The Interface Is Disappearing", by: "Eddie Lobanovskiy", point: "界面重心从「屏幕」转向「行为、权限与交接」；新 UX 三步：意图 → 行动 → 结果。", url: "https://dribbble.com/stories/2026/10/30/design-in-the-age-of-ai-agents", src: "dex-370" },
    { title: "Pure UI in the Agentic Era", by: "Matt Rothenberg", point: "从「UI 是状态的纯函数」出发，主张把角色、套餐、账单、功能开关等状态显式列举出来。", url: "https://mattrothenberg.com/notes/pure-ui-agentic-era/", src: "dex-368" },
    { title: "Designing a skill", by: "DEX", point: "把 agent skill 当产品设计：它有入口、有边界、有失败态。", url: "https://iamnoman.com/writing/designing-a-skill", src: "dex-370" },
    { title: "When code is no longer the constraint", by: "Designer Fund 访谈", point: "Anthropic 2026-05 合并的代码八成以上出自 Claude；约束从「写得出」变成「想清楚要什么」。", url: "https://designerfund.com/blog/ai-design-anthropic", src: "dex-369" },
    { title: "How Codex Happened", by: "Dan Shipper（采访 6 位核心成员）", point: "完整复盘：云端版失败 → 本地 CLI → 2026-02 桌面应用 → 并入 ChatGPT 桌面端。", url: "https://every.to/p/how-codex-happened", src: "dex-368" },
    { title: "How I work with Agents", by: "Thorsten Ball / Amp", point: "只描述 What，不规定 How；agent 需要的是目标，不是步骤。", url: "https://x.com/thorstenball/status/2114386050638336082", src: "dex-371" },
    { title: "Harness 2: executing agent code as it streams", by: "Framer", point: "边流式生成边执行 JS，工具步骤减约 2 倍，缓存输入 token 降约 39%。", url: "https://www.framer.com/blog/harness-2/", src: "dex-371" },
    { title: "Droid 1.0: Building a Frontier Harness", by: "Factory", point: "程序化工具调用（programmatic tool calling）的工程实践。", url: "https://factory.com/news/frontier-harness", src: "dex-371" },
    { title: "The Calculus of Interfaces", by: "DEX", point: "把 UI = f(props) 做成一门「界面微积分」的数学化实验。", url: "https://calculus-of-interfaces.vercel.app/", src: "dex-370" },
    { title: "I wanted to see my to-dos", by: "Ben's Bites", point: "实战：agent 一天搭出待办看板，数据全存 todos.md，文中附完整提示词。", url: "https://sessions.bensbites.com/todo-board/", src: "dex-369" },
    { title: "1024 × 1024", by: "Parakeet", point: "Liquid Glass 时代 40+ App 图标复盘。", url: "https://parakeet.co/blog/1024x1024/", src: "dex-369" },
    { title: "The era of personal software", by: "Jakub", point: "用 Health Auto Export + PlanetScale + Grok Bot 搭个人健康看板。", url: "https://jakub.kr/writing/the-era-of-personal-software", src: "dex-371" },
    { title: "Xcode 全球开发者调研", by: "SwiftGG（100 位资深开发者）", point: "仅 5% 认为 Xcode 能承担完整开发流程；最想补的是复杂推理与项目级理解。", url: "https://research.swiftgg.team/xcode/zh/", src: "dex-368" },
    { title: "The Hottest Product Manager in Tech Right Now", by: "OpenAI PM Holly Li", point: "谈 Dots 的权限与安全设计。", url: "https://www.youtube.com/watch?v=lnLWRJ2p_Mg", src: "dex-368" },
    { title: "The Research Builder", by: "David Hoang", point: "构建变便宜后，「知道该建什么」成为稀缺技能。", url: "https://substack.com/redirect/e174a3da-8692-48ce-a438-b5441472cc71?j=eyJ1IjoiMzhnZjFqIn0.A0QlI1doZbVX8vqb5JFyBA5PV_MZ059RvppfZ62-NNc", src: "lobster-169" },
    { title: "Product Designer is no longer a job description", by: "Ron Goldin", point: "岗位名称失效，能力重新组合。", url: "https://substack.com/redirect/745f366d-b001-4bb1-b962-51f1c96eeeb8?j=eyJ1IjoiMzhnZjFqIn0.A0QlI1doZbVX8vqb5JFyBA5PV_MZ059RvppfZ62-NNc", src: "lobster-169" },
    { title: "Don't worry AI is cute!!!", by: "Ben（Design Lobster）", point: "AI 被做成毛绒玩偶：可爱是「把无力感审美化」，既让人掌控，又反过来支配使用者。外观应帮人看清系统的能力与边界。", url: "https://designlobster.substack.com/p/169-dont-worry-ai-is-cute", src: "lobster-169" },
    { title: "AI Agents Can Remember. But Can They Learn?", by: "UX Magazine 三部曲", point: "agent 记住了教训却不用：记忆≠学习，缺的是更新「学习方式」的机制。", url: "https://us.list-manage.com/165CGVFESTu?e=01cb13b2c3&c2id=ef483f8c3ce8611e3e3fe787535cd3de&m=nFvamOWRp4X1V97bv7-deA9cR4klEKtrHPcP0bkYfC189VMbgYVxxW3qiC1S", src: "uxmag-1105" },
    { title: "AI Activates Service Design", by: "Ben Reason & Lavrans Løvlie", point: "服务蓝图要存在两种保真度：人能签字确认的压缩版、agent 能执行的水化版。", url: "https://us.list-manage.com/eZAWu4HiAeB?e=01cb13b2c3&c2id=ef483f8c3ce8611e3e3fe787535cd3de&m=bM6TxML-abrRwrY0jky6y5yvZE2ORMBerzXzMqowPTMGNyVLhAPYluXdiNgK", src: "uxmag-1022" },
    { title: "The Shareholder Is the Member", by: "Mona Leung", point: "客户与股东是同一批人，这本身就是一种 AI 战略：agentic AI 要的是比季度更长的赌注。", url: "https://us.list-manage.com/129yKwG9Z8S?e=01cb13b2c3&c2id=ef483f8c3ce8611e3e3fe787535cd3de&m=khJJo3ABeQYLQyw-l050rdRL-dxOEDz3WhjNxvQC3HO-VUxDrjaW32IpV0dU", src: "uxmag-1105" },
    { title: "Someone behind the software", by: "Karri Saarinen", point: "软件背后的人——Dive 推荐，讲产品与制作者的关系。", url: "https://karrisaarinen.com/posts/someone-behind-the-software/", src: "ridd-1103" },
    { title: "The Baloney Detection Kit 用于企业 AI", by: "UX Magazine", point: "把卡尔·萨根的怀疑工具搬进企业 AI 采购与评估。", url: "https://us.list-manage.com/s1C_tsU0ugH?e=01cb13b2c3&c2id=ef483f8c3ce8611e3e3fe787535cd3de&m=E6UbXuXVlcn13MfAX0LosLKBFvaBn50b2BQw6cXwKzM3EjJVZ1-Q7dvV8HLi", src: "uxmag-1105" },
    { title: "DeepSeek 蓝色大飞鱼调研", by: "op7418", point: "拆解 DSH Create Mode 上线后的「养鱼」生态：门槛低、陪伴刚需、心理投射、破圈。", url: "https://op7418.github.io/nexttoken-topics/2026-11-06/deepseek-blue-fish/", src: "aigc-196" },
    // ── 归档补充 #362–#367 ──
    { title: "DesignCode", by: "案例", point: "DesignCode 也重新改版了，有了 AI 让制作 WebGL 和 shader 变得异常简单，谁都能做出非常复杂酷炫的效果了。", url: "https://designcode.io/", src: "dex-362" },
    { title: "Replit — Oddfellows", by: "案例", point: "Oddfellows 为 Replit 品牌焕新制作了一支 60 秒品牌影片及系列延展资产，通过平面设计、真人影像与生成式视觉，表达", url: "https://oddfellows.tv/work/replit", src: "dex-362" },
    { title: "Hal Lee", by: "案例", point: "李俊老师的个人网站挫了那么久终于上线了，以轻松而富有互动感的方式介绍其设计与开发工具方向的经历、技术栈、个人兴趣等。", url: "https://hallee.me/", src: "dex-362" },
    { title: "AI Chip Architectures", by: "jacobpeake.com", point: "这篇长文系统梳理 NVIDIA GPU、Google TPU、Cerebras、Groq 等主流 AI 芯片架构，比较它们在矩阵计算", url: "https://www.jacobpeake.com/ai-chip-architectures", src: "dex-362" },
    { title: "Designing Grok Bot with Grok Bot", by: "x.com", point: "John Bai 展示了使用 Grok Bot 参与设计 Grok Bot 自身的过程，体现 AI 不只是最终产品功能，也可以作为产", url: "https://x.com/johnbai/status/2092019324797989023", src: "dex-362" },
    { title: "B2TF", by: "案例", point: "一个专门收集复古移动应用设计的灵感目录，集中展示带有拟物质感、像素风格和早期智能手机审美的 App 图标与界面案例。", url: "https://www.b2tf.app/", src: "dex-363" },
    { title: "Matthew Vernon", by: "案例", point: "很喜欢这个网站的动态设计作品集，以视频、GIF 和图像集中展示 Aura、Cosmos、Foundation、Rodeo 与 Dha", url: "https://matthewvernon.co/", src: "dex-363" },
    { title: "Behind the Build: Generative Plugins and Shaders at Figma", by: "figma.com", point: "Figma 复盘生成式插件与 Shader 的诞生过程：团队先用 AI 和 WebGPU 快速验证想法，再通过跨职能协作、代码原型与", url: "https://www.figma.com/blog/how-we-built-generative-plugins-and-shaders/", src: "dex-363" },
    { title: "Designing Grok Bot for a World of Persistent Agents", by: "x.ai", point: "xAI 分享 Grok Bot 的设计思路：以长期存在的 Bot 取代一次性聊天，让每个 Agent 拥有身份、记忆、工具和独立电脑", url: "https://x.ai/news/designing-grok-bot", src: "dex-363" },
    { title: "How our agents build on-brand pages with design.md", by: "vercel.com", point: "Vercel 介绍如何用公开的 design.md、品牌样式表和持续评测机制约束 AI Agent，让其在不同工具中生成结构清晰、视", url: "https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md", src: "dex-363" },
    { title: "Wealthsimple: One Year Post-acquisition", by: "performance.dev", point: "这篇不错，Fey 团队回顾被 Wealthsimple 收购后的第一年，讲述三人如何融入千人组织、逐步重构旧 Web 架构与设计系统", url: "https://performance.dev/wealthsimple-year-one", src: "dex-363" },
    { title: "Ramp Design", by: "案例", point: "Ramp Design 是 Ramp 团队集中展示品牌与产品设计工作的案例网站，最新版总结了他们之前的很多案例，底下的小动画太好玩了", url: "https://ramp.design/", src: "dex-364" },
    { title: "kubernetes3d", by: "案例", point: "将 Kubernetes 集群做成合成器机架风格的 3D 交互演示，以连线、镜像仓库、节点、Pod 和 kubectl 控制台可视化", url: "https://kubernetes3d.com/rack", src: "dex-364" },
    { title: "How we built Interfere’s new website", by: "interfere.com", point: "文章复盘 Interfere 用一周冲刺重塑网站与视觉身份的过程，包括在 Figma 中探索多种方向、提炼品牌渐变和像素化标题等标志", url: "https://interfere.com/blog/how-we-built-interferes-new-website", src: "dex-364" },
    { title: "John Bai Portfolio", by: "案例", point: "设计师 John Bai 最近很收受到关注，主要是因为 Grok Bot 是他的新作品，网站还展示其在 Cursor、Plaid、B", url: "https://bai.framer.website/", src: "dex-365" },
    { title: "Yuriy Starikov", by: "案例", point: "伦敦设计师 Yuriy Starikov 的作品集，还是喜欢这种非常干净以排版为主的设计。", url: "https://yuriystarikov.com/", src: "dex-365" },
    { title: "Let's talk about gradients", by: "brainfunctioncollapse.com", point: "一篇关于设计工具梯度编辑器的交互设计文章，批评工具被导出格式束缚，呼吁工具应主动提出新交互可能。", url: "https://brainfunctioncollapse.com/projects/gradients", src: "dex-365" },
    { title: "Styling Linear for the future with StyleX", by: "linear.app", point: "Linear 分享将 React 应用从 styled-components 迁到 StyleX 的经验：千余 PR、构建期样式与 ", url: "https://linear.app/now/styling-linear-for-the-future-stylex", src: "dex-365" },
    { title: "5", by: "rauno.me", point: "Rauno 记录 Vercel 侧边栏多卡片导航的交互设计过程：用叠卡与悬停暗示替代难看的箭头控件。", url: "https://rauno.me/notes/5", src: "dex-365" },
    { title: "Make your own design harness", by: "x.com", point: "Will Newton 分享如何把设计判断沉淀为智能体可读的 design harness，便于用可执行规则约束与引导 AI 出稿。", url: "https://x.com/willdjthrill/status/2098205382195953873", src: "dex-365" },
    { title: "Agentic Model Leaderboard", by: "案例", point: "Nous Research 出品的 agent 能力排行榜，设计上是依旧争议很大，但如果你是专业人士看这个页面的各种细节其实就知道他", url: "https://portal.nousresearch.com/bench", src: "dex-366" },
    { title: "Granola rebrand and campaign", by: "案例", point: "Ragged Edge 为 AI 笔记工具 Granola 做的品牌重塑完整复盘，案例里详细展示了设计过程：手绘 logo 寓意成长", url: "https://raggededge.com/partnerships/granola", src: "dex-366" },
    { title: "America.gov", by: "案例", point: "美国政府的官方服务入口，背后的设计团队是 National Design Studio，前 Airbnb 的联合创始人也是设计师出身", url: "https://america.gov/", src: "dex-366" },
    { title: "Felix Rieseberg", by: "案例", point: "本周最佳。", url: "https://felixrieseberg.com/", src: "dex-367" },
    { title: "How SpaceXAI designers use Grok Bot and Figma MCP to ship faster", by: "youtube.com", point: "本周没有文章，看看视频吧。", url: "https://www.youtube.com/watch?v=zJEHbvT5_Yg", src: "dex-367" },
,
    // ── 自动同步 ──
    { title: "Shelby Kho", by: "案例", point: "一位来自印尼、现在纽约的产品设计师兼插画师的个人作品集，整站做成一张可以整理的书桌，还能玩收纳小游戏，用 Procreate 手绘、", url: "https://shelbykho.com/", src: "dex-372" },
    { title: "Making a Website in 2026", by: "blog.jim-nielsen.com", point: "Jim Nielsen 写的一篇回应 Pete Millspaugh 用多种 AI 工具生成同一网站的长文，", url: "https://blog.jim-nielsen.com/2026/making-websites-in-2026/", src: "dex-372" },
    // ── 自动同步 ──
    { title: "Muni Gallery", by: "案例", point: "Luc Chaissac 策划的一个独立 3D 展廊，收集旧金山 Muni 公交车上的广告设计，动态效果真的绝了。", url: "https://muni.gallery/", src: "dex-373" },
    { title: "Theca", by: "案例", point: "一个还在等名单的实时动态工作室，上传图片视频，或从 Savee、Are.na 导入，再在时间线上做动画，", url: "https://theca.media/", src: "dex-373" },
    { title: "Zoom Slides", by: "案例", point: "Zoom 推出了用 AI 做幻灯片的工具，设计水准非常高。", url: "https://aisuite.zoom.com/slides", src: "dex-373" },
    { title: "If This Finds You", by: "案例", point: "Rafael Cespedes 做的一个收录真实书信的网站，共 123 封，从 1395 年到 1929 年、覆盖 14 种语言，", url: "https://ifthisfindsyou.app/letters", src: "dex-373" },
    { title: "DreamLab", by: "案例", point: "一家面向前沿科技创始人的叙事型品牌工作室，专门做路演材料和网站，称过去 12 个月里用他们的路演材料已帮助客户融资超过 3 亿美元，", url: "https://www.enterdreamlab.com/", src: "dex-373" },
    { title: "Tomjohnville", by: "案例", point: "Vercel 设计师 Tom Johnson 把自己的作品集做成一座可多人游玩的小镇，可以开车逛以建筑呈现的经历，", url: "https://www.tomjohn.design/s", src: "dex-373" },
    { title: "Stripe Press", by: "案例", point: "Stripe 出版社网站又更新了，自从可以 AI 辅助他们的网站更逆天了。", url: "https://stripe.press/", src: "dex-373" },
    { title: "Jerry Wang website 2026", by: "案例", point: "多伦多设计师 Jerry Wang 的 2026 个人作品集，现在在 Zoom 带用户增长，之前在 Rootly 做创意总监。", url: "https://www.jerryw.me/", src: "dex-373" },
    { title: "Interaction Lab", by: "案例", point: "Emil Kowalski 公开的一个界面交互实验室，用一套按预定规则每天生成新交互的系统，只留下他自己喜欢的案例，供人直接上手试、", url: "https://aiforui.dev/lab", src: "dex-373" },
    { title: "Netlify 发布了十年来最大的品牌和产品改版", by: "案例", point: "，换了新标识、新网站和从零重建的应用体验。", url: "https://www.netlify.com/blog/the-next-decade-of-netlify/", src: "dex-373" },
    { title: "AI Hacker House Birdsong", by: "案例", point: "一个鸟鸣可视化，用 BirdNET-Go 识别叫声，再按出现频率把鸟按比例拼成图鉴，点开能看图版和鸣叫时段。", url: "https://aihh-bird.kojiyang.me/", src: "dex-373" },
    { title: "Hold to confirm, but pool", by: "案例", point: "设计师 ozzy 做的一段界面演示，把按住确认做成台球：按钮看起来像球桌，按住会拉杆击球，打进袋口才算确认、发送或删除，", url: "https://x.com/ozzyxs1a/status/2123441401904144799", src: "dex-373" },
    { title: "The Browser Company", by: "案例", point: "Josh Miller 说他们在全双工语音模型和传统软件界面的交叉点做原型，觉得聊天框对大多数任务太受限，", url: "https://x.com/joshm/status/2122081456646393919", src: "dex-373" },
    { title: "By taking away", by: "haydenbleasel.com", point: "Hayden Bleasel 写的一篇讨论 AI 时代产品工作从往上加变成往下削的长文，", url: "https://haydenbleasel.com/writing/taking-away", src: "dex-373" },
    { title: "What is a design harness?", by: "saleh.digital", point: "Ahmed Saleh 写的一篇文章，提出给 agent 用的一套意见化设计系统结构，分成 Foundations、", url: "https://saleh.digital/articles/what-is-a-design-harness/", src: "dex-373" },
    { title: "On Drawing Icons", by: "pierre.computer", point: "Pierre Computer Company 的 Mark Otto 写的一篇图标重绘复盘，", url: "https://pierre.computer/writing/on-drawing-icons", src: "dex-373" },
    { title: "The Case for Shameless Hope", by: "aidesignfieldguide.com", point: "AI Design Field Guide 刊登的一篇对 Anthropic 设计师 Meaghan Choi 的访谈，", url: "https://www.aidesignfieldguide.com/articles/meaghan-choi", src: "dex-373" },
    { title: "Impermanence", by: "tcosta.com", point: "Thiago Costa 复盘他把个人介绍页做成打砖块游戏的决定：文字会变成砖块，打完五关后几乎什么都不剩，", url: "https://tcosta.com/impermanence/", src: "dex-373" },
    { title: "Squircles", by: "jespervos.com", point: "Jesper Vos 写的一篇讲怎么用 CSS 的 corner-shape 做超椭圆圆角，", url: "https://jespervos.com/craft/squircles", src: "dex-373" },
    { title: "A new shape for work", by: "notion.com", point: "Notion 写的一篇约一万字的指南，主张先建一个团队和 agent 共享的上下文系统，", url: "https://www.notion.com/a-new-shape-for-work", src: "dex-373" },
    // ── 自动同步 ──
    { title: "Organic City Zoomquilt", by: "案例", point: "可无限向内缩放的网页绘画作品。", url: "https://organiccity.org/", src: "dex-374" },
    { title: "Overthinking", by: "案例", point: "橡皮擦擦除文字的效果挺不错。", url: "https://www.bubbbly.com/overthinking", src: "dex-374" },
    { title: "Glass", by: "案例", point: "虽然用不到 Ramp 但他家的设计真的非常出色。", url: "https://ramp.com/glass", src: "dex-374" },
    { title: "Building a brand with no fluff", by: "basement.studio", point: "basement studio 复盘 E2B 品牌视觉，讨论如何落实简洁的设计方向。", url: "https://basement.studio/post/building-a-brand-with-no-fluff", src: "dex-374" },
    { title: "Mirror mode", by: "mattstromawn.com", point: "在生产代码旁维护独立原型分支，借助 mock API 探索新设计。", url: "https://mattstromawn.com/writing/mirror-mode/", src: "dex-374" },
    // ── 自动同步 ──
    { title: "LogoPoint", by: "案例", point: "面向创业公司的品牌设计服务，作品和 logo 都挺好。", url: "https://www.logopoint.co/", src: "dex-375" },
    { title: "Lio Studio", by: "案例", point: "独立应用工作室，展示真实世界捕动物游戏 Gotcha 等产品。", url: "https://lio.studio/", src: "dex-375" },
    { title: "Rinat Seif Marking Sheet", by: "案例", point: "一位驻贝尔格莱德的艺术总监和品牌设计师的个人作品集。", url: "https://seifrinat.com/", src: "dex-375" },
    { title: "Blake Shao", by: "案例", point: "一位在纽约的设计师、工具作者和动画师的个人站点，上面的 Stewdio 就是他做的。", url: "https://blakeshao.xyz/", src: "dex-375" },
    { title: "Wonder", by: "案例", point: "Wonder Studios 推出的一个面向 AI 电影人的社区。", url: "https://joinwonder.film/", src: "dex-375" },
    { title: "How Brand Fonts Shape the Way People Read You", by: "clay.global", point: "Clay 的 Daria Nuykina 写的一篇关于品牌字体的长文，讲怎么选字体、配对、层级和授权，才能让人一眼认出你。", url: "https://clay.global/blog/brand-guide-fonts", src: "dex-375" },
    // ── 自动同步 ──
    { title: "Kelvin", by: "案例", point: "一个音乐节的官网，2027 年 7 月 23 到 25 日在鹿特丹 Centrale Noord 旧电厂连办三晚；现场用六台热成像相", url: "https://kelvin.8b.com/", src: "dex-376" },
    { title: "Georgi Valkov", by: "案例", point: "一位住在索非亚的跨领域设计师的个人作品集，整个网站做成一座可以走进去逛的小型 3D 建筑，走廊里陈列着他做的网站、品牌和游戏。", url: "https://koigeorgi.com/", src: "dex-376" },
    { title: "Designing Google for the AI Era", by: "design.google", point: "Google Design 复盘 AI 时代的品牌视觉更新，以「能量」为比喻构建动态色彩系统。", url: "https://design.google/library/google-ai-era-visual-identity", src: "dex-376" },
    { title: "The new way of design (part 2): Creative direction", by: "x.com", point: "Hewar 在 11 月 30 日写的一篇长文，讲设计师在 AI 时代该怎么当创意总监：先定好视觉方向，再把一套设计系统当成界面的唯", url: "https://x.com/hewarsaber/status/2127447849415627263", src: "dex-376" },
    { title: "The little detail that makes your website feel like an app", by: "marinaaisa.com", point: "介绍只用 HTML 和 CSS 的跨文档 View Transitions，让页面切换更像原生应用。", url: "https://marinaaisa.com/blog/view-transitions/", src: "dex-376" },
    // ── 自动同步 ──
    { title: "Eli Zapa", by: "案例", point: "一位住在阿姆斯特丹的跨领域设计师，简介里说他主要做视觉识别、艺术指导和 3D。", url: "https://elizapa.com/", src: "dex-377" },
    { title: "Jose Sentis", by: "案例", point: "一位创意开发者的个人作品集网站，网站这个 3D 弧形 / 圆柱形轮播效果已经看到过很多人用过了。", url: "https://josesentis.com/", src: "dex-377" },
    { title: "AI Design process", by: "vanjek.co", point: "George Vanjek 分享从纸笔草图到上线设计的流程，并用 Paper 与 Claude 协作推进。", url: "https://vanjek.co/bits/design-process", src: "dex-377" },
    { title: "You too need a design factory", by: "josefrichter.design", point: "讨论如何把设计品味写成规则与范例，让 Agent 按品牌标准产出并自动检查。", url: "https://josefrichter.design/blog/design-factories", src: "dex-377" },
    { title: "History of the Digital Product Studio", by: "fktry.com", point: "这篇有意思，回顾早期数字产品工作室这个类别是怎么形成的。", url: "https://www.fktry.com/sotdn/history-of-the-digital-product-studio/", src: "dex-377" },
    { title: "How we built Intelligent UI in ChatGPT", by: "openai.com", point: "OpenAI 技术复盘如何让 ChatGPT 根据回答内容生成可交互的智能界面。", url: "https://openai.com/index/how-we-built-intelligent-ui/", src: "dex-377" },
  ],

  monthly: [
    {
      month: "2026-09",
      title: "9 月：独立开发者的新三件套",
      summary: "补抓的 9 月四期（#362–#365）主线是「录屏、AI 套壳、终端」取代笔记/记账/todo 成为独立开发者三件套，以及 Sketch 创始人带来的 Elyx：可读、适合 AI 处理的 .elyx 设计语言 + 原生编辑器 + CLI/agent 技能。资源侧 WebGPU 与 shader 工具链开始平民化。",
      highlights: [
        "工具：vgpu、Sky — Solaris、OpenShaders 让 shader 变成日常素材",
        "产品：Elyx、Zoah（原 Opacity）、tldraw flash 进场动画赛道",
        "观点：设计即代码，代码即设计"
      ]
    },
    {
      month: "2026-11",
      title: "11 月：设计工具集体 agent 化",
      summary: "四期里三期都在讲同一件事：设计工具从「画布 + 面板」变成「agent + 可直出代码的富画布」。Wonder 重做、Mainframe 入场、Weavo 长在真实画布上、F13 直接出可编辑 SVG。同期最响的观点是「界面正在消失」——重心从屏幕转向权限与交接。",
      highlights: [
        "工具：14 个新设计工具/画布，全部围绕 agent 与自然语言",
        "观点：界面消失、UI 即状态、skill 当产品设计",
        "事件：Arc 2026-12-22 关停，Notion 更新翻车"
      ]
    },
    {
      month: "2026-10",
      title: "10 月：边界融化与开源退潮",
      summary: "DEX 开篇就在讲边界融化：一个 Claude Desktop 能做出精美产品，用户要的是更划算的 token 而非专业软件；同时 Vibe Coding 平民化，开源共建却在变冷。AIGC Weekly 那边是模型混战与供应链安全（PHP 漏洞、印度 CA），UX Magazine 则把服务设计重新拉到台面。",
      highlights: [
        "工具：设计工具与 coding agent 的合流开始",
        "观点：约束从「会写」变成「想清楚」",
        "事件：PHP 高危漏洞提前公开，全球 70% 站点受影响"
      ]
    }
  ]
} as Dataset;

export const DEX_IDS = DATA.issues.filter((i) => i.newsletter === "DEX 周刊").map((i) => i.id);
export const isDex = (id: string) => DEX_IDS.includes(id);
export const issueById = (id: string) => DATA.issues.find((i) => i.id === id);
export const issueLabel = (id: string) => {
  const i = issueById(id);
  return i ? `${i.newsletter} ${i.no}`.trim() : id;
};
export const toolsFor = (id: string) => DATA.tools.filter((t) => t.src === id);
export const articlesFor = (id: string) => DATA.articles.filter((a) => a.src === id);
export const dexIssues = () =>
  DATA.issues.filter((i) => i.newsletter === "DEX 周刊").sort((a, b) => b.date.localeCompare(a.date));
export const otherIssues = () =>
  DATA.issues.filter((i) => i.newsletter !== "DEX 周刊").sort((a, b) => b.date.localeCompare(a.date));
export const dexTools = () => DATA.tools.filter((t) => isDex(t.src));
