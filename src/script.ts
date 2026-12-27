import { copy } from "./data";
import { projectsHtml, servicesHtml, skillsHtml } from "./render";
import type { Lang, ProjectCategory } from "./types";

function readStoredLanguage() {
  try {
    return window.localStorage.getItem("portfolio-lang");
  } catch (error) {
    return null;
  }
}

function storeLanguage(language: Lang): void {
  try {
    window.localStorage.setItem("portfolio-lang", language);
  } catch (error) {
    // localStorage pode estar bloqueado (modo privado ou política do navegador).
  }
}

function updateMenuButtonLabel() {
  const menuButton = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!menuButton || !mobileMenu) return;

  const key = mobileMenu.hidden ? "menuOpen" : "menuClose";
  menuButton.setAttribute("aria-label", copy[currentLanguage][key]);
  const icon = menuButton.querySelector<HTMLElement>(".menu-icon");
  if (icon) icon.textContent = mobileMenu.hidden ? "☰" : "×";
}

function isLang(value: string | null): value is Lang {
  return value === "br" || value === "en";
}

const storedLanguage = readStoredLanguage();
let currentLanguage: Lang = isLang(storedLanguage) ? storedLanguage : "br";

function renderSkills(): void {
  const container = document.getElementById("skills");
  if (!container) return;
  container.innerHTML = skillsHtml(currentLanguage);
}

type Filter = "all" | ProjectCategory;

let currentFilter: Filter = "all";

function applyProjectFilter(filter: Filter): void {
  currentFilter = filter;

  document.querySelectorAll<HTMLElement>("#projects .project").forEach(card => {
    const categories = (card.dataset.categories || "").split(" ");
    card.hidden = !(filter === "all" || categories.includes(filter));
  });

  document.querySelectorAll<HTMLElement>("[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });
}

function renderProjects(): void {
  const container = document.getElementById("projects");
  if (!container) return;
  container.innerHTML = projectsHtml(currentLanguage);
  applyProjectFilter(currentFilter);
}

function renderServices() {
  const container = document.getElementById("servicesGrid");
  if (!container) return;
  container.innerHTML = servicesHtml(currentLanguage);
}



function setLanguage(language: string, renderCards = true): void {
  if (!isLang(language)) return;

  currentLanguage = language;
  storeLanguage(language);

  const selectedCopy = copy[language];

  document
    .querySelectorAll<HTMLElement>("[data-i18n]")
    .forEach(element => {
      const key = element.dataset.i18n ?? "";

      if (selectedCopy[key]) {
        element.textContent = selectedCopy[key];
      }
    });

  document
    .querySelectorAll<HTMLElement>("[data-i18n-placeholder]")
    .forEach(element => {
      const key = element.dataset.i18nPlaceholder ?? "";

      if (selectedCopy[key]) {
        element.setAttribute("placeholder", selectedCopy[key]);
      }
    });

  document
    .querySelectorAll<HTMLElement>("[data-i18n-aria-label]")
    .forEach(element => {
      const key = element.dataset.i18nAriaLabel ?? "";

      if (selectedCopy[key]) {
        element.setAttribute("aria-label", selectedCopy[key]);
      }
    });

  document
    .querySelectorAll<HTMLElement>("[data-i18n-alt]")
    .forEach(element => {
      const key = element.dataset.i18nAlt ?? "";

      if (selectedCopy[key]) {
        element.setAttribute("alt", selectedCopy[key]);
      }
    });

  document
    .querySelectorAll<HTMLElement>("[data-lang]")
    .forEach(button => {
      const selected = button.dataset.lang === language;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });

  document.documentElement.lang =
    language === "br" ? "pt-BR" : "en";

  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileMenu) {
    mobileMenu.setAttribute("aria-label", selectedCopy.menuLabel);
  }

  // No carregamento em PT os cards já vêm pré-renderizados no HTML;
  // o JS só re-renderiza ao trocar de idioma (ou se o HTML vier vazio).
  if (renderCards) {
    renderSkills();
    renderProjects();
    renderServices();
  }
  updateMenuButtonLabel();

  const backBtn = document.querySelector<HTMLElement>(".back-to-top");
  if (backBtn) backBtn.setAttribute("aria-label", selectedCopy.backToTop);

}

function setupLanguageButtons() {
  document
    .querySelectorAll<HTMLElement>("[data-lang]")
    .forEach(button => {
      button.addEventListener("click", () => {
        setLanguage(button.dataset.lang ?? "");
      });
    });
}

