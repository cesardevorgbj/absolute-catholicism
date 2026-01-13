// =========================
// ANIMAÇÃO DE ENTRADA (fade + slide)
// =========================

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

document.querySelectorAll("section, .card").forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});


// =========================
// EFEITO PARALLAX NO HEADER
// =========================

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const header = document.querySelector("header");

    if (header) {
        header.style.transform = `translateY(${scrollY * 0.2}px)`;
    }
});


// =========================
// ANIMAÇÃO HOVER 3D NOS CARDS
// =========================

document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 12;
        const rotateY = (centerX - x) / 12;

        card.style.transform = `
            perspective(600px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.05)
        `;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = `
            perspective(600px)
            rotateX(0deg)
            rotateY(0deg)
            scale(1)
        `;
    });
});


// =========================
// EFEITO DE DIGITAÇÃO NO TÍTULO
// =========================

const title = document.querySelector("header h1");

if (title) {
    const text = title.innerText;
    title.innerText = "";
    let i = 0;

    function typeEffect() {
        if (i < text.length) {
            title.innerText += text.charAt(i);
            i++;
            setTimeout(typeEffect, 80);
        }
    }

    setTimeout(typeEffect, 400);
}


// =========================
// SMOOTH SCROLL (caso use âncoras depois)
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});


// =========================
// LOG
// =========================

console.log("✨ Animações profissionais carregadas");
