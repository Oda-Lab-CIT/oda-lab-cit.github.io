// Sidebar menu: opens on hover (mouse) via CSS; this script handles click/tap, Esc, and outside click.
document.addEventListener("DOMContentLoaded", function () {
  var menu = document.querySelector(".menu");
  if (!menu) return;
  var btn = menu.querySelector(".menu-btn");

  function setOpen(open) {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (!open) btn.blur();
  }

  btn.addEventListener("click", function () {
    setOpen(!menu.classList.contains("open"));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target)) setOpen(false);
  });
});
