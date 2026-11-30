const currentPage = window.location.pathname;

document.querySelectorAll("nav a.hov[href]").forEach((link) => {
  const linkPage = new URL(link.getAttribute("href"), window.location.href).pathname;

  if (linkPage === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});
