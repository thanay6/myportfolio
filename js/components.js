async function loadComponent(selector, path) {
  const target = document.querySelector(selector);
  if (!target) return;

  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Could not load ${path}: ${response.status}`);
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
    target.innerHTML = `<p class="component-error">Unable to load page component.</p>`;
  }
}

async function loadCommonComponents() {
  await Promise.all([
    loadComponent("#header", "components/header.html"),
    loadComponent("#footer", "components/footer.html"),
    loadComponent("#floating-actions", "components/floating-actions.html")
  ]);

  document.querySelector("#currentYear")?.replaceChildren(String(new Date().getFullYear()));

  // These functions are defined in navigation.js and theme.js.
  window.initializeNavigation?.();
  window.initializeTheme?.();
  window.initializeFloatingActions?.();
}

document.addEventListener("DOMContentLoaded", loadCommonComponents);
