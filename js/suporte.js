// Simulação interativa dos testes de diagnóstico (ambiente de portfólio)
document.querySelectorAll(".btn-test").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".diag-card");
        const badge = card.querySelector(".status-badge");
        const statusText = card.querySelector(".status-text");
        const originalLabel = button.textContent.trim();

        button.disabled = true;
        button.textContent = "Testando...";
        badge.classList.remove("status-online");
        badge.classList.add("status-testing");
        statusText.textContent = "VERIFICANDO...";

        setTimeout(() => {
            const latency = Math.floor(Math.random() * 24) + 12;
            badge.classList.remove("status-testing");
            badge.classList.add("status-online");
            statusText.textContent = `ONLINE • ${latency}ms`;
            button.textContent = originalLabel;
            button.disabled = false;
        }, 650);
    });
});

// Feedback de envio simulado do chamado
const ticketForm = document.getElementById("ticket-form");
const ticketFeedback = document.getElementById("ticket-feedback");

ticketForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const protocol = Math.floor(100000 + Math.random() * 900000);
    ticketFeedback.textContent = `Chamado #${protocol} registrado em modo demonstração. Em ambiente real, você receberia a confirmação por e-mail.`;
    ticketForm.reset();
});
