const filterButtons = document.querySelectorAll(".filter-btn");
const catalogBlocks = document.querySelectorAll(".catalog-block");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selected = button.dataset.filter;

        filterButtons.forEach((btn) => btn.classList.remove("is-active"));
        button.classList.add("is-active");

        catalogBlocks.forEach((block) => {
            if (selected === "all" || block.dataset.section === selected) {
                block.classList.remove("is-hidden");
            } else {
                block.classList.add("is-hidden");
            }
        });
    });
});
