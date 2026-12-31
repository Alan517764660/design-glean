import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUp, CornerDownLeft, FileText, Layers, Search, Sparkles, X } from "lucide-react";
import { DATA, isDex, issueLabel } from "@/data";
import type { Article, Issue, Tool } from "@/data";
import { cn } from "@/lib/utils";

type Item =
  | { kind: "tool"; tool: Tool }
  | { kind: "article"; article: Article }
  | { kind: "issue"; issue: Issue }
  | { kind: "all-tools"; n: number };

const Q_LIMIT = 7;

function score(hay: string, q: string) {
  const h = hay.toLowerCase();
  const i = h.indexOf(q);
  if (i < 0) return 0;
  if (i === 0) return 3;
  return /[\s\-/·、，,.(（]/.test(h[i - 1]) ? 2 : 1;
}

/** 高亮命中片段；未命中原样返回。 */
function Mark({ text, q }: { text: string; q: string }) {
  if (!q.trim()) return <>{text}</>;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-[3px] bg-[#e6ecff] px-[1px] text-[var(--ds-ink)]">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

function search(q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return { tools: [] as { tool: Tool; sc: number }[], articles: [] as { article: Article; sc: number }[], issues: [] as { issue: Issue; sc: number }[] };

  const tools = DATA.tools
    .map((tool) => ({ tool, sc: Math.max(score(tool.name, s) * 2, score(tool.use ?? "", s), score(tool.cat, s) * 0.6, score(issueLabel(tool.src), s) * 0.5) }))
    .filter((x) => x.sc > 0)
    .sort((a, b) => b.sc - a.sc || a.tool.name.localeCompare(b.tool.name));

  const articles = DATA.articles
    .map((article) => ({ article, sc: Math.max(score(article.title, s) * 2, score(article.point ?? "", s), score(article.by ?? "", s) * 0.8, score(issueLabel(article.src), s) * 0.5) }))
    .filter((x) => x.sc > 0)
    .sort((a, b) => b.sc - a.sc);

  const issues = DATA.issues
    .map((issue) => ({ issue, sc: Math.max(score(issue.title, s) * 2, score(issue.lead ?? "", s), score(`#${issue.no} ${issue.date}`, s), score(issueLabel(issue.id), s) * 0.6) }))
    .filter((x) => x.sc > 0)
    .sort((a, b) => b.sc - a.sc);

  return { tools, articles, issues };
}

export default function CommandPalette({
  open,
  onClose,
  onPickIssue,
  onShowAllTools,
  initial,
}: {
  open: boolean;
  onClose: () => void;
  onPickIssue: (id: string) => void;
  onShowAllTools: (q: string) => void;
  initial?: string;
}) {
  const [q, setQ] = useState(initial ?? "");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setQ(initial ?? "");
    setActive(0);
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
    };
  }, [open, initial]);

  const res = useMemo(() => search(q), [q]);

  const items = useMemo<Item[]>(() => {
    const out: Item[] = [];
    res.tools.slice(0, Q_LIMIT).forEach((x) => out.push({ kind: "tool", tool: x.tool }));
    if (res.tools.length > Q_LIMIT) out.push({ kind: "all-tools", n: res.tools.length });
    res.issues.slice(0, Q_LIMIT).forEach((x) => out.push({ kind: "issue", issue: x.issue }));
    res.articles.slice(0, Q_LIMIT).forEach((x) => out.push({ kind: "article", article: x.article }));
    return out;
  }, [res]);

  useEffect(() => {
    if (active > items.length - 1) setActive(0);
  }, [items.length, active]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`);
    el?.scrollIntoView?.({ block: "nearest" });
  }, [active, open]);

  const run = (it: Item) => {
    if (it.kind === "tool") {
      if (it.tool.url) window.open(it.tool.url, "_blank", "noopener,noreferrer");
      else onShowAllTools(q.trim());
      onClose();
    } else if (it.kind === "article") {
      if (it.article.url) window.open(it.article.url, "_blank", "noopener,noreferrer");
      onClose();
    } else if (it.kind === "issue") {
      onPickIssue(it.issue.id);
      onClose();
    } else if (it.kind === "all-tools") {
      onShowAllTools(q.trim());
      onClose();
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => (items.length ? (i + 1) % items.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
      } else if (e.key === "Enter") {
        const it = items[active];
        if (it) {
          e.preventDefault();
          run(it);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items, active, q]);

  if (!open) return null;

  const has = items.length > 0;
  const empty = q.trim() && !has;

  let idx = -1;
  const next = () => ++idx;

  const rowCls = (i: number) =>
    cn(
      "flex w-full flex-wrap items-start gap-3 rounded-lg px-2.5 py-2 text-left transition-colors sm:flex-nowrap",
      i === active ? "bg-[var(--muted)]" : "hover:bg-[var(--muted)]/70"
    );

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[10vh]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.16 }}
        className="absolute inset-0 bg-[#0b1220]/40 backdrop-blur-[3px]"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, y: -8, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[620px] overflow-hidden rounded-2xl border border-[#dde3ee] bg-white shadow-[0_40px_90px_-40px_rgba(15,23,42,.5)]"
      >
        <div className="flex items-center gap-3 border-b px-4">
          <Search className="size-4 shrink-0 text-[var(--muted-foreground)]" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            placeholder="搜索工具、文章或期号…"
            className="h-12 flex-1 bg-transparent text-[15px] outline-none placeholder:text-[#586174]"
          />
          {q && (
            <button onClick={() => setQ("")} className="rounded p-0.5 text-[var(--muted-foreground)] hover:text-[var(--ds-ink)]" aria-label="清空">
              <X className="size-4" />
            </button>
          )}
          <button onClick={onClose} className="rounded border px-1.5 py-1 text-[11px] text-[#586174] hover:text-[var(--ds-ink)]">
            esc
          </button>
        </div>

        <div ref={listRef} className="max-h-[min(58vh,460px)] overflow-y-auto p-2">
          {!q.trim() && (
            <div className="px-2.5 py-6 text-center text-[13px] text-[var(--muted-foreground)]">
              支持搜<strong className="font-medium text-[var(--ds-ink)]">工具名</strong>、
              <strong className="font-medium text-[var(--ds-ink)]">用途</strong>（比如「抠图」「渐变」）、
              <strong className="font-medium text-[var(--ds-ink)]">文章标题</strong>和期号。
            </div>
          )}

          {q.trim() && !empty && (
            <>
              {res.tools.length > 0 && <GroupHead label={`工具 · ${res.tools.length}`} />}
              {res.tools.slice(0, Q_LIMIT).map(({ tool }) => {
                const i = next();
                return (
                  <button key={`t-${tool.name}`} data-idx={i} onMouseMove={() => setActive(i)} onClick={() => run({ kind: "tool", tool })} className={rowCls(i)}>
                    <Sparkles className="mt-[3px] size-3.5 shrink-0 text-[#b9c2d2]" />
                    <span className="min-w-0 w-full flex-1 sm:w-auto">
                      <span className="block truncate text-[14px] font-medium">
                        <Mark text={tool.name} q={q.trim()} />
                      </span>
                      <span className="mt-1 block truncate text-[12px] text-[var(--muted-foreground)]">
                        <Mark text={tool.use ?? ""} q={q.trim()} />
                      </span>
                    </span>
                    <span className="mt-1 flex w-full flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
                      <span className="rounded-md bg-[var(--muted)] px-1.5 py-1 text-[11px] text-[#69717f]">{tool.cat}</span>
                      <span className={cn("rounded-md px-1.5 py-1 text-[11px]", isDex(tool.src) ? "bg-[#eef2ff] text-[#3c52c9]" : "bg-[#f4f5f7] text-[#7b8290]")}>
                        {issueLabel(tool.src)}
                      </span>
                      {!tool.url && <span className="rounded-md border border-dashed px-1.5 py-1 text-[11px] text-[#9aa1ad]">无链接</span>}
                    </span>
                  </button>
                );
              })}

              {res.tools.length > Q_LIMIT && (
                <button
                  data-idx={next()}
                  onMouseMove={() => setActive(idx)}
                  onClick={() => run({ kind: "all-tools", n: res.tools.length })}
                  className={cn(rowCls(idx), "text-[13px] text-[var(--ds-blue)]")}
                >
                  <Layers className="mt-[3px] size-3.5 shrink-0" />
                  在工具索引里看全部 {res.tools.length} 个结果
                </button>
              )}

              {res.issues.length > 0 && <GroupHead label={`期数 · ${res.issues.length}`} />}
              {res.issues.slice(0, Q_LIMIT).map(({ issue }) => {
                const i = next();
                return (
                  <button key={`i-${issue.id}`} data-idx={i} onMouseMove={() => setActive(i)} onClick={() => run({ kind: "issue", issue })} className={rowCls(i)}>
                    <FileText className="mt-[3px] size-3.5 shrink-0 text-[#b9c2d2]" />
                    <span className="min-w-0 w-full flex-1 sm:w-auto">
                      <span className="block truncate text-[14px] font-medium">
                        <Mark text={issue.title} q={q.trim()} />
                      </span>
                      <span className="mt-1 block text-[12px] text-[var(--muted-foreground)]">
                        {issueLabel(issue.id)} · {issue.date}
                      </span>
                    </span>
                  </button>
                );
              })}

              {res.articles.length > 0 && <GroupHead label={`文章 · ${res.articles.length}`} />}
              {res.articles.slice(0, Q_LIMIT).map(({ article }) => {
                const i = next();
                return (
                  <button key={`a-${article.title}`} data-idx={i} onMouseMove={() => setActive(i)} onClick={() => run({ kind: "article", article })} className={rowCls(i)}>
                    <FileText className="mt-[3px] size-3.5 shrink-0 text-[#b9c2d2]" />
                    <span className="min-w-0 w-full flex-1 sm:w-auto">
                      <span className="block truncate text-[14px] font-medium">
                        <Mark text={article.title} q={q.trim()} />
                      </span>
                      <span className="mt-1 block truncate text-[12px] text-[var(--muted-foreground)]">
                        <Mark text={article.point ?? ""} q={q.trim()} />
                      </span>
                    </span>
                    <span className="mt-1 shrink-0 rounded-md bg-[var(--muted)] px-1.5 py-1 text-[11px] text-[#69717f]">{issueLabel(article.src)}</span>
                  </button>
                );
              })}
            </>
          )}

          {empty && (
            <div className="px-2.5 py-10 text-center text-[13px] text-[var(--muted-foreground)]">
              没找到「{q.trim()}」。
              <br />
              试试用途词：抠图、渐变、字体、图标、动效、3D、截图、压缩、开源。
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 border-t bg-[#fafbfd] px-4 py-2 text-[11px] text-[#8b93a1]">
          <span className="flex items-center gap-1">
            <ArrowUp className="size-3" />
            <ArrowDown className="size-3" /> 选择
          </span>
          <span className="flex items-center gap-1">
            <CornerDownLeft className="size-3" /> 打开
          </span>
          <span className="ml-auto">{items.length} 条结果</span>
        </div>
      </motion.div>
    </div>
  );
}

function GroupHead({ label }: { label: string }) {
  return (
    <div className="px-2.5 pb-1 pt-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa1ad]">{label}</div>
  );
}
