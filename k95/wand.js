/* A magic-wand cursor that leaves a trail of 3D stars: each star tumbles in depth, flips as it turns
   and drifts back into the screen as it fades. A click casts a burst. Mouse and pen only; off for touch and reduced motion. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.documentElement.classList.add('has-wand');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cv = document.createElement('canvas');
  cv.className = 'wand-trail'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  addEventListener('resize', size); size();

  // soft glow sprites, one per colour, drawn once
  const COLORS = ['#ffffff', '#cfe0ff', '#a9b8da', '#ffd9e6', '#ffe9a8'];
  const glow = COLORS.map(c => {
    const g = document.createElement('canvas'); g.width = g.height = 64;
    const x = g.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, c); r.addColorStop(0.25, c + 'aa'); r.addColorStop(1, c + '00');
    x.fillStyle = r; x.fillRect(0, 0, 64, 64); return g;
  });

  const FOCAL = 420, MAX = 260;
  const stars = [];
  function spawn(x, y, burst) {
    if (stars.length > MAX) stars.shift();
    const a = Math.random() * Math.PI * 2, sp = burst ? 0.18 + Math.random() * 0.32 : 0.02 + Math.random() * 0.06;
    stars.push({
      x, y, z: 0,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (burst ? 0.05 : 0.015), vz: 0.12 + Math.random() * 0.25,
      rx: Math.random() * 6.3, ry: Math.random() * 6.3, rz: Math.random() * 6.3,
      sx: (Math.random() - 0.5) * 0.012, sy: 0.006 + Math.random() * 0.012, sz: (Math.random() - 0.5) * 0.008,
      r: (burst ? 7 : 4) + Math.random() * (burst ? 9 : 7),
      c: (Math.random() * COLORS.length) | 0,
      t: 0, life: (burst ? 1100 : 750) + Math.random() * 500,
    });
  }

  // 4-point star with its two arms foreshortened by the 3D turn, so it flips like a coin as it tumbles
  function star(x, y, r, rx, ry, rz) {
    const kx = Math.cos(ry), ky = Math.cos(rx), thin = 0.22;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rz); ctx.scale(Math.max(0.08, Math.abs(kx)), Math.max(0.08, Math.abs(ky)));
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4, rr = i % 2 ? r * thin : r;
      ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  let lx = null, ly = null, last = performance.now(), running = false;
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const x = e.clientX, y = e.clientY;
    if (lx === null) { lx = x; ly = y; }
    const d = Math.hypot(x - lx, y - ly), n = Math.min(6, Math.floor(d / 9));
    for (let i = 1; i <= n; i++) spawn(lx + ((x - lx) * i) / n, ly + ((y - ly) * i) / n, false);
    if (n) { lx = x; ly = y; }
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
  }, { passive: true });
  addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch') return;
    for (let i = 0; i < 26; i++) spawn(e.clientX, e.clientY, true);
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
  }, { passive: true });
  document.addEventListener('pointerleave', () => { lx = ly = null; });

  function tick(now) {
    const dt = Math.min(48, now - last); last = now;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = stars.length - 1; i >= 0; i--) {
      const s = stars[i];
      s.t += dt;
      if (s.t >= s.life) { stars.splice(i, 1); continue; }
      s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
      s.vy += 0.00018 * dt; // a little gravity
      s.rx += s.sx * dt; s.ry += s.sy * dt; s.rz += s.sz * dt;
      // perspective: it shrinks and slides towards the vanishing point as it falls back into the screen
      const p = FOCAL / (FOCAL + s.z), cx = W / 2, cy = H / 2;
      const px = cx + (s.x - cx) * p, py = cy + (s.y - cy) * p;
      const k = s.t / s.life, fade = k < 0.12 ? k / 0.12 : 1 - (k - 0.12) / 0.88;
      const r = s.r * p;
      ctx.globalAlpha = fade * 0.55;
      ctx.drawImage(glow[s.c], px - r * 2.2, py - r * 2.2, r * 4.4, r * 4.4);
      ctx.globalAlpha = fade;
      ctx.fillStyle = COLORS[s.c];
      star(px, py, r, s.rx, s.ry, s.rz);
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    if (stars.length) requestAnimationFrame(tick); else { running = false; ctx.clearRect(0, 0, W, H); }
  }
})();
