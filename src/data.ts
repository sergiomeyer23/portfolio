import type { CaseStudy, CopyDict, Lang, Project, Service } from "./types";

export const skills: string[] = [
  "Python",
  "Pandas",
  "SQL",
  "PostgreSQL",
  "ETL",
  "Java",
  "Spring Boot",
  "APIs REST",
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
  "Excel Avançado"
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
    navCases: "Estudos de caso",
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

    heroStatLabel1: "PRs no MotherML (Bayer)",
    heroStatLabel2: "pedidos reais analisados",
    heroStatLabel3: "shards de coleta paralela",
    bubbleValue: "2 PRs",
    bubbleLabel: "MotherML (Bayer)",

    aboutEyebrow: "Sobre mim",
    aboutTitle: "Engenharia de dados e software, com cabeça de negócio.",
    aboutText1:
      "Sou Sérgio Meyer, engenheiro de dados e de software. Construo pipelines de ETL em Python e SQL, audito bancos de dados e desenvolvo sistemas backend e full-stack com Java, Spring Boot, TypeScript e React.",
    aboutText2:
      "Antes da engenharia, trabalhei com análise comercial e inteligência de vendas em FMCG, distribuição e varejo: gestão analítica de uma carteira de 4.000 clientes ativos e suporte estratégico a uma equipe de 50 vendedores.",
    aboutText3:
      "É esse histórico que me dá vantagem prática: entendo o problema comercial por trás do dado, da execução em loja ao comportamento do shopper, e construo a solução de ponta a ponta.",

    mini1: "pipelines automatizados",
    mini2: "extração e análise",
    mini3: "APIs e interfaces",

    skillsTitle: "Skills & Ferramentas",

    projectsEyebrow: "Portfolio",
    projectsTitle: "Projetos publicados, com código para conferir.",
    projectsDescription:
      "Pipelines, APIs e análises publicados no GitHub. Filtre por área para ver só o que interessa.",
    filterGroupLabel: "Filtrar projetos por área",
    filterAll: "Todos",
    filterData: "Data & Analytics",
    filterSoftware: "Software & Backend",
    filterOss: "Open Source",

    ossEyebrow: "Open Source",
    ossTitle: "Contribuições ao MotherML, da Bayer.",
    ossText:
      "O MotherML é um framework de machine learning em Python, mantido pelo grupo Bayer e usado em predição de propriedades moleculares e em dados de transcriptômica. Enviei dois PRs para ele.",
    ossPr91: "Correção no Model Registry: nomes de algoritmo corrompidos por lstrip, com testes de regressão",
    ossPr106: "Murcko Scaffold Grouping: validação cruzada sem vazamento entre compostos parecidos",

    cmdButton: "Buscar",
    cmdTitle: "Navegar pelo portfólio",
    cmdInputLabel: "Buscar comando",
    cmdPlaceholder: "Digite um comando",
    cmdEmpty: "Nenhum comando encontrado.",
    cmdProjects: "Ir para Projetos",
    cmdOss: "Ir para Open Source",
    cmdCases: "Ir para Estudos de caso",
    cmdCapabilities: "Ir para Capacidades",
    cmdContact: "Ir para Contato",
    cmdFilterData: "Filtrar projetos: Data & Analytics",
    cmdFilterSoftware: "Filtrar projetos: Software & Backend",
    cmdFilterOss: "Filtrar projetos: Open Source",
    cmdFilterAll: "Mostrar todos os projetos",
    cmdLanguage: "Mudar idioma para English",
    cmdCopyEmail: "Copiar e-mail",
    cmdCvData: "Baixar currículo: Data & Analytics (PDF)",
    cmdCvSoftware: "Baixar currículo: Software & Backend (PDF)",
    cmdTerminal: "Abrir terminal interativo",
    cmdScienceFit: "Abrir Science Fit (app ao vivo)",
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
    casesEyebrow: "Estudos de caso",
    casesTitle: "De problema a decisão.",
    casesDescription:
      "Problemas reais, a abordagem que usei e o resultado.",
    caseProblem: "Problema",
    caseApproach: "Arquitetura e decisões",
    caseDiagram: "Diagrama de arquitetura",
    caseResult: "Resultado",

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
    viewRepo: "Ver repositório",
    viewDemo: "Ver demo",

    backToTop: "Voltar ao topo",
    menuClose: "Fechar menu",
    mailtoLink: "sergio.gabriel.meyer10@gmail.com",
    emailBtn: "Enviar e-mail",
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
    navCases: "Case studies",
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

    heroStatLabel1: "PRs in MotherML (Bayer)",
    heroStatLabel2: "real orders analyzed",
    heroStatLabel3: "parallel collection shards",
    bubbleValue: "2 PRs",
    bubbleLabel: "MotherML (Bayer)",

    aboutEyebrow: "About me",
    aboutTitle: "Data and software engineering, grounded in the business.",
    aboutText1:
      "I'm Sérgio Meyer, a data and software engineer. I build ETL pipelines in Python and SQL, audit databases, and develop backend and full-stack systems with Java, Spring Boot, TypeScript, and React.",
    aboutText2:
      "Before engineering, I worked in commercial analytics and sales intelligence across FMCG, distribution, and retail — managing the analytical routines for a 4,000-customer portfolio and supporting a 50-person sales team.",
    aboutText3:
      "That background is my practical edge: I understand the commercial problem behind the data, from store execution to shopper behavior, and I build the solution end to end.",

    mini1: "automated pipelines",
    mini2: "extraction & analysis",
    mini3: "APIs and interfaces",

    skillsTitle: "Skills & Tools",

    projectsEyebrow: "Portfolio",
    projectsTitle: "Published projects, with code you can inspect.",
    projectsDescription:
      "Pipelines, APIs and analyses published on GitHub. Filter by area to see only what matters to you.",
    filterGroupLabel: "Filter projects by area",
    filterAll: "All",
    filterData: "Data & Analytics",
    filterSoftware: "Software & Backend",
    filterOss: "Open Source",

    ossEyebrow: "Open Source",
    ossTitle: "Contributions to MotherML, by Bayer.",
    ossText:
      "MotherML is a Python machine learning framework maintained by the Bayer group and used for molecular property prediction and transcriptomics data. I have sent it two PRs.",
    ossPr91: "Model Registry fix: algorithm names corrupted by lstrip, with regression tests",
    ossPr106: "Murcko Scaffold Grouping: cross-validation without leakage between similar compounds",

    cmdButton: "Search",
    cmdTitle: "Navigate the portfolio",
    cmdInputLabel: "Search command",
    cmdPlaceholder: "Type a command",
    cmdEmpty: "No command found.",
    cmdProjects: "Go to Projects",
    cmdOss: "Go to Open Source",
    cmdCases: "Go to Case studies",
    cmdCapabilities: "Go to Core Capabilities",
    cmdContact: "Go to Contact",
    cmdFilterData: "Filter projects: Data & Analytics",
    cmdFilterSoftware: "Filter projects: Software & Backend",
    cmdFilterOss: "Filter projects: Open Source",
    cmdFilterAll: "Show all projects",
    cmdLanguage: "Switch language to Português",
    cmdCopyEmail: "Copy email",
    cmdCvData: "Download résumé: Data & Analytics (PDF)",
    cmdCvSoftware: "Download résumé: Software & Backend (PDF)",
    cmdTerminal: "Open interactive terminal",
    cmdScienceFit: "Open Science Fit (live app)",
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
    casesEyebrow: "Case studies",
    casesTitle: "From problem to decision.",
    casesDescription:
      "Real problems, the approach I took and the result.",
    caseProblem: "Problem",
    caseApproach: "Architecture & Decisions",
    caseDiagram: "Architecture diagram",
    caseResult: "Result",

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
    viewRepo: "View repository",
    viewDemo: "View demo",

    backToTop: "Back to top",
    menuClose: "Close menu",
    mailtoLink: "sergio.gabriel.meyer10@gmail.com",
    emailBtn: "Send email",
    formSuccess: "Message sent! Thanks for reaching out — I will reply shortly.",
    formSending: "Sending...",
    formFallback: "Your browser opened your email app with the message ready to send. If nothing happened, write directly to sergio.gabriel.meyer10@gmail.com"
  }
};

