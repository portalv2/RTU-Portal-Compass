const sidebar = document.querySelector("#sidebar");
const menuButton = document.querySelector("#menuButton");
const overlay = document.querySelector("#overlay");
const mobileViewport = window.matchMedia("(max-width: 980px)");

if (sidebar && menuButton && overlay) {
  const setMenuOpen = (isOpen, restoreFocus = false) => {
    const shouldOpen = isOpen && mobileViewport.matches;
    sidebar.classList.toggle("open", shouldOpen);
    overlay.classList.toggle("show", shouldOpen);
    document.body.classList.toggle("menu-open", shouldOpen);
    menuButton.setAttribute("aria-expanded", String(shouldOpen));
    menuButton.setAttribute(
      "aria-label",
      shouldOpen ? "Close navigation" : "Open navigation"
    );

    if (restoreFocus) {
      menuButton.focus();
    }
  };

  menuButton.addEventListener("click", () => {
    setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
  });

  overlay.addEventListener("click", () => setMenuOpen(false, true));

  sidebar.querySelectorAll("a[href]").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobileViewport.matches) {
        setMenuOpen(false);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false, true);
    }
  });

  mobileViewport.addEventListener("change", () => setMenuOpen(false));
}
