const header = document.querySelector(".site-header");
const navLinks = document.querySelectorAll(".nav-link");

/* =========================
   HEADER SCROLL EFFECT
========================= */
function handleScroll() {
    if (!header) return;

    if (window.scrollY > 50) {
        header.classList.add("is-scrolled");
    } else {
        header.classList.remove("is-scrolled");
    }
}

window.addEventListener("scroll", handleScroll);
handleScroll();

/* =========================
   ACTIVE LINK
========================= */
const currentPage = window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");

    link.classList.remove("active");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }
});