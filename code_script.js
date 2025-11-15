// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        hamburger.classList.toggle("active");
    });
}

// ----------- COPY CODE FUNCTION -----------
function copyCode() {
    const code = document.getElementById("code-block").innerText;

    navigator.clipboard.writeText(code).then(() => {
        const btn = document.querySelector(".copy-btn");
        btn.innerHTML = "<i class='fas fa-check'></i> Copied!";
        btn.style.background = "#22ff88";

        setTimeout(() => {
            btn.innerHTML = "<i class='fas fa-copy'></i> Copy";
            btn.style.background = "#00c9ff";
        }, 1500);
    });
}
