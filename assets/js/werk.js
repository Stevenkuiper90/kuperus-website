(function () {
  "use strict";

  var AANTAL = 9; // zoveel projecten direct zichtbaar bij "Alle"

  var grid = document.getElementById("werk-grid");
  var lightbox = document.getElementById("werk-lightbox");
  if (!grid || !lightbox || !lightbox.showModal) return;

  var filters = document.querySelectorAll(".werk-filter");
  var meer = document.getElementById("werk-meer");
  var tiles = Array.prototype.slice.call(grid.querySelectorAll(".werk-tile"));
  var imgEl = document.getElementById("werk-lightbox-img");
  var titelEl = document.getElementById("werk-lightbox-titel");
  var tekstEl = document.getElementById("werk-lightbox-tekst");
  var tellerEl = document.getElementById("werk-lightbox-teller");
  var vorige = lightbox.querySelector(".werk-lightbox-prev");
  var volgende = lightbox.querySelector(".werk-lightbox-next");

  var fotos = [];
  var index = 0;
  var keuze = "alle";
  var allesOpen = false;

  function toonTegels() {
    var n = 0;
    tiles.forEach(function (tile) {
      var past = keuze === "alle" || tile.dataset.doelgroep.split(" ").indexOf(keuze) !== -1;
      if (past) n++;
      var teVeel = keuze === "alle" && !allesOpen && n > AANTAL;
      tile.classList.toggle("is-verborgen", !past || teVeel);
    });
    meer.hidden = keuze !== "alle" || allesOpen || tiles.length <= AANTAL;
  }

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      keuze = btn.dataset.filter;
      filters.forEach(function (b) {
        b.classList.toggle("is-actief", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      grid.scrollLeft = 0;
      toonTegels();
    });
  });

  meer.addEventListener("click", function () {
    allesOpen = true;
    toonTegels();
    tiles[AANTAL].focus();
  });

  function toonFoto() {
    imgEl.src = fotos[index];
    imgEl.alt = titelEl.textContent + ", foto " + (index + 1) + " van " + fotos.length;
    tellerEl.textContent = (index + 1) + " / " + fotos.length;
    if (fotos.length > 1) new Image().src = fotos[(index + 1) % fotos.length];
  }

  function stap(n) {
    index = (index + n + fotos.length) % fotos.length;
    toonFoto();
  }

  function open(tile) {
    fotos = JSON.parse(tile.dataset.fotos);
    index = 0;
    titelEl.textContent = tile.dataset.titel;
    tekstEl.textContent = tile.dataset.tekst;
    vorige.hidden = volgende.hidden = fotos.length < 2;
    toonFoto();
    lightbox.showModal();
    document.body.style.overflow = "hidden";
  }

  lightbox.addEventListener("close", function () {
    document.body.style.overflow = "";
    imgEl.removeAttribute("src");
  });

  tiles.forEach(function (tile) {
    tile.addEventListener("click", function () { open(tile); });
    tile.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(tile);
      }
    });
  });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox || e.target.closest("[data-close]")) lightbox.close();
  });
  vorige.addEventListener("click", function () { stap(-1); });
  volgende.addEventListener("click", function () { stap(1); });
  lightbox.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") stap(-1);
    if (e.key === "ArrowRight") stap(1);
  });

  // Vegen op telefoon
  var startX = null;
  imgEl.addEventListener("touchstart", function (e) {
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
  }, { passive: true });
  imgEl.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45 && fotos.length > 1) stap(dx < 0 ? 1 : -1);
    startX = null;
  });

  // Link vanaf een andere pagina naar een project, bijvoorbeeld index.html#project-volvo-kdv
  function vanafLink() {
    var doel = location.hash.indexOf("#project-") === 0 && document.getElementById(location.hash.slice(1));
    if (doel && !lightbox.open) {
      doel.classList.remove("is-verborgen");
      doel.scrollIntoView();
      open(doel);
    }
  }

  toonTegels();
  vanafLink();
  window.addEventListener("hashchange", vanafLink);
})();