export const projects: Project[] = [
  {
    title: "Science Fit — Motor de Treino & Nutrição Baseado em Evidências",
    titleEn: "Science Fit — Evidence-Based Training & Nutrition Engine",
    category: "Full-Stack & Ciência do Esporte",
    categoryEn: "Full-Stack & Sports Science",
    description:
      "Monorepo TypeScript (Core + Next.js) que modela TDEE/BMR dinâmico, faixas científicas de volume muscular (MEV/MAV/MRV), cálculo de e1RM ajustado por RIR, débito de sono com autorregulação de treino e tendência de peso por média móvel de 7 dias, coberto por 273 testes no core e 126 na interface.",
    descriptionEn:
      "TypeScript monorepo (Core + Next.js) modeling dynamic TDEE/BMR, scientific muscle volume landmarks (MEV/MAV/MRV), RIR-adjusted e1RM estimation, sleep-debt workout autoregulation, and 7-day moving average weight trends, backed by 273 core tests and 126 UI tests.",
    result: "Vitest (273 + 126 testes) • Vercel",
    resultEn: "Vitest (273 + 126 tests) • Vercel",
    technologies: ["TypeScript", "Next.js", "PostgreSQL", "Vitest (273 + 126 tests)"],
    live: "https://science-fit-nine.vercel.app/",
    areas: ["software", "data"],
    featured: true,
    flow: ["Core fisiológico", "Next.js", "PostgreSQL", "Vercel"],
    flowEn: ["Physiology core", "Next.js", "PostgreSQL", "Vercel"]
  },
  {
    title: "Mercavel — Comparador de Preços",
    titleEn: "Mercavel — Price Comparison",
    category: "Data Engineering & Full-Stack",
    categoryEn: "Data Engineering & Full-Stack",
    description:
      "Comparador e rastreador diário de preços entre supermercados de Cascavel/PR. A coleta roda em 4 shards paralelos no GitHub Actions e o pareamento de produtos acontece em duas etapas: EAN exato e uma heurística de marca, nome e gramatura normalizados.",
    descriptionEn:
      "Daily price tracker and comparison across supermarkets in Cascavel/PR. Collection runs in 4 parallel GitHub Actions shards and product matching happens in two steps: exact EAN, then a heuristic on normalized brand, name and weight.",
    result: "Coleta diária em 4 shards • Testes com Vitest",
    resultEn: "Daily collection in 4 shards • Vitest tests",
    technologies: ["TypeScript", "React", "Node.js", "Supabase", "Vitest", "GitHub Actions"],
    repository: "https://github.com/sergiomeyer23/Mercavel",
    ci: "https://img.shields.io/github/check-runs/sergiomeyer23/Mercavel/main?label=CI",
    live: "https://mercavel.vercel.app/",
    areas: ["data", "software"],
    featured: true,
    flow: ["4 shards · Actions", "EAN + heurística", "Supabase", "React + TypeScript"],
    flowEn: ["4 shards · Actions", "EAN + heuristic", "Supabase", "React + TypeScript"]
  },

  {
    title: "Expense Tracker API",
    titleEn: "Expense Tracker API",
    category: "Backend & REST API",
    categoryEn: "Backend & REST API",
    description:
      "API REST de gestão financeira pessoal em camadas (Controller, Service e Repository), com validação por DTOs e erros no formato RFC 7807. O schema é versionado com migrations Flyway, a documentação sai em OpenAPI (Swagger UI), o Actuator expõe a saúde da aplicação e o GitHub Actions roda os testes a cada push. PostgreSQL sobe via Docker Compose.",
    descriptionEn:
      "Personal finance REST API in layers (Controller, Service and Repository), with DTO validation and RFC 7807 error responses. The schema is versioned with Flyway migrations, docs are served as OpenAPI (Swagger UI), Actuator exposes application health and GitHub Actions runs the tests on every push. PostgreSQL runs through Docker Compose.",
    result: "Flyway • Swagger • Actuator • CI",
    resultEn: "Flyway • Swagger • Actuator • CI",
    technologies: ["Java 21", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Flyway", "OpenAPI", "Actuator", "Docker Compose", "JUnit 5", "GitHub Actions"],
    repository: "https://github.com/sergiomeyer23/expense-tracker-api",
    ci: "https://github.com/sergiomeyer23/expense-tracker-api/actions/workflows/ci.yml/badge.svg",
    areas: ["software"],
    flow: ["Controller", "Service", "Repository", "Flyway + PostgreSQL"]
  },

  {
    title: "Olist Sales Performance Analysis",
    titleEn: "Olist Sales Performance Analysis",
    category: "E-commerce Analytics & Customer/Seller Insights",
    categoryEn: "E-commerce Analytics & Customer/Seller Insights",
    description:
      "Pipeline analítico com limpeza de 9 CSVs, cache em Parquet, 20 funções de análise e dashboard Streamlit com 6 abas para investigar sazonalidade, Pareto, frete, atraso e satisfação.",
    descriptionEn:
      "Analytical pipeline covering 9 CSVs, Parquet cache, 20 analysis functions and a 6-tab Streamlit dashboard to explore seasonality, Pareto, freight, delays and satisfaction.",
    result: "R$ 13,2M analisados • 96 mil pedidos",
    resultEn: "BRL 13.2M analyzed • 96k orders",
    technologies: ["Python", "Pandas", "Plotly", "Streamlit", "Pytest"],
    repository: "https://github.com/sergiomeyer23/olist-sales-performance-analysis",
    ci: "https://img.shields.io/github/check-runs/sergiomeyer23/olist-sales-performance-analysis/main?label=CI",
    areas: ["data"],
    flow: ["9 CSVs", "Cache Parquet", "20 funções", "Streamlit"],
    flowEn: ["9 CSVs", "Parquet cache", "20 functions", "Streamlit"]
  },

  {
    title: "Print Guard: Impressão Agendada com Confirmação",
    titleEn: "Print Guard: Scheduled Printing with Confirmation",
    category: "Windows Automation & Failure Recovery",
    categoryEn: "Windows Automation & Failure Recovery",
    description:
      "CLI em Python que gera um relatório em PDF, imprime e só marca o dia como concluído depois que o job sai da fila de impressão. Cada tentativa é gravada num diário SQLite antes do envio, um lock do sistema operacional impede execuções simultâneas e, quando o resultado não pode ser confirmado, o estado fica unknown e nada é reimpresso sozinho. O backend do Windows foi validado numa fila de impressão real no CI, mas ainda não numa impressora física.",
    descriptionEn:
      "Python CLI that renders a PDF report, prints it and marks the day done only after the job leaves the print queue. Each attempt is written to a SQLite journal before sending, an OS-level lock blocks simultaneous runs and, when the outcome can't be confirmed, the state stays unknown and nothing is reprinted automatically. The Windows backend was validated against a real print queue in CI, but not yet on a physical printer.",
    result: "Testes com injeção de falhas • CI em Linux e Windows",
    resultEn: "Fault-injection tests • Linux and Windows CI",
    technologies: ["Python", "SQLite", "PowerShell", "ReportLab", "GitHub Actions"],
    repository: "https://github.com/sergiomeyer23/print-guard",
    ci: "https://img.shields.io/github/check-runs/sergiomeyer23/print-guard/main?label=CI",
    areas: ["software"],
    flow: ["Relatório PDF", "Diário SQLite", "Impressão", "Job saiu da fila"],
    flowEn: ["PDF report", "SQLite journal", "Print", "Job left the queue"]
  },

  {
    title: "Mangos — Gestão de Caixa com IA",
    titleEn: "Mangos — Cash Management with AI",
    category: "AI for Impact • Natural Language to Structured Data",
    categoryEn: "AI for Impact • Natural Language to Structured Data",
    description:
      "Aplicação web de gestão de caixa para jovens microempreendedores: aceita frases como “vendi 6 bolos a 12 e gastei 40 de ingrediente” e converte em lançamentos estruturados, com resultado por produto, sugestão de preço e diagnóstico em linguagem simples. Todo cálculo roda em funções determinísticas testadas (28 autotestes), com o LLM restrito à extração e à redação. Projeto do NAUFest Challenge 2026 (#AIForImpact).",
    descriptionEn:
      "Cash management web app for young micro-entrepreneurs: accepts sentences like “sold 6 cakes at 12 and spent 40 on ingredients” and converts them into structured entries with per-product result, suggested price and plain-language diagnosis. All calculations run in tested deterministic functions (28 self-tests), with the LLM restricted to extraction and wording. NAUFest Challenge 2026 (#AIForImpact) project.",
    result: "28 autotestes • Funciona offline sem IA",
    resultEn: "28 self-tests • Works offline without AI",
    technologies: ["JavaScript", "Google Gemini", "Chart.js", "localStorage", "SheetJS"],
    repository: "https://github.com/sergiomeyer23/Mangos",
    live: "https://sergiomeyer23.github.io/Mangos/",
    areas: ["software"],
    flow: ["Texto livre", "LLM extrai", "Cálculo determinístico", "Diagnóstico"],
    flowEn: ["Free text", "LLM extracts", "Deterministic math", "Diagnosis"]
  },

  {
    title: "FalowAI",
    titleEn: "FalowAI",
    category: "Full-Stack & EdTech",
    categoryEn: "Full-Stack & EdTech",
    description:
      "Plataforma de aprendizado adaptativo de inglês com laboratório de pronúncia, dashboard de progresso e motor de gamificação. As regras anti-farming de XP são testadas no backend.",
    descriptionEn:
      "Adaptive English learning platform with a pronunciation lab, a progress dashboard and a gamification engine. The anti-farming XP rules are tested in the backend.",
    result: "Next.js no front • Spring Boot no back",
    resultEn: "Next.js frontend • Spring Boot backend",
    technologies: ["TypeScript", "Next.js", "Java", "Spring Boot"],
    repository: "https://github.com/sergiomeyer23/FalowAI",
    areas: ["software"],
    flow: ["Pronúncia", "Regras de XP", "Painel de progresso"],
    flowEn: ["Pronunciation", "XP rules", "Progress dashboard"]
  },

  {
    title: "WEG Equity Pipeline",
    titleEn: "WEG Equity Pipeline",
    category: "Data Engineering & Quantitative Finance",
    categoryEn: "Data Engineering & Quantitative Finance",
    description:
      "Pipeline ETL modular que extrai demonstrativos regulatórios da CVM e cotações do Yahoo Finance para a WEG (WEGE3.SA), calcula múltiplos fundamentalistas e roda valuation por Fluxo de Caixa Descontado (DCF). Publica um dashboard interativo e aceita execução determinística com --mock e --live.",
    descriptionEn:
      "Modular ETL pipeline that extracts regulatory statements from CVM and quotes from Yahoo Finance for WEG (WEGE3.SA), computes fundamental multiples and runs a Discounted Cash Flow (DCF) valuation. It publishes an interactive dashboard and supports deterministic runs with --mock and --live.",
    result: "DCF reproduzível: --mock determinístico, --live com dados reais",
    resultEn: "Reproducible DCF: deterministic --mock, --live with real data",
    technologies: ["Python", "Pandas", "Streamlit", "Pytest", "GitHub Actions"],
    repository: "https://github.com/sergiomeyer23/weg_equity_pipeline",
    ci: "https://img.shields.io/github/check-runs/sergiomeyer23/weg_equity_pipeline/main?label=CI",
    areas: ["data"],
    featured: true,
    flow: ["CVM + Yahoo Finance", "ETL", "Múltiplos + DCF", "Streamlit"],
    flowEn: ["CVM + Yahoo Finance", "ETL", "Multiples + DCF", "Streamlit"]
  },

  {
    title: "MotherML (Bayer-Group)",
    titleEn: "MotherML (Bayer-Group)",
    category: "Open Source & Machine Learning",
    categoryEn: "Open Source & Machine Learning",
    description:
      "Contribuições para o framework de Machine Learning em Python mantido pelo grupo Bayer, usado em predição de propriedades moleculares e dados de transcriptômica. O PR #91 corrige um bug no registro de modelos: o nome do algoritmo era derivado com str.lstrip, que remove caracteres e não um prefixo, então um módulo como m_mlp virava \"lp\" e não era encontrado. Incluí testes de regressão. O PR #106 adiciona um transformer que agrupa compostos por scaffold de Murcko na validação cruzada, evitando vazamento de dados entre moléculas parecidas.",
    descriptionEn:
      "Contributions to the Python Machine Learning framework maintained by the Bayer group, used for molecular property prediction and transcriptomics data. PR #91 fixes a bug in the model registry: the algorithm name was derived with str.lstrip, which strips characters instead of a prefix, so a module like m_mlp became \"lp\" and could not be found. I added regression tests. PR #106 adds a transformer that groups compounds by Murcko scaffold in cross-validation, preventing data leakage between similar molecules.",
    result: "2 PRs com testes de regressão • Bayer-Group",
    resultEn: "2 PRs with regression tests • Bayer-Group",
    technologies: ["Python", "Scikit-Learn", "RDKit", "Cross-validation"],
    repository: "https://github.com/Bayer-Group/MotherML",
    ci: "https://github.com/Bayer-Group/MotherML/actions/workflows/workflow.yml/badge.svg",
    areas: ["oss", "data"],
    featured: true,
    flow: ["PR #91 Registry fix", "PR #106 Scaffold CV"]
  },

  {
    title: "Automação de Relatório de Vendas",
    titleEn: "Sales Report Automation",
    category: "Excel Automation & Data Quality",
    categoryEn: "Excel Automation & Data Quality",
    description:
      "Aplicação Java que lê planilhas de vendas, valida datas, quantidades e preços, filtra o mês de referência e gera um relatório Excel com resumo, vendas por produto e top 5. Linhas inválidas são reportadas em vez de contaminar os totais.",
    descriptionEn:
      "Java application that reads sales spreadsheets, validates dates, quantities and prices, filters the reference month and generates an Excel report with summary, sales by product and top 5. Invalid rows are reported instead of contaminating totals.",
    result: "3 abas • 13 testes • CI",
    resultEn: "3 tabs • 13 tests • CI",
    technologies: ["Java", "Apache POI", "Maven", "JUnit 5"],
    repository: "https://github.com/sergiomeyer23/automacao-planilha",
    ci: "https://img.shields.io/github/check-runs/sergiomeyer23/automacao-planilha/main?label=CI",
    areas: ["data", "software"],
    flow: ["Excel .xlsx", "Validação", "Relatório"],
    flowEn: ["Excel .xlsx", "Validation", "Report"]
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

export const caseStudies: CaseStudy[] = [
  {
    title: "Olist Sales Performance Analysis",
    titleEn: "Olist Sales Performance Analysis",
    challenge:
      "Entender onde estavam concentrados os R$ 13,2M de faturamento e por que alguns vendedores entregavam pior do que outros — sem criar relatório manual todo mês.",
    challengeEn:
      "Understand where the BRL 13.2M in revenue was concentrated and why some sellers underperformed others — without rebuilding a manual report every month.",
    approach:
      "Pipeline de 9 CSVs com cache em Parquet, 20 funções de análise e dashboard Streamlit com 6 abas (sazonalidade, Pareto, frete, atraso, satisfação).",
    approachEn:
      "Pipeline over 9 CSVs with Parquet cache, 20 analysis functions and a 6-tab Streamlit dashboard (seasonality, Pareto, freight, delays, satisfaction).",
    result: "Base analítica reutilizável + Pareto visual por vendedor e categoria.",
    resultEn: "Reusable analytics base + visual Pareto by seller and category.",
    technologies: ["Python", "Pandas", "Plotly", "Streamlit"],
    flow: ["9 CSVs", "Cache Parquet", "20 funções de análise", "Dashboard Streamlit"],
    flowEn: ["9 CSVs", "Parquet cache", "20 analysis functions", "Streamlit dashboard"]
  },
  {
    title: "Mercavel — Comparador de Preços",
    titleEn: "Mercavel — Price Comparison",
    challenge:
      "Consumidor de Cascavel não tinha visibilidade clara de qual mercado era mais barato na semana; comparação manual era inviável.",
    challengeEn:
      "Shoppers in Cascavel had no clear view of which supermarket was cheaper this week; manual comparison was infeasible.",
    approach:
      "Coleta automática diária das APIs públicas de catálogo dos mercados, guardando a data da coleta e o link da oferta; site com tabela por mercado, média por categoria e cesta comparada.",
    approachEn:
      "Automated daily collection from the markets' public catalog APIs, storing the collection date and offer link; site with a per-market table, category averages and a compared basket.",
    result: "Comparação real e auditável entre múltiplos mercados.",
    resultEn: "Real, auditable comparison across multiple markets.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase"],
    flow: ["APIs públicas dos mercados", "Coleta diária", "Supabase", "Tabela + cesta comparada"],
    flowEn: ["Markets' public APIs", "Daily collection", "Supabase", "Table + compared basket"]
  },
  {
    title: "Mangos — Gestão de Caixa com IA",
    titleEn: "Mangos — Cash Management with AI",
    challenge:
      "Microempreendedores jovens perdiam receita por não controlar caixa nem precificar corretamente; digitar formulários não funcionava.",
    challengeEn:
      "Young micro-entrepreneurs lost money by not tracking cash or pricing correctly; form-based entry did not work.",
    approach:
      "Entrada em linguagem natural convertida em lançamentos estruturados; cálculos determinísticos testados (28 autotestes) com LLM restrito à extração/redação.",
    approachEn:
      "Natural-language input turned into structured entries; deterministic, tested calculations (28 self-tests) with the LLM limited to extraction/wording.",
    result: "Funciona offline mesmo sem IA e sugere preço por produto.",
    resultEn: "Works offline without AI and suggests a price per product.",
    technologies: ["JavaScript", "Google Gemini", "Chart.js", "localStorage"],
    flow: ["Texto livre", "LLM extrai", "Cálculo determinístico", "Diagnóstico e preço sugerido"],
    flowEn: ["Free text", "LLM extracts", "Deterministic math", "Diagnosis and suggested price"]
  },
  {
    title: "Print Guard: Impressão Agendada com Confirmação",
    titleEn: "Print Guard: Scheduled Printing with Confirmation",
    challenge:
      "Uma tarefa agendada que imprime um relatório pode terminar com sucesso enquanto nada sai da impressora: o job fica preso na fila ou o computador reinicia no meio do envio. Reimprimir às cegas gera cópias duplicadas, e não reimprimir perde o relatório.",
    challengeEn:
      "A scheduled task that prints a report can finish successfully while nothing comes out of the printer: the job gets stuck in the queue or the computer restarts mid-send. Reprinting blindly creates duplicates, and not reprinting loses the report.",
    approach:
      "Cada tentativa vai para um diário SQLite antes de chamar a impressora e um lock do sistema operacional impede duas execuções ao mesmo tempo. O dia só vira ok quando o job sai da fila. Se o resultado não pode ser confirmado, fica unknown e só uma pessoa decide reimprimir.",
    approachEn:
      "Each attempt goes into a SQLite journal before the printer is called, and an OS-level lock prevents two runs at once. The day only becomes ok when the job leaves the queue. If the outcome can't be confirmed it stays unknown and only a person decides whether to reprint.",
    result: "Falhas viram alertas em vez de silêncio. Testado com injeção de falhas e contra uma fila de impressão real do Windows no CI.",
    resultEn: "Failures become alerts instead of silence. Tested with fault injection and against a real Windows print queue in CI.",
    technologies: ["Python", "SQLite", "PowerShell", "GitHub Actions"],
    flow: ["Relatório PDF", "Diário SQLite + lock", "Fila de impressão", "Confirmação ou unknown"],
    flowEn: ["PDF report", "SQLite journal + lock", "Print queue", "Confirmation or unknown"]
  }
];

