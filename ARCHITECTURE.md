# Arquitetura do Portfólio

## Visão geral

Site estático servido pelo GitHub Pages. O código-fonte é TypeScript em `src/` e o
esbuild gera `script.js` na raiz, que fica commitado.
Não há backend: o formulário de contato posta para o Web3Forms (chave gratuita no campo
`access_key` do `index.html`) e, enquanto a chave for o placeholder, cai para o fallback
`mailto:` via JS.

## Decisões principais

- **Sem framework frontend**: o site é pequeno e um framework custaria mais
  manutenção do que devolve. O único passo de build é a compilação do TypeScript.
- **i18n por objeto `copy`**: termos estáticos (títulos, botões e rótulos) vivem em `copy.br`/`copy.en`. Projetos e serviços têm campos `*En`
  opcionais para não duplicar toda a lista. Placeholders de formulário usam
  `data-i18n-placeholder`.
- **Pré-renderização no build**: os templates puros de `src/render.ts` são usados
  pelo navegador (troca de idioma) e por `scripts/prerender.mjs`, que grava os cards
  de skills, projetos e capacidades em PT direto no `index.html`,
  entre os comentários `<!-- prerender:*:start/end -->`. Buscadores, scrapers do
  LinkedIn e recrutadores veem o conteúdo sem executar JS; no carregamento em PT o
  JS não re-renderiza os cards, só cuida de filtros e troca de idioma.
  Todo dado externo passa por `escapeHtml()` antes de entrar no DOM.
- **Formulário com duas vias**: Web3Forms quando a `access_key` está configurada;
  fallback para `mailto:` enquanto ela for o placeholder. O fallback depende de
  JavaScript: sem JS e sem chave configurada o formulário não entrega a mensagem, e o
  contato fica pelo link `mailto:` da seção.

- **Filtros em Vanilla JS**: cada projeto tem `categories`
  (`open-now`, `data`, `backend`, `fullstack`); `applyProjectFilter()` alterna o
  atributo `hidden` dos cards e guarda o filtro atual entre trocas de idioma.
- **Spotlight dos cards**: um único `pointermove` no container grava `--mx` e
  `--my` no card sob o cursor; o brilho é desenhado em CSS.

## TypeScript e build

O código está em `src/`: `script.ts` (interface, i18n e filtros), `render.ts`
(templates puros), os dados em `data.ts` e os tipos em `types.ts`. O `tsc` roda em modo
estrito sem emitir nada, e o esbuild empacota `script.ts` em `script.js`.

- `npm run build` gera `script.js` e pré-renderiza os cards no `index.html`.
  Não edite os JS da raiz nem os trechos entre os marcadores `prerender:*`.
- `npm run typecheck` checa os tipos.
- `npm run verify:build` falha se o `script.js` ou o `index.html` commitados não batem com o
  que o build produz.
- `npm test` roda o build antes dos testes.

O JS gerado fica no repositório de propósito. O GitHub Pages publica a branch como
está, então nenhuma configuração extra é necessária.

## Página enxuta (26/12/2026)

A home é só hero, sobre + skills, os 10 cards demo-first, 3 capacidades e contato.
Mundo isométrico, telemetria, seção open-source separada, estudos de caso duplicados,
benchmark, DAG/ADR, terminal e paleta de comandos foram removidos: os PRs do MotherML
vivem no card do projeto e nada na página depende deles.

## Segurança

- Todo dado vindo de `projects`/`services`/`skills` é escapado nos templates
  de `src/render.ts` antes de entrar no DOM.
- O campo `botcheck` do Web3Forms é armadilha anti-spam.

## Acessibilidade

- Link "Pular para o conteúdo", foco visível e menu mobile como navegação
  expansível não modal, com `aria-expanded`, rótulos traduzidos, fechamento por
  `Esc`/clique fora e retorno de foco ao botão ao usar `Esc` no menu.
- O painel do menu rola em telas baixas e é fechado ao trocar para o layout
  desktop; a navegação por `Tab` pode sair normalmente do painel.
- Navegação inclui links para `#portfolio` e `#capabilities` e `scroll-margin-top` compensa o header
  fixo. O link de atalho e o botão de voltar ao topo levam o foco ao conteúdo.
- O botão de voltar ao topo fica oculto e fora da navegação por teclado quando
  não está disponível; os seletores de idioma expõem o estado com `aria-pressed`.
- `prefers-reduced-motion` desativa animações/transições pesadas. Os testes
  automatizados com axe-core complementam, mas não substituem, a revisão manual.

## Persistência

- Idioma selecionado é salvo em `localStorage` (`portfolio-lang`).
- O acesso ao storage é protegido por `try/catch`; se estiver indisponível
  (modo privado ou política do navegador), o padrão é `br`.
