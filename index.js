// Scroll animation
const sections = document.querySelectorAll(".section");

function revealSections() {
    const triggerPoint = window.innerHeight - 100;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < triggerPoint) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealSections);
revealSections();

// Typing effect in console (optional)
console.log("Welcome to Anisha Sahu's Portfolio 🚀");
const img = document.getElementById("profileImage");

img.addEventListener("mousemove", () => {
    img.style.transform = "scale(1.1) translateY(-5px)";
});

img.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
});