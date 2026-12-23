# Leão Sistemas

Site institucional demonstrativo da Leão Sistemas, criado como projeto de portfólio e estudo. Apresenta uma empresa fictícia de desenvolvimento de software sob demanda e reúne páginas sobre a empresa, seus serviços e canais de contato.

## Tecnologias Utilizadas

- **HTML5:** Estrutura semântica e fragmentação de componentes reutilizáveis (header e footer).
- **CSS3:** Arquitetura escalável dividida por responsabilidade (`base.css`, `layout.css`, `images.css`, `index.css`, `responsiveness.css`) com uso de Custom Properties (variáveis CSS), Grid e Flexbox.
- **JavaScript (ES6+):** Carregamento dinâmico de fragmentos e atualização automática de elementos na interface.- CSS3
- JavaScript sem dependências externas

## Páginas

- `pages/index.html` — página inicial
- `pages/sobreNos.html` — sobre a empresa
- `pages/produtosServicos.html` — produtos e serviços
- `pages/suporte.html` — suporte
- `pages/sobreFundador.html` — sobre o fundador
- `pages/faleConosco.html` — contato
- `pages/privacidade.html` — privacidade

## Executar localmente

Como o JavaScript carrega o cabeçalho e o rodapé com `fetch`, abra o projeto por um servidor HTTP local. Abrir o HTML diretamente como arquivo pode impedir o carregamento desses fragmentos.

Com Python instalado, execute na raiz do projeto:

```bash
python -m http.server 8000
```

Depois, acesse [http://localhost:8000/pages/](http://localhost:8000/pages/) e abra `index.html`. Também é possível usar uma extensão de servidor local, como Live Server, configurada para servir a raiz do projeto.

## Estrutura

```text
.
├── assets/
│   ├── fonts/       # Fontes Gotham
│   └── images/      # Logotipos e imagens do site
├── css/             # Estilos base, páginas, layout e responsividade
├── js/              # Comportamento do menu e carregamento de fragmentos
├── pages/
│   ├── fragments/   # Cabeçalho e rodapé compartilhados
│   └── *.html       # Páginas do site
└── README.md
```

## Observação

Este é um site fictício de portfólio, sem operação comercial ativa nem vínculo vigente com registros anteriores da marca.
