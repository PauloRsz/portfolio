/* =====================================================================
   DATA.JS: TODO O CONTEÚDO EDITÁVEL DO SITE FICA AQUI
   ---------------------------------------------------------------------
   Você só precisa mexer neste arquivo para trocar textos, projetos,
   preços e links. O layout (index.html / css / js) lê tudo daqui.

   Regras rápidas:
   - Texto vai entre aspas: "assim".
   - Campo vazio ("") ou null = o site mostra um aviso "preencher"
     e, no console do navegador (F12), lista o que ainda falta.
   - Imagens ficam em img/projetos/. Use .webp ou .jpg, ~1200x750 px.
   ===================================================================== */

window.SITE = {
  /* ---------------------------------------------------------------
     DADOS PESSOAIS E CONTATO
     --------------------------------------------------------------- */
  pessoa: {
    nome: "Paulo Ricardo Pereira da Silva",
    nomeCurto: "Paulo Ricardo",
    cargo: "Desenvolvedor web",
    cidade: "Região de Jales – SP", // ajuste se preferir outra cidade
    formacao: "Tecnólogo em Análise e Desenvolvimento de Sistemas, Fatec Jales",
    formacaoCurta: "Tecnólogo em ADS, Fatec Jales", // versão curta para o carimbo da 1ª tela
    disponivel: true, // true = mostra "Disponível para novos projetos"
  },

  contato: {
    // WhatsApp só com números: 55 + DDD + número. Ex.: "5517991234567"
    // Vazio ("") = os botões viram "Enviar e-mail" e a linha do WhatsApp
    // some da seção de contato. Preencha quando quiser ativar.
    whatsapp: "",
    // Mensagem que já vem escrita (no WhatsApp ou no corpo do e-mail)
    mensagemWhatsapp: "Olá, Paulo! Vi seu portfólio e quero conversar sobre um projeto.",
    email: "alvespaulo.834@gmail.com",
    github: "https://github.com/PauloRsz",
    linkedin: "https://www.linkedin.com/in/paulo-ricardo-a8b105302/",
  },

  /* ---------------------------------------------------------------
     HERO (primeira tela)
     --------------------------------------------------------------- */
  hero: {
    titulo: "Crio sites e sistemas web para pequenas empresas.",
    subtitulo:
      "Sites rápidos, fáceis de achar no Google e sistemas que organizam a rotina do seu negócio: agendamentos, cadastros, ordens de serviço. Feitos com Node.js, PHP e MySQL.",
    botaoProjetos: "Ver projetos",
    botaoWhatsapp: "Falar no WhatsApp", // usado quando houver número
    botaoEmail: "Enviar e-mail",        // usado quando não houver WhatsApp
  },

  /* ---------------------------------------------------------------
     EFEITOS VISUAIS (true = ligado, false = desligado)
     Quem ativou "reduzir movimento" no aparelho vê tudo parado.
     --------------------------------------------------------------- */
  efeitos: {
    mesa3d: true,       // mesa de máquina em perspectiva no fundo, que anda ao rolar
    inclinarHero: true, // a primeira tela inclina para trás ao rolar para baixo
  },

  /* ---------------------------------------------------------------
     PROJETOS
     destaque: true  = aparece grande (folha inteira)
     destaque: false = aparece menor, em grade
     demo: true      = slot reservado ("em usinagem"); troque por um
                       projeto real quando tiver e mude para false.
     --------------------------------------------------------------- */
  projetos: [
    {
      nome: "Site Eder Veículos",
      tipo: "Site de concessionária",
      cliente: "Eder Veículos, Urânia – SP",
      ano: "2026",
      status: "No ar",
      destaque: true,
      problema:
        "A loja dependia das redes sociais para mostrar o estoque de carros e motos seminovos. O cliente não tinha onde ver tudo, filtrar ou simular um financiamento.",
      solucao:
        "Site com catálogo de veículos, busca por modelo, simulação de financiamento, painel administrativo para a equipe cadastrar o estoque e uma página de Black Friday com contagem regressiva e ofertas selecionadas.",
      resultado:
        "Estoque completo online e indexado no Google, com campanhas sazonais publicadas pela própria equipe.",
      tecnologias: ["Node.js", "Express", "Handlebars", "MySQL", "Sequelize"],
      imagem: "img/projetos/eder-veiculos.webp",
      imagemAlt:
        "Página inicial do site Eder Veículos durante a Black Friday, com contagem regressiva e foto de um carro escuro",
      links: [
        { rotulo: "Ver site", url: "https://www.ederveiculosurania.com.br" },
        // { rotulo: "Ver código", url: "" },  // descomente se o repositório for público
      ],
    },
    {
      nome: "Shoot&Play",
      tipo: "Sistema de agendamento de quadras",
      cliente: "Trabalho de Graduação, Fatec Jales",
      ano: "2026",
      status: "No ar",
      destaque: true,
      problema:
        "Reservar uma quadra ainda é feito por telefone e mensagem: o atleta não vê os horários livres e o dono do espaço perde tempo confirmando, cobrando e remarcando.",
      solucao:
        "Plataforma em que o atleta busca espaços, vê a agenda em tempo real, reserva e paga com Pix ou cartão. O gestor cadastra quadras, define preços e bloqueios e acompanha reservas, presença e financeiro.",
      resultado:
        "Sistema publicado com três perfis (atleta, gestor e administrador), pagamentos integrados e proteção contra CSRF e SQL injection.",
      tecnologias: ["PHP 8", "MySQL", "JavaScript", "Mercado Pago", "PHPMailer", "Cloudinary"],
      imagem: "img/projetos/shoot-play.webp",
      imagemAlt:
        "Página inicial do Shoot&Play com o título 'Menos procura. Mais jogo.' e o formulário de busca de quadras",
      links: [
        { rotulo: "Ver site", url: "https://shootplay.com.br" },
      ],
    },
    {
      demo: true,
      nome: "Projeto demo 01",
      tipo: "Em produção",
      descricao: "Espaço reservado para o próximo projeto. Ex.: landing page para uma loja ou restaurante da região.",
    },
    {
      demo: true,
      nome: "Projeto demo 02",
      tipo: "Em produção",
      descricao: "Espaço reservado para o próximo projeto. Ex.: sistema de agendamento para salão ou clínica.",
    },
  ],

  /* ---------------------------------------------------------------
     SERVIÇOS
     preco: número (ex.: 600) ou null para mostrar "R$ ___"
     --------------------------------------------------------------- */
  servicos: [
    {
      nome: "Landing page",
      descricao: "Uma página focada em vender um produto, serviço ou promoção, com botão direto para o WhatsApp.",
      inclui: ["Design sob medida", "Versão para celular", "SEO básico", "Publicação"],
      preco: 300,
    },
    {
      nome: "Site institucional",
      descricao: "Site completo da empresa: quem somos, serviços, galeria, localização e contato.",
      inclui: ["Até 5 páginas", "Google Maps e WhatsApp", "SEO básico", "Domínio e hospedagem configurados"],
      preco: 800,
    },
    {
      nome: "Sistema sob medida",
      descricao: "Agendamentos, cadastros, ordens de serviço, controle de estoque: um sistema feito para a rotina do seu negócio.",
      inclui: ["Levantamento de requisitos", "Painel administrativo", "Banco de dados", "Treinamento de uso"],
      preco: 2000,
    },
    {
      nome: "Manutenção",
      descricao: "Atualizo textos, fotos, preços e corrijo problemas no seu site atual, todo mês ou quando precisar.",
      inclui: ["Ajustes de conteúdo", "Correções", "Backup", "Suporte direto comigo"],
      preco: 100,
      sufixoPreco: "/mês", // aparece depois do preço
    },
  ],

  /* ---------------------------------------------------------------
     SOBRE MIM
     --------------------------------------------------------------- */
  sobre: {
    paragrafos: [
      "Antes do código, eu trabalhava com tolerâncias de centésimos de milímetro. Como operador de máquinas CNC, aprendi que uma peça só sai boa quando você mede antes de cortar, segue o desenho à risca e confere tudo no final.",
      "Levo esse mesmo método para o desenvolvimento web: entendo o problema do seu negócio antes de escrever a primeira linha, entrego o que foi combinado e cuido dos detalhes que o cliente final percebe, como velocidade, clareza e funcionamento no celular.",
      "Sou tecnólogo em Análise e Desenvolvimento de Sistemas pela Fatec Jales e estagiário de desenvolvimento na Eder Veículos, onde cuido do site da empresa.",
    ],
    // Linha do tempo (da mais antiga para a mais recente)
    trajetoria: [
      { periodo: "2020 – 2024", titulo: "Auxiliar de despachante", detalhe: "Documentação veicular, prazos e atendimento ao público." },
      { periodo: "2024 – 2026", titulo: "Operador de máquinas CNC", detalhe: "Leitura de desenho técnico, medição e controle de qualidade." },
      { periodo: "2024 – 2026", titulo: "Tecnólogo em Análise e Desenvolvimento de Sistemas", detalhe: "Fatec Jales. Trabalho de Graduação: Shoot&Play." },
      { periodo: "2026 – atual", titulo: "Estagiário de desenvolvimento", detalhe: "Eder Veículos: responsável pelo site da empresa." },
    ],
  },

  /* ---------------------------------------------------------------
     STACK ("ficha técnica")
     --------------------------------------------------------------- */
  stack: [
    { grupo: "Linguagens", itens: ["JavaScript", "PHP", "SQL", "HTML", "CSS"] },
    { grupo: "Back-end", itens: ["Node.js", "Express", "PHP 8"] },
    { grupo: "Banco de dados", itens: ["MySQL", "MariaDB", "Sequelize"] },
    { grupo: "Front-end", itens: ["HTML semântico", "CSS responsivo", "JavaScript", "Handlebars"] },
    { grupo: "Integrações", itens: ["Mercado Pago (Pix/cartão)", "E-mail SMTP", "Cloudinary"] },
    { grupo: "Ferramentas", itens: ["Git e GitHub", "VS Code", "XAMPP", "Hospedagem VPS"] },
  ],
};
