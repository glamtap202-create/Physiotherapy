document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");

    if (menuToggle && mobileMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                mobileMenu.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        });

    }


    /* =====================================================
       MOBILE SERVICES DROPDOWN
    ===================================================== */

    const mobileServicesBtn =
        document.getElementById("mobileServicesBtn");

    const mobileServices =
        document.getElementById("mobileServices");

    if (mobileServicesBtn && mobileServices) {

        mobileServicesBtn.addEventListener("click", () => {

            mobileServices.classList.toggle("active");

            const arrow =
                mobileServicesBtn.querySelector(".mobile-arrow");

            if (arrow) {

                arrow.textContent =
                    mobileServices.classList.contains("active")
                        ? "−"
                        : "+";

            }

        });

    }


    /* =====================================================
       DESKTOP SERVICES DROPDOWN
    ===================================================== */

    const dropdownBtn =
        document.getElementById("serviceDropdownBtn");

    const dropdown =
        document.querySelector(".nav-dropdown");

    if (dropdownBtn && dropdown) {

        dropdownBtn.addEventListener("click", (event) => {

            event.stopPropagation();

            dropdown.classList.toggle("open");

            dropdownBtn.setAttribute(
                "aria-expanded",
                dropdown.classList.contains("open")
            );

        });

        document.addEventListener("click", (event) => {

            if (!dropdown.contains(event.target)) {

                dropdown.classList.remove("open");

                dropdownBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    /* =====================================================
       FAQ ACCORDION
    ===================================================== */

    const faqQuestions =
        document.querySelectorAll(".faq-question");

    faqQuestions.forEach((question) => {

        question.addEventListener("click", () => {

            const currentItem =
                question.closest(".faq-item");

            const currentAnswer =
                currentItem.querySelector(".faq-answer");

            const isActive =
                currentItem.classList.contains("active");


            document
                .querySelectorAll(".faq-item")
                .forEach((item) => {

                    item.classList.remove("active");

                    const answer =
                        item.querySelector(".faq-answer");

                    if (answer) {
                        answer.style.maxHeight = null;
                    }

                    const btn =
                        item.querySelector(".faq-question");

                    if (btn) {
                        btn.setAttribute(
                            "aria-expanded",
                            "false"
                        );
                    }

                });


            if (!isActive) {

                currentItem.classList.add("active");

                question.setAttribute(
                    "aria-expanded",
                    "true"
                );

                currentAnswer.style.maxHeight =
                    currentAnswer.scrollHeight + "px";

            }

        });

    });


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document
        .querySelectorAll('a[href^="#"]')
        .forEach((link) => {

            link.addEventListener("click", (event) => {

                const targetId =
                    link.getAttribute("href");

                if (
                    targetId &&
                    targetId !== "#"
                ) {

                    const target =
                        document.querySelector(targetId);

                    if (target) {

                        event.preventDefault();

                        target.scrollIntoView({
                            behavior: "smooth",
                            block: "start"
                        });

                    }

                }

            });

        });


    /* =====================================================
       ESC KEY
    ===================================================== */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            if (mobileMenu) {
                mobileMenu.classList.remove("active");
            }

            if (dropdown) {
                dropdown.classList.remove("open");
            }

        }

    });

});