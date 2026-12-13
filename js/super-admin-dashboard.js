
/* =========================================
   HOSTELHUB - SUPER ADMIN DASHBOARD
   JavaScript Functionality
========================================= */


// 1. SELECT HTML ELEMENTS

const sidebar = document.getElementById("sidebar");

const menuToggle = document.getElementById("menuToggle");

const navigationLinks = document.querySelectorAll(".nav-link");

const currentYear = document.getElementById("currentYear");


// 2. MOBILE SIDEBAR TOGGLE

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", function () {

        // Open or close the sidebar
        sidebar.classList.toggle("open");

        // Check whether sidebar is open
        const isOpen = sidebar.classList.contains("open");

        // Update accessibility attribute
        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}


// 3. NAVIGATION ACTIVE STATE

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Remove active class from all links
        navigationLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        // Activate clicked link
        link.classList.add("active");

        // Close sidebar on mobile
        if (sidebar && menuToggle) {

            sidebar.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

});


// 4. CLOSE SIDEBAR WHEN CLICKING OUTSIDE

document.addEventListener("click", function (event) {

    if (!sidebar || !menuToggle) {
        return;
    }

    const clickedInsideSidebar =
        sidebar.contains(event.target);

    const clickedMenuButton =
        menuToggle.contains(event.target);

    if (
        !clickedInsideSidebar &&
        !clickedMenuButton &&
        window.innerWidth <= 760
    ) {

        sidebar.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


// 5. RESET SIDEBAR WHEN SCREEN SIZE CHANGES

window.addEventListener("resize", function () {

    if (
        window.innerWidth > 760 &&
        sidebar &&
        menuToggle
    ) {

        sidebar.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});


// 6. AUTOMATIC CURRENT YEAR

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


// 7. SMOOTH NAVIGATION

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        // Ignore links that are not page sections
        if (!targetId || !targetId.startsWith("#")) {
            return;
        }

        const targetSection =
            document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

            // Update browser URL
            history.replaceState(null, "", targetId);

        }

    });

});


// 8. DASHBOARD LOADED

console.log(
    "HostelHub Super Admin Dashboard loaded successfully!"
);
