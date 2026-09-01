/* =========================================
   ACS HUB - APP JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       ELEMENTS
    ========================================= */

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    const profileBtn = document.getElementById("profileBtn");
    const profileMenu = document.getElementById("profileMenu");

    const notificationBtn =
        document.getElementById("notificationBtn");

    const notificationPanel =
        document.getElementById("notificationPanel");

    const searchInput =
        document.getElementById("searchInput");


    /* =========================================
       MOBILE SIDEBAR
    ========================================= */

    function openSidebar() {

        if (sidebar) {
            sidebar.classList.add("open");
        }

        if (overlay) {
            overlay.classList.add("show");
        }

        document.body.classList.add("sidebar-open");
    }


    function closeSidebar() {

        if (sidebar) {
            sidebar.classList.remove("open");
        }

        if (overlay) {
            overlay.classList.remove("show");
        }

        document.body.classList.remove("sidebar-open");
    }


    if (menuBtn) {

        menuBtn.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            if (
                sidebar &&
                sidebar.classList.contains("open")
            ) {

                closeSidebar();

            } else {

                openSidebar();

            }

        });

    }


    /* Close sidebar using overlay */

    if (overlay) {

        overlay.addEventListener("click", function () {

            closeSidebar();

        });

    }


    /* Close sidebar after selecting a link */

    if (sidebar) {

        const navLinks =
            sidebar.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                if (window.innerWidth <= 850) {

                    closeSidebar();

                }

            });

        });

    }


    /* Close sidebar when resizing to desktop */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 850) {

            closeSidebar();

        }

    });


    /* =========================================
       PROFILE DROPDOWN
    ========================================= */

    if (profileBtn && profileMenu) {

        profileBtn.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                /* Close notifications */

                if (notificationPanel) {

                    notificationPanel.classList.remove("show");

                }

                profileMenu.classList.toggle("show");

            }
        );


        profileMenu.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

            }
        );

    }


    /* =========================================
       NOTIFICATION DROPDOWN
    ========================================= */

    if (
        notificationBtn &&
        notificationPanel
    ) {

        notificationBtn.addEventListener(
            "click",
            function (event) {

                event.preventDefault();
                event.stopPropagation();

                /* Close profile */

                if (profileMenu) {

                    profileMenu.classList.remove("show");

                }

                notificationPanel.classList.toggle("show");

            }
        );


        notificationPanel.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

            }
        );

    }


    /* =========================================
       CLOSE DROPDOWNS OUTSIDE
    ========================================= */

    document.addEventListener(
        "click",
        function (event) {

            if (
                profileMenu &&
                profileBtn &&
                !profileMenu.contains(event.target) &&
                !profileBtn.contains(event.target)
            ) {

                profileMenu.classList.remove("show");

            }


            if (
                notificationPanel &&
                notificationBtn &&
                !notificationPanel.contains(event.target) &&
                !notificationBtn.contains(event.target)
            ) {

                notificationPanel.classList.remove("show");

            }

        }
    );


    /* =========================================
       SEARCH
    ========================================= */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            function () {

                const searchValue =
                    this.value
                        .toLowerCase()
                        .trim();


                const searchableItems =
                    document.querySelectorAll(
                        ".searchable"
                    );


                searchableItems.forEach(
                    function (item) {

                        const text =
                            item.textContent
                                .toLowerCase();


                        if (
                            text.includes(searchValue)
                        ) {

                            item.style.display = "";

                        } else {

                            item.style.display = "none";

                        }

                    }
                );

            }
        );

    }


    /* =========================================
       CURRENT YEAR
    ========================================= */

    const yearElements =
        document.querySelectorAll(
            ".current-year"
        );


    yearElements.forEach(function (element) {

        element.textContent =
            new Date().getFullYear();

    });


    /* =========================================
       ESCAPE KEY
    ========================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeSidebar();

                if (profileMenu) {
                    profileMenu.classList.remove("show");
                }

                if (notificationPanel) {
                    notificationPanel.classList.remove("show");
                }

            }

        }
    );

});