import type { CopyDict, Lang, LocalizedText, Project, Service } from "./types";

export const skills: LocalizedText[] = [
  "Python",
  "Pandas",
  "SQL",
  "PostgreSQL",
  "ETL",
  "Java",
  "Spring Boot",
  { br: "APIs REST", en: "REST APIs" },
  "TypeScript",
  "React",
  "Node.js",
  "Docker",
  "GitHub Actions",
  "Pytest",
  "JUnit 5",
  "Git & GitHub",
  "Streamlit",
  "Plotly",
  "Power BI",
  "DAX",
  "Power Query",
  "Data Visualization",
  "Data Storytelling",
  "Statistical Analysis",
  "A/B Testing",
  { br: "Excel Avançado", en: "Advanced Excel" }
];

export const copy: Record<Lang, CopyDict> = {
  br: {
    skipLink: "Pular para o conteúdo",
    mainNavLabel: "Navegação principal",
    languageLabel: "Idioma",
    available: "Disponível para vagas remotas • Brasil / Mundo",
    navHome: "Início",
    navAbout: "Sobre",
    navPortfolio: "Projetos",
    navServices: "Capacidades",
    navContact: "Contato",
    menuOpen: "Abrir menu",
    menuLabel: "Menu de navegação",
    heroGreeting: "OLÁ, EU SOU SÉRGIO MEYER.",
    heroTitle: "DATA & SOFTWARE ENGINEER.",
    tagline: "Dado confiável, código testado, decisão mais rápida.",
    heroDescription:
      "Sou engenheiro de dados e de software. Construo pipelines em Python e SQL e APIs em Java e TypeScript, sempre com testes automatizados e CI rodando a cada push.",

    ctaProjects: "Ver projetos",
    ctaContact: "Fale comigo",

    bubbleValue: "2 PRs",
    bubbleLabel: "MotherML (Bayer)",

    heroImageAlt: "Sérgio Meyer, engenheiro de dados e software",
    aboutImageAlt: "Foto de Sérgio Meyer",

    aboutEyebrow: "Sobre mim",
    aboutTitle: "Engenharia de dados e software, com cabeça de negócio.",
    aboutText1:
      "Sou Sérgio Meyer, engenheiro de dados e de software. Construo pipelines de ETL em Python e SQL, audito bancos de dados e desenvolvo sistemas backend e full-stack com Java, Spring Boot, TypeScript e React.",
    aboutText2:
      "Antes da engenharia, trabalhei com análise comercial e inteligência de vendas em FMCG, distribuição e varejo: gestão analítica de uma carteira de 4.000 clientes ativos e suporte estratégico a uma equipe de 50 vendedores.",
    aboutText3:
      "É esse histórico que me dá vantagem prática: entendo o problema comercial por trás do dado, da execução em loja ao comportamento do shopper, e construo a solução de ponta a ponta.",


    skillsTitle: "Skills & Ferramentas",

    projectsEyebrow: "Portfolio",
    projectsTitle: "Projetos que você pode abrir agora",
    projectsDescription:
      "Demo primeiro. Código, testes e decisões de arquitetura logo atrás, para quem quiser auditar.",
    filterGroupLabel: "Filtrar projetos",
    filterAll: "Todos",
    filterOpenNow: "Abrir agora",
    filterData: "Dados",
    filterBackend: "Backend",
    filterFullstack: "Full-stack",
    statusLive: "Ao vivo",
    statusInteractiveDemo: "Demo interativa",
    statusCaseStudy: "Estudo de caso",
    statusOpenSource: "Open source",
    openLive: "Abrir ao vivo",
    testSimulation: "Testar simulação",
    viewCode: "Código",
    demoPending: "Demo em republicação",
    opensInNewTab: "abre em nova aba",


    cvData: "Data & Analytics (PDF)",
    cvSoftware: "Software & Backend (PDF)",
    ciAlt: "Status do CI",
    toastEmailCopied: "E-mail copiado.",
    copyEmailBtn: "Copiar e-mail",
    emailCopiedBtn: "Copiado!",
    toastEmailManual: "Não foi possível copiar. O e-mail é sergio.gabriel.meyer10@gmail.com",

    servicesEyebrow: "Capacidades",
    servicesTitle: "O que eu levo para um time de engenharia.",
    servicesDescription:
      "Da coleta do dado à API e ao dashboard: a camada de dados e a de aplicação, com testes automatizados em cada entrega.",

    contactEyebrow: "Contato",
    contactTitle: "Procurando um engenheiro de dados e software para o seu time?",
    contactDescription:
      "Mande uma mensagem pelo formulário — ela chega direto no meu e-mail. Se preferir, copie o endereço ao lado.",

    contact1: "Cascavel, Paraná, Brasil",
    contact2: "Português (nativo) • Inglês (proficiência profissional)",
    contact3: "Aberto a oportunidades remotas",

    name: "Nome",
    email: "E-mail",
    message: "Mensagem",
    namePlaceholder: "Seu nome",
    emailPlaceholder: "seuemail@empresa.com",
    messagePlaceholder: "Conte um pouco sobre seu desafio de dados, dashboard ou automação.",
    send: "Enviar mensagem",

    footer: "Todos os direitos reservados.",

    backToTop: "Voltar ao topo",
    menuClose: "Fechar menu",
    mailtoLink: "sergio.gabriel.meyer10@gmail.com",
    formSuccess: "Mensagem enviada! Obrigado pelo contato — respondo em breve.",
    formSending: "Enviando...",
    formFallback: "Seu navegador abriu seu programa de e-mail com a mensagem pronta. Se nada aconteceu, escreva direto para sergio.gabriel.meyer10@gmail.com"
  },

  en: {
    skipLink: "Skip to content",
    mainNavLabel: "Main navigation",
    languageLabel: "Language",
    available: "Available for Remote Roles • Brazil / Worldwide",
    navHome: "Home",
    navAbout: "About",
    navPortfolio: "Portfolio",
    navServices: "Core Capabilities",
    navContact: "Contact",
    menuOpen: "Open menu",
    menuLabel: "Navigation menu",
    heroGreeting: "HI, I AM SÉRGIO MEYER.",
    heroTitle: "DATA & SOFTWARE ENGINEER.",
    tagline: "Reliable data, tested code, faster decisions.",
    heroDescription:
      "I am a data and software engineer. I build pipelines in Python and SQL and APIs in Java and TypeScript, always with automated tests and CI running on every push.",

    ctaProjects: "View Projects",
    ctaContact: "Contact",

    bubbleValue: "2 PRs",
    bubbleLabel: "MotherML (Bayer)",

    heroImageAlt: "Sérgio Meyer, data and software engineer",
    aboutImageAlt: "Photo of Sérgio Meyer",

    aboutEyebrow: "About me",
    aboutTitle: "Data and software engineering, grounded in the business.",
    aboutText1:
      "I'm Sérgio Meyer, a data and software engineer. I build ETL pipelines in Python and SQL, audit databases, and develop backend and full-stack systems with Java, Spring Boot, TypeScript, and React.",
    aboutText2:
      "Before engineering, I worked in commercial analytics and sales intelligence across FMCG, distribution, and retail — managing the analytical routines for a portfolio of 4,000 active customers and providing strategic support to a 50-person sales team.",
    aboutText3:
      "That background is my practical edge: I understand the commercial problem behind the data, from store execution to shopper behavior, and I build the solution end to end.",


    skillsTitle: "Skills & Tools",

    projectsEyebrow: "Portfolio",
    projectsTitle: "Projects you can open right now",
    projectsDescription:
      "Demo first. Code, tests and architecture decisions right behind it, for anyone who wants to audit.",
    filterGroupLabel: "Filter projects",
    filterAll: "All",
    filterOpenNow: "Open now",
    filterData: "Data",
    filterBackend: "Backend",
    filterFullstack: "Full-stack",
    statusLive: "Live",
    statusInteractiveDemo: "Interactive demo",
    statusCaseStudy: "Case study",
    statusOpenSource: "Open source",
    openLive: "Open live",
    testSimulation: "Test simulation",
    viewCode: "Code",
    demoPending: "Demo being republished",
    opensInNewTab: "opens in a new tab",


    cvData: "Data & Analytics (PDF)",
    cvSoftware: "Software & Backend (PDF)",
    ciAlt: "CI status",
    toastEmailCopied: "Email copied.",
    copyEmailBtn: "Copy Email",
    emailCopiedBtn: "Copied!",
    toastEmailManual: "Could not copy. The email is sergio.gabriel.meyer10@gmail.com",

    servicesEyebrow: "Core Capabilities",
    servicesTitle: "What I bring to an engineering team.",
    servicesDescription:
      "From data collection to APIs and dashboards: the data layer and the application layer, with automated tests in every delivery.",

    contactEyebrow: "Contact",
    contactTitle: "Looking for a data and software engineer for your team?",
    contactDescription:
      "Send a message through the form — it lands straight in my inbox. Or copy the email address beside it.",

    contact1: "Cascavel, Paraná, Brazil",
    contact2: "Portuguese (Native) • English (Professional Working Proficiency)",
    contact3: "Open to remote opportunities",

    name: "Name",
    email: "Email",
    message: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@company.com",
    messagePlaceholder: "Tell me a bit about your data, dashboard, or automation challenge.",
    send: "Send message",

    footer: "All rights reserved.",

    backToTop: "Back to top",
    menuClose: "Close menu",
    mailtoLink: "sergio.gabriel.meyer10@gmail.com",
    formSuccess: "Message sent! Thanks for reaching out — I will reply shortly.",
    formSending: "Sending...",
    formFallback: "Your browser opened your email app with the message ready to send. If nothing happened, write directly to sergio.gabriel.meyer10@gmail.com"
  }
};

