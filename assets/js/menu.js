// Small screens: the menu button (three bars, top right) opens the nav as a sidebar.
(function () {
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("gnav");
  var backdrop = document.querySelector(".nav-backdrop");
  if (!btn || !nav) return;

  function setOpen(open) {
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (backdrop) backdrop.hidden = !open;
    if (open) setTimeout(function () { var first = nav.querySelector("a"); if (first) first.focus(); }, 60);
  }

  btn.addEventListener("click", function () {
    setOpen(btn.getAttribute("aria-expanded") !== "true");
  });
  if (backdrop) backdrop.addEventListener("click", function () { setOpen(false); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setOpen(false); btn.focus(); }
  });
  // close if the window grows back to the desktop layout
  window.matchMedia("(min-width: 1281px)").addEventListener("change", function (m) { if (m.matches) setOpen(false); });
})();
