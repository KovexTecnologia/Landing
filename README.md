# Kovex Tecnologia: site institucional

Site da Kovex Tecnologia LTDA (CNPJ 68.036.280/0001-21). A página inicial e uma página por serviço,
todas feitas para levar quem tem uma ideia até uma conversa no WhatsApp, com o MakerDesk como prova do
que a Kovex constrói.

Next.js 16 (App Router, React 19, TypeScript), Tailwind CSS 4 e GSAP (ScrollTrigger e SplitText).
Tudo estático, sem banco, sem formulário e sem CMS. Deploy na Vercel.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build
pnpm lint
pnpm typecheck
```

## Onde mexer

| O que | Arquivo |
|---|---|
| Textos da página (serviços, etapas, compromissos, perguntas, exemplos) | `lib/conteudo.ts` |
| Páginas de serviço: texto, title, description e mensagem do WhatsApp | `lib/servicos.ts` |
| Layout das páginas de serviço (um modelo só para todas; a prova é uma captura do MakerDesk ou, com `tela: 'conversa'`, uma conversa em HTML) | `components/PaginaServico.tsx` |
| Dados da empresa, WhatsApp, e-mail, prazo de resposta, links das lojas | `lib/site.ts` |
| Cores, tipografia, escala de espaço e o vidro em 3D | `app/globals.css` |
| Uma seção por arquivo | `components/` |
| Política de privacidade do site | `app/privacidade/page.tsx` |
| Políticas dos apps (exigidas pelo Google Play) | `app/turntap/privacidade/page.tsx` e `app/balanco/privacidade/page.tsx` (ver "Políticas dos apps") |
| Imagem de compartilhamento | `docs/og/og.html` (gera `app/opengraph-image.png` e `app/twitter-image.png`; em 2026-11-10 saiu do Chrome sem janela: `chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=5000 --screenshot=og.png file:///.../docs/og/og.html`) |
| Capturas do MakerDesk (painel, app e site) | `public/products/makerdesk-relatorios.png`, `makerdesk-app.png` e `makerdesk-landing.png` |
| Anúncio do atendente no Instagram (Reels com narração, capa, carrossel, story) | `docs/reels/` (roteiro, regras e como gerar de novo em `docs/reels/roteiro-reels.md`; arquivos prontos em `docs/reels/saida/`). O anúncio não mostra preço, ao contrário da página. **Estado em 18/11/2026:** a pasta `docs/reels/` hoje só tem o vídeo publicado (`WhatsApp Video 2026-11-18 at 18.29.25.mp4`, 1080x1920, 36,5 s, com áudio) e a capa do reel (`capa-reel.png`, quadro de 4 s com o título); `roteiro-reels.md` e `saida/` não estão na pasta. Ao publicar o vídeo pelo Instagram na web, escolha **9:16** em "Cortar" (o padrão é 1:1 e corta topo e base) e envie a capa por "Selecionar do computador" (a capa de um reel já publicado não se edita na web). Detalhes e a troca do criativo do anúncio no README do WhatsappBot |

Foco, desde 2026-11-10: **serviços que ficam prontos rápido.** Os serviços, nesta ordem, são atendente
de WhatsApp com IA, **páginas web** (landing pages e sites, juntos desde 2026-11-14), automação e IA (ainda sem
página) e apps para celular. A página de páginas web segue em `/criacao-de-sites` (já indexada); o nome do
serviço, o título e os textos passaram a dizer "páginas web", e "landing pages" e "sites" continuam no corpo do
texto e nas palavras-chave. Sistemas web saiu do site: `/desenvolvimento-de-sistemas` redireciona para a home com 308 (`next.config.ts`),
porque já estava indexada.

