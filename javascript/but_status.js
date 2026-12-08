const currentPage = window.location.pathname;

document.querySelectorAll("nav a.hov[href]").forEach((link) => {
  const linkPage = new URL(link.getAttribute("href"), window.location.href).pathname;

  if (linkPage === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});

document.querySelectorAll(".guide-heading").forEach((heading) => {
  const helpButton = heading.querySelector(".guide-help");
  const tooltip = heading.querySelector(".guide-tooltip");

  if (!helpButton || !tooltip) {
    return;
  }

  helpButton.setAttribute("aria-expanded", "false");

  helpButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = heading.classList.toggle("tooltip-open");
    helpButton.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!heading.contains(event.target)) {
      heading.classList.remove("tooltip-open");
      helpButton.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      heading.classList.remove("tooltip-open");
      helpButton.setAttribute("aria-expanded", "false");
      helpButton.focus();
    }
  });
});
