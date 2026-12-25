const $ = (id) => document.getElementById(id);

const render = () => {
  chrome.storage.local.get({ enabled: true, recent: [] }, ({ enabled, recent }) => {
    $("enabled").checked = enabled;

    const status = $("status");
    status.textContent = enabled ? "Ativo — baixa ao abrir o leitor" : "Desativado";
    status.className = `status ${enabled ? "on" : "off"}`;

    $("recent").replaceChildren(
      ...recent.map((r) => {
        const li = document.createElement("li");
        li.textContent = r.name;
        li.title = r.name;
        return li;
      })
    );
  });
};

$("enabled").addEventListener("change", (e) => {
  chrome.storage.local.set({ enabled: e.target.checked }, render);
});

$("rescan").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  chrome.tabs.sendMessage(tab.id, { type: "WELIB_RESCAN" }, () => {
    window.close();
  });
});

$("clear").addEventListener("click", () => {
  chrome.storage.local.set({ done: [], recent: [] }, render);
});

render();