(function () {
  const navLinks = document.querySelectorAll(".op-barra__nav a[href^='#']");
  if (!navLinks.length) return;

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (a) { a.classList.remove("is-active"); });
      link.classList.add("is-active");
    });
  });
})();

