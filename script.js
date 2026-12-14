// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// CONTACT DETAILS
// Replace these with the real details.

const WHATSAPP_NUMBER = "919637054708";
const PHONE_NUMBER = "+919637054708";
const INSTAGRAM_USERNAME = "baviskar_rohit_films";

// WHATSAPP BUTTON

const whatsappLink = document.getElementById("whatsappLink");

whatsappLink.href =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(
        "Hello Rohit 22kar Photography! I want to enquire about wedding photography."
    );

// INSTAGRAM BUTTON

const instagramLink = document.getElementById("instagramLink");

instagramLink.href =
    "https://www.instagram.com/" + INSTAGRAM_USERNAME + "/";

instagramLink.target = "_blank";

// PHONE BUTTON

const phoneLink = document.getElementById("phoneLink");

phoneLink.href = "tel:" + PHONE_NUMBER;

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();