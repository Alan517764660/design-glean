import { useEffect, useMemo, useRef, useState } from "react";
import banner from "./assets/banner.webp";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Command,
  Layers,
  ChevronDown,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";

import {
  DATA,
  articlesFor,
  dexIssues,
  dexTools,
  isDex,
  issueById,
  issueLabel,
  otherIssues,
  toolsFor,
  type Article,
  type Issue,
  type Tool,
} from "@/data";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/magic/marquee";
import { BlurFade } from "@/components/magic/blur-fade";
import { MagicCard } from "@/components/magic/magic-card";
import { ShimmerButton } from "@/components/magic/shimmer-button";
import CommandPalette from "@/components/CommandPalette";

type View = "dex" | "others" | "tools" | "articles" | "monthly";
type Dim = "tag" | "subcat" | "cat" | "issue" | "flag";

type Group = "all" | "design" | "ai" | "dev" | "visual" | "desktop";
const GROUPS: { id: Group; label: string }[] = [
  { id: "all", label: "全部" },
  { id: "design", label: "设计创作" },
  { id: "ai", label: "AI 与 Agent" },
  { id: "dev", label: "开发与组件" },
  { id: "visual", label: "视觉资源" },
  { id: "desktop", label: "效率与桌面" },
];
const GROUP_CATS: Record<Exclude<Group, "all">, string[]> = {
  design: ["设计工具"],
  ai: ["AI 模型与平台", "Agent 与开发"],
  dev: ["组件与设计系统"],
  visual: ["字体与视觉"],
  desktop: ["桌面与小工具"],
};
const SUBCATS: Record<Exclude<Group, "all">, string[]> = {
  design: ["界面与原型", "动效与视频", "3D 与空间", "截图与录屏", "品牌与 Logo"],
  ai: ["AI 设计生成", "Agent 技能", "AI 编程", "多 Agent 协作", "AI 模型与平台"],
  dev: ["UI 组件", "设计系统", "图标组件", "Web 特效", "开发辅助"],
  visual: ["字体", "图标", "插画与图形", "配色与渐变", "纹理与背景", "视觉参考"],
  desktop: ["Mac 工具", "窗口与工作区", "文件与上传", "阅读与笔记", "浏览器", "个人信息管理"],
};
function toolGroup(t: Tool): Group {
  if (t.cat === "AI 模型与平台") return "ai";
  if (t.cat === "组件与设计系统") return "dev";
  if (t.cat === "字体与视觉") return "visual";
  if (t.cat === "桌面与小工具") return "desktop";
  if (t.cat === "Agent 与开发") return "ai";
  return "design";
}
function toolSubcat(t: Tool): string {
  const tags = t.tags ?? [];
  if (tags.includes("字体")) return "字体";
  if (tags.includes("图标")) return "图标";
  if (tags.includes("截图录屏")) return "截图与录屏";
  if (tags.includes("3D")) return "3D 与空间";
  if (tags.includes("动效") || tags.includes("音频视频")) return "动效与视频";
  if (tags.includes("原型")) return "界面与原型";
  if (tags.includes("渐变") || tags.includes("配色")) return "配色与渐变";
  if (tags.includes("组件与系统")) return "设计系统";
  if (tags.includes("开发者工具")) return "开发辅助";
  if (tags.includes("浏览器")) return "浏览器";
  if (tags.includes("笔记与文档")) return "阅读与笔记";
  if (toolGroup(t) === "ai") return "AI 模型与平台";
  if (toolGroup(t) === "desktop") return "Mac 工具";
  if (toolGroup(t) === "dev") return "UI 组件";
  if (toolGroup(t) === "visual") return "视觉参考";
  return "界面与原型";
}

const VIEW_IDS: View[] = ["dex", "others", "tools", "articles", "monthly"];

const NAV: { id: View; label: string }[] = [
  { id: "dex", label: "DEX 周刊" },
  { id: "others", label: "其他周刊" },
  { id: "tools", label: "工具索引" },
  { id: "articles", label: "文章观点" },
  { id: "monthly", label: "月报" },
];

const NEWSLETTER_NOTE: Record<string, string> = {
  "AIGC Weekly": "AI 资讯周报（非设计专刊，#194 起付费墙）",
  "Design Lobster": "双周设计随笔，一个物件配一个设计追问",
  "UX Magazine": "服务设计与 AI 观点、播客",
  "Ridd / Dive": "设计灵感与资源合集",
  Creativerly: "设计与软件策展",
};

const DEX_ACCENT = "#4d6bfe";
const SKY = "#73a3d2";

/* 同一蓝紫色系内的分类色：每个分类一个色相，明度统一，保证和谐 */
const CAT_COLORS: Record<string, { fg: string; bg: string; dot: string }> = {
  设计工具: { fg: "#3c52c9", bg: "#eef2ff", dot: "#4d6bfe" },
  "AI 模型与平台": { fg: "#5b46c4", bg: "#f1eefc", dot: "#7a5cf0" },
  "Agent 与开发": { fg: "#2b6db8", bg: "#eaf4fe", dot: "#3d8fe0" },
  字体与视觉: { fg: "#1f7f92", bg: "#e9f7fa", dot: "#2f9fb5" },
  "组件与设计系统": { fg: "#4457a8", bg: "#eef1fb", dot: "#5f79c9" },
  桌面与小工具: { fg: "#4b5b70", bg: "#eef2f7", dot: "#56688a" },
};
const catStyle = (c: string) => CAT_COLORS[c] ?? { fg: "#4b5b70", bg: "#eef2f7", dot: "#56688a" };

/* ── 路由：视图 + 筛选条件 + 打开的期数都进 URL，可分享、可后退撤销 ── */
interface Route {
  view: View;
  q: string;
  src: string;
  dex: boolean;
  tag: string[];
  cat: string[];
  iss: string[];
  flag: string[];
  issue: string | null;
  group: Group;
  subcat: string;
  archive: boolean;
}

const EMPTY_ROUTE: Route = {
  view: "dex",
  q: "",
  src: "全部",
  dex: false,
  tag: [],
  cat: [],
  iss: [],
  flag: [],
  issue: null,
  group: "all",
  subcat: "",
  archive: false,
};

function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, "");
  if (!raw) return { ...EMPTY_ROUTE };
  if (raw.startsWith("issue-")) {
    const key = raw.slice("issue-".length);
    const byId = issueById(key);
    const byNo = DATA.issues.filter((i) => i.no.replace(/^#/, "") === key);
    const hit = byId ?? (byNo.length === 1 ? byNo[0] : null);
    return hit ? { ...EMPTY_ROUTE, issue: hit.id } : { ...EMPTY_ROUTE };
  }
  const [viewPart, qs] = raw.split("?");
  const view = (VIEW_IDS as string[]).includes(viewPart) ? (viewPart as View) : "dex";
  const p = new URLSearchParams(qs ?? "");
  return {
    view,
    q: p.get("q") ?? "",
    src: p.get("src") ?? "全部",
    dex: p.get("dex") === "1",
    tag: p.getAll("tag"),
    cat: p.getAll("cat"),
    iss: p.getAll("issue"),
    flag: p.getAll("flag"),
    issue: null,
    group: (p.get("group") as Group) || "all",
    subcat: p.get("subcat") ?? "",
    archive: p.get("mode") === "archive",
  };
}

function toUrl(r: Route): string {
  if (r.issue) return `#issue-${r.issue}`;
  const p = new URLSearchParams();
  if (r.q) p.set("q", r.q);
  if (r.dex) p.set("dex", "1");
  if (r.src && r.src !== "全部") p.set("src", r.src);
  if (r.group !== "all") p.set("group", r.group);
  if (r.subcat) p.set("subcat", r.subcat);
  if (r.archive) p.set("mode", "archive");
  r.tag.forEach((v) => p.append("tag", v));
  r.cat.forEach((v) => p.append("cat", v));
  r.iss.forEach((v) => p.append("issue", v));
  r.flag.forEach((v) => p.append("flag", v));
  const qs = p.toString();
  return `#${r.view}${qs ? `?${qs}` : ""}`;
}


function SectionHead({
  eyebrow,
  title,
  desc,
  right,
}: {
  eyebrow: string;
  title: string;
  desc?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-2 text-[16px] font-semibold uppercase tracking-[0.14em] text-[var(--ds-blue)]">
          {eyebrow}
        </p>
        <h2 className="text-[24px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--ds-ink)] md:text-[24px]">
          {title}
        </h2>
        {desc && (
          <p className="mt-2 max-w-xl text-[16px] leading-[1.7] text-[var(--muted-foreground)]">{desc}</p>
        )}
      </div>
      {right}
    </div>
  );
}

function Pill({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "blue" | "dex";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-4 py-2 text-[16px] font-medium leading-4",
        tone === "default" && "bg-[var(--muted)] text-[#6b7280]",
        tone === "blue" && "bg-[var(--secondary)] text-[var(--secondary-foreground)]",
        tone === "dex" && "bg-[var(--ds-blue)]/10 text-[var(--ds-blue)]"
      )}
    >
      {children}
    </span>
  );
}

