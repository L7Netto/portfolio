/* =========================
   TYPING EFFECT
========================= */

const typingElement = document.querySelector(".typing-text");

const words = [
    "Front-End Developer",
    "Back-End Developer",
    "Full Stack Developer",
    "ADS Student"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(isDeleting){

        typingElement.textContent =
        currentWord.substring(0, charIndex--);

    }else{

        typingElement.textContent =
        currentWord.substring(0, charIndex++);
    }

    let speed = isDeleting ? 60 : 120;

    if(!isDeleting && charIndex === currentWord.length){

        speed = 1800;
        isDeleting = true;
    }

    else if(isDeleting && charIndex === 0){

        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


/* =========================
   SCROLL REVEAL
========================= */

const revealElements = document.querySelectorAll(
    ".section-title, .about-content, .skill-card, .project-card, .contact-content"
);

function revealOnScroll(){

    const windowHeight = window.innerHeight;

    revealElements.forEach((element) => {

        const elementTop =
        element.getBoundingClientRect().top;

        if(elementTop < windowHeight - 100){

            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* =========================
   HEADER SHADOW
========================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.borderBottom =
        "1px solid rgba(124,58,237,0.3)";

        header.style.background =
        "rgba(5,5,5,0.85)";
    }

    else{

        header.style.borderBottom =
        "1px solid rgba(255,255,255,0.08)";

        header.style.background =
        "rgba(5,5,5,0.6)";
    }
});