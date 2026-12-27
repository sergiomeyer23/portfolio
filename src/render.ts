import { copy, projects, services, skills } from "./data";
import type { Lang, Project, Service } from "./types";

// Templates puros (sem DOM): usados no navegador para trocar de idioma e no
// build (scripts/prerender.mjs) para gravar os cards em PT direto no index.html.
// Assim buscadores e recrutadores veem o conteúdo sem executar JavaScript.

export function escapeHtml(value: unknown): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function localized(lang: Lang, item: Project | Service, field: string): string {
  const record = item as unknown as Record<string, unknown>;
  if (lang === "en") {
    const english = record[`${field}En`];
    if (typeof english === "string" && english) return english;
  }
  return String(record[field] ?? "");
}

export function skillsHtml(lang: Lang): string {
  return skills
    .map(skill => `<span class="skill">${escapeHtml(typeof skill === "string" ? skill : skill[lang])}</span>`)
    .join("\n          ");
}

const statusCopyKey = {
  live: "statusLive",
  "interactive-demo": "statusInteractiveDemo",
  "case-study": "statusCaseStudy",
  "open-source": "statusOpenSource"
} as const;

/** Validação demo-first: "ao vivo"/demo exige URL verificável, nunca "#". */
export function validateProjects(list: Project[] = projects): void {
  for (const project of list) {
    if ((project.status === "live" || project.status === "interactive-demo") && !project.demoUrl) {
      throw new Error(`Projeto ${project.slug}: status ${project.status} exige demoUrl verificada.`);
    }
    const urls = [project.demoUrl, project.repoUrl, ...(project.primaryLinks ?? []).map(link => link.url)];
    for (const url of urls) {
      if (url !== undefined && !/^https:\/\/[^\s]+$/.test(url)) {
        throw new Error(`Projeto ${project.slug}: URL inválida ou não verificada: ${url}`);
      }
    }
  }
}

export function projectsHtml(lang: Lang): string {
  validateProjects();
  const selectedCopy = copy[lang];

  return projects
    .map((project, index) => {
      const title = escapeHtml(localized(lang, project, "title"));
      const category = escapeHtml(localized(lang, project, "category"));
      const summary = escapeHtml(localized(lang, project, "summary"));
      const proof = escapeHtml(localized(lang, project, "proof"));
      const imageAlt = escapeHtml(localized(lang, project, "imageAlt"));
      const categories = escapeHtml(project.categories.join(" "));
      const featured = project.featured ? " featured" : "";
      const statusLabel = escapeHtml(selectedCopy[statusCopyKey[project.status]]);
      const badge = project.ci
        ? `\n          <img class="ci-badge" src="${escapeHtml(project.ci)}" alt="${escapeHtml(selectedCopy.ciAlt)}: ${title}" height="20" loading="lazy" decoding="async">`
        : "";

      const tags = project.technologies
        .map(technology => `<span>${escapeHtml(technology)}</span>`)
        .join("");

      // Vários cards repetem "Código": o nome acessível inclui o projeto e avisa da nova aba.
      const linkName = (label: string): string =>
        `aria-label="${escapeHtml(label)}: ${title} (${escapeHtml(selectedCopy.opensInNewTab)})"`;

      const primaryButtons: string[] = [];
      if (project.primaryLinks?.length) {
        for (const link of project.primaryLinks) {
          const label = lang === "en" ? link.labelEn : link.label;
          primaryButtons.push(`
            <a class="btn btn-primary" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" ${linkName(label)}>
              <span data-btnprimary>${escapeHtml(label)}</span> ↗
            </a>`);
        }
      } else if (project.demoUrl) {
        const label = project.status === "live" ? selectedCopy.openLive : selectedCopy.testSimulation;
        primaryButtons.push(`
            <a class="btn btn-primary" href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" ${linkName(label)}>
              <span data-btnprimary>${escapeHtml(label)}</span> ↗
            </a>`);
      } else if (project.repoUrl) {
        // Sem demo real: o primário é o código, rotulado honestamente.
        primaryButtons.push(`
            <a class="btn btn-primary" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" ${linkName(selectedCopy.viewCode)}>
              <span data-btnrepo>${escapeHtml(selectedCopy.viewCode)}</span> ↗
            </a>`);
      } else {
        primaryButtons.push(`
            <span class="btn btn-ghost">${escapeHtml(selectedCopy.demoPending)}</span>`);
      }

      const codeButton = project.repoUrl && (project.demoUrl || project.primaryLinks?.length)
        ? `
            <a class="btn btn-ghost" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" ${linkName(selectedCopy.viewCode)}>
              <span data-btnrepo>${escapeHtml(selectedCopy.viewCode)}</span> ↗
            </a>`
        : "";

      return `<article class="project glass${featured}" data-categories="${categories}" data-status="${project.status}">
          <img class="project-image" src="${escapeHtml(project.image)}" alt="${imageAlt}" width="800" height="450" loading="${index === 0 ? "eager" : "lazy"}" decoding="async">

          <div class="project-head">
            <small>${category}</small>
            <span class="status-chip status-${project.status}">${statusLabel}</span>
          </div>

          <h3>${title}</h3>

          <p>${summary}</p>

          <span class="metric">${proof}</span>

          <div class="tags">${tags}</div>${badge}

          <div class="project-actions">${primaryButtons.join("")}${codeButton}
          </div>
        </article>`;
    })
    .join("\n        ");
}

export function servicesHtml(lang: Lang): string {
  return services
    .map(service => {
      const title = escapeHtml(localized(lang, service, "title"));
      const description = escapeHtml(localized(lang, service, "description"));
      const items = (lang === "en" && service.itemsEn ? service.itemsEn : service.items)
        .map(item => `<li>✓ ${escapeHtml(item)}</li>`)
        .join("");

      return `<article class="service glass">
          <div class="service-icon">${escapeHtml(service.icon)}</div>

          <h3>${title}</h3>

          <p>${description}</p>

          <ul>${items}</ul>
        </article>`;
    })
    .join("\n        ");
}

