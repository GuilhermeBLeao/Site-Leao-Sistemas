async function loadFragment(selector, url, fallbackHtml = "") {
    const target = document.querySelector(selector);
    if (!target) return false;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Erro ${response.status} ao carregar ${url}`);
        }
        target.innerHTML = await response.text();
        normalizeFragmentPaths(target);
        return true;
    } catch (error) {
        console.error(error);
        if (fallbackHtml) {
            target.innerHTML = fallbackHtml;
        }
        return false;
    }
}

const layoutScriptUrl = document.currentScript
    ? new URL(document.currentScript.src)
    : new URL("./js/layout.js", document.baseURI);
const siteBaseUrl = new URL("../", layoutScriptUrl);

function normalizeFragmentPaths(target) {
    target.querySelectorAll("[href], [src]").forEach((element) => {
        for (const attribute of ["href", "src"]) {
            const value = element.getAttribute(attribute);
            if (value && value.startsWith("/")) {
                element.setAttribute(
                    attribute,
                    new URL(value.slice(1), siteBaseUrl).href,
                );
            }
        }
    });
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
    const indexUrl = new URL("index.html", siteBaseUrl).href;
    const pagesBaseUrl = new URL("pages/", siteBaseUrl);

    const headerFallback = `
    <header>
      <div class="wrap nav">
        <a class="logo" href="${indexUrl}">Leão Sistemas</a>
        <nav class="links">
          <a href="${new URL("sobreNos.html", pagesBaseUrl).href}">Sobre Nós</a>
          <a href="${new URL("produtosServicos.html", pagesBaseUrl).href}">Produtos e Serviços</a>
          <a href="${new URL("suporte.html", pagesBaseUrl).href}">Suporte</a>
          <a href="${new URL("sobreFundador.html", pagesBaseUrl).href}">Sobre o Fundador</a>
          <a href="${new URL("faleConosco.html", pagesBaseUrl).href}">Fale Conosco</a>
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
        new URL("pages/fragments/header.html", siteBaseUrl).href,
        headerFallback,
    );

    if (headerLoaded) {
        initHeaderMenu();
    }

    await loadFragment(
        "#site-footer",
        new URL("pages/fragments/footer.html", siteBaseUrl).href,
        footerFallback,
    );
});
