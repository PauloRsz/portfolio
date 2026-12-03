# Guia de edição e publicação

Site de página única com a direção visual "Precisão industrial": desenho técnico, grid milimetrado e laranja de máquina.
HTML, CSS e JavaScript puros, sem framework e sem etapa de build.

## Estrutura

```
index.html       Esqueleto da página + SEO (title, description, Open Graph)
data.js          TODO o conteúdo editável: textos, projetos, serviços, preços, links
css/style.css    Visual: cores, fontes, temas escuro/claro, layout responsivo
js/main.js       Monta a página a partir do data.js + interações (tema, menu, animações)
img/projetos/    Prints dos projetos (.webp ou .jpg, ~1200x750 px)
img/og-image.png Imagem que aparece ao compartilhar o link (1200x630)
favicon.png      Ícone da aba (PNG transparente; apple-touch-icon.png e img/icone-512.png para celular)
robots.txt       Instruções para o Google
sitemap.xml      Mapa do site para o Google
```

## Como editar o conteúdo

Abra o **`data.js`**. Cada parte do site tem um bloco comentado:

| Quero mudar…                 | Onde, no `data.js`                         |
|------------------------------|--------------------------------------------|
| WhatsApp, e-mail, redes      | `contato`                                  |
| Título e texto da 1ª tela    | `hero`                                     |
| Projetos                     | `projetos` (um bloco `{ ... }` por projeto) |
| Serviços e preços            | `servicos` (`preco: 600` ou `null`)        |
| Texto "Sobre" e trajetória   | `sobre`                                    |
| Tecnologias (ficha técnica)  | `stack`                                    |

**Placeholders:** qualquer texto com `___` ou campo vazio (`""`/`null`) aparece no site marcado em laranja tracejado.
Abra o site, aperte **F12 → Console** e veja a lista **"Pendências no data.js"** com tudo que ainda falta.

### WhatsApp e e-mail
Hoje o site está **só com e-mail**: o botão "Enviar e-mail" do topo e os botões "Pedir orçamento"
abrem o e-mail do visitante com assunto e mensagem já escritos.

Para ativar o WhatsApp, preencha só números, com país e DDD: `whatsapp: "5517991234567"`.
Os botões passam a abrir o WhatsApp e a linha "WhatsApp" aparece no contato, sem mexer em mais nada.

### Efeitos de fundo
Em `data.js > efeitos`:
- `mesa3d`: mesa de máquina em perspectiva no fundo. Ao rolar a página você "anda" sobre ela (grid, linha de centro e peças usinadas passando).
- `inclinarHero`: a primeira tela inclina para trás ao rolar para baixo.

Mude para `false` para desligar. A intensidade fica no `css/style.css` (variáveis `--mesa-*` em "1. TOKENS").
Os dois efeitos só reagem à rolagem (nada anima sozinho) e ficam parados para quem ativou "reduzir movimento".
Ao rolar para baixo, a mesa e a primeira tela vão juntas para o fundo.

### Paquímetro e ponto zero
- **Paquímetro:** aparece automaticamente na **1ª folha de projeto com `destaque: true`** (telas a partir de 768 px).
  O visor mostra a largura real da folha em mm; no hover a folha cresce e o paquímetro abre junto.
  Quanto ela cresce: `--expande` no `css/style.css` (padrão `1.02` = 2%).
- **Ponto zero:** eixos X/Y no canto do carimbo da primeira tela, com o símbolo de zero-peça do CNC e a anotação "ponto zero".
  As coordenadas X/Y no topo da página medem a distância do mouse até esse ponto, em mm.

### Adicionar um projeto novo
1. Salve o print em `img/projetos/nome-do-projeto.webp` (1200x750 px fica ideal).
2. No `data.js`, troque um dos blocos `demo: true` por um projeto real (copie o formato do "Site Eder Veículos").
3. `destaque: true` deixa o projeto grande (folha inteira); `false` coloca na grade menor.

### Trocar cores ou fontes
No topo do `css/style.css` (seção "1. TOKENS") estão todas as cores dos dois temas. Mude só ali.

## Ver o site no seu computador

Abrir o `index.html` com dois cliques já funciona. Para testar igual ao servidor real, rode na pasta do site:

```powershell
python -m http.server 5500
```

e acesse `http://localhost:5500`.

## Publicar de graça

O site está em **`pauloricardo-dev.vercel.app`**. Se comprar um domínio próprio, troque esse endereço em 3 arquivos: `index.html` (canonical e og:*), `robots.txt` e `sitemap.xml`.

### Opção A: Vercel (recomendado)
1. Suba esta pasta para um repositório no GitHub (ex.: `PauloRsz/portfolio`).
2. Entre em [vercel.com](https://vercel.com) com sua conta do GitHub → **Add New → Project** → escolha o repositório.
3. Em *Framework Preset* deixe **Other**, sem comando de build. Clique em **Deploy**.
4. Cada `git push` publica a nova versão automaticamente.

### Opção B: GitHub Pages
1. Suba a pasta para um repositório (para o endereço `paulorsz.github.io`, o repositório precisa ter esse nome).
2. No repositório: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`** → Save.
3. Em ~1 minuto o site fica em `https://paulorsz.github.io/` (ou `/nome-do-repositorio/`).

### Domínio próprio (opcional)
Um `.com.br` custa ~R$ 40/ano no registro.br. Na Vercel: **Project → Settings → Domains** e siga as instruções de DNS.

## Depois de publicar
- Teste a prévia do link em [opengraph.xyz](https://www.opengraph.xyz) ou mandando o link para você mesmo no WhatsApp.
- Cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie o `sitemap.xml`.
- Rode o Lighthouse (Chrome → F12 → Lighthouse) para conferir desempenho e acessibilidade.

## Acessibilidade e desempenho (já incluído)
- Tema segue o sistema do visitante (escuro/claro) e o botão "Papel/Grafite" lembra a escolha.
- Animações (digitação, cota, linhas) são desligadas para quem ativou "reduzir movimento".
- Link "Pular para o conteúdo", foco visível no teclado, menu fecha com `Esc`, textos alternativos nas imagens.
- Sem bibliotecas: só as fontes do Google Fonts são carregadas de fora. Imagens em WebP com carregamento sob demanda.
