import { caseStudies, copy, projects, services, skills } from "./data";
import type { CaseStudy, Lang, Project, Service } from "./types";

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

function localized(lang: Lang, item: Project | Service | CaseStudy, field: string): string {
  const record = item as unknown as Record<string, unknown>;
  if (lang === "en") {
    const english = record[`${field}En`];
    if (typeof english === "string" && english) return english;
  }
  return String(record[field] ?? "");
}

export function skillsHtml(): string {
  return skills
    .map(skill => `<span class="skill">${escapeHtml(skill)}</span>`)
    .join("\n          ");
}

export function projectsHtml(lang: Lang): string {
  const selectedCopy = copy[lang];

  return projects
    .map(project => {
      const title = escapeHtml(localized(lang, project, "title"));
      const category = escapeHtml(localized(lang, project, "category"));
      const description = escapeHtml(localized(lang, project, "description"));
      const result = escapeHtml(localized(lang, project, "result"));
      const repository = project.repository ? escapeHtml(project.repository) : "";
      const live = project.live ? escapeHtml(project.live) : "";
      const areas = escapeHtml(project.areas.join(" "));
      const featured = project.featured ? " featured" : "";
      const badge = project.ci
        ? `\n          <img class="ci-badge" src="${escapeHtml(project.ci)}" alt="${escapeHtml(selectedCopy.ciAlt)}: ${title}" height="20" loading="lazy" decoding="async">`
        : "";

      const flowSteps = lang === "en" && project.flowEn ? project.flowEn : project.flow;
      const flow = flowSteps
        .map(step => `<span>${escapeHtml(step)}</span>`)
        .join('<i class="arrow" aria-hidden="true">→</i>');

      const tags = project.technologies
        .map(technology => `<span>${escapeHtml(technology)}</span>`)
        .join("");

      const liveButton = project.live
        ? `
            <a
              class="btn btn-ghost"
              href="${live}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span data-btnlive>${escapeHtml(selectedCopy.viewDemo)}</span> ↗
            </a>`
        : "";

      const repositoryButton = repository
        ? `
            <a
              class="btn btn-primary"
              href="${repository}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span data-btnrepo>${escapeHtml(selectedCopy.viewRepo)}</span> ↗
            </a>`
        : "";

      return `<article class="project glass${featured}" data-areas="${areas}">
          <small>${category}</small>

          <h3>${title}</h3>

          <div class="flow">${flow}</div>

          <p>${description}</p>

          <span class="metric">${result}</span>

          <div class="tags">${tags}</div>${badge}

          <div class="project-actions">${repositoryButton}${liveButton}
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

export function casesHtml(lang: Lang): string {
  const selectedCopy = copy[lang];

  return caseStudies
    .map(item => {
      const title = escapeHtml(localized(lang, item, "title"));
      const challenge = escapeHtml(localized(lang, item, "challenge"));
      const approach = escapeHtml(localized(lang, item, "approach"));
      const result = escapeHtml(localized(lang, item, "result"));
      const tech = item.technologies
        .map(t => `<span>${escapeHtml(t)}</span>`)
        .join("");

      const flowSteps = lang === "en" && item.flowEn ? item.flowEn : item.flow;
      const diagram = flowSteps
        .map(step => `<li>${escapeHtml(step)}</li>`)
        .join('<li class="case-flow-arrow" aria-hidden="true">→</li>');

      return `<article class="case glass">
          <h3>${title}</h3>

          <ol class="case-flow" aria-label="${escapeHtml(selectedCopy.caseDiagram)}: ${title}">${diagram}</ol>

          <div class="case-block">
            <span class="case-label">${escapeHtml(selectedCopy.caseProblem)}</span>
            <p>${challenge}</p>
          </div>

          <div class="case-block">
            <span class="case-label">${escapeHtml(selectedCopy.caseApproach)}</span>
            <p>${approach}</p>
          </div>

          <div class="case-block">
            <span class="case-label">${escapeHtml(selectedCopy.caseResult)}</span>
            <p>${result}</p>
          </div>

          <div class="tags">${tech}</div>
        </article>`;
    })
    .join("\n        ");
}
