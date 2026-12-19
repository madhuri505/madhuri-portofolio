
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile menu
menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Current year in footer
const footer = document.querySelector("footer");

footer.innerHTML =
    "© " + new Date().getFullYear() +
    " Madhuri Dattratray Zolekar | All Rights Reserved";
