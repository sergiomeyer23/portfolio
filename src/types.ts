export type Lang = "br" | "en";

/** Textos da interface por idioma. A chave vem do atributo data-i18n. */
export type CopyDict = Record<string, string>;

/** Texto único ou, quando muda entre idiomas, um valor por idioma. */
export type LocalizedText = string | Record<Lang, string>;

export type ProjectStatus = "live" | "interactive-demo" | "case-study" | "open-source";

export type ProjectCategory = "open-now" | "data" | "backend" | "fullstack";

export interface ProjectLink {
  label: string;
  labelEn: string;
  url: string;
}

export interface Project {
  slug: string;
  title: string;
  titleEn: string;
  status: ProjectStatus;
  summary: string;
  summaryEn: string;
  proof: string;
  proofEn: string;
  demoUrl?: string;
  repoUrl?: string;
  primaryLinks?: ProjectLink[];
  image: string;
  imageAlt: string;
  imageAltEn: string;
  category: string;
  categoryEn: string;
  technologies: string[];
  categories: ProjectCategory[];
  featured?: boolean;
  ci?: string;
}

export interface Service {
  icon: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  items: string[];
  itemsEn: string[];
}