export const projects: Project[] = [
  {
    title: "Mercavel — Comparador de Preços",
    titleEn: "Mercavel — Price Comparison",
    slug: "mercavel",
    status: "live",
    summary: "Comparador de preços de Cascavel: mercados, postos e farmácias, com cesta comparada e data da coleta.",
    summaryEn: "Price comparison for Cascavel: supermarkets, gas stations and pharmacies, with a compared basket and collection dates.",
    proof: "Ao vivo sem cadastro • 46 estabelecimentos conferidos em 26/12/2026",
    proofEn: "Live, no sign-up • 46 establishments checked on Dec 26, 2026",
    image: "assets/projects/mercavel.svg",
    imageAlt: "Painel visual de Mercavel — Comparador de Preços",
    imageAltEn: "Visual panel for Mercavel — Price Comparison",
    categories: ["open-now", "data", "fullstack"],
    category: "Data Engineering & Full-Stack",
    categoryEn: "Data Engineering & Full-Stack",
    technologies: ["TypeScript", "React", "Node.js", "Supabase", "Vitest", "GitHub Actions"],
    repoUrl: "https://github.com/sergiomeyer23/Mercavel",
    ci: "https://github.com/sergiomeyer23/Mercavel/actions/workflows/ci.yml/badge.svg?branch=main",
    demoUrl: "https://www.mercavel.com.br/",
    featured: true
  },
  {
    title: "Science Fit — Motor de Treino & Nutrição Baseado em Evidências",
    titleEn: "Science Fit — Evidence-Based Training & Nutrition Engine",
    slug: "science-fit",
    status: "case-study",
    summary: "Motor de treino e nutrição baseado em evidências: TDEE dinâmico, volume muscular e autorregulação por sono.",
    summaryEn: "Evidence-based training and nutrition engine: dynamic TDEE, muscle volume landmarks and sleep autoregulation.",
    proof: "Estudo de caso • demo em republicação (link anterior fora do ar em 26/12/2026)",
    proofEn: "Case study • demo being republished (previous link was down on Dec 26, 2026)",
    image: "assets/projects/science-fit.svg",
    imageAlt: "Painel visual de Science Fit — Motor de Treino & Nutrição Baseado em Evidências",
    imageAltEn: "Visual panel for Science Fit — Evidence-Based Training & Nutrition Engine",
    categories: ["fullstack", "data"],
    category: "Full-Stack & Ciência do Esporte",
    categoryEn: "Full-Stack & Sports Science",
    technologies: ["TypeScript", "Next.js", "PostgreSQL", "Vitest"]
  },
  {
    title: "Mangos — Gestão de Caixa com IA",
    titleEn: "Mangos — Cash Management with AI",
    slug: "mangos",
    status: "interactive-demo",
    summary: "Gestão de caixa em linguagem natural para microempreendedores, com cálculo determinístico e diagnóstico simples.",
    summaryEn: "Natural-language cash management for micro-entrepreneurs, with deterministic math and a plain-language diagnosis.",
    proof: "Demo pública sem cadastro • 28 autotestes no repositório",
    proofEn: "Public demo, no sign-up • 28 self-tests in the repository",
    image: "assets/projects/mangos.svg",
    imageAlt: "Painel visual de Mangos — Gestão de Caixa com IA",
    imageAltEn: "Visual panel for Mangos — Cash Management with AI",
    categories: ["open-now", "fullstack"],
    category: "AI for Impact • Natural Language to Structured Data",
    categoryEn: "AI for Impact • Natural Language to Structured Data",
    technologies: ["JavaScript", "Google Gemini", "Chart.js", "localStorage", "SheetJS"],
    repoUrl: "https://github.com/sergiomeyer23/Mangos",
    demoUrl: "https://sergiomeyer23.github.io/Mangos/"
  },
  {
    title: "Olist Sales Performance Analysis",
    titleEn: "Olist Sales Performance Analysis",
    slug: "olist",
    status: "case-study",
    summary: "Análise de vendas de e-commerce: sazonalidade, Pareto, frete, atraso e satisfação em dashboard Streamlit.",
    summaryEn: "E-commerce sales analysis: seasonality, Pareto, freight, delays and satisfaction in a Streamlit dashboard.",
    proof: "96 mil pedidos e R$ 13,2M analisados • 9 CSVs, 20 funções, 6 abas",
    proofEn: "96k orders and BRL 13.2M analyzed • 9 CSVs, 20 functions, 6 tabs",
    image: "assets/projects/olist.svg",
    imageAlt: "Painel visual de Olist Sales Performance Analysis",
    imageAltEn: "Visual panel for Olist Sales Performance Analysis",
    categories: ["data"],
    category: "E-commerce Analytics & Customer/Seller Insights",
    categoryEn: "E-commerce Analytics & Customer/Seller Insights",
    technologies: ["Python", "Pandas", "Plotly", "Streamlit", "Pytest"],
    repoUrl: "https://github.com/sergiomeyer23/olist-sales-performance-analysis",
    ci: "https://img.shields.io/github/check-runs/sergiomeyer23/olist-sales-performance-analysis/main?label=CI"
  },
  {
    title: "MotherML (Bayer-Group)",
    titleEn: "MotherML (Bayer-Group)",
    slug: "motherml",
    status: "open-source",
    summary: "Dois PRs mergeados no framework de ML da Bayer: correção do bug de str.lstrip e validação sem vazamento por scaffold.",
    summaryEn: "Two merged PRs in Bayer's ML framework: the str.lstrip bug fix and scaffold-based leakage-free validation.",
    proof: "PR #91 e PR #106 mergeados, com testes de regressão",
    proofEn: "PR #91 and PR #106 merged, with regression tests",
    image: "assets/projects/motherml.svg",
    imageAlt: "Painel visual de MotherML (Bayer-Group)",
    imageAltEn: "Visual panel for MotherML (Bayer-Group)",
    categories: ["open-now", "data"],
    primaryLinks: [
      { label: "Ver PR #91", labelEn: "View PR #91", url: "https://github.com/Bayer-Group/MotherML/pull/91" },
      { label: "Ver PR #106", labelEn: "View PR #106", url: "https://github.com/Bayer-Group/MotherML/pull/106" }
    ],
    category: "Open Source & Machine Learning",
    categoryEn: "Open Source & Machine Learning",
    technologies: ["Python", "Scikit-Learn", "RDKit", "Cross-validation"],
    repoUrl: "https://github.com/Bayer-Group/MotherML",
    ci: "https://github.com/Bayer-Group/MotherML/actions/workflows/workflow.yml/badge.svg"
  },
  {
    title: "WEG Equity Pipeline",
    titleEn: "WEG Equity Pipeline",
    slug: "weg-equity-pipeline",
    status: "case-study",
    summary: "Pipeline de dados da CVM e cotações para múltiplos e valuation DCF da WEG. Não é recomendação de investimento.",
    summaryEn: "CVM filings and quotes pipeline for WEG multiples and DCF valuation. Not investment advice.",
    proof: "Execução --mock determinística, sem chave de API",
    proofEn: "Deterministic --mock run, no API key needed",
    image: "assets/projects/weg-equity-pipeline.svg",
    imageAlt: "Painel visual de WEG Equity Pipeline",
    imageAltEn: "Visual panel for WEG Equity Pipeline",
    categories: ["data", "backend"],
    category: "Data Engineering & Quantitative Finance",
    categoryEn: "Data Engineering & Quantitative Finance",
    technologies: ["Python", "Pandas", "Streamlit", "Pytest", "GitHub Actions"],
    repoUrl: "https://github.com/sergiomeyer23/weg_equity_pipeline",
    ci: "https://img.shields.io/github/check-runs/sergiomeyer23/weg_equity_pipeline/main?label=CI"
  },
  {
    title: "Expense Tracker API",
    titleEn: "Expense Tracker API",
    slug: "expense-tracker-api",
    status: "case-study",
    summary: "API REST de finanças pessoais em camadas, com Flyway, OpenAPI (Swagger), Actuator e erros RFC 7807.",
    summaryEn: "Layered personal-finance REST API with Flyway, OpenAPI (Swagger), Actuator and RFC 7807 errors.",
    proof: "CI no GitHub Actions • PostgreSQL via Docker Compose",
    proofEn: "GitHub Actions CI • PostgreSQL via Docker Compose",
    image: "assets/projects/expense-tracker-api.svg",
    imageAlt: "Painel visual de Expense Tracker API",
    imageAltEn: "Visual panel for Expense Tracker API",
    categories: ["backend"],
    category: "Backend & REST API",
    categoryEn: "Backend & REST API",
    technologies: ["Java 21", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Flyway", "OpenAPI", "Actuator", "Docker Compose", "JUnit 5", "GitHub Actions"],
    repoUrl: "https://github.com/sergiomeyer23/expense-tracker-api",
    ci: "https://github.com/sergiomeyer23/expense-tracker-api/actions/workflows/ci.yml/badge.svg"
  },
  {
    title: "Print Guard: Impressão Agendada com Confirmação",
    titleEn: "Print Guard: Scheduled Printing with Confirmation",
    slug: "print-guard",
    status: "case-study",
    summary: "CLI que só marca o dia como concluído depois que o job sai da fila de impressão; sem confirmação, fica unknown.",
    summaryEn: "CLI that marks the day done only after the print job leaves the queue; unconfirmed outcomes stay unknown.",
    proof: "Testes com injeção de falhas • fila real validada no CI • ainda não em impressora física",
    proofEn: "Fault-injection tests • real print queue validated in CI • not yet on a physical printer",
    image: "assets/projects/print-guard.svg",
    imageAlt: "Painel visual de Print Guard: Impressão Agendada com Confirmação",
    imageAltEn: "Visual panel for Print Guard: Scheduled Printing with Confirmation",
    categories: ["backend"],
    category: "Windows Automation & Failure Recovery",
    categoryEn: "Windows Automation & Failure Recovery",
    technologies: ["Python", "SQLite", "PowerShell", "ReportLab", "GitHub Actions"],
    repoUrl: "https://github.com/sergiomeyer23/print-guard",
    ci: "https://img.shields.io/github/check-runs/sergiomeyer23/print-guard/main?label=CI"
  },
  {
    title: "FalowAI",
    titleEn: "FalowAI",
    slug: "falowai",
    status: "case-study",
    summary: "Plataforma de inglês adaptativo com laboratório de pronúncia, progresso e gamificação anti-farming de XP.",
    summaryEn: "Adaptive English platform with a pronunciation lab, progress tracking and anti-farming XP gamification.",
    proof: "Regras anti-farming de XP testadas no backend",
    proofEn: "Anti-farming XP rules tested in the backend",
    image: "assets/projects/falowai.svg",
    imageAlt: "Painel visual de FalowAI",
    imageAltEn: "Visual panel for FalowAI",
    categories: ["fullstack", "backend"],
    category: "Full-Stack & EdTech",
    categoryEn: "Full-Stack & EdTech",
    technologies: ["TypeScript", "Next.js", "Java", "Spring Boot"],
    repoUrl: "https://github.com/sergiomeyer23/FalowAI"
  },
  {
    title: "Automação de Relatório de Vendas",
    titleEn: "Sales Report Automation",
    slug: "automacao-vendas",
    status: "case-study",
    summary: "Lê planilhas de vendas, valida linhas e gera relatório Excel com resumo, vendas por produto e top 5.",
    summaryEn: "Reads sales spreadsheets, validates rows and generates an Excel report with summary, sales by product and top 5.",
    proof: "Relatório com 3 abas • CI no GitHub Actions",
    proofEn: "3-tab report • GitHub Actions CI",
    image: "assets/projects/automacao-vendas.svg",
    imageAlt: "Painel visual de Automação de Relatório de Vendas",
    imageAltEn: "Visual panel for Sales Report Automation",
    categories: ["data", "backend"],
    category: "Excel Automation & Data Quality",
    categoryEn: "Excel Automation & Data Quality",
    technologies: ["Java", "Apache POI", "Maven", "JUnit 5"],
    repoUrl: "https://github.com/sergiomeyer23/automacao-planilha",
    ci: "https://img.shields.io/github/check-runs/sergiomeyer23/automacao-planilha/main?label=CI"
  }

];

export const services: Service[] = [
  {
    icon: "ETL",
    title: "Data Pipelines & ETL",
    titleEn: "Data Pipelines & ETL",
    description:
      "Extração, limpeza e organização de dados, com testes e execução agendada, para cortar trabalho manual e dar confiança aos números.",
    descriptionEn:
      "Extraction, cleaning and organization of data, with tests and scheduled runs, to cut manual work and make the numbers trustworthy.",
    items: ["Python / Pandas", "SQL / PostgreSQL", "GitHub Actions"],
    itemsEn: ["Python / Pandas", "SQL / PostgreSQL", "GitHub Actions"]
  },

  {
    icon: "API",
    title: "Backend & APIs",
    titleEn: "Backend & APIs",
    description:
      "APIs REST em camadas, com validação, tratamento de erros e ambiente reproduzível em Docker, prontas para receber testes automatizados.",
    descriptionEn:
      "Layered REST APIs with validation, error handling and a reproducible Docker environment, ready for automated tests.",
    items: ["Java / Spring Boot", "PostgreSQL", "JUnit 5 / Docker Compose"],
    itemsEn: ["Java / Spring Boot", "PostgreSQL", "JUnit 5 / Docker Compose"]
  },

  {
    icon: "BI",
    title: "Analytics & Dashboards",
    titleEn: "Analytics & Dashboards",
    description:
      "Análises exploratórias, Pareto, segmentações e dashboards para acompanhar metas, cobertura, ruptura e performance comercial.",
    descriptionEn:
      "Exploratory analyses, Pareto, segmentation and dashboards to track targets, coverage, stockouts and commercial performance.",
    items: ["Power BI / Streamlit", "KPIs comerciais", "A/B Testing"],
    itemsEn: ["Power BI / Streamlit", "Commercial KPIs", "A/B Testing"]
  }
];


