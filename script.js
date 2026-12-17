// Teks yang muncul satu per satu di halaman Home

let text = "Ane's Portfolio";
let index = 0;

function typingEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML +=
            text.charAt(index);
        index++;
        setTimeout(typingEffect, 130);
    }
}
typingEffect();
let navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });
        link.classList.add("active");
    });
});
let sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", function() {
    let current = "";
    sections.forEach(function(section) {
        let sectionTop = section.offsetTop - 150;
        let sectionHeight = section.offsetHeight;
        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach(function(link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
