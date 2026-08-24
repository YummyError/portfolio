const reveals = document.querySelectorAll(".reveal");
const progressBars = document.querySelectorAll(".skill-progress");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const elementVisible = 50;

  reveals.forEach((reveal) => {
    const elementTop = reveal.getBoundingClientRect().top;
    const elementBottom = reveal.getBoundingClientRect().bottom;

    if (elementTop < windowHeight - elementVisible && elementBottom > 0) {
      reveal.classList.add("active");
    } else {
      reveal.classList.remove("active");
    }
  });

  progressBars.forEach((bar) => {
    const barTop = bar.getBoundingClientRect().top;
    const barBottom = bar.getBoundingClientRect().bottom;

    if (barTop < windowHeight - elementVisible && barBottom > 0) {
      const targetWidth = bar.getAttribute("data-width");
      bar.style.width = targetWidth;
    } else {
      bar.style.width = "0%";
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
window.addEventListener("resize", revealOnScroll);

const themeToggle = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

const currentTheme = localStorage.getItem("theme") || "light";
if (currentTheme === "dark") {
  htmlElement.setAttribute("data-theme", "dark");
  themeToggle.checked = true;
}

themeToggle.addEventListener("change", function (e) {
  if (e.target.checked) {
    htmlElement.setAttribute("data-theme", "dark");
  } else {
    htmlElement.setAttribute("data-theme", "light");
  }
  localStorage.setItem("theme", htmlElement.getAttribute("data-theme"));
});

// Toggle Navigation Menu di Tampilan Mobile
const hamburgerBtn = document.getElementById("hamburger-btn");
const navMenu = document.getElementById("nav-menu");
const navLinksItems = document.querySelectorAll(".nav-links a");

if (hamburgerBtn && navMenu) {
  hamburgerBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    const icon = hamburgerBtn.querySelector("i");
    if (navMenu.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });

  // Tutup menu otomatis setelah salah satu link diklik
  navLinksItems.forEach((item) => {
    item.addEventListener("click", () => {
      navMenu.classList.remove("active");
      const icon = hamburgerBtn.querySelector("i");
      if (icon) {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    });
  });
}
