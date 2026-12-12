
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

    console.log("Rise With Ebony website loaded successfully.");

});
