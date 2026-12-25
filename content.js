/**
 * WeLib Auto — content script
 * Varre a página (e as mutações do leitor) atrás de URLs de arquivo.
 */

const EXTS = [".pdf", ".epub", ".mobi", ".djvu", ".azw3", ".fb2"];
const IS_TOP = window.top === window;
const SELECTOR = "a[href], iframe[src], embed[src], source[src], object[data]";

const isBook = (url) => {
  if (!url) return false;
  const clean = url.toLowerCase().split("?")[0].split("#")[0];
  return EXTS.some((e) => clean.endsWith(e));
};

const seen = new Set();

let toastEl = null;
let toastTimer = 0;

function toast(text, kind = "ok") {
  if (!IS_TOP) return;
  if (toastEl) toastEl.remove();
  clearTimeout(toastTimer);

  toastEl = document.createElement("div");
  toastEl.className = `welib-toast welib-toast--${kind}`;
  toastEl.textContent = text;
  document.body.appendChild(toastEl);

  toastTimer = setTimeout(() => {
    toastEl?.remove();
    toastEl = null;
  }, 4200);
}

function send(url) {
  if (!isBook(url) || seen.has(url)) return;
  seen.add(url);

  chrome.runtime.sendMessage({ type: "WELIB_DOWNLOAD", url }, (res) => {
    if (chrome.runtime.lastError || !res) return;
    if (res.status === "queued") toast(`Baixando ${res.name}`);
    else if (res.status === "duplicate") toast(`Já baixado: ${res.name}`, "dim");
    else if (res.status === "cooldown") toast("Aguarde a leitura anterior terminar", "warn");
  });
}

const checkEl = (el) => send(el.href || el.src || el.data || "");

function scan(nodes) {
  for (const node of nodes) {
    if (node.nodeType !== 1) continue;
    if (node.matches?.(SELECTOR)) checkEl(node);
    node.querySelectorAll?.(SELECTOR).forEach(checkEl);
  }
}

if (isBook(location.href)) send(location.href);
for (const value of new URLSearchParams(location.search).values()) send(value);

scan([document.documentElement]);

new MutationObserver((mutations) => {
  for (const m of mutations) {
    if (m.type === "childList") scan(m.addedNodes);
    else checkEl(m.target);
  }
}).observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["href", "src", "data"],
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg?.type !== "WELIB_RESCAN") return;
  seen.clear();
  scan([document.documentElement]);
});