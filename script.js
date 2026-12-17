(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = themeBtn?.querySelector(".theme-icon");
  const themeLabel = themeBtn?.querySelector(".theme-label");

  const MODES = ["auto", "light", "dark"];
  const LABELS = { auto: "Auto", light: "Claro", dark: "Oscuro" };
  const ICONS = { auto: "◐", light: "☀", dark: "☾" };

  let currentMode = localStorage.getItem("dope-theme") || "auto";
  if (!MODES.includes(currentMode)) currentMode = "auto";

  function applyTheme(mode) {
    if (mode === "auto") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", mode);
    }

    if (themeIcon) themeIcon.textContent = ICONS[mode];
    if (themeLabel) themeLabel.textContent = LABELS[mode];
    if (themeBtn) themeBtn.title = `Tema: ${LABELS[mode]} (pulsa para cambiar)`;
  }

  applyTheme(currentMode);

  themeBtn?.addEventListener("click", () => {
    const nextIndex = (MODES.indexOf(currentMode) + 1) % MODES.length;
    currentMode = MODES[nextIndex];
    localStorage.setItem("dope-theme", currentMode);
    applyTheme(currentMode);
  });

  // Menú móvil
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  navToggle?.addEventListener("click", () => {
    const isOpen = primaryNav?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  primaryNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Subapartados con pestañas accesibles
  document.querySelectorAll("[data-tabs]").forEach((wrapper) => {
    const tabs = Array.from(wrapper.querySelectorAll('[role="tab"]'));
    const panels = Array.from(wrapper.querySelectorAll('[role="tabpanel"]'));

    function activateTab(tab) {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
      });

      panels.forEach((panel) => {
        panel.hidden = panel.id !== tab.getAttribute("aria-controls");
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;

        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          activateTab(tabs[nextIndex]);
        }
      });
    });
  });
})();
