window.initializeTheme = function initializeTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");
  if (!toggle || !icon) return;

  const savedTheme = localStorage.getItem("portfolio-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  const initialTheme = savedTheme || preferredTheme;

  function applyTheme(theme) {
    root.dataset.theme = theme;
    icon.textContent = theme === "dark" ? "☀" : "☾";
    toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    localStorage.setItem("portfolio-theme", theme);
  }

  applyTheme(initialTheme);

  // Avoid attaching duplicate listeners if components are initialized again.
  if (toggle.dataset.listenerAttached === "true") return;
  toggle.dataset.listenerAttached = "true";

  toggle.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
};
