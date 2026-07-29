document.addEventListener("DOMContentLoaded", () => {
  const langLinks = document.querySelectorAll(".navbar__language a");
  langLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      langLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });

  const hashLinks = document.querySelectorAll('a[href^="#"]');
  hashLinks.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
