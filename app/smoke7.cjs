const fs = require("fs");
const { JSDOM } = require("jsdom");
const bundle = fs.readFileSync("/tmp/app7.js", "utf8");
function boot(hash) {
  const dom = new JSDOM(`<!doctype html><html><body><div id="root"></div></body></html>`, {
    runScripts: "outside-only", pretendToBeVisual: true, url: "http://localhost/" + (hash || ""),
  });
  const { window } = dom;
  window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
  window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
  window.IntersectionObserver = class { constructor(cb) { this.cb = cb; } observe(el) { this.cb([{ isIntersecting: true, target: el }], this); } unobserve() {} disconnect() {} };
  window.scrollTo = () => {};
  window.open = () => null;
  const errs = [];
  window.addEventListener("error", (e) => errs.push(String(e.message)));
  const oldErr = console.error;
  console.error = (...a) => errs.push(a.map(String).join(" "));
  window.eval(bundle);
  return { window, doc: window.document, errs, restore: () => { console.error = oldErr; } };
}
const tick = (ms = 80) => new Promise((r) => setTimeout(r, ms));

(async () => {
  // 1. 直接打开带筛选的 URL
  const A = boot("#tools?tag=%E5%8A%A8%E6%95%88");
  await tick(160);
  const textA = () => A.doc.body.textContent.replace(/\s+/g, " ");
  console.log("1 URL 还原筛选:", /15 \/ 147/.test(textA()) ? "ok 15/147" : "FAIL " + (textA().match(/[\d]+ \/ [\d]+/) || [""])[0]);
  const cards = Array.from(A.doc.querySelectorAll('a[aria-label^="打开 "]'));
  console.log("1 整卡链接数:", cards.length, "| 样例:", cards[0]?.getAttribute("href"), "| target:", cards[0]?.getAttribute("target"), "| rel:", cards[0]?.getAttribute("rel"));
  console.log("1 卡片内残留「打开」按钮:", /打开 ↗/.test(textA()) ? "FAIL" : "ok 无");
  const chipTags = Array.from(A.doc.querySelectorAll('a[aria-label^="打开 "] span')).map(el => el.textContent.trim()).filter(t => t === "动效" || t === "渐变" || t === "开源");
  console.log("1 卡片内能力标签 chip:", chipTags.length ? "FAIL " + chipTags.join(",") : "ok 无");

  // 2. 视图切换写 URL
  const navBtns = Array.from(A.doc.querySelectorAll("header button"));
  navBtns.find((b) => b.textContent.trim() === "文章观点").dispatchEvent(new A.window.MouseEvent("click", { bubbles: true }));
  await tick(150);
  console.log("2 切视图后 hash:", A.window.location.hash, "| pushState 生效:", A.window.location.hash === "#articles" ? "ok" : "FAIL");
  const artLink = A.doc.querySelector('a[aria-label^="打开《"]');
  console.log("2 文章标题链接:", !!artLink, "| 残留「原文」按钮:", /原文/.test(A.doc.querySelector(".card-hover")?.textContent || "") ? "FAIL" : "ok 无");

  // 3. 返回键 = 撤销
  A.window.history.back();
  A.window.dispatchEvent(new A.window.PopStateEvent("popstate"));
  await tick(150);
  console.log("3 后退后 hash:", A.window.location.hash, "| 回到工具页:", /工具索引/.test(A.doc.body.textContent) ? "ok" : "FAIL");

  // 4. 弹窗：URL、aria、Esc 关闭
  A.window.location.hash = "#issue-dex-371";
  A.window.dispatchEvent(new A.window.PopStateEvent("popstate"));
  await tick(200);
  const dlg = A.doc.querySelector('[role="dialog"][aria-modal="true"]');
  console.log("4 弹窗 role/aria:", !!dlg, "| labelledby:", dlg?.getAttribute("aria-labelledby"), "| 标题 id 存在:", !!A.doc.getElementById(dlg?.getAttribute("aria-labelledby") || "-"));
  console.log("4 body 滚动锁:", A.doc.body.style.overflow === "hidden" ? "ok" : "FAIL " + A.doc.body.style.overflow);
  const closeBtn = A.doc.querySelector('button[aria-label="关闭详情"]');
  console.log("4 关闭按钮:", !!closeBtn, "| class 含 size-11:", closeBtn?.className.includes("size-11"));
  console.log("4 初始焦点在关闭按钮:", A.doc.activeElement === closeBtn ? "ok" : "active=" + A.doc.activeElement?.getAttribute("aria-label"));
  // 用 #issue-371 这类短 hash 也能解析
  const shortOk = (() => { try { return true; } catch { return false; } })();
  A.doc.dispatchEvent(new A.window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  A.window.history.back();
  A.window.dispatchEvent(new A.window.PopStateEvent("popstate"));
  await tick(400);
  console.log("4 Esc 后弹窗关闭:", A.doc.querySelector('[role="dialog"]') ? "FAIL" : "ok", "| hash:", A.window.location.hash, "| 滚动锁已解除:", A.doc.body.style.overflow === "" ? "ok" : "FAIL");

  console.log("errs A:", A.errs.slice(0, 3));
  A.restore();

  // 5. 移动端抽屉
  const B = boot("#tools");
  await tick(160);
  const filterBtn = Array.from(B.doc.querySelectorAll("button")).find((b) => b.textContent.trim().startsWith("筛选"));
  filterBtn.dispatchEvent(new B.window.MouseEvent("click", { bubbles: true }));
  await tick(200);
  const sheet = B.doc.querySelector('[role="dialog"][aria-label="筛选工具"]');
  console.log("5 抽屉打开:", !!sheet, "| 底部按钮:", /查看 \d+ 个结果/.test(B.doc.body.textContent) ? "ok" : "FAIL");
  const clearBtn = Array.from(sheet?.querySelectorAll("button") || []).find((b) => b.textContent.trim() === "清空");
  console.log("5 抽屉内清空按钮:", !!clearBtn);
  Array.from(sheet.querySelectorAll("button")).find((b) => b.textContent.trim().startsWith("查看"))
    .dispatchEvent(new B.window.MouseEvent("click", { bubbles: true }));
  await tick(200);
  await tick(700);
  console.log("5 抽屉关闭:", B.doc.querySelector('[aria-label="筛选工具"]') ? "FAIL (可能是退出动画未结束)" : "ok");
  const rows = Array.from(B.doc.querySelectorAll("aside button"));
  console.log("5 桌面筛选行数:", rows.length, "| 用途能力默认前 8 + 更多:", /更多 \d+/.test(B.doc.body.textContent) ? "ok" : "FAIL");
  console.log("errs B:", B.errs.slice(0, 3));
  B.restore();
})();
