/* 움직이는 효과: 벽난로 불, 창밖 눈보라. 위치는 world.js 의 fx 에 있습니다. */
const makeFx = (host, conf, dir) => {
  const layers = {}, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const img = f => { const i = new Image; i.src = dir + f; return i };
  const rnd = (a, b) => a + Math.random() * (b - a);
  for (const [view, list] of Object.entries(conf)) layers[view] = list.map(d => {
    const [x, y, w, h] = d.box, q = d.type === 'snow' ? .6 : .7;
    const c = document.createElement('canvas'); c.width = w * q; c.height = h * q; c.className = 'fx ' + d.type;
    c.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; c.hidden = true; host.append(c);
    const L = { d, c, g: c.getContext('2d'), q, w, h, mask: img(d.mask), socks: d.socks && img(d.socks), p: [] };
    if (d.type === 'snow') { const n = Math.min(300, Math.round(w * h / 1050)); L.p = Array.from({ length: n }, () => ({ x: rnd(-w * .1, w), y: rnd(0, h), z: Math.random() ** 1.6 })) }
    if (d.glow) { const e = document.createElement('div'); e.className = 'glow'; const [gx, gy, r] = d.glow; e.style.cssText = `left:${gx - r}px;top:${gy - r}px;width:${2 * r}px;height:${2 * r}px`; e.hidden = true; host.append(e); L.e = e }
    return L;
  });
  /* 눈: 옆으로 몰아치는 눈보라. 작은 판에 그려 크게 늘리고 한 번 더 흐려서 창밖처럼 뿌옇게 보입니다 */
  const canBlur = 'filter' in CanvasRenderingContext2D.prototype;
  function snow(L, t, dt) {
    const { g, w, h, q } = L, k = .22, gust = 560 + 300 * Math.sin(t * .7) + 170 * Math.sin(t * 1.9 + 1);
    if (!L.buf) { L.buf = document.createElement('canvas'); L.buf.width = Math.ceil(w * k); L.buf.height = Math.ceil(h * k); L.bg = L.buf.getContext('2d') }
    const b = L.bg; b.setTransform(k, 0, 0, k, 0, 0); b.clearRect(0, 0, w, h);
    const haze = b.createLinearGradient(0, 0, w, h * .4), m = (t * .3) % 1;
    for (let i = 0; i <= 6; i++) haze.addColorStop(i / 6, `rgba(205,217,245,${(.2 + .13 * Math.sin((i / 6 - m) * 12.56)).toFixed(3)})`);
    b.fillStyle = haze; b.fillRect(0, 0, w, h); b.lineCap = 'round';
    for (const p of L.p) {
      const s = .45 + p.z, vx = gust * s, vy = (190 + 80 * Math.sin(t * 2 + p.z * 9)) * s;
      p.x += vx * dt; p.y += vy * dt;
      if (p.x > w + 20) { p.x = rnd(-60, 0); p.y = rnd(-h * .4, h) } if (p.y > h + 10) { p.y = rnd(-20, 0); p.x = rnd(-w * .15, w) }
      b.strokeStyle = `rgba(236,241,255,${.26 + .4 * p.z})`; b.lineWidth = 5 + 8 * p.z; b.beginPath(); b.moveTo(p.x, p.y); b.lineTo(p.x - vx * .02, p.y - vy * .02); b.stroke();
    }
    g.setTransform(q, 0, 0, q, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.imageSmoothingQuality = 'high';
    /* 흐리게: 아주 작게 줄였다가 두 번에 걸쳐 늘립니다. 캔버스 blur 가 없는 사파리에서도 똑같이 뿌옇게 보입니다 */
    if (!L.s1) { const mk = f => { const c = document.createElement('canvas'); c.width = Math.max(4, Math.round(w * f)); c.height = Math.max(4, Math.round(h * f)); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; return [c, x] }; L.s1 = mk(.1); L.s2 = mk(.035); L.s3 = mk(.075) }
    const pass = ([c, x], src) => { x.clearRect(0, 0, c.width, c.height); x.drawImage(src, 0, 0, c.width, c.height); return c };
    const far = pass(L.s3, pass(L.s2, pass(L.s1, L.buf))); g.drawImage(far, 0, 0, w, h); g.globalAlpha = .5; const o = w / 130; for (const [dx, dy] of [[o, o * .6], [-o, -o * .6]]) g.drawImage(far, dx, dy, w, h); g.globalAlpha = 1;
    cut(L);
  }
  /* 불: 배경 그림에 맞춘 투박한 붓터치 느낌. 색은 평평한 세 겹만 쓰고, 손그림처럼 1초에 7장만 바뀝니다 */
  const N = 64, tile = Float32Array.from({ length: N * N }, Math.random);
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const a = xi & 63, b = (a + 1) & 63, c = (yi & 63) * N, d = ((yi + 1) & 63) * N;
    return (tile[c + a] * (1 - fx) + tile[c + b] * fx) * (1 - fy) + (tile[d + a] * (1 - fx) + tile[d + b] * fx) * fy;
  };
  const LAYERS = [[1, 1, [190, 70, 38]], [.7, .74, [226, 128, 52]], [.4, .47, [242, 194, 104]]];   // [너비, 높이, 색]
  const TONGUES = [[-.6, .5, .3], [-.24, .86, .36], [.12, 1, .4], [.46, .7, .34], [.74, .42, .24]];   // 불꽃 갈래 [위치, 높이, 너비]
  function fire(L, t) {
    const f = Math.floor(t * 7); if (L.f === f) return; L.f = f;
    const { g, q, d, w, h } = L, [bx, by, bw, bh] = d.at, X = bx - d.box[0], Y = by - d.box[1], T = f / 7, R = bw / 2;
    g.setTransform(q, 0, 0, q, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h);
    const b = g.createRadialGradient(X, Y, 0, X, Y, bw * .7); b.addColorStop(0, 'rgba(214,110,48,.38)'); b.addColorStop(1, 'rgba(214,110,48,0)'); g.fillStyle = b; g.fillRect(0, 0, w, h);
    LAYERS.forEach(([lw, lh, c], n) => {
      g.fillStyle = `rgb(${c})`; g.globalAlpha = .94;
      if (canBlur) g.filter = `blur(${(bw * .008).toFixed(1)}px)`;
      g.beginPath(); g.ellipse(X, Y - bh * .05 * lh, R * .92 * lw, bh * .13 * lh + 2, 0, 0, 7); g.fill();
      for (const [p, th, tw] of TONGUES) {
        const a = noise(p * 7 + 3, T * 1.7), e = noise(p * 5 + 30, T * 1.3), H = bh * th * lh * (.72 + .5 * a), W = R * tw * (lw * .55 + .45), x = X + p * R * lw * .95, lean = (e - .5) * bw * .26 * lh, y = Y - bh * .02;
        g.beginPath(); g.moveTo(x - W, y);
        g.bezierCurveTo(x - W * 1.25, y - H * .38, x - W * .12 + lean * .2, y - H * .55, x + lean, y - H);          // 왼쪽 옆선
        g.bezierCurveTo(x + W * .3 + lean * .5, y - H * .66, x + W * 1.3, y - H * .42, x + W, y); g.closePath(); g.fill();
      }
      if (canBlur) g.filter = 'none';
      g.globalAlpha = 1;
    });
    cut(L);
  }
  function cut(L) { const m = hung && L.socks || L.mask; if (m.complete && m.naturalWidth) { L.g.globalCompositeOperation = 'destination-in'; L.g.drawImage(m, 0, 0, L.w, L.h) } }
  let view = '', lit = false, hung = false, slow = false, last = 0, drawn = '';
  function show() { for (const [v, ls] of Object.entries(layers)) for (const L of ls) { const on = v === view && (L.d.type === 'snow' || lit); L.c.hidden = !on; if (L.e) L.e.hidden = !on } }
  function tick(now) {
    requestAnimationFrame(tick);
    if (!view || host.closest('[data-mode=title]') || now - last < (slow ? 78 : 30)) return;   // 배경이 흐려져 있을 땐 천천히 그려 가볍게
    if (still && drawn === view + lit) return; drawn = view + lit;
    const dt = Math.min(.08, (now - last) / 1000), t = now / 1000; last = now;
    for (const L of layers[view] || []) {
      if (L.c.hidden) { if (L.e && !L.e.hidden) flick(L, t); continue }
      if (L.d.type === 'snow') snow(L, t, dt); else { fire(L, t, dt); flick(L, t) }
    }
  }
  const flick = (L, t) => { if (L.e) L.e.style.opacity = (.42 + .08 * Math.sin(Math.floor(t * 7) * 1.3) + .05 * Math.sin(Math.floor(t * 7) * 2.9)).toFixed(3) };
  requestAnimationFrame(tick);
  return { set(v, l, s, h) { slow = s; hung = !!h; if (v !== view || l !== lit) { view = v; lit = l; show() } }, layers };
};
