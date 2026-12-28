# Sérgio Meyer — Data & Software Engineer Portfolio

Personal portfolio website for Sérgio Meyer, focused on data engineering, backend development and analytics.

The portfolio brings together my projects, technical skills and professional experience in commercial analytics, retail and sales intelligence.

## About

I am a data and software engineer. I build pipelines in Python and SQL and APIs in Java and TypeScript, with automated tests and CI.

My background combines commercial experience with data analysis, allowing me to look at problems from both the technical and business perspectives.

I have experience working with commercial routines, sales performance, customer portfolios and retail operations.

Currently, I am developing my skills in:

- Python
- Pandas
- SQL
- PostgreSQL
- Power BI
- DAX
- Excel
- Power Query
- ETL
- Plotly
- Streamlit
- Data Visualization
- Statistical Analysis
- Data Storytelling
- TypeScript
- React
- Node.js
- Java / Spring Boot

## Featured Projects

### Olist Sales Performance Analysis

Analytical pipeline built around the Olist dataset.

The project includes data cleaning, Parquet caching, exploratory analysis and an interactive Streamlit dashboard.

Main topics analyzed:

- Sales performance
- Customer segmentation
- Seller performance
- Pareto analysis
- Freight
- Delivery delays
- Customer satisfaction
- Seasonality

**Technologies:** Python, Pandas, Plotly, Streamlit, Pytest

