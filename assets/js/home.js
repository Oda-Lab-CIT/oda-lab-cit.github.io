// HOME About band: photos open with a wipe + zoom as they enter, then glide (eased parallax) at their own speeds
(function () {
  var items = [].slice.call(document.querySelectorAll(".mission .mp"));
  if (!items.length) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add("in"); });
  if (reduce) return;
  var sec = document.querySelector(".mission"), narrow = window.matchMedia("(max-width: 900px)");
  var cur = items.map(function () { return 0; }), running = false;
  function target() {
    var r = sec.getBoundingClientRect(), vh = window.innerHeight;
    return narrow.matches ? 0 : (vh - r.top) - (r.height + vh) / 2; // 0 when the section is centred
  }
  function frame() {
    var p = target(), moving = false;
    items.forEach(function (el, i) {
      var goal = -p * parseFloat(el.dataset.speed || 0.2);
      cur[i] += (goal - cur[i]) * 0.09;               // ease toward the goal: smooth, slightly delayed glide
      if (Math.abs(goal - cur[i]) > 0.3) moving = true;
      el.style.setProperty("--py", cur[i].toFixed(1) + "px");
    });
    if (moving) requestAnimationFrame(frame); else running = false;
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(frame); } }
  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick);
  var p0 = target(); items.forEach(function (el, i) { cur[i] = -p0 * parseFloat(el.dataset.speed || 0.2); el.style.setProperty("--py", cur[i].toFixed(1) + "px"); });
})();

// HOME: scroll reveal after brain.bio.keio.ac.jp — big phrases slide in chunk by chunk,
// text/buttons fade up, research tiles scale up, and a side label shows the current section.
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  var root = document.documentElement, ja = root.lang === "ja";
  root.classList.add("js-rv");
  // split big statements at existing line-break points (<wbr> in Japanese, spaces in English)
  [].forEach.call(document.querySelectorAll("main .big"), function (el) {
    var parts = ja ? el.innerHTML.split("<wbr>") : el.innerHTML.split(" ");
    el.innerHTML = parts.map(function (p, i) { return '<span class="rv-w" style="--i:' + i + '">' + p + "</span>"; }).join(ja ? "<wbr>" : " ");
    el.setAttribute("data-rv", "split");
  });
  [].forEach.call(document.querySelectorAll("main .kicker, main .hrow-text, main .pill, main .split-text, main .hnews li, main .marquee, main .feat, main .path"), function (el) {
    el.setAttribute("data-rv", "up");
  });
  [].forEach.call(document.querySelectorAll("main .employers"), function (el) { el.setAttribute("data-rv", "list"); });
  [].forEach.call(document.querySelectorAll("main .tile"), function (el, i) {
    el.setAttribute("data-rv", "scale"); el.style.setProperty("--i", i % 4);
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -10% 0px" });
  [].forEach.call(document.querySelectorAll("[data-rv]"), function (el) { io.observe(el); });

  // current-section label (desktop)
  var secs = [].slice.call(document.querySelectorAll("main > section, main .hrow, main .mission")).filter(function (s, i, a) { return s.querySelector(".kicker") && a.indexOf(s) === i; });
  if (!secs.length) return;
  var side = document.createElement("aside");
  side.className = "cur-sec"; side.setAttribute("aria-hidden", "true");
  side.innerHTML = '<span class="cur-line"></span><span class="cur-txt"></span>';
  document.body.appendChild(side);
  var txt = side.querySelector(".cur-txt"), cur = null, ticking = false;
  function pick() {
    ticking = false;
    var mid = window.innerHeight * 0.5, hit = null;
    secs.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) hit = s; });
    if (hit !== cur) {
      cur = hit;
      side.classList.toggle("on", !!hit);
      if (hit) {
        var k = hit.querySelector(".kicker").textContent.trim();
        side.classList.remove("swap"); void side.offsetWidth; side.classList.add("swap");
        txt.textContent = k;
      }
    }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(pick); } }, { passive: true });
  pick();
})();

// HOME first view: collage panels drift at different speeds while the page scrolls away
(function () {
  var cells = [].slice.call(document.querySelectorAll(".hc"));
  if (!cells.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var sp = [0.12, 0.22, 0.3, 0.18, 0.26], ticking = false;
  function upd() {
    ticking = false;
    var y = Math.min(window.scrollY, window.innerHeight * 1.2);
    cells.forEach(function (c, i) { c.style.setProperty("--hy", (y * sp[i % sp.length]).toFixed(1) + "px"); });
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
})();
