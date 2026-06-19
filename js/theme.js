// Global Dark Mode Management
// document.addEventListener("DOMContentLoaded", () => {
//     // Load saved theme preference on all pages
//     const savedTheme = localStorage.getItem("theme");
//     if (savedTheme === "dark") {
//         document.body.classList.add("dark-mode");
//     }
    
//     // Setup theme toggle button if exists
//     const themeToggle = document.getElementById("themeToggle");
//     if (themeToggle) {
//         updateThemeButton();
//         themeToggle.addEventListener("click", toggleDarkMode);
//     }
// });

// function toggleDarkMode() {
//     const body = document.body;
//     body.classList.toggle("dark-mode");
    
//     // Save preference
//     if (body.classList.contains("dark-mode")) {
//         localStorage.setItem("theme", "dark");
//     } else {
//         localStorage.setItem("theme", "light");
//     }
    
//     updateThemeButton();
// }

// function updateThemeButton() {
//     const themeToggle = document.getElementById("themeToggle");
//     if (themeToggle) {
//         if (document.body.classList.contains("dark-mode")) {
//             themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light';
//             themeToggle.title = "Switch to Light Mode";
//         } else {
//             themeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark';
//             themeToggle.title = "Switch to Dark Mode";
//         }
//     }
// }
document.addEventListener("DOMContentLoaded", () => {

    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {
        updateThemeButton();
        themeToggle.addEventListener("click", toggleDarkMode);
    }
});

function toggleDarkMode() {

    document.documentElement.classList.toggle("dark-mode");

    if (document.documentElement.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

    updateThemeButton();
}

function updateThemeButton() {

    const themeToggle = document.getElementById("themeToggle");

    if (!themeToggle) return;

    if (document.documentElement.classList.contains("dark-mode")) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark';
    }
}