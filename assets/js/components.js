/**
 * components.js
 * Dynamically loads the header and footer into all pages that include this script.
 */
document.addEventListener("DOMContentLoaded", () => {

    // Load Header
    const headerPlaceholder = document.getElementById("header-placeholder");
    if (headerPlaceholder) {
        fetch("components/header.html")
            .then(response => {
                if (!response.ok) throw new Error("Header not found");
                return response.text();
            })
            .then(data => {
                headerPlaceholder.outerHTML = data;
                // Re-initialize interactive header elements after header is injected
                initHeaderInteractions();
            })
            .catch(error => console.error("Error loading header:", error));
    }

    // Load Footer
    const footerPlaceholder = document.getElementById("footer-placeholder");
    if (footerPlaceholder) {
        fetch("components/footer.html")
            .then(response => {
                if (!response.ok) throw new Error("Footer not found");
                return response.text();
            })
            .then(data => {
                footerPlaceholder.outerHTML = data;
            })
            .catch(error => console.error("Error loading footer:", error));
    }
});

/**
 * Re-initializes header-dependent interactions after dynamic injection.
 * Called after the header HTML is inserted into the DOM.
 */
function initHeaderInteractions() {

    // --- Mobile Menu ---
    const mobileToggle = document.querySelector(".mobile-menu-toggle");
    const closeMenu = document.querySelector(".close-menu");
    const mobileMenu = document.querySelector(".mobile-menu");
    const bodyOverlay = document.querySelector(".body-overlay");

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener("click", function (e) {
            e.preventDefault();
            if (bodyOverlay) bodyOverlay.classList.add("overlay-on");
            mobileMenu.classList.add("active");
        });
    }
    if (closeMenu && mobileMenu) {
        closeMenu.addEventListener("click", function () {
            mobileMenu.classList.remove("active");
            if (bodyOverlay) bodyOverlay.classList.remove("overlay-on");
        });
    }
    if (bodyOverlay && mobileMenu) {
        bodyOverlay.addEventListener("click", function () {
            mobileMenu.classList.remove("active");
            bodyOverlay.classList.remove("overlay-on");
        });
    }

    // Mobile submenu toggles
    document.querySelectorAll(".mobile-menu ul li.has-submenu > a").forEach(function (el) {
        el.addEventListener("click", function () {
            const submenu = this.nextElementSibling;
            if (submenu) {
                const isVisible = submenu.style.display === "block";
                submenu.style.display = isVisible ? "none" : "block";
            }
            this.classList.toggle("icon-rotate");
        });
    });

    // --- Offcanvas Menu ---
    const ofcanvusBtn = document.querySelector(".ofcanvus-btn");
    const closeCanvus = document.querySelector(".close-canvus");
    const ofcanvusMenu = document.querySelector(".ofcanvus-menu");

    if (ofcanvusBtn && ofcanvusMenu) {
        ofcanvusBtn.addEventListener("click", function (e) {
            e.preventDefault();
            ofcanvusMenu.classList.add("active");
        });
    }
    if (closeCanvus && ofcanvusMenu) {
        closeCanvus.addEventListener("click", function (e) {
            e.preventDefault();
            ofcanvusMenu.classList.remove("active");
        });
    }
    document.addEventListener("mouseup", function (e) {
        if (ofcanvusMenu && !ofcanvusMenu.contains(e.target) && e.target !== ofcanvusBtn) {
            ofcanvusMenu.classList.remove("active");
        }
    });

    // --- Dark / Light Mode Toggle ---
    function setDarkMode(active) {
        const root = document.querySelector(":root");
        if (active) {
            root.setAttribute("data-bs-theme", "dark");
            localStorage.setItem("theme", "dark");
        } else {
            root.setAttribute("data-bs-theme", "light");
            localStorage.setItem("theme", "light");
        }
    }

    function toggleDarkMode() {
        const currentTheme = document.querySelector(":root").getAttribute("data-bs-theme");
        setDarkMode(currentTheme === "light");
    }

    // Apply saved theme preference
    const savedTheme = localStorage.getItem("theme");
    setDarkMode(savedTheme === "dark");

    const toggleBtn = document.querySelector(".dark-light-switcher");
    if (toggleBtn) {
        // Remove any stale handlers by cloning the node
        const freshToggleBtn = toggleBtn.cloneNode(true);
        toggleBtn.parentNode.replaceChild(freshToggleBtn, toggleBtn);
        freshToggleBtn.addEventListener("click", toggleDarkMode);
    }
}