/* 工具卡片：整卡可点，Magic UI 鼠标跟随光斑，不展示能力标签 */
function ToolCard({ t }: { t: Tool }) {
  const body = (
    <div className="v3-tool-row-inner">
      <div className="v3-tool-main"><strong>{t.name}</strong><em>{t.use}</em></div>
      <div className="v3-tool-meta"><span>{t.cat}</span><span>{issueLabel(t.src)}</span>{!t.url && <span>暂无链接</span>}</div>
      {t.url ? <ArrowUpRight className="size-4 v3-row-arrow" /> : <span className="v3-row-arrow v3-no-link">—</span>}
    </div>
  );
  if (!t.url) return <div className="v3-tool-row" aria-description="该工具暂无外链">{body}</div>;
  return <a className="v3-tool-row" href={t.url} target="_blank" rel="noopener noreferrer" aria-label={"打开 " + t.name + "（新窗口）"}>{body}</a>;
}

/* 文章卡片：与工具卡同构，整卡可点，标题是视觉主体 */
function ArticleCard({ a }: { a: Article }) {
  const body = (
    <div className="relative flex h-full w-full flex-col px-4 py-4">
      <div className="flex items-start gap-2">
        <span className="min-w-0 flex-1 text-[16px] font-semibold leading-snug transition-colors group-hover/art:text-[var(--ds-blue)]">
          {a.title}
        </span>
        {a.url ? (
          <ArrowUpRight className="mt-[3px] size-3.5 shrink-0 text-[#c3c9d4] transition-all duration-200 group-hover/art:-translate-y-0.5 group-hover/art:translate-x-0.5 group-hover/art:text-[var(--ds-blue)]" />
        ) : (
          <span className="mt-[2px] shrink-0 text-[16px] leading-4 text-[var(--ds-faint-strong)]">暂无链接</span>
        )}
      </div>
      <p className="mt-2 line-clamp-2 min-h-[42px] text-[16px] leading-relaxed text-[var(--muted-foreground)]">
        {a.point}
      </p>
      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {a.by && <Pill>{a.by}</Pill>}
        <Pill tone={isDex(a.src) ? "dex" : "default"}>{issueLabel(a.src)}</Pill>
      </div>
    </div>
  );

  const shell =
    "group/art flex h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-blue)]/45 focus-visible:ring-offset-2";

  if (!a.url)
    return (
      <div aria-description="该文章暂无外链" className={cn(shell, "cursor-default bg-[var(--ds-paper)]")}>
        {body}
      </div>
    );

  return (
    <a
      href={a.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`打开《${a.title}》（新窗口）`}
      className={shell}
    >
      <MagicCard
        gradientSize={240}
        gradientColor="#dfe6ff"
        gradientOpacity={0.7}
        gradientFrom="#cbd7ff"
        gradientTo="#e6ecff"
        className="h-full w-full rounded-xl"
      >
        {body}
      </MagicCard>
    </a>
  );
}

/* 跑马灯 / 静态网格共用的工具胶囊 */
function ToolChip({ t, onPick }: { t: Tool; onPick: (t: Tool) => void }) {
  return (
    <button
      onClick={() => onPick(t)}
      aria-label={`在工具索引里查看 ${t.name}`}
      className="flex items-center gap-2 rounded-full border bg-white px-3.5 py-2 text-left text-[16px] font-medium text-[var(--ds-body)] transition-colors hover:border-[var(--ds-blue)]/40 hover:text-[var(--ds-blue)]"
    >
      <span className="size-1.5 shrink-0 rounded-full bg-[var(--ds-blue)]/70" />
      {t.name}
    </button>
  );
}

function BookMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 8.1c2.75-1.22 5.6-1.22 8.5 0 2.9-1.22 5.75-1.22 8.5 0v9.6c-2.75-1.22-5.6-1.22-8.5 0-2.9-1.22-5.75-1.22-8.5 0V8.1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M12 8.1v9.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M18.9 2.6c.28 1.28.9 1.9 2.18 2.18-1.28.28-1.9.9-2.18 2.18-.28-1.28-.9-1.9-2.18-2.18 1.28-.28 1.9-.9 2.18-2.18Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ── 筛选栏（桌面常驻 / 移动端底部抽屉共用） ── */
type FilterItem = { key: string; label: string; count: number; active: boolean };

function RailGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 px-1 text-[16px] font-semibold uppercase tracking-[0.12em] text-[var(--ds-faint-strong)]">
        {label}
      </div>
      <div className="space-y-[1px]">{children}</div>
    </div>
  );
}

function RailRow({ item, onClick }: { item: FilterItem; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={item.active}
      className={cn(
        "flex min-h-12 w-full items-center gap-2 rounded-md px-4 py-2 text-left text-[16px] transition-colors",
        item.active
          ? "bg-[#eef2ff] font-medium text-[#3c52c9]"
          : item.count === 0
            ? "text-[#c2c8d2] hover:bg-[var(--muted)]/60"
            : "text-[#5c6470] hover:bg-[var(--muted)]"
      )}
    >
      <span className="truncate">{item.label}</span>
      <span className="ml-auto tabular-nums text-[16px] opacity-60">{item.count}</span>
    </button>
  );
}

function V3Home({ latest, onOpenIssue, onGo }: { latest: Issue; onOpenIssue: (id: string) => void; onGo: (view: View) => void }) {
  const featuredTools = toolsFor(latest.id).slice(0, 5);
  return (
    <div className="v3-page">
      <section className="v3-cover">
        <div className="v3-cover-copy">
          <p className="v3-kicker">DESIGN GLEAN · DEX WEEKLY</p>
          <p className="v3-meta">{latest.no} · {latest.date}</p>
          <h1>{latest.title}</h1>
          <p className="v3-lead">{latest.lead}</p>
          <div className="v3-actions">
            <button className="v3-primary" onClick={() => onOpenIssue(latest.id)}>读本期 <ArrowUpRight className="size-4" /></button>
            <button className="v3-text-action" onClick={() => onGo("tools")}>找工具 <ChevronRight className="size-4" /></button>
          </div>
        </div>
        <div className="v3-cover-art">
          <img src={latest.cover || banner} alt={latest.cover ? latest.no + " " + latest.title + " 封面" : "设计拾遗主视觉"} />
          <span>把设计圈的变化<br />拾成一册</span>
        </div>
      </section>

      <section className="v3-paths" aria-label="快速入口">
        <button onClick={() => onGo("tools")}><span>01</span><strong>找工具</strong><em>按用途和能力查找收录工具</em><ChevronRight className="size-4" /></button>
        <button onClick={() => onGo("articles")}><span>02</span><strong>读观点</strong><em>浏览设计文章与行业判断</em><ChevronRight className="size-4" /></button>
        <button onClick={() => onGo("monthly")}><span>03</span><strong>看月报</strong><em>用一个月的时间线读懂变化</em><ChevronRight className="size-4" /></button>
        <button onClick={() => onGo("others")}><span>04</span><strong>追周刊</strong><em>查看其他设计刊物的最新一期</em><ChevronRight className="size-4" /></button>
      </section>

      <section className="v3-section v3-featured-tools">
        <div className="v3-section-head"><div><p className="v3-kicker">FROM THIS ISSUE</p><h2>本期工具</h2></div><button className="v3-text-action" onClick={() => onGo("tools")}>查看全部 DEX 工具 <ArrowUpRight className="size-4" /></button></div>
        <div className="v3-tool-preview">
          {featuredTools.map((t) => {
            const body = <><span><strong>{t.name}</strong><em>{t.use}</em></span>{t.url ? <ArrowUpRight className="size-4" /> : <span className="v3-no-link">暂无链接</span>}</>;
            return t.url
              ? <a key={t.name} className="v3-tool-preview-row" href={t.url} target="_blank" rel="noopener noreferrer" aria-label={"打开 " + t.name + "（新窗口）"}>{body}</a>
              : <div key={t.name} className="v3-tool-preview-row" aria-description="该工具暂无外链">{body}</div>;
          })}
        </div>
      </section>

      <section className="v3-archive-teaser">
        <div><p className="v3-kicker">ARCHIVE</p><h2>DEX 往期</h2><p>按时间找回每一期设计周刊。</p></div>
        <a href="#dex?mode=archive">进入档案 <ArrowUpRight className="size-4" /></a>
      </section>
    </div>
  );
}

