const button = document.getElementById("theme-btn");

try {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
  }
} catch (e) {
  // storage unavailable, keep the default dark theme
}

button.addEventListener("click", function () {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  try {
    localStorage.setItem("theme", isLight ? "light" : "dark");
  } catch (e) {
    // ignore
  }
});

// Fade sections in as you scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));