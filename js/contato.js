const contactForm = document.getElementById("contact-form");
const contactFeedback = document.getElementById("contact-feedback");

if (contactForm && contactFeedback) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const userName = document.getElementById("contact-name").value.trim();
        const firstName = userName ? userName.split(" ")[0] : "Visitante";

        contactFeedback.innerHTML = `
            <strong>Obrigado pelo contato, ${firstName}!</strong>
            Recebemos sua mensagem e logo nossa equipe retornará o contato pelo e-mail informado.
            <span class="fictional-reminder">
                Lembrete: este site faz parte de um projeto fictício de portfólio e estudo — nenhuma mensagem real foi enviada ou armazenada.
            </span>
        `;

        contactFeedback.classList.add("is-visible");
        contactForm.reset();
    });
}
