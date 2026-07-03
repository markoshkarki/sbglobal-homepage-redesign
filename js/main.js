/* ==================== Mobile Navigation ==================== */

const toggle = document.querySelector(".navbar__toggle");
const mobileNav = document.querySelector(".mobile-nav");
const mobileNavLinks = document.querySelectorAll(".mobile-nav a");

// Toggle mobile navigation
toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    mobileNav.classList.toggle("active");

    // Update accessibility state
    const expanded = toggle.classList.contains("active");
    toggle.setAttribute("aria-expanded", expanded);
});

// Close mobile navigation when a link is clicked
mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
        toggle.classList.remove("active");
        mobileNav.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
    });
});

/* ==================== Tools Marquee ==================== */

const toolsTrack = document.querySelector(".tools__track");

if (toolsTrack && window.innerWidth < 1280) {
    [...toolsTrack.children].forEach((tool) => {
        const clone = tool.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        toolsTrack.appendChild(clone);
    });
}
