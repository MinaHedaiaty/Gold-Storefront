const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

if (themeToggle) {
    const root = document.documentElement;

    function setTheme(theme) {
        root.setAttribute("data-bs-theme", theme);
        localStorage.setItem("theme", theme);

        const isDark = theme === "dark";

        themeIcon.className = isDark
            ? "bi bi-sun-fill me-2"
            : "bi bi-moon-stars-fill me-2";

        themeLabel.textContent = isDark
            ? "حالت روشن"
            : "حالت تاریک";

        themeToggle.setAttribute("aria-pressed", String(isDark));
    }

    setTheme(localStorage.getItem("theme") === "dark" ? "dark" : "light");

    themeToggle.addEventListener("click", () => {
        const currentTheme = root.getAttribute("data-bs-theme");

        setTheme(currentTheme === "dark" ? "light" : "dark");
    });
}