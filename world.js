/* Gerado a partir de src/*.ts por npm run build. Edite os arquivos em src/. */
"use strict";
(() => {
  // src/data.ts
  var projects = [
    {
      title: "Mercavel \u2014 Comparador de Pre\xE7os",
      titleEn: "Mercavel \u2014 Price Comparison",
      slug: "mercavel",
      status: "live",
      summary: "Comparador de pre\xE7os de Cascavel: mercados, postos e farm\xE1cias, com cesta comparada e data da coleta.",
      summaryEn: "Price comparison for Cascavel: supermarkets, gas stations and pharmacies, with a compared basket and collection dates.",
      proof: "Ao vivo sem cadastro \u2022 46 estabelecimentos conferidos em 26/12/2026",
      proofEn: "Live, no sign-up \u2022 46 establishments checked on Dec 26, 2026",
      image: "assets/projects/mercavel.svg",
      imageAlt: "Painel visual de Mercavel \u2014 Comparador de Pre\xE7os",
      imageAltEn: "Visual panel for Mercavel \u2014 Comparador de Pre\xE7os",
      categories: ["open-now", "data", "fullstack"],
      category: "Data Engineering & Full-Stack",
      categoryEn: "Data Engineering & Full-Stack",
      description: "Comparador e rastreador di\xE1rio de pre\xE7os entre mercados, postos e farm\xE1cias de Cascavel/PR. A coleta roda em 4 shards paralelos no GitHub Actions e o pareamento de produtos acontece em duas etapas: EAN exato e uma heur\xEDstica de marca, nome e gramatura normalizados.",
      descriptionEn: "Daily price tracker and comparison across supermarkets, gas stations and pharmacies in Cascavel/PR. Collection runs in 4 parallel GitHub Actions shards and product matching happens in two steps: exact EAN, then a heuristic on normalized brand, name and weight.",
      result: "Coleta di\xE1ria em 4 shards \u2022 Testes com Vitest",
      resultEn: "Daily collection in 4 shards \u2022 Vitest tests",
      technologies: ["TypeScript", "React", "Node.js", "Supabase", "Vitest", "GitHub Actions"],
      repoUrl: "https://github.com/sergiomeyer23/Mercavel",
      ci: "https://img.shields.io/github/check-runs/sergiomeyer23/Mercavel/main?label=CI",
      demoUrl: "https://www.mercavel.com.br/",
      featured: true,
      flow: ["4 shards \xB7 Actions", "EAN + heur\xEDstica", "Supabase", "React + TypeScript"],
      flowEn: ["4 shards \xB7 Actions", "EAN + heuristic", "Supabase", "React + TypeScript"]
    },
    {
      title: "Science Fit \u2014 Motor de Treino & Nutri\xE7\xE3o Baseado em Evid\xEAncias",
      titleEn: "Science Fit \u2014 Evidence-Based Training & Nutrition Engine",
      slug: "science-fit",
      status: "case-study",
      summary: "Motor de treino e nutri\xE7\xE3o baseado em evid\xEAncias: TDEE din\xE2mico, volume muscular e autorregula\xE7\xE3o por sono.",
      summaryEn: "Evidence-based training and nutrition engine: dynamic TDEE, muscle volume landmarks and sleep autoregulation.",
      proof: "Estudo de caso \u2022 demo em republica\xE7\xE3o (link anterior fora do ar em 26/12/2026)",
      proofEn: "Case study \u2022 demo being republished (previous link was down on Dec 26, 2026)",
      image: "assets/projects/science-fit.svg",
      imageAlt: "Painel visual de Science Fit \u2014 Motor de Treino & Nutri\xE7\xE3o Baseado em Evid\xEAncias",
      imageAltEn: "Visual panel for Science Fit \u2014 Motor de Treino & Nutri\xE7\xE3o Baseado em Evid\xEAncias",
      categories: ["fullstack", "data"],
      category: "Full-Stack & Ci\xEAncia do Esporte",
      categoryEn: "Full-Stack & Sports Science",
      description: "Monorepo TypeScript (Core + Next.js) que modela TDEE/BMR din\xE2mico, faixas cient\xEDficas de volume muscular (MEV/MAV/MRV), c\xE1lculo de e1RM ajustado por RIR, d\xE9bito de sono com autorregula\xE7\xE3o de treino e tend\xEAncia de peso por m\xE9dia m\xF3vel de 7 dias.",
      descriptionEn: "TypeScript monorepo (Core + Next.js) modeling dynamic TDEE/BMR, scientific muscle volume landmarks (MEV/MAV/MRV), RIR-adjusted e1RM estimation, sleep-debt workout autoregulation, and 7-day moving average weight trends.",
      result: "Estudo de caso \u2022 demo em republica\xE7\xE3o",
      resultEn: "Case study \u2022 demo being republished",
      technologies: ["TypeScript", "Next.js", "PostgreSQL", "Vitest"],
      flow: ["Core fisiol\xF3gico", "Next.js", "PostgreSQL", "Vercel"],
      flowEn: ["Physiology core", "Next.js", "PostgreSQL", "Vercel"]
    },
    {
      title: "Mangos \u2014 Gest\xE3o de Caixa com IA",
      titleEn: "Mangos \u2014 Cash Management with AI",
      slug: "mangos",
      status: "interactive-demo",
      summary: "Gest\xE3o de caixa em linguagem natural para microempreendedores, com c\xE1lculo determin\xEDstico e diagn\xF3stico simples.",
      summaryEn: "Natural-language cash management for micro-entrepreneurs, with deterministic math and a plain-language diagnosis.",
      proof: "Demo p\xFAblica sem cadastro \u2022 28 autotestes no reposit\xF3rio",
      proofEn: "Public demo, no sign-up \u2022 28 self-tests in the repository",
      image: "assets/projects/mangos.svg",
      imageAlt: "Painel visual de Mangos \u2014 Gest\xE3o de Caixa com IA",
      imageAltEn: "Visual panel for Mangos \u2014 Gest\xE3o de Caixa com IA",
      categories: ["open-now", "fullstack"],
      category: "AI for Impact \u2022 Natural Language to Structured Data",
      categoryEn: "AI for Impact \u2022 Natural Language to Structured Data",
      description: "Aplica\xE7\xE3o web de gest\xE3o de caixa para jovens microempreendedores: aceita frases como \u201Cvendi 6 bolos a 12 e gastei 40 de ingrediente\u201D e converte em lan\xE7amentos estruturados, com resultado por produto, sugest\xE3o de pre\xE7o e diagn\xF3stico em linguagem simples. Todo c\xE1lculo roda em fun\xE7\xF5es determin\xEDsticas testadas (28 autotestes), com o LLM restrito \xE0 extra\xE7\xE3o e \xE0 reda\xE7\xE3o. Projeto do NAUFest Challenge 2026 (#AIForImpact).",
      descriptionEn: "Cash management web app for young micro-entrepreneurs: accepts sentences like \u201Csold 6 cakes at 12 and spent 40 on ingredients\u201D and converts them into structured entries with per-product result, suggested price and plain-language diagnosis. All calculations run in tested deterministic functions (28 self-tests), with the LLM restricted to extraction and wording. NAUFest Challenge 2026 (#AIForImpact) project.",
      result: "28 autotestes \u2022 Funciona offline sem IA",
      resultEn: "28 self-tests \u2022 Works offline without AI",
      technologies: ["JavaScript", "Google Gemini", "Chart.js", "localStorage", "SheetJS"],
      repoUrl: "https://github.com/sergiomeyer23/Mangos",
      demoUrl: "https://sergiomeyer23.github.io/Mangos/",
      flow: ["Texto livre", "LLM extrai", "C\xE1lculo determin\xEDstico", "Diagn\xF3stico"],
      flowEn: ["Free text", "LLM extracts", "Deterministic math", "Diagnosis"]
    },
    {
      title: "Olist Sales Performance Analysis",
      titleEn: "Olist Sales Performance Analysis",
      slug: "olist",
      status: "case-study",
      summary: "An\xE1lise de vendas de e-commerce: sazonalidade, Pareto, frete, atraso e satisfa\xE7\xE3o em dashboard Streamlit.",
      summaryEn: "E-commerce sales analysis: seasonality, Pareto, freight, delays and satisfaction in a Streamlit dashboard.",
      proof: "96 mil pedidos e R$ 13,2M analisados \u2022 9 CSVs, 20 fun\xE7\xF5es, 6 abas",
      proofEn: "96k orders and BRL 13.2M analyzed \u2022 9 CSVs, 20 functions, 6 tabs",
      image: "assets/projects/olist.svg",
      imageAlt: "Painel visual de Olist Sales Performance Analysis",
      imageAltEn: "Visual panel for Olist Sales Performance Analysis",
      categories: ["data"],
      category: "E-commerce Analytics & Customer/Seller Insights",
      categoryEn: "E-commerce Analytics & Customer/Seller Insights",
      description: "Pipeline anal\xEDtico com limpeza de 9 CSVs, cache em Parquet, 20 fun\xE7\xF5es de an\xE1lise e dashboard Streamlit com 6 abas para investigar sazonalidade, Pareto, frete, atraso e satisfa\xE7\xE3o.",
      descriptionEn: "Analytical pipeline covering 9 CSVs, Parquet cache, 20 analysis functions and a 6-tab Streamlit dashboard to explore seasonality, Pareto, freight, delays and satisfaction.",
      result: "R$ 13,2M analisados \u2022 96 mil pedidos",
      resultEn: "BRL 13.2M analyzed \u2022 96k orders",
      technologies: ["Python", "Pandas", "Plotly", "Streamlit", "Pytest"],
      repoUrl: "https://github.com/sergiomeyer23/olist-sales-performance-analysis",
      ci: "https://img.shields.io/github/check-runs/sergiomeyer23/olist-sales-performance-analysis/main?label=CI",
      flow: ["9 CSVs", "Cache Parquet", "20 fun\xE7\xF5es", "Streamlit"],
      flowEn: ["9 CSVs", "Parquet cache", "20 functions", "Streamlit"]
    },
    {
      title: "MotherML (Bayer-Group)",
      titleEn: "MotherML (Bayer-Group)",
      slug: "motherml",
      status: "open-source",
      summary: "Dois PRs mergeados no framework de ML da Bayer: corre\xE7\xE3o do bug de str.lstrip e valida\xE7\xE3o sem vazamento por scaffold.",
      summaryEn: "Two merged PRs in Bayer's ML framework: the str.lstrip bug fix and scaffold-based leakage-free validation.",
      proof: "PR #91 e PR #106 mergeados, com testes de regress\xE3o",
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
      description: 'Contribui\xE7\xF5es para o framework de Machine Learning em Python mantido pelo grupo Bayer, usado em predi\xE7\xE3o de propriedades moleculares e dados de transcript\xF4mica. O PR #91 corrige um bug no registro de modelos: o nome do algoritmo era derivado com str.lstrip, que remove caracteres e n\xE3o um prefixo, ent\xE3o um m\xF3dulo como m_mlp virava "lp" e n\xE3o era encontrado. Inclu\xED testes de regress\xE3o. O PR #106 adiciona um transformer que agrupa compostos por scaffold de Murcko na valida\xE7\xE3o cruzada, evitando vazamento de dados entre mol\xE9culas parecidas.',
      descriptionEn: 'Contributions to the Python Machine Learning framework maintained by the Bayer group, used for molecular property prediction and transcriptomics data. PR #91 fixes a bug in the model registry: the algorithm name was derived with str.lstrip, which strips characters instead of a prefix, so a module like m_mlp became "lp" and could not be found. I added regression tests. PR #106 adds a transformer that groups compounds by Murcko scaffold in cross-validation, preventing data leakage between similar molecules.',
      result: "2 PRs com testes de regress\xE3o \u2022 Bayer-Group",
      resultEn: "2 PRs with regression tests \u2022 Bayer-Group",
      technologies: ["Python", "Scikit-Learn", "RDKit", "Cross-validation"],
      repoUrl: "https://github.com/Bayer-Group/MotherML",
      ci: "https://github.com/Bayer-Group/MotherML/actions/workflows/workflow.yml/badge.svg",
      flow: ["PR #91 Registry fix", "PR #106 Scaffold CV"]
    },
    {
      title: "WEG Equity Pipeline",
      titleEn: "WEG Equity Pipeline",
      slug: "weg-equity-pipeline",
      status: "case-study",
      summary: "Pipeline de dados da CVM e cota\xE7\xF5es para m\xFAltiplos e valuation DCF da WEG. N\xE3o \xE9 recomenda\xE7\xE3o de investimento.",
      summaryEn: "CVM filings and quotes pipeline for WEG multiples and DCF valuation. Not investment advice.",
      proof: "Execu\xE7\xE3o --mock determin\xEDstica, sem chave de API",
      proofEn: "Deterministic --mock run, no API key needed",
      image: "assets/projects/weg-equity-pipeline.svg",
      imageAlt: "Painel visual de WEG Equity Pipeline",
      imageAltEn: "Visual panel for WEG Equity Pipeline",
      categories: ["data", "backend"],
      category: "Data Engineering & Quantitative Finance",
      categoryEn: "Data Engineering & Quantitative Finance",
      description: "Pipeline ETL modular que extrai demonstrativos regulat\xF3rios da CVM e cota\xE7\xF5es do Yahoo Finance para a WEG (WEGE3.SA), calcula m\xFAltiplos fundamentalistas e roda valuation por Fluxo de Caixa Descontado (DCF). Publica um dashboard interativo e aceita execu\xE7\xE3o determin\xEDstica com --mock e --live.",
      descriptionEn: "Modular ETL pipeline that extracts regulatory statements from CVM and quotes from Yahoo Finance for WEG (WEGE3.SA), computes fundamental multiples and runs a Discounted Cash Flow (DCF) valuation. It publishes an interactive dashboard and supports deterministic runs with --mock and --live.",
      result: "DCF reproduz\xEDvel: --mock determin\xEDstico, --live com dados reais",
      resultEn: "Reproducible DCF: deterministic --mock, --live with real data",
      technologies: ["Python", "Pandas", "Streamlit", "Pytest", "GitHub Actions"],
      repoUrl: "https://github.com/sergiomeyer23/weg_equity_pipeline",
      ci: "https://img.shields.io/github/check-runs/sergiomeyer23/weg_equity_pipeline/main?label=CI",
      flow: ["CVM + Yahoo Finance", "ETL", "M\xFAltiplos + DCF", "Streamlit"],
      flowEn: ["CVM + Yahoo Finance", "ETL", "Multiples + DCF", "Streamlit"]
    },
    {
      title: "Expense Tracker API",
      titleEn: "Expense Tracker API",
      slug: "expense-tracker-api",
      status: "case-study",
      summary: "API REST de finan\xE7as pessoais em camadas, com Flyway, OpenAPI (Swagger), Actuator e erros RFC 7807.",
      summaryEn: "Layered personal-finance REST API with Flyway, OpenAPI (Swagger), Actuator and RFC 7807 errors.",
      proof: "CI no GitHub Actions \u2022 PostgreSQL via Docker Compose",
      proofEn: "GitHub Actions CI \u2022 PostgreSQL via Docker Compose",
      image: "assets/projects/expense-tracker-api.svg",
      imageAlt: "Painel visual de Expense Tracker API",
      imageAltEn: "Visual panel for Expense Tracker API",
      categories: ["backend"],
      category: "Backend & REST API",
      categoryEn: "Backend & REST API",
      description: "API REST de gest\xE3o financeira pessoal em camadas (Controller, Service e Repository), com valida\xE7\xE3o por DTOs e erros no formato RFC 7807. O schema \xE9 versionado com migrations Flyway, a documenta\xE7\xE3o sai em OpenAPI (Swagger UI), o Actuator exp\xF5e a sa\xFAde da aplica\xE7\xE3o e o GitHub Actions roda os testes a cada push. PostgreSQL sobe via Docker Compose.",
      descriptionEn: "Personal finance REST API in layers (Controller, Service and Repository), with DTO validation and RFC 7807 error responses. The schema is versioned with Flyway migrations, docs are served as OpenAPI (Swagger UI), Actuator exposes application health and GitHub Actions runs the tests on every push. PostgreSQL runs through Docker Compose.",
      result: "Flyway \u2022 Swagger \u2022 Actuator \u2022 CI",
      resultEn: "Flyway \u2022 Swagger \u2022 Actuator \u2022 CI",
      technologies: ["Java 21", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Flyway", "OpenAPI", "Actuator", "Docker Compose", "JUnit 5", "GitHub Actions"],
      repoUrl: "https://github.com/sergiomeyer23/expense-tracker-api",
      ci: "https://github.com/sergiomeyer23/expense-tracker-api/actions/workflows/ci.yml/badge.svg",
      flow: ["Controller", "Service", "Repository", "Flyway + PostgreSQL"]
    },
    {
      title: "Print Guard: Impress\xE3o Agendada com Confirma\xE7\xE3o",
      titleEn: "Print Guard: Scheduled Printing with Confirmation",
      slug: "print-guard",
      status: "case-study",
      summary: "CLI que s\xF3 marca o dia como conclu\xEDdo depois que o job sai da fila de impress\xE3o; sem confirma\xE7\xE3o, fica unknown.",
      summaryEn: "CLI that marks the day done only after the print job leaves the queue; unconfirmed outcomes stay unknown.",
      proof: "Testes com inje\xE7\xE3o de falhas \u2022 fila real validada no CI \u2022 ainda n\xE3o em impressora f\xEDsica",
      proofEn: "Fault-injection tests \u2022 real print queue validated in CI \u2022 not yet on a physical printer",
      image: "assets/projects/print-guard.svg",
      imageAlt: "Painel visual de Print Guard: Impress\xE3o Agendada com Confirma\xE7\xE3o",
      imageAltEn: "Visual panel for Print Guard: Impress\xE3o Agendada com Confirma\xE7\xE3o",
      categories: ["backend"],
      category: "Windows Automation & Failure Recovery",
      categoryEn: "Windows Automation & Failure Recovery",
      description: "CLI em Python que gera um relat\xF3rio em PDF, imprime e s\xF3 marca o dia como conclu\xEDdo depois que o job sai da fila de impress\xE3o. Cada tentativa \xE9 gravada num di\xE1rio SQLite antes do envio, um lock do sistema operacional impede execu\xE7\xF5es simult\xE2neas e, quando o resultado n\xE3o pode ser confirmado, o estado fica unknown e nada \xE9 reimpresso sozinho. O backend do Windows foi validado numa fila de impress\xE3o real no CI, mas ainda n\xE3o numa impressora f\xEDsica.",
      descriptionEn: "Python CLI that renders a PDF report, prints it and marks the day done only after the job leaves the print queue. Each attempt is written to a SQLite journal before sending, an OS-level lock blocks simultaneous runs and, when the outcome can't be confirmed, the state stays unknown and nothing is reprinted automatically. The Windows backend was validated against a real print queue in CI, but not yet on a physical printer.",
      result: "Testes com inje\xE7\xE3o de falhas \u2022 CI em Linux e Windows",
      resultEn: "Fault-injection tests \u2022 Linux and Windows CI",
      technologies: ["Python", "SQLite", "PowerShell", "ReportLab", "GitHub Actions"],
      repoUrl: "https://github.com/sergiomeyer23/print-guard",
      ci: "https://img.shields.io/github/check-runs/sergiomeyer23/print-guard/main?label=CI",
      flow: ["Relat\xF3rio PDF", "Di\xE1rio SQLite", "Impress\xE3o", "Job saiu da fila"],
      flowEn: ["PDF report", "SQLite journal", "Print", "Job left the queue"]
    },
    {
      title: "FalowAI",
      titleEn: "FalowAI",
      slug: "falowai",
      status: "case-study",
      summary: "Plataforma de ingl\xEAs adaptativo com laborat\xF3rio de pron\xFAncia, progresso e gamifica\xE7\xE3o anti-farming de XP.",
      summaryEn: "Adaptive English platform with a pronunciation lab, progress tracking and anti-farming XP gamification.",
      proof: "Regras anti-farming de XP testadas no backend",
      proofEn: "Anti-farming XP rules tested in the backend",
      image: "assets/projects/falowai.svg",
      imageAlt: "Painel visual de FalowAI",
      imageAltEn: "Visual panel for FalowAI",
      categories: ["fullstack", "backend"],
      category: "Full-Stack & EdTech",
      categoryEn: "Full-Stack & EdTech",
      description: "Plataforma de aprendizado adaptativo de ingl\xEAs com laborat\xF3rio de pron\xFAncia, dashboard de progresso e motor de gamifica\xE7\xE3o. As regras anti-farming de XP s\xE3o testadas no backend.",
      descriptionEn: "Adaptive English learning platform with a pronunciation lab, a progress dashboard and a gamification engine. The anti-farming XP rules are tested in the backend.",
      result: "Next.js no front \u2022 Spring Boot no back",
      resultEn: "Next.js frontend \u2022 Spring Boot backend",
      technologies: ["TypeScript", "Next.js", "Java", "Spring Boot"],
      repoUrl: "https://github.com/sergiomeyer23/FalowAI",
      flow: ["Pron\xFAncia", "Regras de XP", "Painel de progresso"],
      flowEn: ["Pronunciation", "XP rules", "Progress dashboard"]
    },
    {
      title: "Automa\xE7\xE3o de Relat\xF3rio de Vendas",
      titleEn: "Sales Report Automation",
      slug: "automacao-vendas",
      status: "case-study",
      summary: "L\xEA planilhas de vendas, valida linhas e gera relat\xF3rio Excel com resumo, vendas por produto e top 5.",
      summaryEn: "Reads sales spreadsheets, validates rows and generates an Excel report with summary, sales by product and top 5.",
      proof: "Relat\xF3rio com 3 abas \u2022 CI no GitHub Actions",
      proofEn: "3-tab report \u2022 GitHub Actions CI",
      image: "assets/projects/automacao-vendas.svg",
      imageAlt: "Painel visual de Automa\xE7\xE3o de Relat\xF3rio de Vendas",
      imageAltEn: "Visual panel for Automa\xE7\xE3o de Relat\xF3rio de Vendas",
      categories: ["data", "backend"],
      category: "Excel Automation & Data Quality",
      categoryEn: "Excel Automation & Data Quality",
      description: "Aplica\xE7\xE3o Java que l\xEA planilhas de vendas, valida datas, quantidades e pre\xE7os, filtra o m\xEAs de refer\xEAncia e gera um relat\xF3rio Excel com resumo, vendas por produto e top 5. Linhas inv\xE1lidas s\xE3o reportadas em vez de contaminar os totais.",
      descriptionEn: "Java application that reads sales spreadsheets, validates dates, quantities and prices, filters the reference month and generates an Excel report with summary, sales by product and top 5. Invalid rows are reported instead of contaminating totals.",
      result: "3 abas \u2022 13 testes \u2022 CI",
      resultEn: "3 tabs \u2022 13 tests \u2022 CI",
      technologies: ["Java", "Apache POI", "Maven", "JUnit 5"],
      repoUrl: "https://github.com/sergiomeyer23/automacao-planilha",
      ci: "https://img.shields.io/github/check-runs/sergiomeyer23/automacao-planilha/main?label=CI",
      flow: ["Excel .xlsx", "Valida\xE7\xE3o", "Relat\xF3rio"],
      flowEn: ["Excel .xlsx", "Validation", "Report"]
    }
  ];

  // src/render.ts
  function escapeHtml(value) {
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // src/world.ts
  var spots = {
    "mercavel": { x: 28.3, y: 18.5, w: 33, h: 28, short: "Mercavel", icon: "\u{1F6D2}" },
    "science-fit": { x: 58.6, y: 13.5, w: 26, h: 24, short: "Science Fit", icon: "\u{1F3CB}" },
    "mangos": { x: 15.8, y: 52, w: 21, h: 23, short: "Mangos", icon: "\u{1F96D}" },
    "olist": { x: 83.7, y: 21, w: 26, h: 27, short: "Olist", icon: "\u{1F4E6}" },
    "motherml": { x: 87, y: 50.8, w: 20, h: 26, short: "MotherML", icon: "\u{1F9EC}" },
    "weg-equity-pipeline": { x: 67.9, y: 33.3, w: 22, h: 23, short: "WEG Equity", icon: "\u{1F4C8}" },
    "expense-tracker-api": { x: 32.3, y: 68.2, w: 22, h: 25, short: "Expense Tracker API", icon: "\u{1F3E6}" },
    "print-guard": { x: 50.7, y: 80.9, w: 22, h: 29, short: "Print Guard", icon: "\u{1F6E1}" },
    "falowai": { x: 67.9, y: 67.3, w: 22, h: 25, short: "FalowAI", icon: "\u{1F4AC}" },
    "automacao-vendas": { x: 87.6, y: 70.1, w: 16, h: 19, short: "Relat\xF3rios de Vendas", icon: "\u{1F4CA}" }
  };
  var ui = {
    br: {
      selected: "PROJETO SELECIONADO",
      explore: "Explorar o mundo",
      all: "Todos os projetos",
      viewAll: "Ver todos os 10 projetos",
      code: "C\xF3digo",
      live: "Abrir ao vivo",
      demo: "Testar simula\xE7\xE3o",
      caseStudy: "Ver c\xF3digo",
      republishing: "Demo em republica\xE7\xE3o",
      status: { "live": "Ao vivo", "interactive-demo": "Demo interativa", "case-study": "Estudo de caso", "open-source": "Open source" },
      worldLabel: "Mundo isom\xE9trico com os 10 projetos de S\xE9rgio Meyer. Use Tab para percorrer os pr\xE9dios e Enter para selecionar.",
      zoomIn: "Aproximar",
      zoomOut: "Afastar",
      reset: "Recentrar",
      full: "Tela cheia",
      place: "Cascavel, Brasil",
      remote: "Remoto para o mundo todo",
      available: "Dispon\xEDvel para trabalho remoto"
    },
    en: {
      selected: "SELECTED PROJECT",
      explore: "Explore the world",
      all: "All projects",
      viewAll: "View all 10 projects",
      code: "Code",
      live: "Open live",
      demo: "Try the simulation",
      caseStudy: "View code",
      republishing: "Demo being republished",
      status: { "live": "Live", "interactive-demo": "Interactive demo", "case-study": "Case study", "open-source": "Open source" },
      worldLabel: "Isometric world with S\xE9rgio Meyer's 10 projects. Use Tab to move through the buildings and Enter to select.",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      reset: "Reset view",
      full: "Fullscreen",
      place: "Cascavel, Brazil",
      remote: "Remote worldwide",
      available: "Available for remote work"
    }
  };
  var lang = "br";
  try {
    const stored = window.localStorage.getItem("portfolio-lang");
    if (stored === "en" || stored === "br") lang = stored;
  } catch {
  }
  var selected = 0;
  var zoom = 1;
  function primaryCtas(p) {
    const t = ui[lang];
    if (p.primaryLinks?.length) {
      return p.primaryLinks.map((l) => `<a class="world-cta" href="${l.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(lang === "br" ? l.label : l.labelEn)} <span aria-hidden="true">\u2197</span></a>`).join("");
    }
    if (p.demoUrl) {
      const label = p.status === "live" ? t.live : t.demo;
      return `<a class="world-cta" href="${p.demoUrl}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">\u2197</span></a>`;
    }
    if (p.slug === "science-fit") {
      return `<button class="world-cta" type="button" disabled aria-disabled="true">${t.republishing}</button>`;
    }
    if (p.repoUrl) {
      return `<a class="world-cta" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${t.caseStudy} <span aria-hidden="true">\u2197</span></a>`;
    }
    return "";
  }
  function render() {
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
      const building = proj.slug === "automacao-vendas" ? `<span class="world-building" aria-hidden="true"><span class="world-building-roof"></span><span class="world-building-face"><i></i><i></i><i></i><i></i></span><span class="world-building-label">Relat\xF3rios<br>de Vendas</span></span>` : "";
      return `<button type="button" class="world-spot${i === selected ? " is-selected" : ""}" data-world-index="${i}"
      style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%"
      aria-pressed="${i === selected}" aria-label="${escapeHtml(s.short)}">${building}<span class="world-spot-ring" aria-hidden="true"></span></button>`;
    }).join("");
    const list = projects.map((proj, i) => {
      const s = spots[proj.slug];
      return `<li><button type="button" class="world-list-item${i === selected ? " is-selected" : ""}" data-world-index="${i}" aria-current="${i === selected}">
      <span aria-hidden="true">${s.icon}</span><span>${escapeHtml(s.short)}</span><span aria-hidden="true">\u2192</span></button></li>`;
    }).join("");
    root.innerHTML = `
  <div class="world-layout">
    <div class="world-stage" id="worldStage" role="group" aria-label="${t.worldLabel}">
      <div class="world-zoom" style="transform:scale(${zoom})">
        <img class="world-img" src="assets/world/mundo.webp" width="1518" height="1060" fetchpriority="high" decoding="async"
          alt="${lang === "br" ? "Ilha isom\xE9trica em miniatura com pr\xE9dios dos 10 projetos de S\xE9rgio Meyer, pra\xE7a central, \xE1rvores e rio" : "Isometric miniature island with buildings for S\xE9rgio Meyer's 10 projects, central plaza, trees and a river"}">
        ${hotspots}
      </div>
      <div class="world-place" aria-hidden="true"><span>\u{1F4CD} ${t.place}</span><span>\u{1F310} ${t.remote}</span></div>
      <div class="world-controls">
        <button type="button" class="world-explore" id="worldExplore">\u2B21 ${t.explore} <span aria-hidden="true">\u203A</span></button>
        <div class="world-zoomctl" role="group" aria-label="Zoom">
          <button type="button" id="worldZoomOut" aria-label="${t.zoomOut}">\u2212</button>
          <button type="button" id="worldZoomIn" aria-label="${t.zoomIn}">\u2315+</button>
          <button type="button" id="worldFull" aria-label="${t.full}">\u26F6</button>
          <button type="button" id="worldReset" aria-label="${t.reset}">\u27A4</button>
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
      <ul class="world-tags">${p.technologies.slice(0, 4).map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
      <div class="world-ctas">${primaryCtas(p)}
      ${p.repoUrl && (p.demoUrl || p.primaryLinks?.length) ? `<a class="world-code" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${t.code} <span aria-hidden="true">\u2197</span></a>` : ""}
      </div>
      <a class="world-all" href="#portfolio">${t.all} <span aria-hidden="true">\u2192</span></a>
      <ul class="world-list">${list}</ul>
      <a class="world-viewall" href="#portfolio">${t.viewAll} <span aria-hidden="true">\u2192</span></a>
      <span class="visually-hidden">${escapeHtml(title)}</span>
    </aside>
  </div>`;
    root.querySelectorAll("[data-world-index]").forEach((el) => {
      el.addEventListener("click", () => select(Number(el.dataset.worldIndex), true));
    });
    document.getElementById("worldExplore")?.addEventListener("click", () => select((selected + 1) % projects.length, true));
    document.getElementById("worldZoomIn")?.addEventListener("click", () => {
      zoom = Math.min(1.6, +(zoom + 0.2).toFixed(2));
      applyZoom();
    });
    document.getElementById("worldZoomOut")?.addEventListener("click", () => {
      zoom = Math.max(1, +(zoom - 0.2).toFixed(2));
      applyZoom();
    });
    document.getElementById("worldReset")?.addEventListener("click", () => {
      zoom = 1;
      applyZoom();
    });
    document.getElementById("worldFull")?.addEventListener("click", () => {
      const stage = document.getElementById("worldStage");
      if (stage?.requestFullscreen) void stage.requestFullscreen().catch(() => void 0);
    });
  }
  function applyZoom() {
    const el = document.querySelector(".world-zoom");
    if (el) el.style.transform = `scale(${zoom})`;
  }
  function select(index, pushHash) {
    selected = (index % projects.length + projects.length) % projects.length;
    render();
    if (pushHash) {
      try {
        history.replaceState(null, "", `#projeto-${projects[selected].slug}`);
      } catch {
      }
    }
  }
  function fromHash() {
    const m = window.location.hash.match(/^#projeto-([a-z0-9-]+)$/);
    if (m) {
      const i = projects.findIndex((p) => p.slug === m[1]);
      if (i >= 0) selected = i;
    }
  }
  fromHash();
  render();
  document.addEventListener("portfolio:languagechange", (event) => {
    const detail = event.detail;
    if (detail?.language) {
      lang = detail.language;
      render();
    }
  });
  window.addEventListener("hashchange", () => {
    fromHash();
    render();
  });
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    if (!target?.closest?.(".world-stage, .world-panel")) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      select(selected + 1, true);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      select(selected - 1, true);
    }
  });
})();
