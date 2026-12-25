# Leão Sistemas

**Acesse o projeto publicado no Render:** [https://leao-sistemas.onrender.com/index.html](https://leao-sistemas.onrender.com/index.html)

Site institucional demonstrativo da Leão Sistemas, desenvolvido como projeto de portfólio e estudo. O conteúdo apresenta uma empresa fictícia de desenvolvimento de software e infraestrutura de TI.

## Páginas e recursos

- `index.html` — apresentação, soluções em destaque, valores e áreas de atuação.
- `pages/about-us.html` — apresentação da empresa, missão, valores e atuação.
- `pages/products-services.html` — catálogo de produtos e serviços com filtros por categoria.
- `pages/support.html` — área de suporte com diagnóstico visual e abertura simulada de chamados.
- `pages/about-founder.html` — perfil, tecnologias e disponibilidade do fundador.
- `pages/contact.html` — informações e formulário de contato demonstrativo.
- `pages/fragments/header.html` e `pages/fragments/footer.html` — cabeçalho e rodapé compartilhados, carregados por JavaScript.
- `assets/docs/privacy.pdf` — política de privacidade apresentada pelo site.

Os formulários e diagnósticos são demonstrações de interface. O envio de contato não transmite nem armazena mensagens, e a abertura de chamados não cria solicitações reais.

## Tecnologias

- **HTML5** para a estrutura das páginas.
- **CSS3** com estilos organizados por base, layout, componentes e páginas, além de recursos responsivos.
- **JavaScript** sem dependências externas para carregar fragmentos, controlar o menu e oferecer interações demonstrativas.

## Executar localmente

O cabeçalho e o rodapé são carregados com `fetch`, então execute o site por um servidor HTTP local em vez de abrir os arquivos diretamente. Na raiz do projeto, rode:

```bash
python -m http.server 8000
```

Depois, acesse [http://localhost:8000/index.html](http://localhost:8000/index.html). Também é possível usar uma extensão como Live Server configurada para servir a raiz do projeto.

## Estrutura do projeto

```text
.
├── assets/
│   ├── docs/         # Política de privacidade
│   ├── fonts/        # Fontes Gotham
│   └── images/       # Imagens, marcas e retrato
├── css/              # Estilos globais, páginas e responsividade
├── js/               # Layout e interações demonstrativas
├── pages/
│   ├── fragments/    # Cabeçalho e rodapé compartilhados
│   └── *.html        # Páginas internas
├── index.html
└── README.md
```

## Sobre o projeto

A Leão Sistemas é fictícia e este repositório representa um projeto de portfólio e estudo; não há operação comercial ativa.
