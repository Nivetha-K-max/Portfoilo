// Just to show JS is working
console.log("Portfolio Loaded Successfully!");
// Reveal animations
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
    });
});

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Smooth scroll for nav links
document.addEventListener("click", e => {
    if (e.target.matches('nav a')) {
        e.preventDefault();
        const url = e.target.getAttribute("href");
        window.location.href = url;
    }
});
