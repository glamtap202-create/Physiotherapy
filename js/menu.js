/* =========================================================
   HEALING VIBES CLINIC
   MOBILE MENU
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle =
        document.getElementById("menuToggle");

    const mobileMenu =
        document.getElementById("mobileMenu");

    const mobileServicesBtn =
        document.getElementById("mobileServicesBtn");

    const mobileServices =
        document.getElementById("mobileServices");

    const serviceDropdownBtn =
        document.getElementById("serviceDropdownBtn");

    const serviceDropdown =
        document.querySelector(".nav-dropdown");


    /* =====================================================
       HAMBURGER MENU
    ===================================================== */

    if (menuToggle && mobileMenu) {

        menuToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            const isOpen =
                !mobileMenu.classList.contains("is-open");


            /* Main menu */

            mobileMenu.classList.toggle(
                "show",
                isOpen
            );

            mobileMenu.classList.toggle(
                "is-open",
                isOpen
            );


            /* Hamburger */

            menuToggle.classList.toggle(
                "active",
                isOpen
            );

            menuToggle.classList.toggle(
                "is-active",
                isOpen
            );


            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );


            mobileMenu.setAttribute(
                "aria-hidden",
                String(!isOpen)
            );


            /* Reset services when menu closes */

            if (!isOpen && mobileServices) {

                mobileServices.classList.remove(
                    "show",
                    "is-open"
                );

                if (mobileServicesBtn) {

                    mobileServicesBtn.classList.remove(
                        "open"
                    );

                    mobileServicesBtn.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }
            }

        });

    }


    /* =====================================================
       MOBILE SERVICES
    ===================================================== */

    if (
        mobileServicesBtn &&
        mobileServices
    ) {

        mobileServicesBtn.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                event.stopPropagation();


                const isOpen =
                    !mobileServices.classList.contains(
                        "is-open"
                    );


                mobileServices.classList.toggle(
                    "show",
                    isOpen
                );

                mobileServices.classList.toggle(
                    "is-open",
                    isOpen
                );


                mobileServicesBtn.classList.toggle(
                    "open",
                    isOpen
                );


                mobileServicesBtn.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

            }
        );

    }


    /* =====================================================
       DESKTOP SERVICES DROPDOWN
    ===================================================== */

    if (
        serviceDropdownBtn &&
        serviceDropdown
    ) {

        serviceDropdownBtn.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                event.stopPropagation();


                const isOpen =
                    serviceDropdown.classList.toggle(
                        "open"
                    );


                serviceDropdownBtn.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

            }
        );

    }


    /* =====================================================
       CLOSE DESKTOP DROPDOWN
    ===================================================== */

    document.addEventListener(
        "click",
        function (event) {

            if (
                serviceDropdown &&
                !serviceDropdown.contains(
                    event.target
                )
            ) {

                serviceDropdown.classList.remove(
                    "open"
                );

                if (serviceDropdownBtn) {

                    serviceDropdownBtn.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }
            }

        }
    );


    /* =====================================================
       MOBILE LINKS
       CLICK → CLOSE MENU
    ===================================================== */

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
                        "show",
                        "is-open"
                    );


                    mobileMenu.setAttribute(
                        "aria-hidden",
                        "true"
                    );


                    if (menuToggle) {

                        menuToggle.classList.remove(
                            "active",
                            "is-active"
                        );

                        menuToggle.setAttribute(
                            "aria-expanded",
                            "false"
                        );
                    }


                    if (mobileServices) {

                        mobileServices.classList.remove(
                            "show",
                            "is-open"
                        );
                    }


                    if (mobileServicesBtn) {

                        mobileServicesBtn.classList.remove(
                            "open"
                        );

                        mobileServicesBtn.setAttribute(
                            "aria-expanded",
                            "false"
                        );
                    }

                }
            );

        });

    }


    /* =====================================================
       ESC KEY
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key !== "Escape") {
                return;
            }


            if (mobileMenu) {

                mobileMenu.classList.remove(
                    "show",
                    "is-open"
                );

                mobileMenu.setAttribute(
                    "aria-hidden",
                    "true"
                );
            }


            if (menuToggle) {

                menuToggle.classList.remove(
                    "active",
                    "is-active"
                );

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }


            if (mobileServices) {

                mobileServices.classList.remove(
                    "show",
                    "is-open"
                );
            }


            if (mobileServicesBtn) {

                mobileServicesBtn.classList.remove(
                    "open"
                );

                mobileServicesBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

        }
    );


    /* =====================================================
       RESIZE
       Mobile → Desktop
    ===================================================== */

    window.addEventListener(
        "resize",
        function () {

            if (
                window.innerWidth > 860
            ) {

                if (mobileMenu) {

                    mobileMenu.classList.remove(
                        "show",
                        "is-open"
                    );

                    mobileMenu.setAttribute(
                        "aria-hidden",
                        "true"
                    );
                }


                if (menuToggle) {

                    menuToggle.classList.remove(
                        "active",
                        "is-active"
                    );

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }


                if (mobileServices) {

                    mobileServices.classList.remove(
                        "show",
                        "is-open"
                    );
                }


                if (mobileServicesBtn) {

                    mobileServicesBtn.classList.remove(
                        "open"
                    );

                    mobileServicesBtn.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }

            }

        }
    );

});
