function setupMobileMenu() {
  const menuButton = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!menuButton || !mobileMenu) return;

  const mobileViewport = window.matchMedia("(max-width: 980px)");
  let focusWasInMenu = false;

  const closeMenu = ({ restoreFocus = false } = {}) => {
    if (mobileMenu.hidden) return;
    mobileMenu.hidden = true;
    focusWasInMenu = false;
    menuButton.setAttribute("aria-expanded", "false");
    updateMenuButtonLabel();
    if (restoreFocus && mobileViewport.matches) menuButton.focus();
  };

  const openMenu = () => {
    if (!mobileViewport.matches) return;
    mobileMenu.hidden = false;
    focusWasInMenu = mobileMenu.contains(document.activeElement) || document.activeElement === menuButton;
    menuButton.setAttribute("aria-expanded", "true");
    updateMenuButtonLabel();
  };

  menuButton.addEventListener("click", () => {
    if (mobileMenu.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  mobileMenu.querySelectorAll<HTMLElement>("a").forEach(link => {
    // Um download mantém a página atual; sem isso o foco se perderia com o menu oculto.
    link.addEventListener("click", () => closeMenu({ restoreFocus: link.hasAttribute("download") }));
  });

  document.addEventListener("click", event => {
    if (!mobileMenu.hidden && !mobileMenu.contains(event.target as Node) && !menuButton.contains(event.target as Node)) {
      closeMenu();
    }
  });

  document.addEventListener("focusin", event => {
    if (mobileMenu.hidden) return;
    focusWasInMenu = mobileMenu.contains(event.target as Node) || menuButton.contains(event.target as Node);
    if (!focusWasInMenu) closeMenu();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !mobileMenu.hidden) {
      const restoreFocus = mobileMenu.contains(document.activeElement) || document.activeElement === menuButton;
      closeMenu({ restoreFocus });
    }
  });

  const handleViewportChange = (event: MediaQueryListEvent): void => {
    if (event.matches || mobileMenu.hidden) return;
    // O navegador pode desfocar o menu assim que a media query o oculta.
    const hadFocus = focusWasInMenu || mobileMenu.contains(document.activeElement) || document.activeElement === menuButton;
    closeMenu();
    if (hadFocus) {
      const firstDesktopLink = document.querySelector<HTMLElement>(".nav-links a");
      if (firstDesktopLink) firstDesktopLink.focus({ preventScroll: true });
    }
  };

  if (mobileViewport.addEventListener) {
    mobileViewport.addEventListener("change", handleViewportChange);
  } else {
    mobileViewport.addListener(handleViewportChange);
  }
}

function setupContactForm() {
  const form = document.getElementById("contactForm") as HTMLFormElement | null;
  const status = document.getElementById("formStatus");

  if (!form) return;

  const selectedCopy = copy[currentLanguage];

  if (/[?&]enviado=1/.test(window.location.search)) {
    if (status) {
      status.textContent = selectedCopy.formSuccess;
    }

    if (window.history && window.history.replaceState) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + "#contact"
      );
    }
  }

  form.addEventListener("submit", event => {
    const liveCopy = copy[currentLanguage];
    const action = form.getAttribute("action") || "";
    const accessKey = form.querySelector<HTMLInputElement>('input[name="access_key"]')?.value ?? "";
    const keyConfigured = accessKey.trim() !== "" && !accessKey.includes("COLE_SUA_CHAVE");

    if (!action.trim() || !keyConfigured) {
      event.preventDefault();

      const formData = new FormData(form);

      const name = formData.get("name") || "Novo lead";
      const email = formData.get("email") || "";
      const message = formData.get("message") || "";

      const isEnglish = currentLanguage === "en";
      const subject =
        (isEnglish ? "Portfolio contact — " : "Contato pelo portfólio — ") + name;

      const body =
        message +
        (isEnglish ? "\n\nName: " : "\n\nNome: ") + name +
        (isEnglish ? "\nEmail: " : "\nE-mail: ") + email;

      window.location.href =
        "mailto:" + liveCopy.mailtoLink +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (status) {
        status.textContent = liveCopy.formFallback;
      }

      return;
    }

    const button = form.querySelector<HTMLButtonElement>("button[type='submit']");

    if (button) {
      button.disabled = true;
    }

    if (status) {
      status.textContent = liveCopy.formSending;
    }
  });
}

