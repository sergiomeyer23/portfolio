# Changelog

## v0.10 (2026-12-27)
- Currículos acessíveis também no menu mobile (antes só apareciam acima de 980px)
- Corrige o destaque de "Início" no menu ao voltar ao topo e o "Copiado!" exibido mesmo quando a cópia do e-mail falhava
- Versão em inglês sem restos em português: skills, textos alternativos, link de e-mail do rodapé e a frase da carteira de clientes
- Acessibilidade: links dos cards com nome único e aviso de nova aba, `autocomplete` no formulário, contraste dos campos e `aria-current` no menu
- Foto em WebP com fallback JPEG, apple-touch-icon PNG 180x180 e og-image com a URL real do site
- Dados estruturados como `ProfilePage`; badge de CI do Mercavel lê o workflow `ci.yml`
- README alinhado aos projetos do site, sem links quebrados
- Ajustes de revisão: "Copiado!" some se uma nova cópia falhar, barra sob a seção ativa do menu e foco de volta ao botão do menu mobile ao baixar um currículo

## v0.9 (2026-12-26)
- Página estática enxuta: hero, sobre + skills, 10 cards demo-first, 3 capacidades e contato
- Remove o mundo isométrico e seus SVGs, a telemetria, a seção open-source separada (PRs do MotherML seguem no card), os estudos de caso duplicados, o benchmark, o DAG/ADR, o terminal e a paleta de comandos
- Build gera só `script.js`; testes atualizados para a página enxuta, mantendo acessibilidade, mobile, demo-first e contato

## v0.8 (2026-11-04)
- Corrige a descrição do PR #91 do MotherML no site e nos currículos: é uma correção de bug no registro de modelos (nomes de algoritmo derivados com `str.lstrip`), com testes de regressão, e não a criação do registro
- Currículos em PDF com o LinkedIn atualizado e versões em inglês

## v0.7 (2026-11-04)
- O código passa para TypeScript estrito em `src/`, com build via esbuild e checagem de tipos com `tsc`
- Barra de telemetria com contadores animados e números tirados do próprio site, no lugar das estatísticas do hero
- Diagrama do pipeline (DAG em SVG puro) com painel lateral de contratos, tolerância a falhas e orçamentos
- Registros de decisão (ADR) na seção de estudos de caso: Mercavel, Print Guard e um exemplo de referência
- Seção Performance com um simulador inspirado no 1BRC (Java, Python com Polars, SQL com DuckDB), marcado como estimativa
- Terminal interativo, aberto pela crase, pelo botão ou pela paleta, com `help`, `tech-stack`, `query`, `pipeline --status`, `download cv` e `clear`
- URL do LinkedIn atualizada para linkedin.com/in/sergio-meyer-data
- Testes E2E e axe para os componentes novos, e o servidor de teste passa a servir `engineering.js` e `terminal.js`

## v0.6 (2026-11-03)
- Corrige o acento de SÉRGIO no hero (BR e EN)
- Currículo em duas versões (Data & Analytics e Software & Backend) com menu de download no header, no hero e na paleta Ctrl+K
- Nova imagem de compartilhamento (og-image.png, 1200x630) com nome, cargo e stack
- Badge de CI nos cards dos projetos com pipeline
- Card do Expense Tracker API atualizado com Flyway, Swagger, Actuator e CI
- Reposiciona o site como Data & Software Engineer (título, hero, sobre, serviços, SEO)
- Novo visual: superfícies translúcidas, brilho esmeralda/ciano, Plus Jakarta Sans e JetBrains Mono nos dados técnicos
- Grid de projetos assimétrico com cards em destaque, fluxo de arquitetura em cada card e borda com spotlight no hover
- Filtros por área (Todos, Data & Analytics, Software & Backend, Open Source) que persistem na troca de idioma
- Nova seção Open Source com os PRs #91 e #106 do Bayer-Group/MotherML
- Paleta de comandos com Ctrl+K / ⌘K (navegação, filtros, idioma, copiar e-mail, currículo)
- Adiciona weg_equity_pipeline, expense-tracker-api, FalowAI e MotherML; remove pandas-fundamentos e retail-sales-analyzer
- Atualiza os testes E2E e adiciona testes para filtros e paleta de comandos

## v0.5 (2026-11-02)
- Adiciona o card e o case do Print Guard (automação de impressão agendada com confirmação)
- Adiciona teste de que o card aparece nos dois idiomas com o repositório correto

## v0.4 (2026-10-26)
- Remove cards de projetos sem repositório público (Pipoca, Personal Finance API) e do dashboard vazio
- Adiciona card da automação de relatórios de vendas em Java
- Corrige links e remove claims de PostgreSQL/Predictive Sales
- Protege leitura e escrita do `localStorage` com `try/catch`
- Traduz rótulos dos cases e placeholders do formulário
- Adiciona link para cases na navegação e melhora `aria-label` do menu mobile
- Carrega a fonte Inter e prioriza a imagem do hero
- Corrige a proporção da foto do hero e ajusta o espaçamento para manter o CTA acima da dobra
- Adiciona `scroll-margin-top` para o header fixo

## v0.3 (2026-10-14)
- Formulário de contato via FormSubmit com fallback para mailto
- Projetos e serviços agora traduzidos em inglês
- Persistência do idioma selecionado
- Melhorias de acessibilidade (skip link, foco visível, menu mobile)
- SEO (Open Graph, Twitter Card, favicon, sitemap, robots)
- Escape de HTML nas renderizações dinâmicas
- Botão voltar ao topo

## v0.2
- Migração para renderização dinâmica via `script.js`
- Versão bilíngue BR/EN dos textos principais
- Menu mobile

## v0.1
- Portfólio inicial com HTML/CSS/JS vanilla
- Projetos, habilidades e serviços estáticos