[View repository](https://github.com/sergiomeyer23/olist-sales-performance-analysis)

---

### Sales Report Automation

Java application that reads raw sales spreadsheets, validates dates, quantities and prices, filters a reference month and generates an Excel report with three tabs: summary, sales by product and top 5 products.

Invalid rows are reported instead of silently contaminating totals, and the project includes JUnit 5 tests plus a GitHub Actions workflow.

**Technologies:** Java, Apache POI, Maven, JUnit 5

[View repository](https://github.com/sergiomeyer23/automacao-planilha)

---

### Print Guard

Python command-line tool for scheduled reports that fail silently. It renders a PDF report, prints it and marks the day as done only after the job has left the print queue, with a guardian script and scheduled task for Windows.

Every attempt is written to a SQLite journal before the printer is called, and an OS-level lock stops two runs from working at once. When the outcome cannot be confirmed, for example after a crash or an unreadable queue, the day stays `unknown` and nothing is reprinted automatically. A person settles it with one command.

The tests inject failures (stuck jobs, an unreadable queue, killed processes, simultaneous runs) and run on Linux and Windows in CI, with an extra Windows job that exercises the backend against a real print queue. It has not been tested on a physical printer, and the repository documents exactly what was and was not validated.

**Technologies:** Python, SQLite, PowerShell, ReportLab, GitHub Actions

[View repository](https://github.com/sergiomeyer23/print-guard)

---

### Mercavel — Supermarket Price Comparison

Web platform that compares supermarket prices in Cascavel/PR using data collected automatically from the retailers' own websites.

Each price keeps the collection date and the offer link, and the site shows a price table per market, an average per category, a shopping basket compared across markets and an overview dashboard.

Main features:

- Price table per market (price, type, source, collection date and difference)
- Average price per category
- Comparison of a full shopping basket per market (R$ and % difference)
- Separation between online and in-store prices

**Technologies:** React, TypeScript, Vite, Tailwind, Web Scraping

[Live site](https://www.mercavel.com.br/) · [View repository](https://github.com/sergiomeyer23/Mercavel)

---

### Mangos — Cash Management with AI

Web application that helps young micro-entrepreneurs manage their cash flow using natural language input.

It accepts sentences such as `vendi 6 bolos a 12 e gastei 40 de ingrediente` and converts them into structured entries, consolidating revenue, expenses, result per product and a suggested selling price.

Architectural highlight: the language model is used only to extract structured data and to write explanations, while every numeric calculation runs in deterministic, tested JavaScript functions (28 self-tests). Without an API key, a rules-based extractor keeps the application fully functional offline.

Developed for the NAUFest Challenge 2026 (#AIForImpact, Junior Achievement Americas and HP).

**Technologies:** JavaScript, Google Gemini, Chart.js, SheetJS, localStorage

[Live demo](https://sergiomeyer23.github.io/Mangos/) · [View repository](https://github.com/sergiomeyer23/Mangos)

---

### Science Fit — Evidence-Based Training & Nutrition Engine

Evidence-based training and nutrition engine: dynamic TDEE, muscle volume landmarks and sleep autoregulation. The demo is being republished and there is no public link at the moment.

**Technologies:** TypeScript, Next.js, PostgreSQL, Vitest

---

### MotherML (Bayer-Group)

Two merged PRs in Bayer's ML framework: the `str.lstrip` bug fix and scaffold-based leakage-free validation, with regression tests.

**Technologies:** Python, Scikit-Learn, RDKit, Cross-validation

[PR #91](https://github.com/Bayer-Group/MotherML/pull/91) · [PR #106](https://github.com/Bayer-Group/MotherML/pull/106) · [View repository](https://github.com/Bayer-Group/MotherML)

---

### WEG Equity Pipeline

CVM filings and quotes pipeline for WEG multiples and DCF valuation, with a deterministic `--mock` run that needs no API key. Not investment advice.

**Technologies:** Python, Pandas, Streamlit, Pytest, GitHub Actions

[View repository](https://github.com/sergiomeyer23/weg_equity_pipeline)

---

### Expense Tracker API

Layered personal-finance REST API with Flyway, OpenAPI (Swagger), Actuator and RFC 7807 errors.

**Technologies:** Java 21, Spring Boot, Spring Data JPA, PostgreSQL, Flyway, OpenAPI, Actuator, Docker Compose, JUnit 5, GitHub Actions

[View repository](https://github.com/sergiomeyer23/expense-tracker-api)

---

### FalowAI

Adaptive English platform with a pronunciation lab, progress tracking and anti-farming XP gamification.

**Technologies:** TypeScript, Next.js, Java, Spring Boot

[View repository](https://github.com/sergiomeyer23/FalowAI)

---

### Earlier exercises

These are not on the website, and their repositories are not publicly available at the moment.

- **Retail Sales Analyzer:** Python project that automates basic sales analysis from CSV files, with statistical summaries, product rankings, value-based filtering and error handling.
- **Pandas Fundamentals:** practical laboratory covering data loading, cleaning, filtering, GroupBy, merge, date manipulation, export and exploratory analysis.

---

## Technologies

### Data Analysis

Python  
Pandas  
SQL  
PostgreSQL  
Excel  
Power Query  

### Business Intelligence

Power BI  
DAX  
Data Visualization  
Data Storytelling  
Commercial KPIs  

### Data Applications

Plotly  
Streamlit  
ETL  
Data Quality  

### Data Products & Engineering

React  
TypeScript  
Node.js  
Java  
Spring Boot  
REST APIs  
Web Scraping  
Git  
GitHub  

## Portfolio

The website was built using vanilla web technologies:

- HTML5
- CSS3
- TypeScript, bundled to plain JavaScript with esbuild

No frontend framework is required.

The site includes:

- Responsive layout
- Portuguese and English versions
- Project showcase with filters
- Skills section
- Core Capabilities section
- Contact form
- CV download
- Mobile navigation

### Local development and checks

The published files are committed, so serving the website needs no build or runtime dependencies. After editing anything in `src/`, run `npm run build` and commit the generated `script.js` and `index.html`. For the development checks, use Node.js 22.22 or newer in the 22.x line, or Node.js 24.8 or newer, and npm:

```bash
npm ci
npx playwright install chromium
npm run check
```

`npm run check` runs the HTML, CSS and JavaScript checks plus the browser tests, including automated axe-core accessibility checks. These checks do not replace manual keyboard and screen-reader testing. Use `npm run lint` or `npm test` to run either part separately. The tests use a local server and intercept Web3Forms requests, so they never send a real message. If port 4173 is occupied, set `PORTFOLIO_TEST_PORT` to another port before running the tests. To use a compatible system Chromium instead of the Playwright download, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable.

To serve the site locally, run `python3 -m http.server 8000` and open `http://localhost:8000`.

### Project data

Projects, skills and capabilities are defined in `src/data.ts`. `npm run build` bundles the TypeScript and pre-renders the cards (in Portuguese) into `index.html` between `prerender:*` marker comments, so search engines and recruiters see the content without JavaScript. Adding a project means appending one object:

```ts
{
  slug: "project-name",
  title: "Nome do projeto",
  titleEn: "Project name",
  status: "case-study",          // "live" and "interactive-demo" require demoUrl
  summary: "O que o projeto faz.",
  summaryEn: "What the project does.",
  proof: "Resultado verificável",
  proofEn: "Verifiable result",
  image: "assets/projects/project-name.svg",
  imageAlt: "Painel visual de Nome do projeto",
  imageAltEn: "Visual panel for Project name",
  categories: ["data"],          // filters: open-now, data, backend, fullstack
  category: "Linha curta de categoria",
  categoryEn: "Short category line",
  technologies: ["Python", "SQL"],
  repoUrl: "https://github.com/<user>/<repo>",  // optional
  demoUrl: "https://<demo>",                    // optional
  ci: "https://github.com/<user>/<repo>/actions/workflows/ci.yml/badge.svg"  // optional
}
```

The full type is in `src/types.ts`.

Bilingual strings live in the `copy` object under the `br` and `en` keys. Both must keep the same set of keys.

## Structure

```text
portfolio/
│
├── assets/              images, project panels and CV PDFs
├── scripts/
│   └── prerender.mjs    writes the Portuguese cards into index.html
├── src/                 TypeScript source (data, templates, interface)
├── tests/               Playwright and axe-core tests
├── index.html           page (blocks between prerender markers are generated)
├── script.js            generated from src/, do not edit
├── style.css
├── ARCHITECTURE.md
└── README.md
```
