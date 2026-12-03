<div align="center">

<img src="img/og-image.png" alt="Portfólio de Paulo Ricardo: sites e sistemas web para pequenas empresas" width="100%">

# Paulo Ricardo · Portfólio

**Sites e sistemas web para pequenas empresas, com a precisão de quem veio da usinagem CNC.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Sem framework](https://img.shields.io/badge/framework-nenhum-FF6B1A?style=flat-square)
![Sem build](https://img.shields.io/badge/build-nenhum-FF6B1A?style=flat-square)

[LinkedIn](https://www.linkedin.com/in/paulo-ricardo-a8b105302/) · [E-mail](mailto:alvespaulo.834@gmail.com) · [Guia de edição](docs/GUIA.md)

</div>

---

## Sobre o projeto

Portfólio de página única escrito em HTML, CSS e JavaScript puros: sem framework, sem dependências e sem etapa de build.

A identidade visual, **"Precisão industrial"**, traduz minha trajetória de operador de máquinas CNC para a web: folhas de desenho técnico, grid milimetrado, linhas de cota e o laranja das máquinas sobre fundo grafite.

## Destaques

| | |
|---|---|
| **Mesa de máquina em 3D** | Um `<canvas>` desenha uma mesa em perspectiva que recua conforme a página rola. Só redesenha na rolagem, sem loop de animação. |
| **Linha de cota real** | O título da primeira tela é medido e a cota mostra sua largura de verdade, em milímetros. |
| **Paquímetro** | No primeiro projeto em destaque, um paquímetro abre junto com a folha no hover e o visor conta a nova medida. |
| **Ponto zero** | Eixos X/Y com o símbolo de zero-peça do CNC. As coordenadas no topo medem a distância do mouse até esse ponto. |
| **Tema Grafite / Papel** | Escuro e claro, segue o sistema e lembra a escolha do visitante. |
| **Conteúdo em um arquivo** | Textos, projetos, preços e links ficam todos em [`data.js`](data.js). |

## Projetos apresentados

| Projeto | O que é | Stack |
|---|---|---|
| [**Eder Veículos**](https://www.ederveiculosurania.com.br) | Site de concessionária com catálogo, simulação de financiamento e painel administrativo | Node.js · Express · Handlebars · MySQL · Sequelize |
| [**Shoot&Play**](https://shootplay.com.br) | Agendamento de quadras com agenda em tempo real e pagamento por Pix/cartão (TG, Fatec Jales) | PHP 8 · MySQL · JavaScript · Mercado Pago |

<p align="center">
  <img src="img/projetos/eder-veiculos.webp" alt="Site Eder Veículos" width="49%">
  <img src="img/projetos/shoot-play.webp" alt="Shoot&Play" width="49%">
</p>

## Qualidade

- **Acessibilidade:** HTML semântico, link "pular para o conteúdo", foco visível, menu que fecha com `Esc` e textos alternativos.
- **Movimento sob controle:** todos os efeitos ficam parados para quem ativou *reduzir movimento*.
- **Desempenho:** zero bibliotecas, imagens WebP com carregamento sob demanda e fonte manuscrita reduzida às letras usadas.
- **SEO:** metadados Open Graph, `sitemap.xml` e `robots.txt`.

## Rodar localmente

```bash
git clone https://github.com/PauloRsz/portfolio.git
cd portfolio
python -m http.server 5500
```

Depois, acesse `http://localhost:5500`. Abrir o `index.html` direto no navegador também funciona.

## Estrutura

```
├── index.html        Estrutura da página e SEO
├── data.js           Todo o conteúdo editável
├── css/style.css     Tokens de tema, layout e efeitos
├── js/main.js        Montagem da página e interações
├── img/              Imagem de compartilhamento e prints dos projetos
└── docs/GUIA.md      Como editar o conteúdo e publicar
```

## Contato

Precisa de um site ou sistema para o seu negócio? Escreva para **[alvespaulo.834@gmail.com](mailto:alvespaulo.834@gmail.com)** ou me chame no **[LinkedIn](https://www.linkedin.com/in/paulo-ricardo-a8b105302/)**.

---

<sub>© 2026 Paulo Ricardo Pereira da Silva. O código está sob a licença MIT; textos, imagens e identidade visual são de uso exclusivo do autor. Veja [LICENSE](LICENSE).</sub>
