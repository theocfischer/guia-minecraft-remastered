# Guia Minecraft Remastered

Guia visual não oficial de Minecraft, feito como site estático em HTML, CSS e JavaScript.

Este projeto é uma remasterização de um site antigo que eu fiz no começo do curso técnico. A ideia original era simples: criar um guia com cara de Minecraft, usando cards, blocos, imagens e navegação visual. Nesta versão, o projeto foi reorganizado para funcionar melhor como peça de portfólio, com páginas internas, conteúdo interativo e assets locais.

## Funcionalidades

- Página inicial com trilhas rápidas de sobrevivência.
- Inventário interativo com busca, categorias, receitas e variações de itens.
- Bestiário com criaturas separadas por seção, busca e modais com detalhes.
- Área de exploração com vilas, templos, Nether e End.
- Área de construção com ideias de materiais, base, decoração e estruturas.
- Página de extras com shaders, mods e add-ons.
- Modais com carrossel quando o conteúdo tem variações.
- Layout responsivo e visual inspirado em Minecraft.
- Imagens locais, sem depender de CDN externa para os cards do site.

## Tecnologias usadas

- HTML5
- CSS3
- JavaScript puro
- Assets locais organizados por pasta

Não há React, Vite, Node obrigatório ou etapa de build. O projeto pode ser aberto diretamente no navegador ou pelo GitHub Pages.

## Estrutura

```txt
GuiaMinecraft/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   ├── utils.js
│   ├── data.js
│   └── app.js
├── pages/
│   ├── construcao.html
│   ├── criaturas.html
│   ├── exploracao.html
│   ├── extras.html
│   ├── inventario.html
│   └── sobre.html
└── assets/
    ├── backgrounds/
    ├── mods/
    ├── selected/
    └── favicon.png
```

## Organização do JavaScript

O JavaScript fica separado em três arquivos:

- `utils.js`: helpers, mapas de assets e funções utilitárias.
- `data.js`: dados do inventário, mobs, exploração, construção e extras.
- `app.js`: renderização, filtros, modal, menu e inicialização.

## Como rodar localmente

Como é um projeto estático, basta abrir o `index.html` no navegador.

Também dá para usar uma extensão como Live Server no VS Code, o que ajuda a testar a navegação entre páginas com mais conforto.

## Como publicar no GitHub Pages

1. Suba estes arquivos para um repositório no GitHub.
2. Vá em **Settings > Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch principal, geralmente `main`, e a pasta `/root`.
5. Salve e aguarde o GitHub gerar o link.

## Aviso

Este é um projeto de fã, criado para estudo e portfólio. Não é um produto oficial e não possui afiliação com Mojang ou Microsoft.

Minecraft, seus nomes, elementos visuais e marcas pertencem aos seus respectivos proprietários.
