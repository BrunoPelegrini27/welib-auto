/**
 * WeLib Auto — service worker
 * Observa as requisições de arquivo disparadas pelo leitor e as entrega ao
 * gerenciador de downloads. Nenhum dado sai do navegador.
 */

const EXTS = [".pdf", ".epub", ".mobi", ".djvu", ".azw3", ".fb2"];

/** O site impõe ~80s de espera entre leituras; usamos a mesma janela. */
const COOLDOWN_MS = 80_000;
const HISTORY_MAX = 800;
const RECENT_MAX = 10;

const hasExt = (url) => {
  if (!url) return false;
  const clean = url.toLowerCase().split("?")[0].split("#")[0];
  return EXTS.some((e) => clean.endsWith(e));
};

const keyOf = (url) => {
  try {
    const u = new URL(url);
    return u.origin + u.pathname.toLowerCase();
  } catch {
    return String(url).toLowerCase();
  }
};

const sanitize = (name) => name.replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").slice(0, 120);

const filenameFor = (url) => {
  try {
    const base = decodeURIComponent(url).split("/").pop().split("?")[0].split("#")[0];
    if (base && hasExt(base)) return sanitize(base);
  } catch {}
  const ext = EXTS.find((e) => url.toLowerCase().includes(e)) || ".bin";
  return `welib-${Date.now()}${ext}`;
};

/** Chaves em cooldown, para colapsar HEAD + ranges da mesma requisição. */
const cooling = new Map();

const onCooldown = (key) => {
  const at = cooling.get(key);
  if (!at) return false;
  if (Date.now() - at < COOLDOWN_MS) return true;
  cooling.delete(key);
  return false;
};

/** Serializa o acesso ao storage e aos downloads. */
let queue = Promise.resolve();
const withStore = (fn) => (queue = queue.then(fn, fn));

const readState = () =>
  new Promise((resolve) =>
    chrome.storage.local.get({ enabled: true, done: [], recent: [] }, (s) =>
      resolve({ enabled: s.enabled, done: s.done, recent: s.recent })
    )
  );

/**
 * @returns {Promise<"queued"|"duplicate"|"cooldown"|"disabled"|"skipped">}
 */
function grab(url) {
  if (!hasExt(url)) return Promise.resolve("skipped");

  const key = keyOf(url);
  const filename = filenameFor(url);

  return withStore(async () => {
    const state = await readState();
    if (!state.enabled) return "disabled";
    if (state.done.includes(filename)) return "duplicate";
    if (onCooldown(key)) return "cooldown";

    cooling.set(key, Date.now());

    const recent = [
      { name: filename, at: Date.now(), url },
      ...state.recent.filter((r) => r.name !== filename),
    ].slice(0, RECENT_MAX);

    await new Promise((r) =>
      chrome.storage.local.set(
        { done: state.done.concat(filename).slice(-HISTORY_MAX), recent },
        r
      )
    );

    return new Promise((resolve) => {
      chrome.downloads.download(
        { url, filename: `WeLib/${filename}`, saveAs: false, conflictAction: "uniquify" },
        () => {
          if (chrome.runtime.lastError) {
            // rollback para permitir nova tentativa
            chrome.storage.local.set(
              { done: state.done.filter((f) => f !== filename) },
              () => resolve("skipped")
            );
          } else resolve("queued");
        }
      );
    });
  });
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type !== "WELIB_DOWNLOAD" || !msg.url) return;

  grab(msg.url).then((status) =>
    sendResponse({ status, name: filenameFor(msg.url) })
  );
  return true; // resposta assíncrona
});

chrome.webRequest.onBeforeRequest.addListener(
  (d) => {
    grab(d.url);
  },
  {
    urls: [
      "*://*.welib.gl/*",
      "*://*.x-cdn-y.com/*",
      "*://*.y-cdn-y.com/*",
    ],
  }
);