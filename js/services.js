/* =========================================================
   SERVICES PAGE JAVASCRIPT
   Healing Vibes Clinic
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       DESKTOP SERVICE DROPDOWN
    ====================================================== */

    const dropdownButton =
        document.getElementById("serviceDropdownBtn");

    const dropdown =
        document.querySelector(".nav-dropdown");

    if (dropdownButton && dropdown) {

        dropdownButton.addEventListener("click", function (event) {

            event.stopPropagation();

            const isOpen =
                dropdown.classList.toggle("open");

            dropdownButton.setAttribute(
                "aria-expanded",
                isOpen
            );

        });


        document.addEventListener("click", function () {

            dropdown.classList.remove("open");

            dropdownButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    }


    /* =====================================================
       MOBILE MENU
    ====================================================== */

    const menuToggle =
        document.getElementById("menuToggle");

    const mobileMenu =
        document.getElementById("mobileMenu");

    if (menuToggle && mobileMenu) {

        menuToggle.addEventListener("click", function () {

            const isOpen =
                mobileMenu.classList.toggle("active");

            menuToggle.classList.toggle(
                "active",
                isOpen
            );

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        });

    }


    /* =====================================================
       MOBILE SERVICES DROPDOWN
    ====================================================== */

    const mobileServicesBtn =
        document.getElementById("mobileServicesBtn");

    const mobileServices =
        document.getElementById("mobileServices");

    if (
        mobileServicesBtn &&
        mobileServices
    ) {

        mobileServicesBtn.addEventListener(
            "click",
            function () {

                const isOpen =
                    mobileServices.classList.toggle(
                        "active"
                    );

                mobileServicesBtn.classList.toggle(
                    "active",
                    isOpen
                );

                const arrow =
                    mobileServicesBtn.querySelector(
                        ".mobile-arrow"
                    );

                if (arrow) {

                    arrow.textContent =
                        isOpen ? "−" : "+";

                }

            }
        );

    }


    /* =====================================================
       CLOSE MOBILE MENU AFTER LINK CLICK
    ====================================================== */

    if (mobileMenu) {

        const mobileLinks =
            mobileMenu.querySelectorAll(
                "a"
            );

        mobileLinks.forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    mobileMenu.classList.remove(
                        "active"
                    );

                    if (menuToggle) {

                        menuToggle.classList.remove(
                            "active"
                        );

                        menuToggle.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                    }

                }
            );

        });

    }


    /* =====================================================
       SMOOTH SCROLL
    ====================================================== */

    const exploreButton =
        document.querySelector(
            '.services-hero__button[href="#all-services"]'
        );

    if (exploreButton) {

        exploreButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                const target =
                    document.getElementById(
                        "all-services"
                    );

                if (target) {

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }
        );

    }


    /* =====================================================
       SERVICE CARD KEYBOARD ACCESSIBILITY
    ====================================================== */

    const serviceCards =
        document.querySelectorAll(
            ".service-card"
        );

    serviceCards.forEach(function (card) {

        card.addEventListener(
            "mouseenter",
            function () {

                card.classList.add("is-hovered");

            }
        );

        card.addEventListener(
            "mouseleave",
            function () {

                card.classList.remove("is-hovered");

            }
        );

    });

});