import { projects } from "./data";
import { escapeHtml } from "./render";
import type { Lang, Project } from "./types";

/* Mundo isométrico clicável (imagem de referência do Sérgio + hotspots).
   Etapa 1 da spec portfolio-mundo-3d: fidelidade visual máxima antes de 3D real.
   Textos e métricas vêm de src/data.ts, nunca do texto embutido na imagem. */

interface Spot { x: number; y: number; w: number; h: number; short: string; icon: string }

const spots: Record<string, Spot> = {
  "mercavel": { x: 28.3, y: 18.5, w: 33, h: 28, short: "Mercavel", icon: "🛒" },
  "science-fit": { x: 58.6, y: 13.5, w: 26, h: 24, short: "Science Fit", icon: "🏋" },
  "mangos": { x: 15.8, y: 52, w: 21, h: 23, short: "Mangos", icon: "🥭" },
  "olist": { x: 83.7, y: 21, w: 26, h: 27, short: "Olist", icon: "📦" },
  "motherml": { x: 87, y: 50.8, w: 20, h: 26, short: "MotherML", icon: "🧬" },
  "weg-equity-pipeline": { x: 67.9, y: 33.3, w: 22, h: 23, short: "WEG Equity", icon: "📈" },
  "expense-tracker-api": { x: 32.3, y: 68.2, w: 22, h: 25, short: "Expense Tracker API", icon: "🏦" },
  "print-guard": { x: 50.7, y: 80.9, w: 22, h: 29, short: "Print Guard", icon: "🛡" },
  "falowai": { x: 67.9, y: 67.3, w: 22, h: 25, short: "FalowAI", icon: "💬" },
  "automacao-vendas": { x: 87.6, y: 70.1, w: 16, h: 19, short: "Relatórios de Vendas", icon: "📊" }
};

const ui = {
  br: {
    selected: "PROJETO SELECIONADO", explore: "Explorar o mundo", all: "Todos os projetos",
    viewAll: "Ver todos os 10 projetos", code: "Código", live: "Abrir ao vivo",
    demo: "Testar simulação", caseStudy: "Ver código", republishing: "Demo em republicação",
    status: { "live": "Ao vivo", "interactive-demo": "Demo interativa", "case-study": "Estudo de caso", "open-source": "Open source" } as Record<string, string>,
    worldLabel: "Mundo isométrico com os 10 projetos de Sérgio Meyer. Use Tab para percorrer os prédios e Enter para selecionar.",
    zoomIn: "Aproximar", zoomOut: "Afastar", reset: "Recentrar", full: "Tela cheia",
    place: "Cascavel, Brasil", remote: "Remoto para o mundo todo", available: "Disponível para trabalho remoto"
  },
  en: {
    selected: "SELECTED PROJECT", explore: "Explore the world", all: "All projects",
    viewAll: "View all 10 projects", code: "Code", live: "Open live",
    demo: "Try the simulation", caseStudy: "View code", republishing: "Demo being republished",
    status: { "live": "Live", "interactive-demo": "Interactive demo", "case-study": "Case study", "open-source": "Open source" } as Record<string, string>,
    worldLabel: "Isometric world with Sérgio Meyer's 10 projects. Use Tab to move through the buildings and Enter to select.",
    zoomIn: "Zoom in", zoomOut: "Zoom out", reset: "Reset view", full: "Fullscreen",
    place: "Cascavel, Brazil", remote: "Remote worldwide", available: "Available for remote work"
  }
};

let lang: Lang = "br";
try {
  const stored = window.localStorage.getItem("portfolio-lang");
  if (stored === "en" || stored === "br") lang = stored;
} catch { /* ignore */ }

let selected = 0;
let zoom = 1;

function primaryCtas(p: Project): string {
  const t = ui[lang];
  if (p.primaryLinks?.length) {
    return p.primaryLinks.map(l =>
      `<a class="world-cta" href="${l.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(lang === "br" ? l.label : l.labelEn)} <span aria-hidden="true">↗</span></a>`).join("");
  }
  if (p.demoUrl) {
    const label = p.status === "live" ? t.live : t.demo;
    return `<a class="world-cta" href="${p.demoUrl}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`;
  }
  if (p.slug === "science-fit") {
    return `<button class="world-cta" type="button" disabled aria-disabled="true">${t.republishing}</button>`;
  }
  if (p.repoUrl) {
    return `<a class="world-cta" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${t.caseStudy} <span aria-hidden="true">↗</span></a>`;
  }
  return "";
}

