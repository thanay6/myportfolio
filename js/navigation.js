window.initializeNavigation = function initializeNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks && menuToggle.dataset.listenerAttached !== "true") {
    menuToggle.dataset.listenerAttached = "true";
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const currentPage = location.pathname.split("/").pop() || "index.html";
  navLinks?.querySelectorAll("a").forEach(link => {
    const linkPage = link.getAttribute("href").split("#")[0];
    if (linkPage === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
};

window.initializeFloatingActions = function initializeFloatingActions() {
  const backToTop = document.getElementById("backToTop");
  if (backToTop && backToTop.dataset.listenerAttached !== "true") {
    backToTop.dataset.listenerAttached = "true";
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
};
