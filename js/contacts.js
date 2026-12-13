
/* =====================================
   HOSTELHUB CONTACT JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {


    // AUTOMATIC COPYRIGHT YEAR

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });


        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute("aria-label", "Open navigation");

                menuToggle.textContent = "☰";

            });

        });

    }


    // FAQ ACCORDION

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");

        question.addEventListener("click", function () {

            const isOpen = item.classList.contains("open");

            // Close other FAQ items

            faqItems.forEach(function (otherItem) {

                otherItem.classList.remove("open");

                otherItem.querySelector(".faq-question")
                    .setAttribute("aria-expanded", "false");

            });


            // Toggle selected FAQ

            if (!isOpen) {

                item.classList.add("open");

                question.setAttribute("aria-expanded", "true");

            }

        });

    });


    // CONTACT SUBJECT AUTO SELECTION

    const subjectSelect = document.getElementById("contactSubject");

    const contactLinks = document.querySelectorAll(
        ".contact-info-card a[data-subject]"
    );

    contactLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const subject = link.dataset.subject;

            subjectSelect.value = subject;

        });

    });


    // CHARACTER COUNTER

    const messageInput = document.getElementById("contactMessage");

    const messageCount = document.getElementById("messageCount");

    if (messageInput && messageCount) {

        messageInput.addEventListener("input", function () {

            messageCount.textContent = messageInput.value.length;

        });

    }


    // CONTACT FORM VALIDATION

    const contactForm = document.getElementById("contactForm");

    const contactStatus = document.getElementById("contactStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            contactStatus.textContent = "";

            contactStatus.className = "contact-status";


            const name = document.getElementById("contactName").value.trim();

            const email = document.getElementById("contactEmail").value.trim();

            const role = document.getElementById("contactRole").value;

            const subject = subjectSelect.value;

            const message = messageInput.value.trim();

            const consent = document.getElementById("contactConsent").checked;


            if (!name || !email || !role || !subject || !message) {

                contactStatus.textContent =
                    "Please complete all required fields.";

                contactStatus.classList.add("error");

                return;

            }


            if (message.length < 10) {

                contactStatus.textContent =
                    "Please enter a message containing at least 10 characters.";

                contactStatus.classList.add("error");

                return;

            }


            if (!consent) {

                contactStatus.textContent =
                    "Please accept the information consent checkbox.";

                contactStatus.classList.add("error");

                return;

            }


            if (!document.getElementById("contactEmail").checkValidity()) {

                contactStatus.textContent =
                    "Please enter a valid email address.";

                contactStatus.classList.add("error");

                return;

            }


            // Frontend validation only.
            // Actual message delivery requires backend integration.

            contactStatus.textContent =
                "Your form passed validation! Message delivery will be available after backend integration.";

            contactStatus.classList.add("success");

        });

    }


    // SMOOTH SCROLL

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });

});
