// Mobile navigation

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

// Tools Carousel
if (window.innerWidth < 1280) {
    const emblaNode = document.querySelector(".embla");

    const embla = EmblaCarousel(
        emblaNode,
        {
            loop: true,
            dragFree: true,
            align: "start",
        },
        [
            EmblaCarouselAutoScroll({
                speed: 3,
                startDelay: 0,
                stopOnInteraction: false,
                stopOnMouseEnter: false,
            }),
        ],
    );
}

// Testimonials Swiper

const testimonialsSwiper = new Swiper(".testimonials__slider", {
    loop: false,
    rewind: true,

    speed: 1000,

    spaceBetween: 20,

    autoHeight: false,
    slidesOffsetBefore: 20,
    slidesOffsetAfter: 20,

    autoplay: {
        delay: 1800,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    breakpoints: {
        0: {
            slidesPerView: 1.1,
        },

        768: {
            slidesPerView: 2.1,
        },

        1024: {
            slidesPerView: 3,
        },

        1280: {
            slidesPerView: 4,
        },
    },
});
