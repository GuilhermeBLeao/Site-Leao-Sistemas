// Captura o botão de alternância, o menu de navegação e o span interno do ícone
const b = document.getElementById("toggle"),
    n = document.getElementById("nav"),
    icon = b ? b.querySelector("span") : null; // ALTERADO: preserva <span aria-hidden="true">

if (b && n) {
    b.addEventListener("click", () => {
        const o = n.classList.toggle("open");
        b.setAttribute("aria-expanded", String(o));
        // ALTERADO: atualiza o rótulo acessível conforme o estado do menu
        b.setAttribute("aria-label", o ? "Fechar menu" : "Abrir menu");
        // ALTERADO: troca o glifo no <span> em vez de sobrescrever b.textContent
        if (icon) {
            icon.textContent = o ? "×" : "☰";
        }
    });

    n.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
            n.classList.remove("open");
            b.setAttribute("aria-expanded", "false");
            // ALTERADO: restaura aria-label e o ícone dentro do <span>
            b.setAttribute("aria-label", "Abrir menu");
            if (icon) {
                icon.textContent = "☰";
            }
        }),
    );
}

// Atualiza o ano do rodapé com guarda caso o elemento não exista
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}