function V3Archive({ q, onOpenIssue }: { q: string; onOpenIssue: (id: string) => void }) {
  const hitIssue = (i: Issue) => !q || (i.no + " " + i.date + " " + i.title + " " + i.lead).toLowerCase().includes(q.toLowerCase());
  return (
    <section className="v3-page v3-archive-page">
      <div className="v3-page-intro"><p className="v3-kicker">DEX ARCHIVE</p><h1>每一期，都可以被找回</h1><p>按日期浏览 DEX 周刊，打开任意一期查看完整工具、文章和原始邮件。</p></div>
      <div className="v3-archive-list">
        {dexIssues().filter(hitIssue).map((i) => <button key={i.id} onClick={() => onOpenIssue(i.id)} className="v3-archive-row"><span className="v3-archive-no">{i.no}</span><span className="v3-archive-date">{i.date}</span><span className="v3-archive-content"><strong>{i.title}</strong><em>{i.lead}</em></span><span className="v3-archive-count">{toolsFor(i.id).length} 工具</span><ArrowUpRight className="size-4" /></button>)}
      </div>
      {!dexIssues().some(hitIssue) && <div className="v3-empty">没有匹配的 DEX 期数。</div>}
    </section>
  );
}

function V3Others({ q, onOpenIssue }: { q: string; onOpenIssue: (id: string) => void }) {
  const names = Array.from(new Set(otherIssues().map((i) => i.newsletter)));
  return <section className="v3-page"><div className="v3-page-intro"><p className="v3-kicker">OTHER NEWSLETTERS</p><h1>你关注的刊物，集中在这里</h1><p>先选刊物，再按期浏览。DEX 之外的设计周刊只保留最值得看的核心内容。</p></div><div className="v3-newsletter-list">{names.map((name) => { const list = otherIssues().filter((i) => i.newsletter === name && (!q || (i.title + " " + i.lead).toLowerCase().includes(q.toLowerCase()))); if (!list.length) return null; const latest = list[0]; return <section key={name} className="v3-newsletter"><div className="v3-newsletter-head"><div><p className="v3-kicker">NEWSLETTER</p><h2>{name}</h2><p>{NEWSLETTER_NOTE[name]}</p></div><span>{list.length} 期</span></div><button className="v3-newsletter-row" onClick={() => onOpenIssue(latest.id)}><span><strong>{latest.title}</strong><em>{latest.date} · {latest.lead}</em></span><ArrowUpRight className="size-4" /></button>{list.length > 1 && <details className="v3-more"><summary>展开其余 {list.length - 1} 期</summary><div>{list.slice(1).map((i) => <button key={i.id} className="v3-newsletter-row" onClick={() => onOpenIssue(i.id)}><span><strong>{i.title}</strong><em>{i.date} · {i.lead}</em></span><ArrowUpRight className="size-4" /></button>)}</div></details>}</section>; })}</div></section>;
}

function V3Articles({ q, source, onSource }: { q: string; source: string; onSource: (source: string) => void }) {
  const sourceGroup = (src: string) => issueLabel(src);
  const list = DATA.articles.filter((a) => source === "全部" || sourceGroup(a.src) === source).filter((a) => !q || (a.title + " " + a.by + " " + a.point).toLowerCase().includes(q.toLowerCase())).sort((a, b) => Number(isDex(b.src)) - Number(isDex(a.src)));
  const sources = ["全部", ...Array.from(new Set(DATA.articles.map((a) => sourceGroup(a.src))))];
  return <section className="v3-page"><div className="v3-page-intro"><p className="v3-kicker">READING LIST</p><h1>值得读的文章与观点</h1><p>先看标题和观点预览，再决定是否打开原文；来源和期号始终可追溯。</p></div><div className="v3-source-nav">{sources.map((s) => <button key={s} className={source === s ? "active" : ""} onClick={() => onSource(s)}>{s}</button>)}</div><div className="v3-reading-list">{list.map((a) => a.url ? <a key={a.title} href={a.url} target="_blank" rel="noopener noreferrer" className="v3-reading-row"><span><strong>{a.title}</strong><em>{a.point}</em><small>{a.by ? a.by + " · " : ""}{sourceGroup(a.src)}</small></span><ArrowUpRight className="size-4" /></a> : <div key={a.title} className="v3-reading-row"><span><strong>{a.title}</strong><em>{a.point}</em><small>{a.by ? a.by + " · " : ""}{sourceGroup(a.src)} · 暂无原文链接</small></span><span className="v3-no-link">—</span></div>)}</div>{!list.length && <div className="v3-empty">没有匹配的文章。</div>}</section>;
}

function V3Monthly({ q }: { q: string }) {
  const list = DATA.monthly.slice().sort((a, b) => b.month.localeCompare(a.month)).filter((m) => !q || (m.title + " " + m.summary + " " + m.highlights.join(" ")).toLowerCase().includes(q.toLowerCase()));
  return <section className="v3-page"><div className="v3-page-intro"><p className="v3-kicker">MONTHLY REVIEW</p><h1>用一个月，读懂设计变化</h1><p>把多期 DEX 的主线合并成一段判断，再回到具体期数和工具。</p></div><div className="v3-month-list">{list.map((m) => { const [y, mo] = m.month.split("-"); return <article key={m.month} className="v3-month"><p className="v3-month-date">{y} 年 {Number(mo)} 月</p><h2>{m.title}</h2><p className="v3-month-summary">{m.summary}</p><h3>本月重点</h3><ol>{m.highlights.map((h, i) => <li key={h}><span>{String(i + 1).padStart(2, "0")}</span>{h}</li>)}</ol></article>; })}</div>{!list.length && <div className="v3-empty">没有匹配的月报。</div>}</section>;
}

