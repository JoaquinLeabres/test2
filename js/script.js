// Simple interaction: highlight the current navigation link while scrolling.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("backToTop");

function updatePageUI() {
  const scrollPosition = window.scrollY + 140;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${section.id}`
        );
      });
    }
  });

  backToTop.classList.toggle("visible", window.scrollY > 450);
}

window.addEventListener("scroll", updatePageUI);
window.addEventListener("load", updatePageUI);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Close the mobile Bootstrap menu after selecting a section.
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const navMenu = document.getElementById("mainNav");
    if (navMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});
