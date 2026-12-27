const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

test.beforeEach(async ({ page }, testInfo) => {
  const localOrigin = new URL(testInfo.project.use.baseURL).origin;

  // Nenhuma chamada externa é necessária para testar o portfólio.
  await page.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin === localOrigin) {
      await route.continue();
    } else if (url.hostname === "api.web3forms.com") {
      await route.fulfill({
        status: 200,
        contentType: "text/html; charset=utf-8",
        body: "<p>Envio simulado; nenhuma mensagem foi enviada.</p>"
      });
    } else {
      await route.abort();
    }
  });
});

test("renderiza o conteúdo principal e os links internos", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));

  await page.goto("./");

  await expect(page).toHaveTitle(/Sérgio Meyer \| Data & Software Engineer/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("DATA & SOFTWARE ENGINEER");
  await expect(page.locator("#projects article").first()).toBeVisible();
  await expect(page.locator("#projects").getByRole("heading", { name: "Olist Sales Performance Analysis" })).toBeVisible();
  await expect(page.locator("#servicesGrid article").first()).toBeVisible();
  await expect(page.locator("#skills .skill").first()).toBeVisible();

  const missingTargets = await page.locator('a[href^="#"]').evaluateAll(links =>
    links.map(link => link.getAttribute("href"))
      .filter(href => href.length > 1 && !document.getElementById(href.slice(1)))
  );
  expect(missingTargets).toEqual([]);
  expect(pageErrors).toEqual([]);
});

