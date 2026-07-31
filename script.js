/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


/* ==========================================
   CLOSE MENU WHEN LINK IS CLICKED
========================================== */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});


/* ==========================================
   STICKY NAVBAR SHADOW
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.15)";

    } else {

        header.style.boxShadow = "none";

    }

});


/* ==========================================
   ACTIVE NAVIGATION LINK
========================================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ==========================================
   SMOOTH BUTTON ANIMATION
========================================== */

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-3px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px)";

    });

});



/* ==========================================
   VISITOR COUNTER (AWS)
========================================== */

async function updateVisitorCount() {

    try {

        const response = await fetch("https://k1d8hmxbo0.execute-api.ap-south-1.amazonaws.com/prod/visitor");

        const data = await response.json();

        let count;

        if (data.visitorCount !== undefined) {
            count = data.visitorCount;
        } else {
            count = JSON.parse(data.body).visitorCount;
        }

        const visitorCount = document.getElementById("visitor-count");

        if (visitorCount) {
            visitorCount.textContent = count;
        }

    } catch (error) {

        console.error("Visitor Counter Error:", error);

        const visitorCount = document.getElementById("visitor-count");

        if (visitorCount) {
            visitorCount.textContent = "Error";
        }

    }

}

updateVisitorCount();