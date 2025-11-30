const body = document.documentElement;
const toggle = document.getElementById("themeToggle");

const storedTheme = localStorage.getItem("theme");
if (storedTheme) body.setAttribute("data-theme", storedTheme);

toggle?.addEventListener("click", () => {
    const current = body.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    body.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
});
