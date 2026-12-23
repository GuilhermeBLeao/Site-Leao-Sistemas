async function loadFragment(selector, url, fallbackHtml = "") {
    const target = document.querySelector(selector);
    if (!target) return false;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Erro ${response.status} ao carregar ${url}`);
        }
        target.innerHTML = await response.text();
        return true;
    } catch (error) {
        console.error(error);
        if (fallbackHtml) {
            target.innerHTML = fallbackHtml;
        }
        return false;
    }
}

function initHeaderMenu() {
    const toggle = document.getElementById("toggle");
    const nav = document.getElementById("nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute(
            "aria-label",
            isOpen ? "Fechar menu" : "Abrir menu",
        );
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    const headerFallback = `
    <header>
      <div class="wrap nav">
        <a class="logo" href="./index.html">Leão Sistemas</a>
        <nav class="links">
          <a href="./sobreNos.html">Sobre Nós</a>
          <a href="./produtosServicos.html">Produtos e Serviços</a>
          <a href="./suporte.html">Suporte</a>
          <a href="./sobreFundador.html">Sobre o Fundador</a>
          <a href="./faleConosco.html">Fale Conosco</a>
        </nav>
      </div>
    </header>
  `;

    const footerFallback = `
    <footer>
      <div class="wrap">
        <p>Leão Sistemas — Projeto fictício de portfólio.</p>
      </div>
    </footer>
  `;

    const headerLoaded = await loadFragment(
        "#site-header",
        "./fragments/header.html",
        headerFallback,
    );

    if (headerLoaded) {
        initHeaderMenu();
    }

    await loadFragment(
        "#site-footer",
        "./fragments/footer.html",
        footerFallback,
    );
});
