// ===============================
// Smooth Scrolling
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if(target){

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        }

    });
});

// ===============================
// Typing Animation
// ===============================

const typingElement = document.querySelector(".hero h2");

const professions = [
    "Full Stack Developer",
    "Digital Marketer",
    "AI Enthusiast",
    "Web Designer",
    "Entrepreneur"
];

let professionIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentText = professions[professionIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentText.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent =
            currentText.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            professionIndex++;

            if (professionIndex >= professions.length) {

                professionIndex = 0;

            }
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 120);
}

if (typingElement) {

    typeEffect();

}

// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements = document.querySelectorAll(
    ".section-title, .skill-card, .project-card, .about-content, .about-image"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (elementTop < windowHeight - revealPoint) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ===============================
// Navbar Background Change
// ===============================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.background =
            "rgba(15,23,42,0.95)";

        navbar.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.25)";

    }else{

        navbar.style.background =
            "rgba(255,255,255,0.08)";

        navbar.style.boxShadow = "none";

    }

});

// ===============================
// Dark / Light Mode Toggle
// ===============================

// Create Toggle Button

const toggleButton = document.createElement("button");

toggleButton.innerHTML = "🌙";

toggleButton.classList.add("theme-toggle");

document.body.appendChild(toggleButton);

// Check Saved Theme

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-mode");

    toggleButton.innerHTML = "☀️";

}

toggleButton.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        localStorage.setItem("theme","light");

        toggleButton.innerHTML = "☀️";

    }else{

        localStorage.setItem("theme","dark");

        toggleButton.innerHTML = "🌙";

    }

});

// ===============================
// Scroll Progress Bar
// ===============================

const progressBar = document.createElement("div");

progressBar.classList.add("scroll-progress");

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

// ===============================
// Active Navigation Highlight
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active-link");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active-link");

        }

    });

});

console.log("Portfolio Loaded Successfully 🚀");