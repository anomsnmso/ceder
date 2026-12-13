// Progressive enhancement only. All content is already in the HTML.
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  // Theme toggle
  var toggle = document.querySelector(".theme-toggle");
  function isDark() { return root.dataset.theme ? root.dataset.theme === "dark" : mq.matches; }
  function sync() {
    if (toggle) toggle.setAttribute("aria-pressed", String(isDark()));
    var color = isDark() ? "#1C0A14" : "#FBE3EE";
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.setAttribute("content", color); });
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      root.dataset.theme = isDark() ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      sync();
    });
  }
  mq.addEventListener && mq.addEventListener("change", sync);
  sync();

  // Mobile menu
  var menuBtn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") { setMenu(false); menuBtn.focus(); }
    });
    window.matchMedia("(min-width: 960px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });
  }

  // Project filters
  var filters = document.querySelectorAll(".filter");
  if (filters.length) {
    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.dataset.filter;
        filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        document.querySelectorAll(".card[data-domain]").forEach(function (c) {
          c.hidden = !(f === "all" || c.dataset.domain === f);
        });
      });
    });
  }

  // Copy buttons: any [data-copy] element copies its value
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(b.dataset.copy).then(function () {
        var t = b.textContent; b.textContent = "Copied"; setTimeout(function () { b.textContent = t; }, 1500);
      });
    });
  });

  // Lazy CV viewer (PDF.js from CDN, loaded only when scrolled near)
  var viewer = document.querySelector(".cv-viewer[data-pdf]");
  if (viewer && "IntersectionObserver" in window) {
    var PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";
    var started = false;
    var io = new IntersectionObserver(function (entries) {
      if (started || !entries.some(function (e) { return e.isIntersecting; })) return;
      started = true; io.disconnect();
      var s = document.createElement("script");
      s.src = PDFJS + "pdf.min.js";
      s.onload = function () {
        var lib = window.pdfjsLib;
        lib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js";
        lib.getDocument(viewer.dataset.pdf).promise.then(function (pdf) {
          var fallback = viewer.querySelector(".cv-fallback");
          var chain = Promise.resolve();
          for (var n = 1; n <= pdf.numPages; n++) {
            (function (n) {
              chain = chain.then(function () {
                return pdf.getPage(n).then(function (pg) {
                  var scale = Math.min(2, (window.devicePixelRatio || 1) * 1.4);
                  var vp = pg.getViewport({ scale: scale });
                  var c = document.createElement("canvas");
                  c.width = vp.width; c.height = vp.height;
                  c.setAttribute("role", "img");
                  c.setAttribute("aria-label", "CV page " + n + " of " + pdf.numPages);
                  viewer.appendChild(c);
                  return pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
                });
              });
            })(n);
          }
          return chain.then(function () { if (fallback) fallback.hidden = true; });
        }).catch(function () {});
      };
      document.head.appendChild(s);
    }, { rootMargin: "600px 0px" });
    io.observe(viewer);
  }
})();
