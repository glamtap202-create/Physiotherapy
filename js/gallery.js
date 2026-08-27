/* =====================================================
   GALLERY HERO SLIDER
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".gallery-slide");
    const dots = document.querySelectorAll(".gallery-dot");

    let currentSlide = 0;
    let sliderInterval;


    function showSlide(index) {

        slides.forEach((slide) => {
            slide.classList.remove("active");
        });

        dots.forEach((dot) => {
            dot.classList.remove("active");
        });


        slides[index].classList.add("active");
        dots[index].classList.add("active");

        currentSlide = index;
    }


    function nextSlide() {

        let next = currentSlide + 1;

        if (next >= slides.length) {
            next = 0;
        }

        showSlide(next);
    }


    function startSlider() {

        sliderInterval = setInterval(
            nextSlide,
            5000
        );
    }


    function resetSlider() {

        clearInterval(sliderInterval);

        startSlider();
    }


    /* DOT CLICK */

    dots.forEach((dot, index) => {

        dot.addEventListener("click", function () {

            showSlide(index);

            resetSlider();

        });

    });


    /* START */

    showSlide(0);

    startSlider();

});

const lightbox = 
    document.getElementById("lightbox");

const lightboxImage = 
    document.getElementById("lightboxImage");

const lightboxClose = 
    document.getElementById("lightboxClose");

const lightboxPrev = 
    document.getElementById("lightboxPrev");

const lightboxNext = 
    document.getElementById("lightboxNext");