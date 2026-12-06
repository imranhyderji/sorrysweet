const home = document.getElementById("home");
const lovePage = document.getElementById("lovePage");
const finalPage = document.getElementById("finalPage");
const nameInput = document.getElementById("name");
const personName = document.getElementById("personName");
const recipientNames = document.querySelectorAll(".recipient-name");
const hearts = document.getElementById("hearts");
const openButton = document.getElementById("openButton");
const nextButton = document.getElementById("nextButton");
const exitButton = document.getElementById("exitButton");
const backButton = document.getElementById("backButton");
const finalExitButton = document.getElementById("finalExitButton");
const photos = document.querySelectorAll(".photo-card img");
const heroNames = new Set(["neha", "kashish", "kashvi", "srivastav"]);

function showLovePage(name) {
    if (!home || !lovePage || !personName) return;

    home.style.display = "none";
    lovePage.classList.add("visible");
    personName.textContent = `Dear ${name} ❤️`;
    recipientNames.forEach((recipient) => {
        recipient.textContent = name;
    });

    const nameParts = name.trim().toLowerCase().split(/[^a-z]+/).filter(Boolean);
    const firstName = nameParts[0];
    const lastName = nameParts[nameParts.length - 1];
    const useHeroPhotos = heroNames.has(firstName) || heroNames.has(lastName);
    const photoSources = useHeroPhotos
        ? ["hero.jpg", "hero2.jpg", "hero3.jpg"]
        : ["Lovei.jpg", "love2.jpg", "love3.jpg"];

    photos.forEach((photo, index) => {
        photo.src = photoSources[index];
    });
    if (finalPage) {
        finalPage.classList.toggle("hero-background", useHeroPhotos);
    }

    startHearts();
}

function openLovePage() {
    if (!nameInput) return;

    const name = nameInput.value.trim();

    if (!name) {
        nameInput.focus();
        nameInput.placeholder = "My Cutie enter your name ❤️";
        nameInput.setAttribute("aria-invalid", "true");
        return;
    }

    nameInput.removeAttribute("aria-invalid");
    const url = new URL(window.location.href);
    url.searchParams.set("name", name);
    window.history.replaceState({}, "", url);
    showLovePage(name);
}

function createHeart() {
    if (!hearts) return;

    const heart = document.createElement("span");
    heart.className = "falling-heart";
    heart.textContent = Math.random() > 0.25 ? "♥" : "❤️";
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.setProperty("--duration", `${3.5 + Math.random() * 3}s`);
    heart.style.opacity = String(0.55 + Math.random() * 0.45);
    hearts.appendChild(heart);

    window.setTimeout(() => heart.remove(), 7000);
}

let heartInterval;

function startHearts() {
    if (heartInterval) return;
    createHeart();
    heartInterval = window.setInterval(createHeart, 350);
}

function stopHearts() {
    if (heartInterval) {
        window.clearInterval(heartInterval);
        heartInterval = null;
    }
    if (hearts) hearts.replaceChildren();
}

if (openButton) openButton.addEventListener("click", openLovePage);
if (nameInput) {
    nameInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") openLovePage();
    });

    nameInput.addEventListener("input", () => {
        nameInput.removeAttribute("aria-invalid");
        nameInput.placeholder = "Write your name Cutie...";
    });
}

if (nextButton) {
    nextButton.addEventListener("click", () => {
        if (lovePage) lovePage.classList.remove("visible");
        if (finalPage) finalPage.classList.add("visible");
    });
}

if (backButton) {
    backButton.addEventListener("click", () => {
        if (finalPage) finalPage.classList.remove("visible");
        if (lovePage) lovePage.classList.add("visible");
    });
}

function exitToLogin() {
    if (lovePage) lovePage.classList.remove("visible");
    if (finalPage) finalPage.classList.remove("visible");
    if (home) home.style.display = "block";
    stopHearts();
    if (!nameInput) return;

    nameInput.value = "";
    nameInput.placeholder = "My Cutie Write here Your Name...";
    nameInput.removeAttribute("aria-invalid");

    const url = new URL(window.location.href);
    url.searchParams.delete("name");
    window.history.replaceState({}, "", url);
    nameInput.focus();
}

if (exitButton) exitButton.addEventListener("click", exitToLogin);
if (finalExitButton) finalExitButton.addEventListener("click", exitToLogin);

window.addEventListener("DOMContentLoaded", () => {
    const name = new URLSearchParams(window.location.search).get("name");
    if (name) showLovePage(name);
});
