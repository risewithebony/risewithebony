
// Rise With Ebony - Website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Mobile Navigation

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navigation.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

    }

    // Newsletter Subscription

    const newsletterForm =
        document.getElementById("newsletter-form");

    const newsletterMessage =
        document.getElementById("newsletter-message");

    if (newsletterForm && newsletterMessage) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            newsletterMessage.textContent =
                "Thank you for your interest! Newsletter subscriptions are coming soon.";

        });

    }

    console.log("Rise With Ebony website loaded successfully.");

});
