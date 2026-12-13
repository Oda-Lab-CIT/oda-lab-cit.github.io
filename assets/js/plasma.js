// Hero background: an abstract capacitively coupled RF plasma.
// Electrons (small, bright) oscillate across the gap with the RF field; ions (larger, dim) drift slowly;
// a soft bulk glow breathes in the middle. Drawn on <canvas class="plasma">, no libraries.
// Honors prefers-reduced-motion (draws one still frame) and pauses when off-screen or the tab is hidden.
(function () {
  var canvas = document.querySelector("canvas.plasma");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, dpr = 1, parts = [], t = 0, running = false, visible = true, raf = 0;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function resize() {
    var r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(420, Math.max(120, (W * H) / 3200)));
    parts = [];
    for (var i = 0; i < n; i++) parts.push(make(i % 5 === 0));
  }

  function make(ion) {
    return {
      ion: ion,
      x: rand(-0.05, 1.05),            // fraction of width
      y0: rand(0.18, 0.82),            // rest position, fraction of height
      amp: ion ? rand(0.002, 0.01) : rand(0.03, 0.12),
      ph: rand(0, Math.PI * 2),
      vx: (ion ? rand(-1, 1) * 0.00025 : rand(-1, 1) * 0.0009),
      r: ion ? rand(2.2, 4.2) : rand(1, 2.2),
      hue: ion ? rand(255, 275) : rand(250, 290),
      a: ion ? rand(0.35, 0.65) : rand(0.65, 1)
    };
  }

  function frame() {
    t += 1;
    var w = 2 * Math.PI / 90;                 // RF period ~1.5 s at 60 fps
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#08070e";
    ctx.fillRect(0, 0, W, H);

    // bulk glow, biased to the right so the text on the left stays readable
    var breathe = 0.85 + 0.15 * Math.sin(t * 0.012);
    var wide = W > H;
    var gx = W * (wide ? 0.7 : 0.6), gy = H * (wide ? 0.5 : 0.3);
    var g = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(W, H) * 0.5);
    g.addColorStop(0, "rgba(139, 92, 246," + (0.5 * breathe) + ")");
    g.addColorStop(0.5, "rgba(109, 40, 217," + (0.2 * breathe) + ")");
    g.addColorStop(1, "rgba(8, 7, 14, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";

    // electrode hints: faint lines near top and bottom
    ctx.fillStyle = "rgba(167, 139, 250, 0.05)";
    ctx.fillRect(0, H * 0.1, W, 1);
    ctx.fillRect(0, H * 0.9, W, 1);

    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.x += p.vx;
      if (p.x < -0.06) p.x = 1.06; else if (p.x > 1.06) p.x = -0.06;
      var y = (p.y0 + p.amp * Math.sin(w * t + p.ph)) * H;
      var x = p.x * W;
      // brighter where the bulk glow is
      var d = Math.hypot((x - gx) / W, (y - gy) / H);
      var k = Math.max(0.4, 1 - d * 1.1);
      var col = "hsla(" + p.hue + ", 90%, " + (p.ion ? 62 : 78) + "%, ";
      if (!p.ion) {
        // short streak along the RF motion
        var yp = (p.y0 + p.amp * Math.sin(w * (t - 3) + p.ph)) * H;
        ctx.strokeStyle = col + (p.a * k * 0.35) + ")";
        ctx.lineWidth = p.r;
        ctx.beginPath(); ctx.moveTo(x, yp); ctx.lineTo(x, y); ctx.stroke();
      }
      ctx.fillStyle = col + (p.a * k) + ")";
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (!running) return;
    frame();
    raf = requestAnimationFrame(loop);
  }
  function start() { if (!running && visible && !document.hidden && !reduce) { running = true; raf = requestAnimationFrame(loop); } }
  function stop() { running = false; cancelAnimationFrame(raf); }

  function still() { frame(); }

  resize();
  if (reduce) { still(); } else { start(); }

  var rt;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () { resize(); if (reduce) still(); }, 150);
  });
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      visible ? start() : stop();
    }).observe(canvas);
  }
})();