Regra da copy, herdada da versão anterior: **nada de número, cliente ou prazo inventado.** Os únicos
números do site são compromissos confirmados pela Kovex: primeira versão de um app em 4 a 6 semanas, 30
dias de correções e resposta em até 24 horas; landing page em até 1 semana, site da empresa em até 2 e
páginas web (a partir de uma página, com o texto do cliente) a partir de R$ 200, com o valor final combinado
na conversa; e, desde 13/11/2026, a tabela do atendente de WhatsApp (implantação R$ 147; base R$ 59/mês com
IA até 2.000 respostas; áudio e foto +R$ 19; agendamento +R$ 39; leads e CRM +R$ 29; número extra +R$ 49;
excedente R$ 15 por 1.000; mensal sem fidelidade), que vem do "Plano de venda" do `WhatsappBot/README.md`:
mudou lá, muda aqui. App e automação seguem sem número ("preço da automação: a pensar", decisão de
2026-11-14). A página do atendente continua sem prazo de implantação, e a conversa dela é da demonstração da
Clínica Lume (hoje o prompt `clinica` da plataforma `WhatsappBot`; veio do repositório antigo
`WhatsapBotOficial`, já descontinuado), com dados fictícios. O WhatsApp do site é o **número oficial da
Kovex, (79) 8122-2315** (`WHATSAPP_NUMBER` em `lib/site.ts`, desde 2026-11-14): o (79) 98134-8819 ficou para
o suporte do MakerDesk. A nota 100 do
PageSpeed citada na página de sites é uma medição real, com data. Os números que aparecem dentro das
capturas do MakerDesk são de uma oficina de demonstração, não afirmação da Kovex.

### Capturas do MakerDesk

Saem da conta demo do MakerDesk no Supabase de desenvolvimento (ver "Conta demo" no `PROJECT.md` do
MakerDesk), com dados fictícios. Para trocar, mantenha o nome e o tamanho de cada arquivo:

- **Painel:** a tela de Relatórios do web em 1376×860 a 2x (2752×1720, 16:10). Nessa largura os cards
  não quebram linha, e o canto que o celular cobre no computador é só a barra lateral. Mais estreito,
  os textos dos cards quebram e o menu é cortado.
- **App:** a tela Início do app em 390×845 a 3x (1170×2535, 9:19,5). Tirada pelo Expo Web, sem o aviso
  de desenvolvimento e com o mouse fora dos gráficos (senão o tooltip sai no print).
- **Site:** a primeira tela de www.makerdesk.com.br em 1376×860 a 2x (2752×1720), usada como prova na
  página de sites. O aviso de cookies sai por CSS na captura, sem aceitar (aceitar carrega o Analytics e
  conta uma visita). O PNG passa por uma paleta de 256 cores com o `sharp` para ficar perto de 200 KB.

Com o `pnpm dev` rodando, apague `.next/dev/cache/images` depois de trocar uma captura: o servidor
guarda a versão otimizada pela URL e continua mostrando a antiga.

### Quando o app do MakerDesk sair nas lojas

Preencha `MAKERDESK_APP_STORE_URL` e `MAKERDESK_PLAY_STORE_URL` em `lib/site.ts`. Enquanto estiverem
nulos, nada aparece na seção MakerDesk.

### Sistema visual

As decisões da direção criativa viram tokens no `@theme` do `globals.css`, e os padrões do Tailwind
para cor, fonte, tamanho de texto, peso, raio e curva estão zerados. Só existem os valores decididos:
seis tamanhos de texto (`text-gigante`, `titulo`, `subtitulo`, `abertura`, `corpo`, `rotulo`), três
pesos e espaços da escala de 4px (1, 2, 3, 4, 6, 8, 12, 16 e 24, mais `secao` e `margem`).

Toda animação respeita quem pediu menos movimento no sistema, e o conteúdo aparece completo sem
JavaScript.

## Políticas dos apps

Cada app publicado na Play tem a sua política aqui. Os endereços estão cadastrados na Play Console (o do
Balanço também é aberto de dentro do app), então **não mude o endereço**. Os fatos vêm do código de cada app:
mudou o que ele lê, guarda ou envia, a página muda **antes** de a versão ser publicada.

| App | Endereço | Repositório do app |
|---|---|---|
| TurnTap | `/turntap/privacidade` | `watch-navigation` |
| Balanço | `/balanco/privacidade` (no ar desde 27/11/2026) | `Finance` (cópia de referência em `publicacao/politica-de-privacidade.md`; mudou uma, mude a outra) |

Página nova de política: copie a estrutura de uma das duas e inclua o endereço em `app/sitemap.ts`.

## Dependências