function render(): void {
  const root = document.getElementById("worldRoot");
  if (!root) return;
  const t = ui[lang];
  const p = projects[selected];
  const spot = spots[p.slug];
  const title = lang === "br" ? p.title : p.titleEn;
  const summary = lang === "br" ? p.summary : p.summaryEn;
  const proof = lang === "br" ? p.proof : p.proofEn;

  const hotspots = projects.map((proj, i) => {
    const s = spots[proj.slug];
    const building = proj.slug === "automacao-vendas"
      ? `<span class="world-building" aria-hidden="true"><span class="world-building-roof"></span><span class="world-building-face"><i></i><i></i><i></i><i></i></span><span class="world-building-label">Relatórios<br>de Vendas</span></span>`
      : "";
    return `<button type="button" class="world-spot${i === selected ? " is-selected" : ""}" data-world-index="${i}"
      style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%"
      aria-pressed="${i === selected}" aria-label="${escapeHtml(s.short)}">${building}<span class="world-spot-ring" aria-hidden="true"></span></button>`;
  }).join("");

  const list = projects.map((proj, i) => {
    const s = spots[proj.slug];
    return `<li><button type="button" class="world-list-item${i === selected ? " is-selected" : ""}" data-world-index="${i}" aria-current="${i === selected}">
      <span aria-hidden="true">${s.icon}</span><span>${escapeHtml(s.short)}</span><span aria-hidden="true">→</span></button></li>`;
  }).join("");

  root.innerHTML = `
  <div class="world-layout">
    <div class="world-stage" id="worldStage" role="group" aria-label="${t.worldLabel}">
      <div class="world-zoom" style="transform:scale(${zoom})">
        <img class="world-img" src="assets/world/mundo.webp" width="1518" height="1060" fetchpriority="high" decoding="async"
          alt="${lang === "br" ? "Ilha isométrica em miniatura com prédios dos 10 projetos de Sérgio Meyer, praça central, árvores e rio" : "Isometric miniature island with buildings for Sérgio Meyer's 10 projects, central plaza, trees and a river"}">
        ${hotspots}
      </div>
      <div class="world-place" aria-hidden="true"><span>📍 ${t.place}</span><span>🌐 ${t.remote}</span></div>
      <div class="world-controls">
        <button type="button" class="world-explore" id="worldExplore">⬡ ${t.explore} <span aria-hidden="true">›</span></button>
        <div class="world-zoomctl" role="group" aria-label="Zoom">
          <button type="button" id="worldZoomOut" aria-label="${t.zoomOut}">−</button>
          <button type="button" id="worldZoomIn" aria-label="${t.zoomIn}">⌕+</button>
          <button type="button" id="worldFull" aria-label="${t.full}">⛶</button>
          <button type="button" id="worldReset" aria-label="${t.reset}">➤</button>
        </div>
      </div>
    </div>
    <aside class="world-panel" aria-live="polite">
      <div class="world-panel-top"><span>${t.selected}</span><span>${String(selected + 1).padStart(2, "0")} / 10</span></div>
      <div class="world-panel-img">
        <img src="assets/world/${p.slug}.webp" alt="${escapeHtml(lang === "br" ? p.imageAlt : p.imageAltEn)}" loading="lazy" decoding="async">
        <span class="world-panel-chip">${spot.icon} ${escapeHtml(spot.short)}</span>
        <span class="world-status">${t.status[p.status]}</span>
      </div>
      <h2 class="world-panel-title">${escapeHtml(spot.short)} <span aria-hidden="true">${spot.icon}</span></h2>
      <p class="world-panel-summary">${escapeHtml(summary)}</p>
      <p class="world-panel-proof">${escapeHtml(proof)}</p>
      <ul class="world-tags">${p.technologies.slice(0, 4).map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
      <div class="world-ctas">${primaryCtas(p)}
      ${p.repoUrl && (p.demoUrl || p.primaryLinks?.length) ? `<a class="world-code" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${t.code} <span aria-hidden="true">↗</span></a>` : ""}
      </div>
      <a class="world-all" href="#portfolio">${t.all} <span aria-hidden="true">→</span></a>
      <ul class="world-list">${list}</ul>
      <a class="world-viewall" href="#portfolio">${t.viewAll} <span aria-hidden="true">→</span></a>
      <span class="visually-hidden">${escapeHtml(title)}</span>
    </aside>
  </div>`;

  root.querySelectorAll<HTMLElement>("[data-world-index]").forEach(el => {
    el.addEventListener("click", () => select(Number(el.dataset.worldIndex), true));
  });
  document.getElementById("worldExplore")?.addEventListener("click", () => select((selected + 1) % projects.length, true));
  document.getElementById("worldZoomIn")?.addEventListener("click", () => { zoom = Math.min(1.6, +(zoom + 0.2).toFixed(2)); applyZoom(); });
  document.getElementById("worldZoomOut")?.addEventListener("click", () => { zoom = Math.max(1, +(zoom - 0.2).toFixed(2)); applyZoom(); });
  document.getElementById("worldReset")?.addEventListener("click", () => { zoom = 1; applyZoom(); });
  document.getElementById("worldFull")?.addEventListener("click", () => {
    const stage = document.getElementById("worldStage");
    if (stage?.requestFullscreen) void stage.requestFullscreen().catch(() => undefined);
  });
}

function applyZoom(): void {
  const el = document.querySelector<HTMLElement>(".world-zoom");
  if (el) el.style.transform = `scale(${zoom})`;
}

function select(index: number, pushHash: boolean): void {
  selected = ((index % projects.length) + projects.length) % projects.length;
  render();
  if (pushHash) {
    try { history.replaceState(null, "", `#projeto-${projects[selected].slug}`); } catch { /* ignore */ }
  }
}

function fromHash(): void {
  const m = window.location.hash.match(/^#projeto-([a-z0-9-]+)$/);
  if (m) {
    const i = projects.findIndex(p => p.slug === m[1]);
    if (i >= 0) selected = i;
  }
}

fromHash();
render();

document.addEventListener("portfolio:languagechange", event => {
  const detail = (event as CustomEvent<{ language: Lang }>).detail;
  if (detail?.language) { lang = detail.language; render(); }
});
window.addEventListener("hashchange", () => { fromHash(); render(); });
document.addEventListener("keydown", event => {
  const target = event.target as HTMLElement | null;
  if (!target?.closest?.(".world-stage, .world-panel")) return;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); select(selected + 1, true); }
  if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); select(selected - 1, true); }
});