for (const width of [320, 375, 768, 981, 1440]) {
  test(`mantém a proporção natural da foto Sobre em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");

    const portrait = page.locator(".portrait-card img");
    await portrait.scrollIntoViewIfNeeded();
    await expect.poll(() => portrait.evaluate(image => image.naturalWidth)).toBe(1024);

    const dimensions = await portrait.evaluate(image => {
      const rect = image.getBoundingClientRect();
      const style = getComputedStyle(image);
      return {
        width: rect.width,
        height: rect.height,
        naturalWidth: image.naturalWidth,
        naturalHeight: image.naturalHeight,
        objectFit: style.objectFit,
        objectPosition: style.objectPosition
      };
    });

    expect(dimensions.naturalHeight).toBe(1003);
    expect(dimensions.width).toBeGreaterThan(0);
    expect(dimensions.height).toBeGreaterThan(0);
    const renderedRatio = dimensions.width / dimensions.height;
    const naturalRatio = dimensions.naturalWidth / dimensions.naturalHeight;
    expect(Math.abs(renderedRatio / naturalRatio - 1)).toBeLessThan(0.01);
    expect(dimensions.objectFit).toBe("cover");
    expect(dimensions.objectPosition).toBe("50% 35%");
  });
}

test("os projetos apontam para repositórios HTTPS e o currículo está disponível", async ({ page, request }) => {
  await page.goto("./");

  const repositoryLinks = page.locator("#projects .project-actions a:has([data-btnrepo])");
  expect(await repositoryLinks.count()).toBeGreaterThan(0);
  for (const link of await repositoryLinks.all()) {
    await expect(link).toHaveAttribute("href", /^https:\/\/github\.com\//);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }

  for (const version of ["data", "software"]) {
    const cv = await request.get(`assets/curriculo-sergio-meyer-${version}.pdf`);
    expect(cv.ok()).toBeTruthy();
    expect(cv.headers()["content-type"]).toContain("application/pdf");
  }

  const preview = await request.get("assets/og-image.png");
  expect(preview.ok()).toBeTruthy();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /assets\/og-image\.png$/);
});

test("o menu de currículo fica só na nav, oferece as duas versões e fecha com Esc", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".hero .cv-menu")).toHaveCount(0);
  await expect(page.locator(".hero .cta-row > a")).toHaveCount(2);
  const menu = page.locator("header .cv-menu");
  const links = menu.locator("a");

  await expect(links.first()).toBeHidden();
  await menu.locator("summary").click();
  await expect(links).toHaveCount(2);
  await expect(links.nth(0)).toHaveAttribute("href", "assets/curriculo-sergio-meyer-data.pdf");
  await expect(links.nth(1)).toHaveAttribute("href", "assets/curriculo-sergio-meyer-software.pdf");

  await page.keyboard.press("Escape");
  await expect(links.first()).toBeHidden();
  await expect(menu.locator("summary")).toBeFocused();

  await page.locator('.actions [data-lang="en"]').click();
  await menu.locator("summary").click();
  await expect(links.nth(0)).toContainText("Data & Analytics (PDF)");
});

test("os cards mostram o badge de CI e o Expense Tracker cita Flyway, Swagger e Actuator", async ({ page }) => {
  await page.goto("./");
  const card = page.locator("#projects article", { hasText: "Expense Tracker API" });

  await expect(card).toHaveCount(1);
  await expect(card).toContainText("Flyway");
  await expect(card).toContainText("Swagger");
  await expect(card).toContainText("Actuator");
  await expect(card.locator("img.ci-badge")).toHaveAttribute("src", /expense-tracker-api\/actions\/workflows\/ci\.yml\/badge\.svg$/);
  await expect(card.locator("img.ci-badge")).toHaveAttribute("alt", /Status do CI/);
  await expect(page.locator("#projects img.ci-badge").first()).toBeAttached();
});

test("a lista de projetos tem os destaques de engenharia e não tem exercícios básicos", async ({ page }) => {
  await page.goto("./");
  const projects = page.locator("#projects");

  for (const name of ["Mercavel", "WEG Equity Pipeline", "MotherML", "Expense Tracker API", "FalowAI"]) {
    await expect(projects.getByRole("heading", { name: new RegExp(name) })).toHaveCount(1);
  }
  await expect(projects.getByRole("heading", { name: /Pandas Fundamentos/ })).toHaveCount(0);
  await expect(projects.getByRole("heading", { name: /Retail Sales Analyzer/ })).toHaveCount(0);
  const mother = page.locator("#projects article", { hasText: "MotherML" });
  await expect(mother.locator("a[href='https://github.com/Bayer-Group/MotherML/pull/91']")).toHaveCount(1);
  await expect(mother.locator("a[href='https://github.com/Bayer-Group/MotherML/pull/106']")).toHaveCount(1);
  await expect(mother).toContainText("PR #91");
  await expect(mother).toContainText("PR #106");
});

test("os filtros por área reorganizam o grid e sobrevivem à troca de idioma", async ({ page }) => {
  await page.goto("./");
  const cards = page.locator("#projects article:visible");
  const total = await cards.count();
  expect(total).toBeGreaterThan(5);

  await page.getByRole("button", { name: "Abrir agora", exact: true }).click();
  await expect(page.getByRole("button", { name: "Abrir agora", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(cards).toHaveCount(3);
  await expect(cards.first()).toContainText("Mercavel");

  await page.locator('.actions [data-lang="en"]').click();
  await expect(cards).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Open now", exact: true })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Backend", exact: true }).click();
  await expect(cards.first()).toBeVisible();
  for (const card of await cards.all()) {
    const categories = await card.getAttribute("data-categories");
    expect(categories.split(" ")).toContain("backend");
  }

  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(cards).toHaveCount(total);
});


test("o card do Print Guard aparece nos dois idiomas com o repositório correto", async ({ page }) => {
  await page.goto("./");

  const card = page.locator("#projects article", { hasText: "Print Guard" });
  await expect(card).toHaveCount(1);
  await expect(card.locator("[data-btnrepo]").locator("xpath=ancestor::a")).toHaveAttribute(
    "href",
    "https://github.com/sergiomeyer23/print-guard"
  );
  await expect(card).toContainText("Testes com injeção de falhas");

  await page.locator('.actions [data-lang="en"]').click();
  await expect(card).toContainText("Fault-injection tests");
  await expect(card).toContainText("Scheduled Printing with Confirmation");
});

test("demo-first: ordem, chips, CTAs honestos e Science Fit como estudo de caso", async ({ page }) => {
  await page.goto("./");

  await expect(page.getByRole("heading", { name: "Projetos que você pode abrir agora" })).toBeVisible();
  const cards = page.locator("#projects article");
  await expect(cards).toHaveCount(10);
  await expect(cards.first()).toContainText("Mercavel");
  await expect(cards.first().locator(".status-chip")).toHaveText("Ao vivo");
  await expect(cards.first().locator("a.btn-primary")).toHaveAttribute("href", "https://www.mercavel.com.br/");
  await expect(cards.first().locator("[data-btnrepo]")).toHaveText("Código");

  const science = page.locator("#projects article", { hasText: "Science Fit" });
  await expect(science.locator(".status-chip")).toHaveText("Estudo de caso");
  await expect(science.locator("a[href*='science-fit']")).toHaveCount(0);
  await expect(science).toContainText("demo em republicação");

  const mangos = page.locator("#projects article", { hasText: "Mangos" });
  await expect(mangos.locator(".status-chip")).toHaveText("Demo interativa");
  await expect(mangos.locator("a.btn-primary")).toHaveAttribute("href", "https://sergiomeyer23.github.io/Mangos/");

  const mother = page.locator("#projects article", { hasText: "MotherML" });
  await expect(mother.locator(".status-chip")).toHaveText("Open source");
  await expect(mother.locator("a[href$='/pull/91']")).toHaveCount(1);
  await expect(mother.locator("a[href$='/pull/106']")).toHaveCount(1);

  for (const card of await cards.all()) {
    await expect(card.locator(".status-chip")).toHaveCount(1);
    await expect(card.locator("img.project-image")).toHaveCount(1);
    const alt = await card.locator("img.project-image").getAttribute("alt");
    expect(alt.length).toBeGreaterThan(10);
  }
  await expect(page.locator("#projects a[href='#']")).toHaveCount(0);
});

test("troca o idioma e o mantém após recarregar", async ({ page }) => {
  await page.goto("./");

  await expect(page.locator('.actions [data-lang="br"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('.actions [data-lang="en"]')).toHaveAttribute("aria-pressed", "false");
  await page.locator('.actions [data-lang="en"]').click();
  await expect(page.locator('.actions [data-lang="br"]')).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator('.actions [data-lang="en"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".actions .lang")).toHaveAccessibleName("Language");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle(/Sérgio Meyer \| Data & Software Engineer/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("DATA & SOFTWARE ENGINEER");
  await expect(page.locator("#projects [data-btnrepo]").first()).toHaveText("Code");
  expect(await page.evaluate(() => localStorage.getItem("portfolio-lang"))).toBe("en");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("DATA & SOFTWARE ENGINEER");

  await page.locator('.actions [data-lang="br"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("#projects [data-btnrepo]").first()).toHaveText("Código");
});

test("continua funcionando quando o armazenamento está indisponível", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Armazenamento indisponível no teste");
      }
    });
  });

  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("#projects article").first()).toBeVisible();
  await page.locator('.actions [data-lang="en"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("ignora um idioma salvo que não existe", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("portfolio-lang", "es"));
  await page.goto("./");

  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("#projects [data-btnrepo]").first()).toHaveText("Código");
});

test("valida o contato e envia apenas para o serviço simulado", async ({ page }) => {
  await page.goto("./");
  const form = page.locator("#contactForm");
  const submit = form.getByRole("button", { name: "Enviar mensagem" });

  expect(await form.evaluate(element => element.checkValidity())).toBe(false);
  await form.locator('input[name="name"]').fill("Pessoa de teste");
  await form.locator('input[name="email"]').fill("teste@example.com");
  await form.locator('textarea[name="message"]').fill("Mensagem simulada para os testes.");
  expect(await form.evaluate(element => element.checkValidity())).toBe(true);

  await form.locator('input[name="access_key"]').evaluate(input => {
    input.value = "chave-de-teste";
  });
  const submission = page.waitForRequest(request =>
    request.url().startsWith("https://api.web3forms.com/submit") && request.method() === "POST"
  );
  await submit.click();
  const sentRequest = await submission;
  const fields = new URLSearchParams(sentRequest.postData());

  expect(fields.get("name")).toBe("Pessoa de teste");
  expect(fields.get("email")).toBe("teste@example.com");
  expect(fields.get("message")).toBe("Mensagem simulada para os testes.");
  expect(fields.get("access_key")).toBe("chave-de-teste");
  await expect(page.getByText("Envio simulado; nenhuma mensagem foi enviada.")).toBeVisible();
});

test("o atalho para o conteúdo transfere o foco ao conteúdo principal", async ({ page }) => {
  await page.goto("./");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#home")).toBeFocused();
  await page.keyboard.press("Tab");
  const firstAction = page.locator(".hero .btn-primary").first();
  await expect(firstAction).toBeFocused();
  expect(await firstAction.evaluate(element => element.matches(":focus-visible"))).toBe(true);
  expect(await firstAction.evaluate(element => parseFloat(getComputedStyle(element).outlineWidth))).toBeGreaterThanOrEqual(2);
});

test("o botão voltar ao topo só recebe foco quando visível", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const button = page.locator(".back-to-top");

  await expect(button).toBeHidden();
  await expect(button).toHaveAttribute("hidden", "");
  await page.keyboard.press("Tab");
  await page.evaluate(() => window.scrollTo(0, 900));
  await expect(button).toBeVisible();
  await button.focus();
  await expect(button).toBeFocused();
  expect(await button.evaluate(element => element.matches(":focus-visible"))).toBe(true);
  await page.keyboard.press("Enter");
  await expect(page.locator("main#home")).toBeFocused();
  await expect(button).toBeHidden();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("preserva o foco ao ocultar o botão por rolagem", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await page.evaluate(() => window.scrollTo(0, 900));
  const button = page.locator(".back-to-top");
  await expect(button).toBeVisible();
  await button.focus();
  await expect(button).toBeFocused();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(button).toBeHidden();
  await expect(page.locator("main#home")).toBeFocused();
});

for (const width of [320, 1440]) {
  test(`o botão de voltar ao topo não cobre os links do rodapé em ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height: 720 });
    await page.goto("./");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const button = page.locator(".back-to-top");
    await expect(button).toBeVisible();
    const buttonBox = await button.boundingBox();

    for (const name of ["GitHub", "LinkedIn", "E-mail"]) {
      const link = page.locator("footer").getByRole("link", { name, exact: true });
      await expect(link).toBeVisible();
      const linkBox = await link.boundingBox();
      const overlap = linkBox.x < buttonBox.x + buttonBox.width &&
        linkBox.x + linkBox.width > buttonBox.x &&
        linkBox.y < buttonBox.y + buttonBox.height &&
        linkBox.y + linkBox.height > buttonBox.y;
      expect(overlap, `${name} não deve ficar coberto pelo botão`).toBe(false);
    }
  });
}

const wcagTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const scenario of [
  "desktop em português com botão destacado",
  "desktop em inglês com botão destacado",
  "mobile em português com menu aberto",
  "mobile em inglês com menu aberto"
]) {
  test(`não apresenta violações automáticas WCAG em ${scenario}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const isMobile = scenario.startsWith("mobile");
    const isEnglish = scenario.includes("inglês");
    if (isMobile) await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("./");
    if (isMobile) {
      await page.locator("#menuBtn").click();
      if (isEnglish) await page.locator('#mobileMenu [data-lang="en"]').click();
    } else {
      if (isEnglish) await page.locator('.actions [data-lang="en"]').click();
      await page.locator(".hero .btn-primary").hover();
    }

    const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
    const violations = results.violations.map(violation => ({
      id: violation.id,
      targets: violation.nodes.map(node => node.target)
    }));
    expect(violations).toEqual([]);
  });
}

test.describe("em telas móveis", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("abre e fecha o menu pelo teclado e pelos links", async ({ page }) => {
    await page.goto("./");
    const button = page.locator("#menuBtn");
    const menu = page.locator("#mobileMenu");

    await expect(button).toHaveAccessibleName("Abrir menu");
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(button).toHaveAccessibleName("Fechar menu");
    await expect(button.locator(".menu-icon")).toHaveText("×");
    await expect(menu).toBeVisible();
    await expect(menu).toHaveRole("navigation");
    await expect(button).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(menu.getByRole("link", { name: "Início" })).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button.locator(".menu-icon")).toHaveText("☰");
    await expect(button).toBeFocused();

    await button.click();
    await menu.getByRole("link", { name: "Projetos" }).click();
    await expect(page).toHaveURL(/#portfolio$/);
    await expect(menu).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });

  test("traduz os nomes acessíveis do menu", async ({ page }) => {
    await page.goto("./");
    const button = page.locator("#menuBtn");
    const menu = page.locator("#mobileMenu");

    await button.click();
    await menu.getByRole("button", { name: "EN" }).click();
    await expect(menu.getByRole("button", { name: "EN" })).toHaveAttribute("aria-pressed", "true");
    await expect(menu.getByRole("button", { name: "BR" })).toHaveAttribute("aria-pressed", "false");
    await expect(menu.locator(".mobile-lang")).toHaveAccessibleName("Language");
    await expect(page.locator("header nav")).toHaveAccessibleName("Main navigation");
    await expect(menu).toHaveAccessibleName("Navigation menu");
    await expect(button).toHaveAccessibleName("Close menu");

    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
    await expect(button).toHaveAccessibleName("Open menu");
  });

  test("oferece os dois currículos no menu móvel", async ({ page }) => {
    await page.goto("./");
    await page.locator("#menuBtn").click();
    const links = page.locator('#mobileMenu a[href$=".pdf"]');

    await expect(links).toHaveCount(2);
    await expect(links.nth(0)).toBeVisible();
    await expect(links.nth(0)).toHaveAccessibleName("CV Data & Analytics (PDF)");
    await expect(links.nth(1)).toBeVisible();
    await expect(links.nth(1)).toHaveAccessibleName("CV Software & Backend (PDF)");
  });

  test("devolve o foco ao botão do menu ao baixar um currículo", async ({ page }) => {
    await page.goto("./");
    const button = page.locator("#menuBtn");
    const menu = page.locator("#mobileMenu");

    for (const name of ["CV Data & Analytics (PDF)", "CV Software & Backend (PDF)"]) {
      await button.click();
      await menu.getByRole("link", { name }).focus();
      const download = page.waitForEvent("download");
      await page.keyboard.press("Enter");
      expect((await download).suggestedFilename()).toMatch(/^curriculo-sergio-meyer-.+\.pdf$/);
      await expect(menu).toBeHidden();
      await expect(button).toBeFocused();
    }

    // Links de âncora seguem para a seção, sem puxar o foco de volta ao botão.
    await button.click();
    await menu.getByRole("link", { name: "Projetos" }).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#portfolio$/);
    await expect(menu).toBeHidden();
    await expect(button).not.toBeFocused();
  });

  test("fecha o menu ao clicar fora", async ({ page }) => {
    await page.goto("./");
    await page.locator("#menuBtn").click();
    await expect(page.locator("#mobileMenu")).toBeVisible();
    await page.locator("header .logo").click();
    await expect(page.locator("#mobileMenu")).toBeHidden();
  });

  test("fecha ao sair com Tab sem prender o foco", async ({ page }) => {
    await page.goto("./");
    const button = page.locator("#menuBtn");
    const menu = page.locator("#mobileMenu");

    await button.click();
    await menu.getByRole("button", { name: "EN" }).focus();
    await page.keyboard.press("Tab");

    await expect(menu).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(".hero .btn-primary").first()).toBeFocused();
  });

  test("fecha ao mudar para o layout de desktop", async ({ page }) => {
    await page.goto("./");
    const button = page.locator("#menuBtn");
    const menu = page.locator("#mobileMenu");

    await button.click();
    await menu.getByRole("link", { name: "Sobre" }).focus();
    await page.setViewportSize({ width: 981, height: 900 });

    await expect(menu).toBeHidden();
    await expect(menu).toHaveAttribute("hidden", "");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(".nav-links a").first()).toBeFocused();

    await page.setViewportSize({ width: 375, height: 812 });
    await expect(menu).toBeHidden();
  });

  test("permite alcançar todo o menu em uma tela de pouca altura", async ({ page }) => {
    await page.setViewportSize({ width: 667, height: 320 });
    await page.goto("./");
    await page.locator("#menuBtn").click();
    const menu = page.locator("#mobileMenu");
    const lastButton = menu.getByRole("button", { name: "EN" });

    await expect(menu).toBeVisible();
    const menuBox = await menu.boundingBox();
    expect(menuBox.y + menuBox.height).toBeLessThanOrEqual(320);
    expect(await menu.evaluate(element => element.scrollHeight > element.clientHeight)).toBe(true);

    await lastButton.focus();
    const buttonBox = await lastButton.boundingBox();
    expect(buttonBox.y).toBeGreaterThanOrEqual(menuBox.y);
    expect(buttonBox.y + buttonBox.height).toBeLessThanOrEqual(menuBox.y + menuBox.height + 1);
  });
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("mantém o contato direto e o formulário disponíveis", async ({ page }) => {
    await page.goto("./");

    await expect(page.getByRole("heading", { level: 1 })).toContainText("DATA & SOFTWARE ENGINEER");
    // Cards pré-renderizados no HTML: visíveis mesmo sem JavaScript.
    await expect(page.locator("#projects").getByRole("heading", { name: /Mercavel/ })).toBeVisible();
      await expect(page.locator("#servicesGrid article").first()).toBeVisible();
    await expect(page.locator("#skills .skill").first()).toBeVisible();
    await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
    await expect(page.locator("#contactForm")).toHaveAttribute("action", "https://api.web3forms.com/submit");
    await expect(page.locator("#contactForm")).toHaveAttribute("method", "POST");
  });
});

test("posicionamento: sem #OPENTOWORK, marca alinhada, capacidades e copiar e-mail", async ({ page }) => {
  await page.addInitScript(() => {
    window.__copied = "";
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async text => { window.__copied = text; } }
    });
  });
  await page.goto("./");

  await expect(page.locator("body")).not.toContainText("#OPENTOWORK");
  await expect(page.locator(".available")).toContainText("Disponível para vagas remotas • Brasil / Mundo");
  await expect(page.locator("header .logo")).toContainText("SÉRGIO MEYER");
  await expect(page.locator("footer")).toContainText("SÉRGIO MEYER");
  await expect(page.locator("#capabilities")).toContainText("O que eu levo para um time de engenharia.");
  await expect(page.locator(".nav-links a[href='#capabilities']")).toContainText("Capacidades");
  await expect(page.locator("#contact")).toContainText("Português (nativo) • Inglês (proficiência profissional)");
  await expect(page.locator("#contact")).not.toContainText("B1");
  await expect(page.locator("#servicesGrid article")).toHaveCount(3);

  const copyButton = page.locator("#copyEmailBtn");
  await expect(copyButton).toContainText("Copiar e-mail");
  await copyButton.click();
  await expect(copyButton).toContainText("Copiado!");
  expect(await page.evaluate(() => window.__copied)).toBe("sergio.gabriel.meyer10@gmail.com");

  await page.locator('.actions [data-lang="en"]').click();
  await expect(page.locator(".available")).toContainText("Available for Remote Roles • Brazil / Worldwide");
  await expect(page.locator("#capabilities")).toContainText("What I bring to an engineering team.");
  await expect(page.locator("#contact")).toContainText("Portuguese (Native) • English (Professional Working Proficiency)");
});

test("o menu destaca Início de novo ao voltar para o topo", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const active = page.locator(".nav-links a.active");

  await expect(active).toHaveText("Início");
  await page.locator("#about").evaluate(section => section.scrollIntoView());
  await expect(active).toHaveText("Sobre");
  await expect(active).toHaveAttribute("aria-current", "true");
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(active).toHaveText("Início");
  await expect(page.locator(".nav-links a[aria-current]")).toHaveCount(1);
});

test("a seção ativa do menu tem um indicador além da cor, sem deslocar o layout", async ({ page }) => {
  await page.goto("./");
  const active = page.locator(".nav-links a.active");
  await expect(active).toHaveText("Início");

  const barWidth = link => parseFloat(getComputedStyle(link, "::after").borderBottomWidth) || 0;
  expect(await active.evaluate(barWidth)).toBeGreaterThanOrEqual(2);
  expect(await page.locator(".nav-links a:not(.active)").first().evaluate(barWidth)).toBe(0);

  const [withBar, withoutBar] = await active.evaluate(link => {
    const measure = () => JSON.stringify(link.getBoundingClientRect());
    const before = measure();
    link.classList.remove("active");
    return [before, measure()];
  });
  expect(withoutBar).toBe(withBar);
});

test("só confirma a cópia do e-mail quando ela funciona", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: () => Promise.reject(new Error("Cópia bloqueada no teste")) }
    });
  });
  await page.goto("./");

  const copyButton = page.locator("#copyEmailBtn");
  await copyButton.click();
  await expect(page.locator("#toast")).toContainText("Não foi possível copiar");
  // Leitura imediata: o rótulo "Copiado!" some sozinho e um expect com espera o esconderia.
  expect((await copyButton.textContent()).trim()).toBe("Copiar e-mail");
});

test("uma falha logo após copiar desfaz a confirmação no idioma atual", async ({ page }) => {
  await page.addInitScript(() => {
    window.__copyFails = false;
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: () => window.__copyFails ? Promise.reject(new Error("Cópia bloqueada no teste")) : Promise.resolve()
      }
    });
  });
  // Relógio parado: o rótulo só pode voltar pela falha, nunca pelo temporizador de 2 s.
  await page.clock.install();
  await page.goto("./");
  await page.clock.pauseAt(Date.now() + 60_000);
  const copyButton = page.locator("#copyEmailBtn");

  for (const { lang, copied, original, failure } of [
    { lang: "br", copied: "Copiado!", original: "Copiar e-mail", failure: "Não foi possível copiar" },
    { lang: "en", copied: "Copied!", original: "Copy Email", failure: "Could not copy" }
  ]) {
    await page.locator(`.actions [data-lang="${lang}"]`).click();
    await page.evaluate(() => { window.__copyFails = false; });
    await copyButton.click();
    await expect(copyButton).toHaveText(copied);

    await page.evaluate(() => { window.__copyFails = true; });
    await copyButton.click();
    await expect(page.locator("#toast")).toContainText(failure);
    await expect(copyButton).toHaveText(original);
  }

  // O temporizador da primeira cópia foi cancelado: não encurta uma confirmação posterior.
  await page.evaluate(() => { window.__copyFails = false; });
  await copyButton.click();
  await expect(copyButton).toHaveText("Copied!");
  await page.clock.runFor(1900);
  await expect(copyButton).toHaveText("Copied!");
  await page.clock.runFor(200);
  await expect(copyButton).toHaveText("Copy Email");
});

test("a versão em inglês não deixa textos em português", async ({ page }) => {
  await page.goto("./");
  await page.locator('.actions [data-lang="en"]').click();

  await expect(page.locator("#skills")).toContainText("REST APIs");
  await expect(page.locator("#skills")).toContainText("Advanced Excel");
  await expect(page.locator("#skills")).not.toContainText("Avançado");
  await expect(page.locator("footer").getByRole("link", { name: "Email", exact: true })).toBeVisible();
  await expect(page.locator(".photo-inner img")).toHaveAttribute("alt", "Sérgio Meyer, data and software engineer");
  await expect(page.locator(".portrait-card img")).toHaveAttribute("alt", "Photo of Sérgio Meyer");
  await expect(page.locator("#about")).toContainText("4,000 active customers");

  for (const card of await page.locator("#projects article").all()) {
    const title = await card.locator("h3").textContent();
    await expect(card.locator("img.project-image")).toHaveAttribute("alt", `Visual panel for ${title}`);
  }

  await page.locator('.actions [data-lang="br"]').click();
  await expect(page.locator("#skills")).toContainText("Excel Avançado");
  await expect(page.locator(".portrait-card img")).toHaveAttribute("alt", "Foto de Sérgio Meyer");
});

test("os links dos cards têm nomes acessíveis únicos e avisam sobre a nova aba", async ({ page }) => {
  await page.goto("./");
  const mercavel = page.locator("#projects article").first();
  await expect(mercavel.getByRole("link", {
    name: "Código: Mercavel — Comparador de Preços (abre em nova aba)",
    exact: true
  })).toBeVisible();

  const names = await page.locator("#projects .project-actions a").evaluateAll(links =>
    links.map(link => link.getAttribute("aria-label"))
  );
  expect(names).not.toContain(null);
  expect(new Set(names).size).toBe(names.length);

  for (const { lang, notice } of [
    { lang: "br", notice: "(abre em nova aba)" },
    { lang: "en", notice: "(opens in a new tab)" }
  ]) {
    await page.locator(`.actions [data-lang="${lang}"]`).click();
    const links = await page.locator("#projects .project-actions a").evaluateAll(elements =>
      elements.map(element => ({
        name: element.getAttribute("aria-label") ?? "",
        visibleText: element.querySelector("span").textContent.trim(),
        title: element.closest("article").querySelector("h3").textContent.trim()
      }))
    );
    expect(links.length).toBe(names.length);
    expect(new Set(links.map(link => link.name)).size).toBe(links.length);
    for (const { name, visibleText, title } of links) {
      expect(visibleText).not.toBe("");
      expect(name).toBe(`${visibleText}: ${title} ${notice}`);
    }
  }
});

test("o formulário identifica nome e e-mail para preenchimento automático", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator('#contactForm input[name="name"]')).toHaveAttribute("autocomplete", "name");
  await expect(page.locator('#contactForm input[name="email"]')).toHaveAttribute("autocomplete", "email");
});

test("os metadados de compartilhamento e os dados estruturados são válidos", async ({ page, request }) => {
  await page.goto("./");
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(data["@type"]).toBe("ProfilePage");
  expect(data.mainEntity["@type"]).toBe("Person");
  expect(data.mainEntity.name).toBe("Sérgio Meyer");

  const icon = await request.get(await page.locator('link[rel="apple-touch-icon"]').getAttribute("href"));
  expect(icon.headers()["content-type"]).toBe("image/png");
  const png = await icon.body();
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([180, 180]);

  // Decodificar no navegador detecta arquivo corrompido, não só cabeçalho errado.
  const ogSize = await page.evaluate(async () => {
    const image = new Image();
    image.src = "assets/og-image.png";
    await image.decode();
    return [String(image.naturalWidth), String(image.naturalHeight)];
  });
  expect(ogSize).toEqual([
    await page.locator('meta[property="og:image:width"]').getAttribute("content"),
    await page.locator('meta[property="og:image:height"]').getAttribute("content")
  ]);

  for (const selector of [".photo-inner img", ".portrait-card img"]) {
    const photo = page.locator(selector);
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate(image => image.currentSrc)).toMatch(/sergio-open-to-work\.webp$/);
    await expect.poll(() => photo.evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
  }
});

for (const width of [320, 768, 981, 1100, 1440]) {
  test(`nenhum conteúdo ultrapassa a largura da tela em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("./");

    for (const language of ["br", "en"]) {
      // O seletor visível muda com a largura: no layout móvel ele fica dentro do menu.
      const menuButton = page.locator("#menuBtn");
      const isMobile = await menuButton.isVisible();
      if (isMobile) await menuButton.click();
      await page.locator(`${isMobile ? "#mobileMenu" : ".actions"} [data-lang="${language}"]`).click();
      await expect(page.locator("html")).toHaveAttribute("lang", language === "br" ? "pt-BR" : "en");
      if (isMobile) await menuButton.click();
      const overflowing = await page.locator("header *, main *, footer *").evaluateAll(elements =>
        elements
          .filter(element => {
            const box = element.getBoundingClientRect();
            // O campo antispam (.honey) fica fora da borda esquerda de propósito.
            const pastLeft = box.left < -1 && !element.matches(".honey");
            return box.width > 0 && (box.right > window.innerWidth + 1 || pastLeft);
          })
          .map(element => `${element.tagName}.${element.className}`)
      );
      expect(overflowing, `idioma ${language}`).toEqual([]);
    }
  });
}

test("página enxuta: sem mundo, telemetria, cases, benchmark, terminal ou paleta", async ({ page }) => {
  await page.goto("./");

  for (const selector of ["#mundo", ".world", "#telemetry", "#opensource", "#cases", "#benchmark", "#dagRoot", "#adrRoot", "#term", "#cmd", "#cmdOpen"]) {
    await expect(page.locator(selector)).toHaveCount(0);
  }
  await expect(page.locator(".nav-links a")).toHaveCount(5);
  await expect(page.locator(".nav-links")).not.toContainText("Estudos de caso");
  await expect(page.locator("#projects article")).toHaveCount(10);
  await expect(page.locator("#servicesGrid article")).toHaveCount(3);
  await expect(page.locator("#projects article").first()).toContainText("46 estabelecimentos");
  await expect(page.locator("#projects article").first().locator("a.btn-primary")).toHaveAttribute("href", "https://www.mercavel.com.br/");

  await page.locator('.actions [data-lang="en"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#projects article").first()).toContainText("46 establishments");
  await expect(page.locator(".nav-links")).not.toContainText("Case studies");
});
