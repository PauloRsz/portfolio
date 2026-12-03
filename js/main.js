/* =====================================================================
   MAIN.JS: monta a página a partir do data.js e cuida das interações
   Você normalmente NÃO precisa editar este arquivo. Para mudar textos,
   projetos, preços e links, edite o data.js.

   Seções do arquivo:
     1. Utilidades (escapar texto, placeholders, links de WhatsApp)
     2. Montagem das seções (hero, projetos, serviços, sobre, stack, contato)
     3. Interações (tema, menu, seção ativa, revelar divisores)
     4. Hero: digitação do título, linha de cota e coordenadas X/Y
     5. Inicialização
   ===================================================================== */

(function () {
  "use strict";

  var SITE = window.SITE;
  if (!SITE) {
    console.error("data.js não foi carregado. Confira se o arquivo existe na raiz do site.");
    return;
  }

  document.documentElement.classList.add("js");

  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pendencias = []; // lista do que falta preencher no data.js (mostrada no console)

  /* ---------- 1. UTILIDADES ---------- */

  function $(sel, raiz) { return (raiz || document).querySelector(sel); }

  // Escapa texto para inserir com segurança no HTML
  function esc(txt) {
    return String(txt == null ? "" : txt)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Texto com "___" vira um aviso visível de "preencher"
  function texto(txt, onde) {
    var t = esc(txt);
    if (/_{3,}/.test(t)) {
      pendencias.push(onde);
      t = t.replace(/_{3,}/g, '<span class="pendente">preencher</span>');
    }
    return t;
  }

  function aviso(msg, onde) {
    pendencias.push(onde);
    return '<span class="pendente">' + esc(msg) + "</span>";
  }

  // Link do WhatsApp com mensagem pronta (ou null se o número não foi preenchido)
  function linkWhats(mensagem) {
    var num = String(SITE.contato.whatsapp || "").replace(/\D/g, "");
    if (!num) return null;
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(mensagem);
  }

  // Link de e-mail com assunto e texto prontos (ou null se não houver e-mail)
  function linkEmail(assunto, corpo) {
    var email = String(SITE.contato.email || "").trim();
    if (!email) return null;
    return "mailto:" + email + "?subject=" + encodeURIComponent(assunto) + (corpo ? "&body=" + encodeURIComponent(corpo) : "");
  }

  // Canal principal: WhatsApp se tiver número; senão, e-mail
  function linkContato(assunto, mensagem) {
    return linkWhats(mensagem) || linkEmail(assunto, mensagem);
  }

  var ICONE_EMAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M3 5.5h18v13H3z M3.5 6l8.5 7 8.5-7"/></svg>';

  // 5517991234567 -> +55 (17) 99123-4567
  function formatarTelefone(num) {
    var d = String(num).replace(/\D/g, "");
    var m = d.match(/^(\d{2})(\d{2})(\d{4,5})(\d{4})$/);
    return m ? "+" + m[1] + " (" + m[2] + ") " + m[3] + "-" + m[4] : d;
  }

  function doisDigitos(n) { return n < 10 ? "0" + n : String(n); }

  function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  // Monta células de carimbo: [{rotulo, valor, largo, ativo}]
  function carimbo(celulas) {
    return celulas.map(function (c) {
      return '<div class="' + (c.largo ? "largo" : "") + '"><dt>' + esc(c.rotulo) + "</dt>" +
        '<dd class="' + (c.ativo ? "ativo" : "") + '">' + c.valor + "</dd></div>";
    }).join("");
  }

  /* ---------- 2. MONTAGEM DAS SEÇÕES ---------- */

  function montarHero() {
    var h = SITE.hero;
    var titulo = esc(h.titulo);

    // 3 camadas: texto p/ leitor de tela, "fantasma" que reserva o espaço
    // e a camada visível que é digitada por cima.
    $("#hero-titulo").innerHTML =
      '<span class="sr-only">' + titulo + "</span>" +
      '<span class="titulo__fantasma" aria-hidden="true">' + titulo + "</span>" +
      '<span class="titulo__digitado" aria-hidden="true"><span class="js-typed"></span><span class="cursor"></span></span>';

    $(".js-hero-sub").innerHTML = texto(h.subtitulo, "hero.subtitulo");
    $(".js-btn-projetos").textContent = h.botaoProjetos;
    $(".js-btn-whats-txt").textContent = h.botaoWhatsapp;

    // Botão secundário: WhatsApp se houver número; senão vira "Enviar e-mail"
    var btn = $(".js-whats");
    var whats = linkWhats(SITE.contato.mensagemWhatsapp);
    var email = linkEmail("Projeto pelo portfólio", SITE.contato.mensagemWhatsapp);
    if (whats) {
      btn.href = whats;
    } else if (email) {
      btn.href = email;
      btn.removeAttribute("target"); btn.removeAttribute("rel");
      btn.querySelector("svg").outerHTML = ICONE_EMAIL;
      $(".js-btn-whats-txt").textContent = h.botaoEmail || "Enviar e-mail";
    } else {
      btn.href = "#contato";
      btn.removeAttribute("target");
      pendencias.push("contato (preencha WhatsApp ou e-mail)");
    }

    var p = SITE.pessoa;
    $(".js-carimbo-hero").innerHTML = carimbo([
      { rotulo: "Desenvolvedor", valor: esc(p.nome), largo: true },
      { rotulo: "Função", valor: esc(p.cargo) },
      { rotulo: "Local", valor: esc(p.cidade) },
      { rotulo: "Formação", valor: esc(p.formacaoCurta || p.formacao), largo: true },
      { rotulo: "Status", valor: p.disponivel ? "Disponível para novos projetos" : "Agenda cheia no momento", ativo: p.disponivel, largo: true },
      { rotulo: "Escala", valor: "1:1" },
      { rotulo: "Folha", valor: "01 / 06" },
    ]);

    // Preenche campos simples marcados com data-campo="pessoa.nome" etc.
    document.querySelectorAll("[data-campo]").forEach(function (el) {
      var valor = el.getAttribute("data-campo").split(".").reduce(function (o, k) { return o && o[k]; }, SITE);
      if (valor) el.textContent = valor;
    });
  }

  function montarProjeto(proj, i) {
    var peca = "Peça " + doisDigitos(i + 1);

    // Slot reservado para projeto futuro
    if (proj.demo) {
      return '<article class="folha folha--demo">' +
        '<div class="folha__corpo">' +
          '<div class="hachura"><span>Em usinagem</span></div>' +
          "<div>" +
            '<p class="folha__peca">' + peca + "</p>" +
            '<h3 class="folha__nome">' + esc(proj.nome) + "</h3>" +
            '<p class="folha__tipo">' + esc(proj.descricao) + "</p>" +
          "</div>" +
        "</div>" +
      "</article>";
    }

    var onde = "projetos > " + proj.nome;
    var print = proj.imagem
      ? '<figure class="print"><img src="' + esc(proj.imagem) + '" alt="' + esc(proj.imagemAlt) + '" width="1200" height="750" loading="lazy" decoding="async"></figure>'
      : '<figure class="print print--vazio"><span>Print do projeto<br>adicione em img/projetos/</span></figure>';
    if (!proj.imagem) pendencias.push(onde + " (imagem)");

    var techs = (proj.tecnologias || []).map(function (t) {
      return "<li>" + texto(t, onde + " (tecnologias)") + "</li>";
    }).join("");

    var links = (proj.links || []).filter(function (l) { return l.url; }).map(function (l, n) {
      return '<a class="btn btn--pequeno ' + (n === 0 ? "btn--primario" : "btn--secundario") + '" href="' + esc(l.url) +
        '" target="_blank" rel="noopener">' + esc(l.rotulo) + '<span class="sr-only"> de ' + esc(proj.nome) + " (abre em nova aba)</span></a>";
    }).join("");
    if (!links) links = aviso("Adicione um link em data.js", onde + " (links)");

    return '<article class="folha' + (proj.destaque ? " folha--destaque" : "") + '" aria-labelledby="proj-' + i + '">' +
      '<div class="folha__corpo">' +
        // Coluna visual: print + tecnologias + links
        '<div class="folha__visual">' +
          print +
          '<ul class="tecnologias" aria-label="Tecnologias usadas">' + techs + "</ul>" +
          '<div class="folha__links">' + links + "</div>" +
        "</div>" +
        // Coluna de texto: título + problema/solução/resultado
        '<div class="folha__info">' +
          "<header>" +
            '<p class="folha__peca">' + peca + "</p>" +
            '<h3 class="folha__nome" id="proj-' + i + '">' + esc(proj.nome) + "</h3>" +
            '<p class="folha__tipo">' + esc(proj.tipo) + "</p>" +
          "</header>" +
          '<dl class="especificacao">' +
            "<div><dt>Problema</dt><dd>" + texto(proj.problema, onde) + "</dd></div>" +
            "<div><dt>Solução</dt><dd>" + texto(proj.solucao, onde) + "</dd></div>" +
            "<div><dt>Resultado</dt><dd>" + texto(proj.resultado, onde + " (resultado)") + "</dd></div>" +
          "</dl>" +
        "</div>" +
      "</div>" +
      '<dl class="carimbo">' + carimbo([
        { rotulo: "Peça", valor: doisDigitos(i + 1) },
        { rotulo: "Cliente", valor: esc(proj.cliente) },
        { rotulo: "Ano", valor: texto(proj.ano, onde + " (ano)") },
        { rotulo: "Status", valor: esc(proj.status), ativo: proj.status === "No ar" },
      ]) + "</dl>" +
    "</article>";
  }

  function montarProjetos() {
    var lista = SITE.projetos.map(function (p, i) { return { p: p, i: i }; });
    var grandes = lista.filter(function (x) { return x.p.destaque && !x.p.demo; });
    var menores = lista.filter(function (x) { return !(x.p.destaque && !x.p.demo); });

    // A 1ª folha em destaque ganha o paquímetro medindo a largura dela
    var PAQUIMETRO =
      '<div class="paquimetro" aria-hidden="true">' +
        '<div class="paq__regua"></div>' +
        '<div class="paq__bico paq__bico--fixo"></div>' +
        '<div class="paq__cursor"><span class="paq__visor"><b class="js-paq">000,0</b> mm</span><span class="paq__bico paq__bico--movel"></span></div>' +
      "</div>";

    $(".js-projetos").innerHTML =
      grandes.map(function (x, n) {
        var folha = montarProjeto(x.p, x.i);
        return n === 0 ? '<div class="peca-medida">' + PAQUIMETRO + folha + "</div>" : folha;
      }).join("") +
      (menores.length ? '<div class="projetos__menores">' + menores.map(function (x) { return montarProjeto(x.p, x.i); }).join("") + "</div>" : "");
  }

  function montarServicos() {
    var linhas = SITE.servicos.map(function (s) {
      var preco = (typeof s.preco === "number")
        ? "<strong>R$ " + formatarPreco(s.preco) + "</strong>" + (s.sufixoPreco ? " " + esc(s.sufixoPreco) : "")
        : (pendencias.push("servicos > " + s.nome + " (preço)"), '<strong class="pendente">R$ ___</strong>' + (s.sufixoPreco ? " " + esc(s.sufixoPreco) : ""));

      var msg = "Olá, Paulo! Quero um orçamento de " + s.nome.toLowerCase() + ".";
      var url = linkContato("Orçamento: " + s.nome, msg);
      var externo = url && url.indexOf("https://") === 0; // WhatsApp abre em nova aba; e-mail não
      var botao = '<a class="btn btn--secundario btn--pequeno" href="' + (url ? esc(url) + (externo ? '" target="_blank" rel="noopener' : "") : "#contato") + '">' +
        "Pedir orçamento" + '<span class="sr-only"> de ' + esc(s.nome) + "</span></a>";

      return '<div class="servico" role="listitem">' +
        "<div><h3 class=\"servico__nome\">" + esc(s.nome) + '</h3><p class="servico__desc">' + esc(s.descricao) + "</p></div>" +
        '<ul class="servico__inclui" aria-label="O que inclui">' + s.inclui.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" +
        '<div class="servico__preco"><p class="preco"><small>a partir de</small>' + preco + "</p>" + botao + "</div>" +
      "</div>";
    }).join("");

    $(".js-servicos").innerHTML =
      '<div class="servicos__cab" aria-hidden="true"><span>Serviço</span><span>O que inclui</span><span style="text-align:right">Investimento</span></div>' + linhas;
  }

  function montarSobre() {
    $(".js-sobre").innerHTML = SITE.sobre.paragrafos.map(function (p) { return "<p>" + texto(p, "sobre") + "</p>"; }).join("");
    $(".js-trajetoria").innerHTML = SITE.sobre.trajetoria.map(function (t) {
      var atual = /atual/i.test(t.periodo);
      return '<li class="' + (atual ? "atual" : "") + '">' +
        '<p class="trajetoria__periodo">' + esc(t.periodo) + "</p>" +
        '<p class="trajetoria__titulo">' + esc(t.titulo) + "</p>" +
        '<p class="trajetoria__detalhe">' + esc(t.detalhe) + "</p></li>";
    }).join("");
  }

  function montarStack() {
    $(".js-stack").innerHTML = SITE.stack.map(function (g) {
      return "<div><dt>" + esc(g.grupo) + "</dt><dd>" + g.itens.map(esc).join(", ") + "</dd></div>";
    }).join("");
  }

  function montarContato() {
    var c = SITE.contato;
    var itens = [
      // WhatsApp é opcional: sem número, a linha simplesmente não aparece
      c.whatsapp ? { rotulo: "WhatsApp", url: linkWhats(c.mensagemWhatsapp), valor: formatarTelefone(c.whatsapp), externo: true } : null,
      { rotulo: "E-mail", url: c.email ? "mailto:" + c.email : null, valor: c.email, falta: "Adicione o e-mail em data.js" },
      { rotulo: "GitHub", url: c.github, valor: c.github && c.github.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), falta: "Adicione o GitHub em data.js", externo: true },
      { rotulo: "LinkedIn", url: c.linkedin, valor: c.linkedin && c.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), falta: "Adicione o LinkedIn em data.js", externo: true },
    ];

    $(".js-contatos").innerHTML = itens.filter(Boolean).map(function (it) {
      if (!it.url) {
        return '<li><div class="sem-link"><span class="contatos__rotulo">' + it.rotulo + "</span>" + aviso(it.falta, "contato > " + it.rotulo) + "</div></li>";
      }
      return '<li><a href="' + esc(it.url) + '"' + (it.externo ? ' target="_blank" rel="noopener"' : "") + ">" +
        '<span class="contatos__rotulo">' + it.rotulo + "</span>" +
        '<span class="contatos__valor">' + esc(it.valor) + "</span></a></li>";
    }).join("");

    $(".js-ano").textContent = "© " + new Date().getFullYear();
  }

  /* ---------- 3. INTERAÇÕES ---------- */

  function temaAtual() {
    var t = document.documentElement.dataset.tema;
    if (t) return t;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "escuro";
  }

  function iniciarTema() {
    var btn = $(".tema-btn");
    function atualizar() {
      var claro = temaAtual() === "claro";
      btn.setAttribute("aria-pressed", String(claro));
      btn.setAttribute("aria-label", claro ? "Mudar para o tema escuro (grafite)" : "Mudar para o tema claro (papel técnico)");
      $(".tema-btn__txt", btn).textContent = claro ? "Grafite" : "Papel";
    }
    btn.addEventListener("click", function () {
      var novo = temaAtual() === "claro" ? "escuro" : "claro";
      document.documentElement.dataset.tema = novo;
      try { localStorage.setItem("tema", novo); } catch (e) {}
      atualizar();
      mesa.cores(); // a mesa do fundo troca de cor junto
    });
    atualizar();
  }

  function iniciarMenu() {
    var btn = $(".menu-btn");
    var menu = $("#menu");
    function fechar() {
      menu.classList.remove("aberto");
      btn.setAttribute("aria-expanded", "false");
      $(".sr-only", btn).textContent = "Abrir menu";
    }
    btn.addEventListener("click", function () {
      var abrir = !menu.classList.contains("aberto");
      menu.classList.toggle("aberto", abrir);
      btn.setAttribute("aria-expanded", String(abrir));
      $(".sr-only", btn).textContent = abrir ? "Fechar menu" : "Abrir menu";
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) fechar(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("aberto")) { fechar(); btn.focus(); }
    });
  }

  // Revela os divisores de cota e marca a seção ativa no menu
  function iniciarObservadores() {
    var secoes = document.querySelectorAll(".secao");
    if (!("IntersectionObserver" in window)) {
      secoes.forEach(function (s) { s.classList.add("visivel"); });
      return;
    }
    var revelar = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visivel"); revelar.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px -20% 0px" }); // dispara quando o topo da seção passa de 80% da tela
    secoes.forEach(function (s) { revelar.observe(s); });

    var links = document.querySelectorAll(".menu a");
    var ativa = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach(function (s) { ativa.observe(s); });
  }

  /* ---------- 4. HERO: digitação, cota e coordenadas ---------- */

  var PX_PARA_MM = 25.4 / 96; // 96 px por polegada (padrão CSS)

  function mm(px) {
    return (px * PX_PARA_MM).toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  }

  // Mede a largura real das linhas do título (não da caixa)
  function larguraTitulo() {
    var fantasma = $(".titulo__fantasma");
    if (!fantasma || !fantasma.firstChild) return 0;
    // Zera a inclinação do hero por um instante para medir sem distorção
    var heroEl = $(".hero"), p = heroEl.style.getPropertyValue("--p");
    heroEl.style.setProperty("--p", "0");
    var r = document.createRange();
    r.selectNodeContents(fantasma);
    var maior = 0;
    Array.prototype.forEach.call(r.getClientRects(), function (q) { if (q.width > maior) maior = q.width; });
    heroEl.style.setProperty("--p", p || "0");
    return maior;
  }

  var cotaPronta = false;
  var remedir = false; // true = a tela mudou de tamanho antes da cota terminar
  function medirCota(animar) {
    var cota = $(".cota");
    var largura = larguraTitulo();
    if (!largura) return;
    cota.style.setProperty("--cota-w", Math.round(largura) + "px");
    var alvo = $(".js-cota");

    $(".hero").classList.add("origem-visivel"); // eixos e "ponto zero" aparecem junto com a cota
    if (animar !== true || reduzMovimento) {
      alvo.textContent = mm(largura);
      cota.classList.add("visivel");
      cotaPronta = true;
      return;
    }
    // Contador: sobe de 0 até a medida final
    cota.classList.add("visivel");
    var inicio = null, dur = 900;
    function passo(t) {
      if (!inicio) inicio = t;
      var p = Math.min(1, (t - inicio) / dur);
      var suave = 1 - Math.pow(1 - p, 3);
      alvo.textContent = mm(largura * suave);
      if (p < 1) { requestAnimationFrame(passo); return; }
      cotaPronta = true;
      if (remedir) { remedir = false; medirCota(false); } // a tela mudou durante a animação
    }
    requestAnimationFrame(passo);
  }

  function digitarTitulo() {
    var alvo = $(".js-typed");
    var cheio = SITE.hero.titulo;
    var h1 = $("#hero-titulo");

    if (reduzMovimento) {
      alvo.textContent = cheio;
      h1.classList.add("digitado");
      medirCota(false);
      return;
    }
    var i = 0;
    function proximo() {
      i++;
      alvo.textContent = cheio.slice(0, i);
      if (i < cheio.length) {
        // pausa um pouco mais após vírgula/ponto: ritmo de quem digita
        var c = cheio.charAt(i - 1);
        setTimeout(proximo, c === "," || c === "." ? 160 : 34);
      } else {
        h1.classList.add("digitado");
        setTimeout(function () { medirCota(true); }, 150);
      }
    }
    setTimeout(proximo, 350);
  }

  function iniciarCoordenadas() {
    var hero = $(".hero");
    var x = $(".js-x"), y = $(".js-y");
    var pendente = false, ultimo = null;

    // +0123.40 / -0045.10 (mm, com sinal, como num painel CNC)
    function fmt(px) {
      var v = Math.abs(px * PX_PARA_MM).toFixed(2);
      while (v.length < 7) v = "0" + v;
      return (px < -0.5 ? "−" : "+") + v;
    }
    // As coordenadas são medidas a partir do "ponto zero" (canto do carimbo):
    // X cresce para a direita e Y para cima, como nos eixos desenhados.
    var origem = $(".js-origem");
    function mostrar(cx, cy) {
      var o = origem.getBoundingClientRect();
      x.textContent = fmt(cx - (o.left + o.width / 2));
      y.textContent = fmt((o.top + o.height / 2) - cy);
    }
    // Valor inicial: exatamente no zero
    x.textContent = fmt(0);
    y.textContent = fmt(0);

    hero.addEventListener("pointermove", function (e) {
      ultimo = e;
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(function () { pendente = false; mostrar(ultimo.clientX, ultimo.clientY); });
    });
  }

  /* ---------- 5. FUNDO: mesa de máquina em perspectiva ----------
     Um <canvas> fixo atrás da página desenha uma mesa (grid milimetrado)
     que some no horizonte. Ao rolar, você "anda" sobre ela: as linhas
     vêm em direção à tela e peças usinadas passam pelos lados.
     Só redesenha quando a página rola ou muda de tamanho: nada fica
     animando sozinho. Liga/desliga em data.js > efeitos.             */

  var mesa = { desenhar: function () {}, cores: function () {} };

  function iniciarMesa() {
    var ef = SITE.efeitos || {};
    if (ef.mesa3d === false) return;

    var canvas = document.createElement("canvas");
    canvas.className = "mesa";
    canvas.setAttribute("aria-hidden", "true");
    document.body.insertBefore(canvas, document.body.firstChild);
    document.documentElement.classList.add("com-mesa");

    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, cor = {};
    var VELOCIDADE = 0.55; // quanto a mesa anda para cada px rolado
    var PROFUNDIDADE = 9;  // até onde a mesa é desenhada (1 = borda de baixo)

    function lerCores() {
      var cs = getComputedStyle(document.documentElement);
      cor.linha = cs.getPropertyValue("--mesa-linha").trim() || "#8a929c";
      cor.destaque = cs.getPropertyValue("--mesa-destaque").trim() || "#ff6b1a";
      cor.forca = parseFloat(cs.getPropertyValue("--mesa-forca")) || 1;
    }

    function medir() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // Peças desenhadas na mesa (coordenadas em px "na borda de baixo")
    function flange(p) {
      p.circulo(0, 0, 110); p.circulo(0, 0, 42);
      for (var a = 0; a < 6; a++) {
        var t = a * Math.PI / 3;
        p.circulo(Math.cos(t) * 78, Math.sin(t) * 78, 10);
      }
      p.linha(-135, 0, 135, 0); p.linha(0, -135, 0, 135); // linhas de centro
    }
    function placa(p) {
      p.retangulo(-120, -80, 240, 160);
      p.circulo(-92, -52, 9); p.circulo(92, -52, 9); p.circulo(-92, 52, 9); p.circulo(92, 52, 9);
      p.retangulo(-50, -18, 100, 36); // rasgo central
    }

    function desenhar() {
      if (!W) return;
      var horizonte = H * 0.46;               // linha do horizonte (46% da tela)
      var chao = H - horizonte;
      var focal = H * 0.95;
      var passo = W < 700 ? 44 : 56;          // tamanho do quadrado na borda de baixo (px)
      var celula = passo / focal;             // o mesmo, em unidades de profundidade
      // Negativo = a mesa se afasta (vai para o fundo) junto com o conteúdo ao rolar para baixo
      var andou = reduzMovimento ? 0 : -(window.scrollY * VELOCIDADE) / focal;
      var D = PROFUNDIDADE;

      // Projeta um ponto da mesa (x lateral, d profundidade) na tela
      function X(x, d) { return W / 2 + x / d; }
      function Y(d) { return horizonte + chao / d; }

      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      ctx.strokeStyle = cor.linha;

      // 1) Linhas transversais (as que vêm em sua direção ao rolar)
      var base = Math.floor(andou / celula);
      var resto = andou - base * celula;
      var finas = new Path2D(), fortes = new Path2D();
      for (var k = 0; k < 400; k++) {
        var d = 1 + k * celula - resto;
        if (d > D) break;
        if (d < 0.6) continue;
        var forte = (k + base) % 4 === 0;
        var espaco = chao * celula / (d * d); // distância na tela até a próxima linha
        if (espaco < (forte ? 1.2 : 3)) continue; // perto do horizonte: some
        var y = Math.round(Y(d)) + 0.5;
        (forte ? fortes : finas).moveTo(0, y);
        (forte ? fortes : finas).lineTo(W, y);
      }

      // 2) Linhas longitudinais (convergem para o horizonte)
      var n = Math.ceil((W / 2) * D / passo);
      for (var i = -n; i <= n; i++) {
        if (i === 0) continue; // a linha de centro é desenhada à parte
        var x = i * passo;
        var alvo = i % 4 === 0 ? fortes : finas;
        alvo.moveTo(X(x, 0.6), Y(0.6));
        alvo.lineTo(X(x, D), Y(D));
      }
      ctx.globalAlpha = 0.07 * cor.forca; ctx.stroke(finas);
      ctx.globalAlpha = 0.15 * cor.forca; ctx.stroke(fortes);

      // 3) Peças usinadas passando pelos lados
      var lado = Math.max(W * 0.3, 190);
      var PERIODO = 4.2;
      var pecas = new Path2D();
      var n0 = Math.floor((andou - 2) / PERIODO) - 1;
      for (var m = n0; m < n0 + 5; m++) {
        [[1.9, -lado, flange], [4.0, lado, placa]].forEach(function (cfg) {
          var dc = 1 + m * PERIODO + cfg[0] - andou;   // profundidade do centro da peça
          if (dc < 0.95 || dc > D) return;
          var px = cfg[1] * (m % 2 === 0 ? 1 : -1);     // alterna o lado a cada ciclo
          var p = {
            ponto: function (lx, lz) { var d = dc + lz / focal; return [X(px + lx, d), Y(d)]; },
            linha: function (x1, z1, x2, z2) { var a = p.ponto(x1, z1), b = p.ponto(x2, z2); pecas.moveTo(a[0], a[1]); pecas.lineTo(b[0], b[1]); },
            circulo: function (cx, cz, r) {
              for (var s = 0; s <= 40; s++) {
                var t = s / 40 * Math.PI * 2, q = p.ponto(cx + Math.cos(t) * r, cz + Math.sin(t) * r);
                if (s === 0) pecas.moveTo(q[0], q[1]); else pecas.lineTo(q[0], q[1]);
              }
            },
            retangulo: function (x, z, w, h) { p.linha(x, z, x + w, z); p.linha(x + w, z, x + w, z + h); p.linha(x + w, z + h, x, z + h); p.linha(x, z + h, x, z); },
          };
          cfg[2](p);
        });
      }
      ctx.globalAlpha = 0.2 * cor.forca; ctx.stroke(pecas);

      // 4) Linha de centro (traço-ponto) em laranja, andando junto com a mesa
      var centro = new Path2D();
      var padrao = [0.22, 0.06, 0.02, 0.06]; // traço, espaço, ponto, espaço (em profundidade)
      var ciclo = 0.36, fase = ((andou % ciclo) + ciclo) % ciclo; // sempre positivo
      for (var c = 1 - fase - ciclo; c < D; c += ciclo) {
        var z = c;
        for (var j = 0; j < 4; j++) {
          var z2 = z + padrao[j];
          if (j % 2 === 0 && z2 > 0.6) {
            var a1 = Math.max(z, 0.6), a2 = Math.min(z2, D);
            if (a2 > a1) { centro.moveTo(W / 2, Y(a1)); centro.lineTo(W / 2, Y(a2)); }
          }
          z = z2;
        }
      }
      ctx.strokeStyle = cor.destaque;
      ctx.globalAlpha = 0.2 * cor.forca; ctx.stroke(centro);

      // 5) Esmaece tudo em direção ao horizonte
      ctx.globalAlpha = 1;
      // (começa transparente exatamente onde as linhas acabam: sem "degrau")
      ctx.globalCompositeOperation = "destination-in";
      var fim = Y(D);
      var g = ctx.createLinearGradient(0, fim, 0, H);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(0.45, "rgba(0,0,0,0.8)");
      g.addColorStop(1, "rgba(0,0,0,1)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
    }

    lerCores(); medir(); desenhar();
    mesa.desenhar = desenhar;
    mesa.cores = function () { lerCores(); desenhar(); };
    mesa.medir = function () { medir(); desenhar(); };

    // Tema do sistema mudou (sem escolha salva): relê as cores
    var mq = window.matchMedia("(prefers-color-scheme: light)");
    if (mq.addEventListener) mq.addEventListener("change", mesa.cores);
  }

  /* ---------- Paquímetro: lê a largura da 1ª folha e abre junto no hover ---------- */
  var paq = { medir: function () {} };

  function iniciarPaquimetro() {
    var caixa = $(".peca-medida");
    if (!caixa) return;
    var folha = $(".folha", caixa);
    var visor = $(".js-paq", caixa);
    var atual = 0, quadro = null;

    function expande() {
      return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--expande")) || 1.02;
    }

    // Conta do valor atual até o alvo (mesmo ritmo da transição do CSS)
    function contar(alvo) {
      cancelAnimationFrame(quadro);
      if (reduzMovimento) { atual = alvo; visor.textContent = mm(alvo); return; }
      var de = atual, inicio = null, dur = 450;
      function passo(t) {
        if (!inicio) inicio = t;
        var p = Math.min(1, (t - inicio) / dur);
        atual = de + (alvo - de) * (1 - Math.pow(1 - p, 3));
        visor.textContent = mm(atual);
        if (p < 1) quadro = requestAnimationFrame(passo);
      }
      quadro = requestAnimationFrame(passo);
    }

    var aberto = false;
    function largura() { return folha.offsetWidth * (aberto ? expande() : 1); }

    paq.medir = function () {
      // meio do crescimento de cada lado (a folha cresce a partir do centro)
      caixa.style.setProperty("--d", (folha.offsetWidth * (expande() - 1) / 2).toFixed(2) + "px");
      atual = largura();
      visor.textContent = mm(atual);
    };

    function abrir() { if (aberto) return; aberto = true; contar(largura()); }
    function fechar() { if (!aberto) return; aberto = false; contar(largura()); }

    folha.addEventListener("mouseenter", abrir);
    folha.addEventListener("mouseleave", fechar);
    folha.addEventListener("focusin", abrir);
    folha.addEventListener("focusout", function (e) { if (!folha.contains(e.relatedTarget)) fechar(); });

    paq.medir();
  }

  // Inclinação do hero ao rolar ("tomba para trás", como no vídeo de referência)
  var hero = $(".hero");
  var inclinar = (SITE.efeitos || {}).inclinarHero !== false && !reduzMovimento;
  if (inclinar) hero.classList.add("inclinar");

  function aoRolar() {
    if (inclinar) {
      var p = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.85)));
      hero.style.setProperty("--p", p.toFixed(3));
    }
    if (!reduzMovimento) mesa.desenhar();
  }

  /* ---------- 6. INICIALIZAÇÃO ---------- */

  montarHero();
  montarProjetos();
  montarServicos();
  montarSobre();
  montarStack();
  montarContato();

  iniciarTema();
  iniciarMenu();
  iniciarObservadores();
  iniciarCoordenadas();
  iniciarMesa();
  iniciarPaquimetro();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { paq.medir(); });

  // Rolagem: um redesenho por quadro, no máximo
  var rolando = false;
  window.addEventListener("scroll", function () {
    if (rolando) return;
    rolando = true;
    requestAnimationFrame(function () { rolando = false; aoRolar(); });
  }, { passive: true });
  aoRolar();

  // Espera as fontes carregarem para medir o título com precisão
  var fontes = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fontes.then(digitarTitulo);

  var tempo;
  window.addEventListener("resize", function () {
    clearTimeout(tempo);
    tempo = setTimeout(function () {
      if (cotaPronta) medirCota(false); else remedir = true;
      if (mesa.medir) mesa.medir();
      paq.medir();
    }, 120);
  });

  // Lista no console (F12) o que ainda falta preencher no data.js
  if (pendencias.length) {
    var unicas = pendencias.filter(function (p, i) { return pendencias.indexOf(p) === i; });
    console.info("%cPendências no data.js (" + unicas.length + ")", "color:#ff6b1a;font-weight:bold");
    unicas.forEach(function (p) { console.info("  - " + p); });
  }
})();
