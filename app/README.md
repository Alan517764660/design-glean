# 设计拾遗 · Design Glean

设计周刊（DEX 为主，其他为辅）的可浏览索引站。构建产物是单文件 `../site/index.html`。

## 目录

- `src/data.ts`：全部内容数据（期数 / 工具 / 文章 / 类目 / 月报），由 `mail/*.md` 原文整理而来。
- `src/App.tsx`：页面（五个视图：DEX 周刊 / 其他周刊 / 工具索引 / 文章观点 / 月报），hash 路由 `#dex #others #tools #articles #monthly`。
- `src/components/magic/`：Magic UI 组件源码（marquee、number-ticker、border-beam、blur-fade、dot-pattern、magic-card 等）。
- `src/index.css`：Tailwind v4 主题 + DeepSeek 配色变量（`--ds-blue:#4d6bfe`、`--ds-sky:#73a3d2`）。
- `src/assets/banner.webp`：首页 banner 插画（构建时内联成 base64，单文件产物自带）。

## 构建

DSH runtime 的 node 是 hardened runtime，加载 rollup 原生模块会报 Team ID 不匹配，所以用重签名过的副本 `../.toolchain/node`：

```bash
cd app
../.toolchain/node ./node_modules/vite/bin/vite.js build
```

产物写入 `../site/index.html`（单文件，约 530 KB）。预览：在 workspace 根目录起 `python3 -m http.server 8787 --bind 127.0.0.1`，访问 http://127.0.0.1:8787/site/

## 维护

新增一期：在 `src/data.ts` 的 `DATA.issues` 里加一条 issue，工具/文章分别加到 `DATA.tools` / `DATA.articles`（`src` 用 `"DEX 周刊 #372"` 这样的字符串关联）。

## 每周自动更新（DEX 周刊）

```bash
cd /Users/yezhiyang/.dsh/bot/workspace
python3 tools/dex_sync.py            # 读邮箱，抓新一期 DEX（写入 mail/ 与 /tmp/new_issues.json）
# 复核 /tmp/new_issues.json 里的 lead / points，必要时手改
python3 tools/inject_issues.py       # 注入 app/src/data.ts
cd app && ../.toolchain/node ./node_modules/vite/bin/vite.js build   # 重新打包 site/index.html
```

- 需要环境变量 `DSH_SECRET_IMAP_163_AUTH_CODE`（163 客户端授权码）；缺省会直接退出。
- 旧邮件不在邮箱里时，脚本按期号到官方归档 `https://quaily.com/dingyi/p/<期号>` 抓正文。
- `tools/scrape_dex.py` 是解析器，`tools/dex_util.py` 放分类与截断规则，`tools/gen_backfill.py` 是 2026-11-18 首次补抓 #362–#367 的记录。

> 注意：网易（163）的 IMAP「邮件收取选项」默认只同步最近 30 天。若抓到的期数明显偏少，
> 去网页版 设置 → POP3/SMTP/IMAP → 收取选项，改成「全部」。邮件标签（如 DEX 周刊 22 封）
> 不会作为 IMAP 文件夹出现，但邮件本体在收件箱里，按发件人筛即可。

## 工具索引的筛选栏（2026-11-18）
- 卡片只展示「名称 / 一句用途 / 类别 / 来源期号」，**不展示能力标签**（用户要求保持精简）。
- 能力标签只出现在左侧筛选栏，数据在 `src/data.ts` 的 `tags` / `flags` 字段。
- 标签由 `tools/tag_tools.py` 规则生成（正则命中 + `OVERRIDE` 字典人工修正），可重跑后重新注入。
- 多选规则：同一组内是「或」，跨组是「且」；计数是 faceted（像购物平台，忽略本组已选）。
- 窄屏（<1024px）左栏收起为「筛选」按钮抽屉。

## 视觉规范（字号 / 间距）

字号只使用 10 个档位，避免出现 11.5、12.5 这类半像素值：

| 用途 | 字号 | 说明 |
| --- | --- | --- |
| 微型计数 / 徽标角标 | 10px | 极少使用 |
| 小标签（eyebrow、分组标题） | 11px | 600 字重，字距 0.12em，色 `--ds-faint-strong` |
| 元信息（日期、期号、条数） | 12px | 色 `--ds-faint-strong` / `--muted-foreground` |
| 卡片正文、弹窗正文 | 13px | 行高 1.7–1.75，色 `--ds-body` |
| 正文（期数导读、月报长文） | 14px | 行高 1.85 |
| 卡片标题（往期、他人周刊） | 16–17px | 600 字重，色 `--ds-ink` |
| 区块小标题、月报标题 | 18px | 600 字重 |
| 详情弹窗标题、最新一期标题 | 24px | 600 字重，字距 -0.01em |
| 区块大标题 | 24 / 28px（md） | SectionHead |
| 首屏标题 | 32 / 42px（md） | 唯一的大字号 |

间距全部落在 4 的倍数上（4/8/12/16/20/24/32/40/48），容器内边距 `px-5 md:px-8`，区块之间 `mt-12`，区块标题下方 `mb-6`，卡片内边距 `px-4 py-4`，按钮高度桌面 40px / 移动 44px，左栏行高桌面 32px / 移动 44px。

颜色令牌：`--ds-ink`（标题 #0b1220）、`--ds-body`（正文 #3f4756）、`--muted-foreground`（次要 #5c6470）、`--ds-faint-strong`（提示 #7b8595）。

### 兜底与稳定性（2026-11-23）

- `tools/dex_sync.py` 改为 `SEARCH SINCE 45 天` + 每 20 封一批 `FETCH`：163 对长时间连续 FETCH 会直接 `ConnectionResetError`。
- IMAP 不可用时自动走官方归档兜底：按期号探测 `https://quaily.com/dingyi/p/<期号>`（最多往后 3 期）。
- 本期即由归档兜底补入：#372（2026-11-19），IMAP 当期只扫到最近 30 天内的 4 期且均已收录。
