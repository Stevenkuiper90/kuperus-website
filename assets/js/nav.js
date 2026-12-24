(function () {
  "use strict";

  // Menu op telefoon
  var knop = document.querySelector(".nav-burger");
  var nav = document.querySelector(".site-nav");
  if (knop && nav) {
    var zet = function (open) {
      nav.classList.toggle("is-open", open);
      knop.setAttribute("aria-expanded", String(open));
    };
    knop.addEventListener("click", function () {
      zet(knop.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) zet(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        zet(false);
        knop.focus();
      }
    });
  }

  // Voor/na-schuif
  document.querySelectorAll(".schuif").forEach(function (schuif) {
    var invoer = schuif.querySelector("input");
    var werkBij = function () {
      schuif.style.setProperty("--pos", invoer.value + "%");
      invoer.setAttribute("aria-valuetext", invoer.value + "% van de voor-foto zichtbaar");
    };
    invoer.addEventListener("input", werkBij);
    werkBij();
  });
})();
