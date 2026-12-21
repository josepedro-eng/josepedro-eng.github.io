const botaoMenu = document.querySelector(".menu-toggle");
const menuLinks = document.querySelector("#menu-links");

botaoMenu.addEventListener("click", () => {
    menuLinks.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", menuLinks.classList.contains("aberto"));
});

menuLinks.addEventListener("click", (evento) => {
    if (!evento.target.closest("a")) return;
    menuLinks.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", false);
});


document.querySelector("#ano").textContent = new Date().getFullYear();