`pnpm audit` mostra as falhas conhecidas. Em 27/11/2026 o Next.js e o `eslint-config-next` foram para a
16.4.6 e o `typescript-eslint` foi atualizado, e a auditoria ficou sem avisos. Depois de atualizar, rode
`pnpm install --frozen-lockfile`, `pnpm typecheck`, `pnpm lint` e `pnpm build`, e suba o
`pnpm-lock.yaml` junto.

## Domínios

- **`kovex.com.br`** é o domínio principal (canonical, sitemap, JSON-LD).
- **`www.kovex.com.br`** redireciona para ele com 308, configurado no próprio domínio na Vercel.
- **`kovextecnologia.com.br`** e **`www.kovextecnologia.com.br`** redirecionam para ele com 308. O
  redirect está no `next.config.ts`, então basta o domínio estar ligado ao projeto na Vercel.
- `/politica-de-privacidade` (endereço do primeiro site) redireciona para `/privacidade`.

Os dois domínios usam os nameservers da Vercel (`ns1`/`ns2.vercel-dns.com`): o DNS se edita no time
Kovex da Vercel, em **Domains**.

## Deploy na Vercel

Publicado desde 21/10/2026 no projeto **`kovex-site`** do time **Kovex** (`kovextec`), ligado ao
repositório `KovexTecnologia/site`:

- **Push na `main` publica em produção.** Outras branches viram deploy de preview, que o `robots.txt`
  bloqueia.
- **Domínios do projeto:** os quatro acima, todos verificados e com HTTPS.
- **Web Analytics** ligado (o site já carrega o script; sem cookies). Speed Insights desligado: o site
  não carrega o script dele.
- Para usar o CLI na pasta, `vercel link --project kovex-site --scope kovextec`. Ele cria a pasta
  `.vercel/`, que o git ignora.

| Variável | Obrigatória | Para quê |
|---|---|---|
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | não | Meta tag do Google Search Console |

## E-mail `contato@kovex.com.br`

Desde outubro de 2026 o `kovex.com.br` recebe e-mail pela Hostinger (MX `mx1`/`mx2.hostinger.com` e
SPF `include:_spf.mail.hostinger.com`). O endereço aparece no site como contato secundário e na
política de privacidade.

Esses registros ficam no DNS da Vercel, junto com o DKIM (`hostingermail-a`/`b`/`c._domainkey`) e o
DMARC (`_dmarc`). Ao mexer no DNS do domínio, não apague nenhum deles: sem eles o e-mail para de chegar
ou passa a cair no spam.

## SEO

- Metadados, canonical, Open Graph e Twitter Card em `app/layout.tsx`.
- JSON-LD em `components/JsonLd.tsx`: `Organization` com razão social, CNPJ, endereço, data de
  abertura, o MakerDesk como `brand` e os serviços como `makesOffer` (com `url` quando têm página);
  `WebSite`; `BreadcrumbList` nas políticas de privacidade (a do site e as dos apps) e nas páginas de serviço; e `Service` em cada
  página de serviço. Não tem `sameAs` porque ainda não existem perfis em redes sociais.
- `robots.txt` bloqueia os deploys de preview da Vercel.
- Google Search Console desde 22/10/2026, como propriedade de Domínio verificada por registro TXT no
  DNS da Vercel (não apague esse registro), com o sitemap enviado. O Bing Webmaster Tools importou o
  site de lá. A variável `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` não é usada.

### Página de serviço nova

1. O texto, com a aprovação do Paulo, vira um objeto `ConteudoServico` em `lib/servicos.ts`.
2. A rota é um `app/<endereço>/page.tsx` de três linhas, como `app/desenvolvimento-de-aplicativos`.
3. Em `SERVICOS` (`lib/conteudo.ts`), o serviço ganha `pagina` com o endereço. Com isso, o nome
   vira link na home, a página entra no sitemap e no rodapé, e o `Organization` ganha a `url`.

Cada página tem a própria mensagem do WhatsApp, que diz de onde a pessoa veio. Uma página que define
o próprio `openGraph` perde a imagem do `app/opengraph-image.png`, por isso `metadataDoServico` a
declara de novo.

Campos opcionais do `ConteudoServico`, para quando a página foge do padrão da home:

- `destaques` troca a faixa de fatos da abertura, e `etapas.lista` troca as quatro etapas. A página
  de sites usa os dois, porque a faixa e a etapa 3 da home dizem "4 a 6 semanas".
- `preco.destaque` põe uma linha de preço em evidência abaixo do título da seção. `preco.tabela` troca a
  lista "O que mais pesa no preço" por uma tabela de valores fixos (`<table>` com nome, o que inclui e o
  valor) mais as notas miúdas; a página do atendente usa, com `fatores: []`.
- `prova.tela` escolhe a captura do MakerDesk: `app` (o celular), `painel` (Relatórios) ou `site`
  (a primeira tela de www.makerdesk.com.br). Com `conversa`, a prova é uma conversa de WhatsApp desenhada em HTML, a
  partir de `prova.conversa` (quem fala, o texto e os botões), sem a captura nem o link do MakerDesk.

Hoje existem `/atendente-de-whatsapp-com-ia`, `/criacao-de-sites` e `/desenvolvimento-de-aplicativos`. A
`/desenvolvimento-de-sistemas` saiu em 10/11/2026 e redireciona para a home com 308 (`next.config.ts`).

## Histórico

- **Agosto de 2026:** primeiro site, com métricas e cases de exemplo.
- **Setembro de 2026:** refeito sem nada inventado, com formulário (Resend) e seção de produtos.
- **Outubro de 2026:** site atual, refeito pelo Método ID (direção criativa, layout e refinamento). Da
  versão anterior vieram o endereço e a data de abertura conferidos no CNPJ, o JSON-LD completo, a
  estrutura da política de privacidade, os redirects de domínio, o bloqueio de preview no robots, a
  marca do MakerDesk e o favicon. A pasta `brand/` é o kit de marca, e `backup/` guarda as
  explorações de logo. Em 21/10/2026 as capturas reais do MakerDesk entraram no lugar dos espaços
  reservados, e o site foi publicado no projeto `kovex-site` da Vercel. Em 22/10/2026 o título e o H1
  da home ganharam as palavras de busca, o domínio entrou no Search Console e no Bing, e foram ao ar as
  páginas de aplicativos, sistemas web e sites, cada uma com a sua mensagem de WhatsApp.
- **Novembro de 2026:** em 10/11 o foco passou a serviços que ficam prontos rápido. Entrou a página
  `/atendente-de-whatsapp-com-ia`, com uma conversa de demonstração como prova; "Sistemas web" saiu (a página
  redireciona para a home com 308, porque já estava indexada); e o title, a description, o H1, o rodapé, a imagem de
  compartilhamento, os destaques da abertura e as respostas sobre prazo foram reescritos em torno do atendente de
  WhatsApp com IA, sites e apps. Em 11/11, o title da home passou a ter 50 caracteres (saiu "sob medida") e a description
  de `/atendente-de-whatsapp-com-ia`, 152, dentro dos limites de 60 e 155; a indexação da home e da página nova foi
  pedida no Search Console. Em 13/11, a página do atendente ganhou a tabela de preços do plano de venda
  (`preco.tabela`), o destaque "A partir de R$ 59 por mês" na abertura e os textos ajustados ao modelo
  hospedado: saiu "O código é seu" (o código não é entregue) e a equipe passou a atender por um painel,
  não pelo WhatsApp pessoal; entrou "Sem fidelidade" e a pergunta sobre passar de 2.000 respostas. Em 14/11,
  landing page e site viraram um serviço só, "páginas web", a partir de R$ 200 (home, abertura, rodapé, title e
  description, e a página `/criacao-de-sites`, que manteve o endereço); o WhatsApp do site passou para o número
  oficial. Publicado em 14/11 (22:06) e conferido no ar em 15/11 (número, "páginas web", R$ 200, tabela de preços iguais ao plano). Em 15/11 a imagem de compartilhamento e o texto alternativo (`opengraph-image.png`, `twitter-image.png` e os `.alt.txt`) passaram a dizer "páginas web e apps"; **falta subir**. Em 27/11 entrou a política do app Balanço
  (`/balanco/privacidade`) e o Next.js passou para a 16.4.6.