function FilterGroups({
  tags,
  cats,
  flags,
  issues,
  onToggle,
  group = "all",
  subcat = "",
  subcatCounts = {},
}: {
  tags: FilterItem[];
  cats: FilterItem[];
  flags: FilterItem[];
  issues: FilterItem[];
  onToggle: (dim: Dim, key: string) => void;
  group?: Group;
  subcat?: string;
  subcatCounts?: Record<string, number>;
}) {
  const [showAllTags, setShowAllTags] = useState(false);
  const subcats = group === "all" ? [] : SUBCATS[group];
  const visibleTags = showAllTags ? tags : tags.slice(0, 8);

  return (
    <div className="space-y-5">
      {group !== "all" && <RailGroup label="细分用途">
        {subcats.map((label) => (
          <RailRow key={label} item={{ key: label, label, count: subcatCounts[label] ?? 0, active: subcat === label }} onClick={() => onToggle("subcat", label)} />
        ))}
      </RailGroup>}
      <div className={group !== "all" ? "hidden" : "block"}>
      <RailGroup label="用途能力">
        {visibleTags.map((it) => (
          <RailRow key={it.key} item={it} onClick={() => onToggle("tag", it.key)} />
        ))}
        {tags.length > 8 && (
          <button
            onClick={() => setShowAllTags((v) => !v)}
            className="mt-1 flex min-h-12 w-full items-center rounded-md px-4 py-2 text-left text-[16px] font-medium text-[var(--ds-blue)] hover:bg-[var(--muted)]"
          >
            {showAllTags ? "收起" : `更多 ${tags.length - 8}`}
            <ChevronDown className={cn("ml-1 size-3.5 transition-transform", showAllTags && "rotate-180")} />
          </button>
        )}
      </RailGroup>
      </div>

      <RailGroup label="类别">
        {cats.map((it) => (
          <RailRow key={it.key} item={it} onClick={() => onToggle("cat", it.key)} />
        ))}
      </RailGroup>

      <RailGroup label="状态">
        {flags.map((it) => (
          <RailRow key={it.key} item={it} onClick={() => onToggle("flag", it.key)} />
        ))}
      </RailGroup>

      <details className="group" open>
        <summary className="mb-1 flex cursor-pointer list-none items-center justify-between px-1 text-[16px] font-semibold uppercase tracking-[0.12em] text-[var(--ds-faint-strong)]">
          期号
          <ChevronDown className="size-3 transition-transform group-open:rotate-180" />
        </summary>
        <div className="space-y-[1px]">
          {issues.map((it) => (
            <RailRow key={it.key} item={it} onClick={() => onToggle("issue", it.key)} />
          ))}
        </div>
      </details>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  const routeRef = useRef(route);
  routeRef.current = route;

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [allChips, setAllChips] = useState(false);
  const reduceMotion = useReducedMotion();
  const [railOpen, setRailOpen] = useState(false);
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [expandedOther, setExpandedOther] = useState<Record<string, boolean>>({});
  const [showAllMonthly, setShowAllMonthly] = useState(false);

  const { view, q, src: srcSel, dex: dexOnly, issue: openId, group, subcat, archive } = route;
  const fTags = route.tag;
  const fCats = route.cat;
  const fIssues = route.iss;
  const fFlags = route.flag;

  /** 所有状态变化都写 URL：默认 pushState，浏览器返回＝撤销上一步 */
  const nav = (patch: Partial<Route>, push = true) => {
    const next: Route = { ...routeRef.current, ...patch };
    routeRef.current = next;
    setRoute(next);
    const url = toUrl(next);
    if (push) window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
  };

  useEffect(() => {
    // 首次进入把地址补成规范形式，避免分享到空 hash
    window.history.replaceState(window.history.state, "", toUrl(routeRef.current));
    const onPop = () => {
      const r = parseHash(window.location.hash);
      routeRef.current = r;
      setRoute(r);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if (e.key === "Escape" && railOpen) {
        setRailOpen(false);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      } else if (e.key === "/" && !typing && !paletteOpen) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, railOpen]);

  const latest = dexIssues()[0];
  const restDex = dexIssues().slice(1);
  const others = otherIssues();

  const dexCount = useMemo(() => dexTools().length, []);
  const dexArticleCount = useMemo(() => DATA.articles.filter((a) => isDex(a.src)).length, []);

  const hit = (s: string) => !q || s.toLowerCase().includes(q.toLowerCase());

  const sortedTools = useMemo(
    () =>
      DATA.tools
        .slice()
        .sort((a, b) => Number(isDex(b.src)) - Number(isDex(a.src)) || a.name.localeCompare(b.name)),
    []
  );

  const dimOk = (t: Tool, dim: Dim) => {
    if (dim === "tag") return !fTags.length || (t.tags ?? []).some((x) => fTags.includes(x));
    if (dim === "cat") return !fCats.length || fCats.includes(t.cat);
    if (dim === "issue") return !fIssues.length || fIssues.includes(t.src);
    if (dim === "flag") return !fFlags.length || (t.flags ?? []).some((x) => fFlags.includes(x));
    return true;
  };

  const inScope = (t: Tool) =>
    (!dexOnly || isDex(t.src)) &&
    (group === "all" || toolGroup(t) === group) &&
    (!subcat || toolSubcat(t) === subcat) &&
    hit(`${t.name} ${t.use} ${issueLabel(t.src)}`);

  const tools = useMemo(
    () =>
      sortedTools.filter(
        (t) => inScope(t) && dimOk(t, "tag") && dimOk(t, "cat") && dimOk(t, "issue") && dimOk(t, "flag")
      ),
    [sortedTools, q, dexOnly, group, subcat, fTags, fCats, fIssues, fFlags]
  );

  /** 某一维度里某个选项的数量：在其他筛选条件下计算（像购物平台的 facets） */
  const facetCount = (dim: Dim, val: string) =>
    sortedTools
      .filter((t) => {
        if (!inScope(t)) return false;
        const others: Dim[] = (["tag", "cat", "issue", "flag"] as Dim[]).filter((d) => d !== dim);
        return others.every((d) => dimOk(t, d));
      })
      .filter((t) => {
        if (dim === "tag") return (t.tags ?? []).includes(val);
        if (dim === "cat") return t.cat === val;
        if (dim === "issue") return t.src === val;
        return (t.flags ?? []).includes(val);
      }).length;

  const tagOptions = useMemo(() => {
    const m = new Map<string, number>();
    DATA.tools.forEach((t) => (t.tags ?? []).forEach((x) => m.set(x, (m.get(x) ?? 0) + 1)));
    return Array.from(m.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([k]) => k);
  }, []);

  const catOptions = useMemo(() => {
    const m = new Map<string, number>();
    DATA.tools.forEach((t) => m.set(t.cat, (m.get(t.cat) ?? 0) + 1));
    return Array.from(m.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([k]) => k);
  }, []);

  const flagOptions = useMemo(() => {
    const m = new Map<string, number>();
    DATA.tools.forEach((t) => (t.flags ?? []).forEach((x) => m.set(x, (m.get(x) ?? 0) + 1)));
    return ["开源", "免费", "付费", "预告", "无链接"].filter((k) => m.has(k));
  }, []);

  const issueOptions = useMemo(
    () =>
      DATA.issues
        .map((i) => ({ id: i.id, n: DATA.tools.filter((t) => t.src === i.id).length }))
        .filter((x) => x.n > 0),
    []
  );

  const toggleDim = (dim: Dim, val: string) => {
    if (dim === "subcat") {
      nav({ subcat: subcat === val ? "" : val });
      return;
    }
    const cur = { tag: fTags, cat: fCats, issue: fIssues, flag: fFlags }[dim];
    const next = cur.includes(val) ? cur.filter((x) => x !== val) : [...cur, val];
    const patch: Partial<Route> =
      dim === "tag" ? { tag: next } : dim === "cat" ? { cat: next } : dim === "issue" ? { iss: next } : { flag: next };
    nav(patch);
  };

  const resetFilters = () => {
    nav({ tag: [], cat: [], iss: [], flag: [], dex: false, q: "" });
  };

  const activeCount =
    fTags.length + fCats.length + fIssues.length + fFlags.length + (subcat ? 1 : 0) + (dexOnly ? 1 : 0) + (q ? 1 : 0);

  const filterTags: FilterItem[] = tagOptions.map((t) => ({
    key: t,
    label: t,
    count: facetCount("tag", t),
    active: fTags.includes(t),
  }));
  const filterCats: FilterItem[] = catOptions.map((c) => ({
    key: c,
    label: c,
    count: facetCount("cat", c),
    active: fCats.includes(c),
  }));
  const filterFlags: FilterItem[] = flagOptions.map((f) => ({
    key: f,
    label: f,
    count: facetCount("flag", f),
    active: fFlags.includes(f),
  }));
  const filterIssues: FilterItem[] = issueOptions.map((o) => ({
    key: o.id,
    label: issueLabel(o.id),
    count: facetCount("issue", o.id),
    active: fIssues.includes(o.id),
  }));
  const subcatCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    DATA.tools.forEach((t) => { const s = toolSubcat(t); counts[s] = (counts[s] ?? 0) + 1; });
    return counts;
  }, []);

  const articleSourceGroup = (src: string) => {
    const n = Number((issueLabel(src).match(/#(\d+)/) ?? [])[1]);
    if (!Number.isFinite(n)) return issueLabel(src);
    const start = Math.floor(n / 10) * 10;
    return `DEX 周刊 #${start}–#${start + 9}`;
  };

  const articles = useMemo(
    () =>
      DATA.articles
        .filter((a) => srcSel === "全部" || articleSourceGroup(a.src) === srcSel)
        .filter((a) => hit(`${a.title} ${a.by} ${a.point}`))
        .sort((a, b) => Number(isDex(b.src)) - Number(isDex(a.src))),
    [srcSel, q]
  );

  const srcCats = useMemo(
    () => ["全部", ...Array.from(new Set(DATA.articles.map((a) => articleSourceGroup(a.src)).filter(Boolean)))],
    []
  );

  const go = (v: View) => {
    if (v === routeRef.current.view) {
      if (v === "dex" && routeRef.current.archive) {
        nav({ archive: false });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    nav({ view: v, src: "全部", issue: null, tag: [], cat: [], iss: [], flag: [], dex: false, group: "all", subcat: "", archive: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openIssue = (id: string) => {
    if (routeRef.current.issue === id) return;
    window.history.pushState({ dshIssue: 1 }, "", `#issue-${id}`);
    const next: Route = { ...routeRef.current, issue: id };
    routeRef.current = next;
    setRoute(next);
  };

  const closeIssue = () => {
    const st = window.history.state as { dshIssue?: number } | null;
    if (st?.dshIssue) window.history.back();
    else nav({ issue: null }, false);
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* ── 顶栏 ── */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 md:px-8">
          <button onClick={() => go("dex")} className="flex shrink-0 items-center gap-3" aria-label="回到首页">
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-[11px] border border-white/40 bg-[linear-gradient(140deg,#4d6bfe_0%,#5f7cf7_45%,#73a3d2_100%)] text-white shadow-[0_8px_20px_-8px_rgba(77,107,254,.9)]">
              <span className="absolute inset-0 bg-[radial-gradient(80%_60%_at_28%_0%,rgba(255,255,255,.5),transparent_62%)]" />
              <BookMark className="relative size-[21px]" />
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="text-[16px] font-semibold tracking-tight">设计拾遗</span>
              <span className="mt-[3px] text-[16px] font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                design glean
              </span>
            </span>
          </button>

          <nav className="ml-3 hidden items-center gap-1 lg:flex" aria-label="主导航">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                aria-current={view === n.id ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap rounded-lg px-3 py-2 text-[16px] font-medium transition-colors",
                  view === n.id
                    ? "bg-[var(--secondary)] text-[var(--secondary-foreground)]"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--ds-ink)]"
                )}
              >
                {n.label}

              </button>
            ))}
          </nav>

          <button
            onClick={() => setPaletteOpen(true)}
            aria-label="搜索工具、文章、期号（⌘K）"
            className="ml-auto flex h-11 shrink-0 items-center gap-2 rounded-lg border bg-[var(--muted)]/60 px-4 text-left text-[16px] text-[#586174] transition-colors hover:border-[#cfd6e4] hover:bg-white sm:w-full sm:max-w-[260px]"
          >
            <Search className="size-3.5 shrink-0" />
            <span className="hidden truncate sm:inline">搜索工具、文章、期号…</span>
            <span className="ml-auto hidden shrink-0 items-center gap-1 rounded border bg-white px-1 py-1 text-[16px] text-[#a3a9b4] sm:flex">
              <Command className="size-2.5" />K
            </span>
          </button>
        </div>

        {/* 移动端导航 */}
        <div className="flex gap-1 overflow-x-auto border-t px-4 py-2 lg:hidden" aria-label="主导航">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              aria-current={view === n.id ? "page" : undefined}
              className={cn(
                "min-h-11 shrink-0 rounded-lg px-2 py-1 text-[16px] font-medium",
                view === n.id
                  ? "bg-[var(--secondary)] text-[var(--secondary-foreground)]"
                  : "text-[var(--muted-foreground)]"
              )}
            >
              {n.label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        {/* ── DEX 视图 ── */}
        {view === "dex" && !archive && (
          <V3Home latest={latest} onOpenIssue={openIssue} onGo={go} />
        )}

        {view === "dex" && archive && (
          <V3Archive q={q} onOpenIssue={openIssue} />
        )}

        {false && view === "dex" && (
          <>
            <section className="relative mt-6 overflow-hidden rounded-3xl border border-[#dce5f7] shadow-[0_24px_60px_-46px_rgba(77,107,254,.6)]">
              <div className="relative md:h-[360px]">
                {/* 移动端：插画作为顶部横幅；桌面：插画铺满整块 */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[112px] md:inset-0 md:h-full">
                  <img
                    src={banner}
                    alt="设计拾遗 · 深蓝水面的鲸鱼少女插画"
                    className="size-full object-cover object-[72%_28%]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,.1)_46%,rgba(255,255,255,.72)_78%,#fff_100%)] md:hidden" />
                  <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(255,255,255,.93)_0%,rgba(255,255,255,.88)_28%,rgba(255,255,255,.58)_40%,rgba(255,255,255,.16)_50%,rgba(255,255,255,0)_60%)] md:block" />
                </div>

                <div className="relative flex flex-col justify-center px-6 pb-5 pt-[88px] md:h-full md:px-10 md:py-0">
                  <BlurFade delay={0.05}>
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[16px] backdrop-blur">
                      <span className="relative flex size-1.5">
                        <span className="ds-ping absolute inline-flex size-full animate-ping rounded-full bg-[var(--ds-blue)] opacity-70" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-[var(--ds-blue)]" />
                      </span>
                      已更新至 {latest.no} · {latest.date}
                    </div>
                  </BlurFade>

                  <BlurFade delay={0.1}>
                    <h1 className="text-[32px] font-semibold leading-[1.15] tracking-tight md:text-[48px]">
                      把设计圈的碎片
                      <br />
                      <span className="text-gradient-blue">拾成一册</span>
                    </h1>
                  </BlurFade>

                  <BlurFade delay={0.16}>
                    <p className="mt-3 max-w-[460px] text-pretty text-[16px] leading-relaxed text-[var(--muted-foreground)]">
                      以 DEX 周刊为核心，每期拆成工具、文章、案例与 AI 动态；其他周刊作为辅助，按来源保留。
                    </p>
                  </BlurFade>
                </div>
              </div>

              {/* 统计与行动按钮移到插画下方，首屏能露出「最新一期」卡片 */}
              <div className="flex flex-col gap-4 border-t border-[#e8edfa] bg-white/80 px-6 py-4 md:flex-row md:items-center md:justify-between md:px-10">
                <div className="-mx-2 grid grid-cols-3 divide-x divide-[#eef1f8] sm:mx-0 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 sm:divide-x-0">
                  {[
                    { v: dexIssues().length, l: "期 DEX 周刊" },
                    { v: dexCount, l: "个 DEX 工具" },
                    { v: dexArticleCount, l: "篇 DEX 文章" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      className="flex flex-col px-2 sm:flex-row sm:items-baseline sm:gap-2 sm:px-0"
                    >
                      <span className="text-[24px] font-semibold tabular-nums leading-none tracking-tight text-[var(--ds-ink)]">
                        {s.v}
                      </span>
                      <span className="mt-1.5 text-[16px] leading-4 text-[var(--muted-foreground)] sm:mt-0">
                        {s.l}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <ShimmerButton
                    onClick={() => openIssue(latest.id)}
                    className="h-10 px-5 text-[16px] font-medium shadow-[0_8px_24px_-10px_rgba(77,107,254,.9)]"
                    background="var(--ds-blue)"
                    shimmerColor="#dbe3ff"
                  >
                    读最新一期 {latest.no}
                    <ChevronRight className="ml-1 size-3.5" />
                  </ShimmerButton>
                  <Button variant="outline" onClick={() => go("tools")} className="h-10 gap-2">
                    <Layers className="size-3.5" /> 浏览工具索引
                  </Button>
                </div>
              </div>
            </section>

            {/* 最新一期 · 重点 */}
            <section className="mt-12">
              <SectionHead
                eyebrow="Featured"
                title="最新一期，重点看"
                desc="DEX 每期正文较长，这里只留骨架：主线判断 + 本期收录的工具。"
                right={
                  <Button variant="ghost" size="sm" onClick={() => openIssue(latest.id)} className="gap-1">
                    看全文 <ChevronRight className="size-3.5" />
                  </Button>
                }
              />

              <div className="relative overflow-hidden rounded-2xl bg-white">
                <div className="grid gap-8 p-6 md:grid-cols-[1.35fr_1fr] md:p-8">
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-[16px] text-[var(--muted-foreground)]">
                      <Pill tone="dex">{latest.no}</Pill>
                      <CalendarDays className="size-3.5" /> {latest.date}
                    </div>
                    <h3 className="text-[24px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--ds-ink)]">{latest.title}</h3>
                    <p className="mt-3 text-[16px] leading-[1.85] text-[var(--ds-body)]">{latest.lead}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {latest.points.map((p) => (
                        <Pill key={p}>{p}</Pill>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center gap-2">
                      <Button size="sm" onClick={() => openIssue(latest.id)} className="gap-1">
                        展开本期 <ArrowUpRight className="size-3.5" />
                      </Button>
                      <a
                        href={`../${latest.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`打开 ${latest.no} 原始邮件（新窗口）`}
                        className="text-[16px] text-[var(--muted-foreground)] underline-offset-4 hover:text-[var(--ds-blue)] hover:underline"
                      >
                        原始邮件
                      </a>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[var(--ds-paper)] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[16px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                        本期工具
                      </span>
                      <span className="text-[16px] text-[var(--muted-foreground)]">{toolsFor(latest.id).length} 个</span>
                    </div>
                    <ul className="space-y-2.5">
                      {toolsFor(latest.id)
                        .slice(0, 5)
                        .map((t) => (
                          <li key={t.name} className="flex items-start gap-2">
                            <span
                              className="mt-2 size-1.5 shrink-0 rounded-full"
                              style={{ background: catStyle(t.cat).dot }}
                            />
                            <div className="min-w-0">
                              {t.url ? (
                                <a
                                  href={t.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`打开 ${t.name}（新窗口）`}
                                  className="inline-flex items-center gap-1 truncate text-[16px] font-semibold underline-offset-4 hover:text-[var(--ds-blue)] hover:underline"
                                >
                                  {t.name}
                                  <ArrowUpRight className="size-3 shrink-0 opacity-50" />
                                </a>
                              ) : (
                                <p className="truncate text-[16px] font-semibold">{t.name}</p>
                              )}
                              <p className="line-clamp-2 pr-5 text-[16px] leading-snug text-[var(--muted-foreground)]">
                                {t.use}
                              </p>
                            </div>
                          </li>
                        ))}
                    </ul>
                    <button
                      onClick={() => {
                        nav({ dex: true, src: "全部", view: "tools", tag: [], cat: [], iss: [], flag: [], q: "" });
                      }}
                      className="mt-3 text-[16px] font-medium text-[var(--ds-blue)] hover:underline"
                    >
                      查看全部工具 →
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* DEX 往期 */}
            <section className="mt-12">
              <SectionHead eyebrow="Archive" title="DEX 往期" desc="按时间倒序。点卡片进入本期详情。" />
              <div className="grid gap-4 md:grid-cols-2">
                {(showAllArchive || q ? restDex : restDex.slice(0, 6))
                  .filter((i) => hit(`${i.title} ${i.lead} ${i.points.join(" ")}`))
                  .map((i, idx) => (
                    <BlurFade key={i.id} delay={idx * 0.05} inView>
                      <div className="h-full">
                        <MagicCard
                          className="card-hover h-full rounded-2xl bg-[var(--ds-paper)]"
                          gradientColor="#e8edff"
                          gradientOpacity={0.9}
                          gradientSize={260}
                        >
                          <button
                            onClick={() => openIssue(i.id)}
                            aria-label={`查看 ${i.no}：${i.title}`}
                            className="block w-full p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ds-blue)]/45"
                          >
                            <div className="mb-2 flex items-center gap-2 text-[16px] text-[var(--muted-foreground)]">
                              <Pill tone="dex">{i.no}</Pill>
                              <span>{i.date}</span>
                              <span className="ml-auto">{toolsFor(i.id).length} 个工具</span>
                            </div>
                            <h3 className="text-[18px] font-semibold leading-[1.4] tracking-[-0.005em] text-[var(--ds-ink)]">{i.title}</h3>
                            <p className="mt-2 line-clamp-3 text-[16px] leading-relaxed text-[var(--muted-foreground)]">
                              {i.lead}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {i.points.map((p) => (
                                <Pill key={p}>{p}</Pill>
                              ))}
                            </div>
                          </button>
                        </MagicCard>
                      </div>
                    </BlurFade>
                  ))}
              </div>
              {!q && restDex.length > 6 && (
                <button onClick={() => setShowAllArchive((v) => !v)} className="mt-4 text-[16px] font-medium text-[var(--ds-blue)] hover:underline">
                  {showAllArchive ? "收起往期" : `展开其余 ${restDex.length - 6} 期`}
                </button>
              )}
              {!restDex.some((i) => hit(`${i.title} ${i.lead}`)) && (
                <p className="py-8 text-center text-[16px] text-[var(--muted-foreground)]">没有匹配的往期。</p>
              )}
            </section>

            {/* 工具跑马灯 */}
            <section className="mt-12 overflow-hidden rounded-2xl bg-[var(--ds-paper)] py-5">
              <p className="mb-3 px-6 text-[16px] font-semibold uppercase tracking-[0.12em] text-[var(--ds-faint-strong)]">
                DEX 收录的部分工具
              </p>
              {reduceMotion ? (
                <div className="px-6">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {dexTools()
                      .slice(0, allChips ? dexTools().length : 12)
                      .map((t) => (
                        <ToolChip
                          key={t.name}
                          t={t}
                          onPick={(x) => nav({ view: "tools", dex: true, q: x.name, src: "全部" })}
                        />
                      ))}
                  </div>
                  {dexTools().length > 12 && (
                    <button
                      onClick={() => setAllChips((v) => !v)}
                      aria-expanded={allChips}
                      className="mt-3 inline-flex min-h-12 items-center rounded px-1 text-[16px] font-medium text-[var(--ds-blue)] underline-offset-4 hover:underline"
                    >
                      {allChips ? "收起" : `展开全部 ${dexTools().length} 个工具`}
                    </button>
                  )}
                </div>
              ) : (
                <Marquee pauseOnHover className="[--duration:45s] [--gap:0.6rem]">
                  {dexTools().map((t) => (
                    <ToolChip
                      key={t.name}
                      t={t}
                      onPick={(x) => nav({ view: "tools", dex: true, q: x.name, src: "全部" })}
                    />
                  ))}
                </Marquee>
              )}
            </section>
          </>
        )}

        {/* ── 其他周刊 ── */}
        {view === "others" && <V3Others q={q} onOpenIssue={openIssue} />}
        {false && view === "others" && (
          <section className="pt-8">
            <SectionHead
              eyebrow="Secondary"
              title="其他设计周刊 · 简要"
              desc="DEX 之外的订阅只做核心提取：一个标题、一段判断，原文链接保留。"
            />
            <div className="space-y-12">
              {Array.from(new Set(others.map((i) => i.newsletter))).map((name) => {
                const list = others.filter((i) => i.newsletter === name && hit(`${i.title} ${i.lead}`));
                if (!list.length) return null;
                return (
                  <div key={name}>
                    <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="text-[16px] font-semibold tracking-[-0.005em] text-[var(--ds-ink)]">{name}</h3>
                      <span className="text-[16px] text-[var(--muted-foreground)]">{list.length} 期</span>
                      <span className="hidden text-[16px] text-[var(--muted-foreground)] sm:block">
                        · {NEWSLETTER_NOTE[name]}
                      </span>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      {(expandedOther[name] || q ? list : list.slice(0, 1)).map((i) => (
                        <button
                          key={i.id}
                          onClick={() => openIssue(i.id)}
                          aria-label={`查看 ${i.newsletter} ${i.no}：${i.title}`}
                          className="card-hover rounded-xl bg-[var(--ds-paper)] p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-blue)]/45"
                        >
                          <div className="mb-2 flex items-center gap-2 text-[16px] text-[var(--muted-foreground)]">
                            {i.no !== i.date.slice(5) && <Pill>{i.no}</Pill>}
                            <span>{i.date}</span>
                          </div>
                          <h4 className="text-[16px] font-semibold leading-snug">{i.title}</h4>
                          <p className="mt-2 line-clamp-2 text-[16px] leading-relaxed text-[var(--muted-foreground)]">
                            {i.lead}
                          </p>
                        </button>
                      ))}
                    </div>
                    {!q && list.length > 1 && (
                      <button onClick={() => setExpandedOther((v) => ({ ...v, [name]: !v[name] }))} className="mt-3 text-[16px] font-medium text-[var(--ds-blue)] hover:underline">
                        {expandedOther[name] ? "收起其余期数" : `展开其余 ${list.length - 1} 期`}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ── 工具索引 ── */}
        {view === "tools" && (
          <section className="pt-8">
            <SectionHead
              eyebrow="Index"
              title="工具索引"
              desc={
                <>
                  <span className="hidden lg:inline">左侧按用途能力、类别、期号、状态叠加筛选。</span>
                  <span className="lg:hidden">点「筛选」按用途、类别、期号叠加筛选。</span>
                </>
              }
              right={
                <button
                  onClick={() => nav({ dex: !dexOnly })}
                  aria-pressed={dexOnly}
                  className={cn(
                    "hidden items-center gap-2 rounded-lg border px-3 py-2 text-[16px] font-medium transition-colors lg:flex",
                    dexOnly
                      ? "border-[var(--ds-blue)]/30 bg-[var(--secondary)] text-[var(--secondary-foreground)]"
                      : "bg-white text-[var(--muted-foreground)] hover:text-[var(--ds-ink)]"
                  )}
                >
                  <Sparkles className="size-3.5" /> 只看 DEX
                </button>
              }
            />

            <div className="mb-4 -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="工具大类别">
              {GROUPS.map((g) => (
                <button
                  key={g.id}
                  role="tab"
                  aria-selected={group === g.id}
                  onClick={() => nav({ group: g.id, subcat: "", tag: [], cat: [] })}
                  className={cn(
                    "shrink-0 rounded-lg px-3.5 py-2 text-[16px] font-medium transition-colors",
                    group === g.id ? "bg-[var(--ds-blue)] text-white" : "bg-white text-[var(--muted-foreground)] hover:text-[var(--ds-ink)]"
                  )}
                >{g.label}</button>
              ))}
            </div>

            <div className="mb-3 flex items-center gap-2 lg:hidden">
              <button
                onClick={() => nav({ dex: !dexOnly })}
                aria-pressed={dexOnly}
                className={cn(
                  "flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border px-3 text-[16px] font-medium transition-colors",
                  dexOnly
                    ? "border-[var(--ds-blue)]/30 bg-[var(--secondary)] text-[var(--secondary-foreground)]"
                    : "bg-white text-[var(--muted-foreground)]"
                )}
              >
                <Sparkles className="size-3.5" /> 只看 DEX
              </button>
              <button
                onClick={() => setRailOpen(true)}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border bg-white px-3 text-[16px] font-medium text-[#5c6470]"
              >
                <SlidersHorizontal className="size-3.5" />
                筛选
                {activeCount > 0 && (
                  <span className="rounded-full bg-[var(--ds-blue)] px-1.5 text-[16px] font-semibold text-white">
                    {activeCount}
                  </span>
                )}
              </button>
            </div>

            <div className="lg:grid lg:grid-cols-[208px_minmax(0,1fr)] lg:gap-8">
              <aside className="hidden self-stretch lg:block" aria-label="筛选条件">
                <div className="lg:sticky lg:top-[84px]">
                <div className="space-y-[18px] rounded-2xl border bg-white p-3.5 lg:max-h-[calc(100dvh-108px)] lg:overflow-y-auto lg:overscroll-contain">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[16px] font-semibold uppercase tracking-[0.12em] text-[var(--ds-faint-strong)]">
                      筛选
                    </span>
                    <button
                      onClick={resetFilters}
                      className={cn(
                        "-mr-1 h-12 min-w-12 rounded px-2 text-[16px] underline-offset-2 hover:underline",
                        activeCount ? "text-[var(--ds-blue)]" : "pointer-events-none text-[#c2c8d2]"
                      )}
                    >
                      清空
                    </button>
                  </div>
                  <FilterGroups
                    tags={filterTags}
                    cats={filterCats}
                    flags={filterFlags}
                    issues={filterIssues}
                    onToggle={toggleDim}
                    group={group}
                    subcat={subcat}
                    subcatCounts={subcatCounts}
                  />
                </div>
                </div>
              </aside>

              <div>
                {activeCount > 0 && (
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    {(
                      [
                        ["tag", fTags],
                        ["cat", fCats],
                        ["flag", fFlags],
                        ["issue", fIssues],
                      ] as const
                    ).map(([dim, vals]) =>
                      vals.map((v) => (
                        <button
                          key={`${dim}-${v}`}
                          onClick={() => toggleDim(dim, v)}
                          aria-label={`移除筛选：${dim === "issue" ? issueLabel(v) : v}`}
                          className="inline-flex min-h-12 items-center gap-1 rounded-2xl border border-[#d7e0f5] bg-[#eef2ff] px-4 py-2 text-[16px] text-[#3c52c9] hover:border-[#b9c8ef]"
                        >
                          {dim === "issue" ? issueLabel(v) : v}
                          <X className="size-3" />
                        </button>
                      ))
                    )}
                    {subcat && (
                      <button
                        onClick={() => nav({ subcat: "" })}
                        aria-label={`移除子类浏览范围：${subcat}`}
                        className="inline-flex min-h-12 items-center gap-1 rounded-2xl border border-[#d7e0f5] bg-[#eef2ff] px-4 py-2 text-[16px] text-[#3c52c9] hover:border-[#b9c8ef]"
                      >
                        子类：{subcat}
                        <X className="size-3" />
                      </button>
                    )}
                    {dexOnly && (
                      <button
                        onClick={() => nav({ dex: false })}
                        aria-label="移除筛选：只看 DEX"
                        className="inline-flex min-h-12 items-center gap-1 rounded-2xl border border-[#d7e0f5] bg-[#eef2ff] px-4 py-2 text-[16px] text-[#3c52c9] hover:border-[#b9c8ef]"
                      >
                        只看 DEX
                        <X className="size-3" />
                      </button>
                    )}
                    {q && (
                      <button
                        onClick={() => nav({ q: "" })}
                        aria-label={`移除关键词 ${q}`}
                        className="inline-flex min-h-12 items-center gap-1 rounded-2xl border border-[#d7e0f5] bg-[#eef2ff] px-4 py-2 text-[16px] text-[#3c52c9] hover:border-[#b9c8ef]"
                      >
                        关键词「{q}」
                        <X className="size-3" />
                      </button>
                    )}
                  </div>
                )}

                <p className="mb-4 text-[16px] text-[var(--muted-foreground)]">
                  {tools.length === (dexOnly ? dexCount : DATA.tools.length) ? (
                    <>
                      共{" "}
                      <span className="font-medium text-[var(--ds-ink)]">
                        {dexOnly ? dexCount : DATA.tools.length}
                      </span>{" "}
                      个{dexOnly ? "（仅 DEX 来源）" : ""}
                    </>
                  ) : (
                    <>
                      <span className="font-medium text-[var(--ds-ink)]">{tools.length}</span> /{" "}
                      {dexOnly ? dexCount : DATA.tools.length} 个
                      {dexOnly ? "（仅 DEX 来源）" : ""}
                    </>
                  )}
                </p>

                {tools.length ? (
                  <div className="v3-tool-list">
                    {tools.map((t, i) => (
                      <BlurFade key={`${t.name}-${t.src}-${i}`} className="h-full" delay={Math.min(i, 8) * 0.02} inView>
                        <ToolCard t={t} />
                      </BlurFade>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[var(--ds-paper)] py-16 text-center">
                    <p className="text-[16px] text-[var(--muted-foreground)]">没有同时满足这些条件的工具。</p>
                    <button onClick={resetFilters} className="mt-2 text-[16px] text-[var(--ds-blue)] hover:underline">
                      清空筛选
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ── 文章观点 ── */}
        {view === "articles" && <V3Articles q={q} source={srcSel} onSource={(source) => nav({ src: source })} />}
        {false && view === "articles" && (
          <section className="pt-8">
            <SectionHead
              eyebrow="Reading"
              title="文章与观点"
              desc={`共 ${DATA.articles.length} 篇，其中 DEX 来源 ${dexArticleCount} 篇。DEX 排在前面，其余按周刊可筛。`}
            />
            {q && (
              <button
                onClick={() => nav({ q: "" })}
                aria-label={`移除关键词 ${q}`}
                className="mb-3 inline-flex min-h-12 items-center gap-1 rounded-2xl border border-[#d7e0f5] bg-[#eef2ff] px-4 py-2 text-[16px] text-[#3c52c9] hover:border-[#b9c8ef]"
              >
                关键词「{q}」
                <X className="size-3" />
              </button>
            )}
            <div className="mb-5 flex flex-wrap gap-2">
              {srcCats.map((c) => (
                <button
                  key={c}
                  onClick={() => nav({ src: c })}
                  aria-pressed={srcSel === c}
                  className={cn(
                    "rounded-2xl border px-4 py-2 text-[16px] transition-colors",
                    srcSel === c
                      ? "border-[var(--ds-ink)] bg-[var(--ds-ink)] text-white"
                      : "bg-white text-[#5c6470] hover:border-[#cfd6e4]"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="grid auto-rows-fr gap-3 md:grid-cols-2">
              {articles.map((a, i) => (
                <BlurFade key={`${a.title}-${i}`} className="h-full" delay={Math.min(i, 8) * 0.02} inView>
                  <ArticleCard a={a} />
                </BlurFade>
              ))}
            </div>
            {!articles.length && (
              <p className="py-16 text-center text-[16px] text-[var(--muted-foreground)]">没有匹配的文章。</p>
            )}
          </section>
        )}

        {/* ── 月报 ── */}
        {view === "monthly" && <V3Monthly q={q} />}
        {false && view === "monthly" && (
          <section className="pt-8">
            <SectionHead
              eyebrow="Monthly"
              title="月度简要报告"
              desc="按月把四期 DEX 的主线合并成一段判断，外加三条要点。"
            />
            <div className="space-y-4">
              {DATA.monthly
                .slice()
                .sort((a, b) => b.month.localeCompare(a.month))
                .filter((m) => hit(`${m.title} ${m.summary} ${m.highlights.join(" ")}`))
                .filter((_, idx) => showAllMonthly || q || idx === 0)
                .map((m, idx) => {
                  const [y, mo] = m.month.split("-");
                  const inner = (
                    <>
                      <div className="mb-2 flex items-center gap-2 text-[16px] text-[var(--muted-foreground)]">
                        <BookOpen className="size-3.5" />
                        {y} 年 {Number(mo)} 月
                      </div>
                      <h3 className="text-[18px] font-semibold leading-[1.4] tracking-[-0.005em] text-[var(--ds-ink)]">{m.title}</h3>
                      <p className="mt-3 text-[16px] leading-[1.85] text-[var(--ds-body)]">{m.summary}</p>
                      <ul className="mt-4 space-y-2">
                        {m.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-[16px] text-[#5c6470]">
                            <span className="mt-[7px] size-1 shrink-0 rounded-full bg-[var(--ds-blue)]" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </>
                  );
                  return (
                    <BlurFade key={m.month} delay={idx * 0.06} inView>
                      {idx === 0 ? (
                        <div className="relative overflow-hidden rounded-2xl border bg-white p-6 md:p-7">
                          {inner}
                        </div>
                      ) : (
                        <div className="rounded-2xl bg-[var(--ds-paper)]">
                          <div className="rounded-2xl bg-[var(--ds-paper)] p-6 md:p-7">{inner}</div>
                        </div>
                      )}
                    </BlurFade>
                  );
                })}
            </div>
            {!q && DATA.monthly.length > 1 && (
              <button onClick={() => setShowAllMonthly((v) => !v)} className="mt-3 text-[16px] font-medium text-[var(--ds-blue)] hover:underline">
                {showAllMonthly ? "收起旧月报" : `展开其余 ${DATA.monthly.length - 1} 个月报`}
              </button>
            )}
          </section>
        )}

        {/* ── 页脚 ── */}
        <footer className="mt-16 border-t pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[16px] text-[var(--muted-foreground)]">
            <p>
              本站共 {DATA.issues.length} 期 · {DATA.tools.length} 个工具 · {DATA.articles.length} 篇文章 · 覆盖{" "}
              {DATA.range} · 更新于 {DATA.updated}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {[
                ["DEX 归档", "https://weekly.dex.group/"],
                ["DEX Telegram", "https://t.me/dexweekly"],
                ["AIGC Weekly", "https://quaily.com/op7418"],
                ["Design Lobster", "https://designlobster.substack.com/"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`打开 ${label}（新窗口）`}
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-[var(--ds-blue)] hover:underline"
                >
                  {label}
                  <ArrowUpRight className="size-3" />
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>

      {/* ── 移动端筛选抽屉 ── */}
      <AnimatePresence>
        {railOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              aria-label="关闭筛选"
              onClick={() => setRailOpen(false)}
              style={{
                background: "rgba(15,23,42,0.32)",
                backdropFilter: "blur(2px)",
                WebkitBackdropFilter: "blur(2px)",
              }}
              className="absolute inset-0 size-full"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="筛选工具"
              initial={reduceMotion ? { y: 0 } : { y: "100%" }}
              animate={{ y: 0 }}
              exit={reduceMotion ? { y: 0 } : { y: "100%" }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
              className="absolute inset-x-0 bottom-0 flex max-h-[80vh] flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_-20px_50px_-20px_rgba(15,23,42,.35)]"
            >
              <div className="flex shrink-0 items-center justify-between border-b px-4 py-2">
                <span className="text-[16px] font-semibold">
                  筛选
                  {activeCount > 0 && (
                    <span className="ml-2 rounded-full bg-[var(--ds-blue)] px-1.5 text-[16px] font-semibold text-white">
                      {activeCount}
                    </span>
                  )}
                </span>
                <button
                  onClick={resetFilters}
                  className={cn(
                    "h-11 rounded px-2 text-[16px]",
                    activeCount ? "text-[var(--ds-blue)]" : "pointer-events-none text-[#c2c8d2]"
                  )}
                >
                  清空
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-4 py-4">
                <FilterGroups
                  tags={filterTags}
                  cats={filterCats}
                  flags={filterFlags}
                  issues={filterIssues}
                  onToggle={toggleDim}
                  group={group}
                  subcat={subcat}
                  subcatCounts={subcatCounts}
                />
              </div>
              <div className="shrink-0 border-t bg-white px-4 py-3">
                <button
                  onClick={() => setRailOpen(false)}
                  className="h-12 w-full rounded-xl bg-[#3654da] text-[16px] font-medium text-white transition-colors hover:bg-[#2947c7]"
                >
                  查看 {tools.length} 个结果
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 详情弹层 ── */}
      <AnimatePresence>{openId && <IssueSheet id={openId} onClose={closeIssue} />}</AnimatePresence>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onPickIssue={(id) => {
          setPaletteOpen(false);
          openIssue(id);
        }}
        onShowAllTools={(kw) => {
          setPaletteOpen(false);
          nav({ q: kw, src: "全部", view: "tools", group: "all", subcat: "", tag: [], cat: [], iss: [], flag: [], dex: false });
        }}
      />
    </div>
  );
}

function IssueSheet({ id, onClose }: { id: string; onClose: () => void }) {
  const issue = issueById(id)!;
  const publicUrl = issue.newsletter === "DEX 周刊" ? "https://quaily.com/dingyi/p/" + issue.no.replace(/^#/, "") : "";
  const tools = toolsFor(id);
  const arts = articlesFor(id);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `issue-title-${id}`;

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const box = dialogRef.current;
      if (!box) return;
      const items = Array.from(
        box.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#0f172a]/25 p-4 backdrop-blur-sm md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        initial={{ opacity: 0, y: 16, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.99 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="v3-issue-sheet relative w-full max-w-3xl bg-white p-6 shadow-[0_30px_80px_-30px_rgba(15,23,42,.45)] outline-none md:p-8"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="关闭详情"
          className="absolute right-3 top-3 grid size-11 place-items-center rounded-lg text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--ds-ink)] focus-visible:ring-2 focus-visible:ring-[var(--ds-blue)]/45 focus-visible:outline-none"
        >
          <X className="size-[18px]" />
        </button>

        <div className="v3-issue-meta mb-2 flex items-center gap-2 text-[16px] text-[var(--muted-foreground)]">
          <Pill tone={issue.newsletter === "DEX 周刊" ? "dex" : "default"}>
            {issue.newsletter} {issue.no}
          </Pill>
          <CalendarDays className="size-3.5" /> {issue.date}
        </div>
        <h2 id={titleId} className="pr-12 text-[24px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--ds-ink)]">
          {issue.title}
        </h2>
        <p className="v3-issue-lead mt-3 text-[16px] leading-[1.85] text-[var(--ds-body)]">{issue.lead}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {issue.points.map((p) => (
            <Pill key={p}>{p}</Pill>
          ))}
        </div>

        {tools.length > 0 && (
          <>
            <details open={tools.length <= 5} className="mt-8 group">
            <summary className="mb-3 flex cursor-pointer list-none items-center justify-between text-[16px] font-semibold uppercase tracking-[0.12em] text-[#586174]">
              <span>本期工具 · {tools.length}</span><ChevronDown className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <div className="space-y-4">
              {Array.from(new Set(tools.map((t) => t.cat))).map((cat) => {
                const st = catStyle(cat);
                const list = tools.filter((t) => t.cat === cat);
                return (
                  <div key={cat}>
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className="rounded-md px-2 py-[3px] text-[16px] font-medium"
                        style={{ background: st.bg, color: st.fg }}
                      >
                        {cat}
                      </span>
                      <span className="text-[16px] text-[var(--muted-foreground)]">{list.length} 个</span>
                      <span className="h-px flex-1 bg-[var(--border)]" />
                    </div>
                    <div className="space-y-2">
                      {list.map((t) => {
                        const inner = (
                          <>
                            <div className="flex items-start gap-2">
                              <span className="min-w-0 flex-1 text-[16px] font-semibold">{t.name}</span>
                              {t.url ? (
                                <ArrowUpRight className="mt-[3px] size-3.5 shrink-0 text-[#c3c9d4] transition-all duration-200 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-[var(--ds-blue)]" />
                              ) : (
                                <span className="mt-[2px] shrink-0 text-[16px] leading-4 text-[var(--ds-faint-strong)]">暂无链接</span>
                              )}
                            </div>
                            <p className="mt-1 pr-6 text-[16px] leading-relaxed text-[var(--muted-foreground)]">{t.use}</p>
                          </>
                        );
                        const cls =
                          "group/row block rounded-lg border-l-2 bg-[var(--ds-paper)] px-3 py-2 transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ds-blue)]/45 focus-visible:outline-none";
                        return t.url ? (
                          <a
                            key={t.name}
                            href={t.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`打开 ${t.name}（新窗口）`}
                            style={{ borderLeftColor: st.dot }}
                            className={cn(cls, "v3-issue-resource hover:bg-[#eef2ff]")}
                          >
                            {inner}
                          </a>
                        ) : (
                          <div
                            key={t.name}
                            aria-description="该工具暂无外链"
                            style={{ borderLeftColor: st.dot }}
                            className={cn(cls, "v3-issue-resource cursor-default")}
                          >
                            {inner}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            </details>
          </>
        )}

        {arts.length > 0 && (
          <>
            <details open={arts.length <= 3} className="mt-8 group">
            <summary className="mb-3 flex cursor-pointer list-none items-center justify-between text-[16px] font-semibold uppercase tracking-[0.12em] text-[#586174]">
              <span>本期文章 · {arts.length}</span><ChevronDown className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <div className="space-y-2">
              {arts.map((a) => {
                const inner = (
                  <>
                    <div className="flex items-start gap-2">
                      <span className="min-w-0 flex-1 text-[16px] font-semibold">{a.title}</span>
                      {a.url ? (
                        <ArrowUpRight className="mt-[3px] size-3.5 shrink-0 text-[#c3c9d4] transition-all duration-200 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-[var(--ds-blue)]" />
                      ) : (
                        <span className="mt-[2px] shrink-0 text-[16px] leading-4 text-[var(--ds-faint-strong)]">暂无链接</span>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {a.by && <span className="text-[16px] text-[var(--muted-foreground)]">{a.by}</span>}
                      <p className="pr-6 text-[16px] leading-relaxed text-[var(--muted-foreground)]">{a.point}</p>
                    </div>
                  </>
                );
                const cls =
                  "group/row block rounded-lg bg-[var(--ds-paper)] px-3 py-2 transition-colors focus-visible:ring-2 focus-visible:ring-[var(--ds-blue)]/45 focus-visible:outline-none";
                return a.url ? (
                  <a
                    key={a.title}
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`打开《${a.title}》（新窗口）`}
                    className={cn(cls, "v3-issue-resource hover:bg-[#eef2ff]")}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={a.title} aria-description="该文章暂无外链" className={cn(cls, "v3-issue-resource cursor-default")}>
                    {inner}
                  </div>
                );
              })}
            </div>
            </details>
          </>
        )}

        <div className="v3-issue-source mt-8 flex items-center justify-between gap-3 border-t pt-4">
          {publicUrl ? (
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"打开 " + issue.no + " 公开原文（新窗口）"}
              className="text-[16px] font-medium text-[var(--ds-blue)] hover:underline"
            >
              打开公开原文 →
            </a>
          ) : (
            <span className="text-[16px] text-[var(--muted-foreground)]">原始邮件仅保存在本地工作区，未上传到公开站点</span>
          )}
          <span className="truncate text-[16px] text-[var(--muted-foreground)]">{publicUrl ? "Quaily · DEX 周刊" : "暂无公开原文地址"}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
