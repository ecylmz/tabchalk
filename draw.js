(() => {
  const COLORS = ['#ff3b30', '#ffcc00', '#34c759', '#0a84ff', '#ffffff'];
  let color = COLORS[0], drawing = false, strokes = [], cur = null;

  const c = document.createElement('canvas');
  c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647;pointer-events:none;touch-action:none;cursor:none';
  const ctx = c.getContext('2d');

  // Pen is a DOM element, not a CSS cursor: CSS cursors can fail on Wayland, and the real cursor isn't captured in tab sharing.
  const pen = document.createElement('div');
  pen.style.cssText = 'position:fixed;left:0;top:0;width:24px;height:24px;z-index:2147483647;pointer-events:none;display:none';
  function setCursor() {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24'><path d='M3 21l1.5-5.5L16 4l4 4L8.5 19.5z' fill='${color}' stroke='black' stroke-width='1.5' stroke-linejoin='round'/><path d='M3 21l1.5-5.5 4 4z'/></svg>`;
    pen.style.background = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }
  setCursor();

  function seg(col, [x1, y1], [x2, y2]) {
    ctx.strokeStyle = col;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }

  function redraw() {
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round';
    for (const s of strokes) s.pts.forEach((p, i) => seg(s.color, s.pts[i - 1] || p, p));
  }

  // ponytail: points are in CSS pixels, so drawings drift from the video on fullscreen/resize. Switch to relative coords if needed.
  function resize() {
    if (!c.isConnected) return; // don't allocate until first use
    c.width = innerWidth * devicePixelRatio;
    c.height = innerHeight * devicePixelRatio;
    redraw();
  }

  // In fullscreen only the fullscreen element's subtree renders, so move the overlay there.
  const mount = () => (document.fullscreenElement || document.body).append(c, pen);

  function toggle(on = !drawing) {
    if (on && !c.isConnected) { mount(); resize(); } // lazy: create on first use
    drawing = on;
    c.style.pointerEvents = on ? 'auto' : 'none';
    if (!on) { cur = null; pen.style.display = 'none'; }
  }

  c.addEventListener('pointerdown', e => {
    c.setPointerCapture(e.pointerId);
    const p = [e.clientX, e.clientY];
    cur = { color, pts: [p] };
    strokes.push(cur);
    seg(color, p, p); // single click = dot
  });
  c.addEventListener('pointermove', e => {
    const p = [e.clientX, e.clientY];
    pen.style.display = 'block';
    pen.style.transform = `translate(${p[0] - 3}px,${p[1] - 21}px)`; // pen tip at (3,21)
    if (!cur) return;
    seg(cur.color, cur.pts.at(-1), p);
    cur.pts.push(p);
  });
  c.addEventListener('pointerup', () => cur = null);
  c.addEventListener('pointercancel', () => cur = null);
  c.addEventListener('pointerleave', () => pen.style.display = 'none');

  // Capture phase, so site shortcuts (YouTube's c, z, 1-5) don't fire in draw mode.
  addEventListener('keydown', e => {
    if (e.altKey && e.shiftKey && e.code === 'KeyD') toggle();
    else if (!drawing) return;
    else if (e.key === 'Escape') toggle(false);
    else if (e.code === 'KeyC') { strokes = []; redraw(); }
    else if (e.code === 'KeyZ') { strokes.pop(); redraw(); }
    else if (/^Digit[1-5]$/.test(e.code)) { color = COLORS[e.code[5] - 1]; setCursor(); }
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);

  addEventListener('resize', resize);
  document.addEventListener('fullscreenchange', () => c.isConnected && mount());
})();