function setupScrollSpy() {
  const links = Array.from(document.querySelectorAll<HTMLElement>(".nav-links a[href^='#']"));
  if (!links.length) return;

  const targets = links
    .map(link => {
      const id = link.getAttribute("href");
      // #home é o <main>, que contém todas as seções e nunca deixa de cruzar a tela;
      // observar o hero faz "Início" voltar a ficar ativo ao subir a página.
      const target = id === "#home" ? ".hero" : id;
      const section = target ? document.querySelector<HTMLElement>(target) : null;
      return section ? { link, section } : null;
    })
    .filter((target): target is { link: HTMLElement; section: HTMLElement } => target !== null);

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        targets.forEach(({ link, section }) => {
          const current = section === entry.target;
          link.classList.toggle("active", current);
          if (current) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      }
    });
  }, { rootMargin: "-40% 0px -50% 0px", threshold: 0 });

  targets.forEach(({ section }) => observer.observe(section));
}

function setupBackToTop() {
  const main = document.getElementById("home");
  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.className = "back-to-top";
  backBtn.textContent = "↑";
  backBtn.hidden = true;
  backBtn.setAttribute("aria-label", copy[currentLanguage].backToTop);
  document.body.appendChild(backBtn);

  backBtn.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (main) main.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  const toggle = () => {
    const visible = window.scrollY > 320;
    if (!visible && document.activeElement === backBtn && main) main.focus({ preventScroll: true });
    backBtn.hidden = !visible;
    backBtn.classList.toggle("visible", visible);
  };

  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
}

// Menus de currículo: fecham ao clicar fora, ao escolher uma opção e com Esc.
function setupResumeMenus() {
  const menus = Array.from(document.querySelectorAll<HTMLDetailsElement>(".cv-menu"));

  const closeAll = (except: HTMLDetailsElement): void => {
    menus.forEach(menu => {
      if (menu !== except) menu.open = false;
    });
  };

  menus.forEach(menu => {
    menu.addEventListener("toggle", () => {
      if (menu.open) closeAll(menu);
    });
    menu.querySelectorAll<HTMLElement>("a").forEach(link => {
      link.addEventListener("click", () => {
        menu.open = false;
      });
    });
  });

  document.addEventListener("click", event => {
    menus.forEach(menu => {
      if (menu.open && !menu.contains(event.target as Node)) menu.open = false;
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    menus.forEach(menu => {
      if (!menu.open) return;
      const hadFocus = menu.contains(document.activeElement);
      menu.open = false;
      if (hadFocus) menu.querySelector<HTMLElement>("summary")?.focus();
    });
  });
}

function setupProjectFilters() {
  document.querySelectorAll<HTMLElement>("[data-filter]").forEach(button => {
    button.addEventListener("click", () => applyProjectFilter(button.dataset.filter as Filter));
  });
}

// Luz que segue o cursor na borda dos cards. A posição vai para variáveis CSS.
function setupSpotlight() {
  const container = document.getElementById("projects");
  if (!container) return;

  container.addEventListener("pointermove", event => {
    const card = (event.target as HTMLElement).closest<HTMLElement>(".project");
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - box.left}px`);
    card.style.setProperty("--my", `${event.clientY - box.top}px`);
  });
}

let toastTimer: number | undefined;

function showToast(message: string): void {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}


/** Copia o e-mail e informa se a cópia realmente aconteceu. */
async function copyEmail(): Promise<boolean> {
  const selectedCopy = copy[currentLanguage];

  try {
    // Sem HTTPS ou em navegadores antigos, clipboard não existe e cai no catch.
    await navigator.clipboard.writeText(selectedCopy.mailtoLink);
    showToast(selectedCopy.toastEmailCopied);
    return true;
  } catch (error) {
    showToast(selectedCopy.toastEmailManual);
    return false;
  }
}

function setupCopyEmailButton(): void {
  const button = document.getElementById("copyEmailBtn");
  if (!button) return;

  let timer: number | undefined;
  const restoreLabel = () => {
    button.textContent = copy[currentLanguage].copyEmailBtn;
  };

  button.addEventListener("click", async () => {
    const copied = await copyEmail();
    window.clearTimeout(timer);
    if (!copied) {
      // Uma cópia anterior pode ter deixado "Copiado!" no botão.
      restoreLabel();
      return;
    }
    button.textContent = copy[currentLanguage].emailCopiedBtn;
    timer = window.setTimeout(restoreLabel, 2000);
  });
}




const hasPrerender = document.querySelector("#projects article") !== null;
setLanguage(currentLanguage, !hasPrerender || currentLanguage !== "br");

setupLanguageButtons();
setupProjectFilters();
setupResumeMenus();
setupSpotlight();
setupMobileMenu();
setupContactForm();
setupCopyEmailButton();
setupScrollSpy();
setupBackToTop();

