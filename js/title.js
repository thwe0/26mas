/* 시작 화면: 평평한 흰 땅에 눈송이가 떨어진 자리마다 쌓입니다. 눈사람은 직접 만듭니다.
   눈밭을 누른 채 끌면 눈덩이가 구르면서 커지고, 하나를 다른 하나 옆이나 위에 놓으면 올라타서 눈사람이 됩니다.
   눈사람을 누르거나 눈덩이로 들이받으면 부서지고, 눈덩이를 높이서 떨어뜨려도 부서집니다.
   첫 번째는 자/미 중 아무나, 두 번째는 첫 번째와 다른 쪽, 세 번째부터는 완전히 무작위입니다. */
const makeTitleSnow = cv => {
  const W = 1920, H = 1080, g = cv.getContext('2d'), rnd = (a, b) => a + Math.random() * (b - a), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const BIG = 82, SMALL = 16, NEED = 34, MAX = 6, SNOW = '#dddcdc', GROW = .54, LEFT = 350;
  let men = [], balls = [], held = null, made = 0, first = '', puffs = [], q = 1, last = 0, on = false, raf = 0;
  const flakes = Array.from({ length: 70 }, () => ({ x: rnd(0, W), y: rnd(-H, H), z: Math.random(), p: rnd(0, 6.3) }));
  /* 쌓인 눈: 8px 칸마다 높이를 기억합니다. FLOOR = 처음 평평한 땅, DEEP = 가장 많이 쌓였을 때 */
  const FLOOR = 1040, DEEP = 50, CELL = 8, N = W / CELL + 1, hs = new Float32Array(N);
  const ground = x => { const u = Math.max(0, Math.min(N - 1.001, x / CELL)), i = u | 0; return FLOOR - hs[i] - (hs[i + 1] - hs[i]) * (u - i) };
  function settle(x, z) {           // 눈송이 하나가 내려앉음
    const c = Math.round(x / CELL), a = (6 + 11 * z) * Math.max(.04, 1 - hs[Math.max(0, Math.min(N - 1, c))] / DEEP);
    for (let i = -4; i <= 4; i++) if (hs[c + i] !== undefined) hs[c + i] += a * Math.exp(-i * i / 5);
  }
  function slump() { for (let i = 1; i < N; i++) { const d = hs[i] - hs[i - 1], over = Math.abs(d) - 1.5; if (over > 0) { const m = Math.sign(d) * over * .25; hs[i] -= m; hs[i - 1] += m } } }   // 가파르면 옆으로 흘러내림
  function plow(x, r) { const c = Math.round(x / CELL), w = Math.ceil(r * .55 / CELL); for (let i = -w; i <= w; i++) if (hs[c + i] > 0) hs[c + i] *= .8 }   // 굴러간 자리는 눈이 묻어 나가 낮아짐
  const ease = t => 1 - (1 - t) ** 3, seg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), pop = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;
  const base = x => (ground(x - 24) + ground(x) + ground(x + 24)) / 3 + 10;   // 눈덩이 바닥이 닿는 높이
  /* 큰 쪽이 몸통, 작은 쪽이 머리 */
  function stack(a, b) {
    const [body, head] = a.r >= b.r ? [a, b] : [b, a];
    const who = made === 0 ? (Math.random() < .5 ? 'ja' : 'mi') : made === 1 ? (first === 'ja' ? 'mi' : 'ja') : Math.random() < .5 ? 'ja' : 'mi';
    if (!made++) first = who;
    balls = balls.filter(o => o !== a && o !== b);
    while (men.length >= MAX) smash(men[0]);
    men.push({ x: body.x, R: body.r, r: Math.min(head.r, body.r * .86), r0: head.r, fx: head.x, fy: head.y, who, t: still ? 9 : 0, d: 0 });
  }
  const over = (a, b) => Math.abs(a.x - b.x) < (a.r + b.r) * .95 + 14;
  function burst(x, y, n) { if (!still) for (let i = 0; i < n; i++) puffs.push({ x: x + rnd(-40, 40), y: y + rnd(-40, 40), vx: rnd(-190, 190), vy: rnd(-300, -30), r: rnd(3, 11), l: 1 }) }
  /* 부서지기: 큰 덩어리와 눈가루가 튀고, 떨어진 자리에 눈으로 쌓입니다. dir = 밀린 방향 */
  let onBreak = () => { };
  function shatter(x, y, r, dir = 0) {
    onBreak(r); if (still) return;
    for (let i = 0; i < 10 + r / 5; i++) { const a = rnd(0, 6.3), d = r * Math.sqrt(Math.random()) * .85; puffs.push({ x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, vx: Math.cos(a) * rnd(60, 260) + dir * rnd(120, 420), vy: Math.sin(a) * rnd(40, 200) - rnd(80, 330), r: rnd(.1, .34) * r, l: 9, big: 1 }) }
    burst(x, y, 16 + r / 3);
  }
  function smash(m, dir = 0) {
    men = men.filter(o => o !== m); const by = base(m.x), top = by - m.R * 2 - m.r * .64;
    shatter(m.x, by - m.R, m.R, dir); shatter(m.x, top, m.r, dir * 1.3);
  }
  /* 눈은 전부 흰색 하나로 칠합니다. 테두리도 그림자도 없음 */
  function blob(cs) { g.fillStyle = SNOW; g.beginPath(); for (const [x, y, r] of cs) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.3) } g.fill() }
  const ball = (x, y, r) => blob([[x, y, r]]);
  // GROW = 뭉치는 속도 (클수록 빨리). 눈덩이가 클수록 저절로 더 천천히 커집니다. LEFT = 여기보다 왼쪽은 설정 아이콘 자리라 눈덩이가 못 들어감
  /* 양 뿔: 구름 머리 사이로 끝만 보일락 말락 */
  function horn(s, r, k) {
    g.save(); g.scale(s * r / 68, r / 68); g.fillStyle = SNOW; const d = 1 - k;
    g.strokeStyle = SNOW; g.lineWidth = 7; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(52, -50); g.quadraticCurveTo(76, -57, 88 - 24 * d, -47 + 8 * d); g.quadraticCurveTo(80, -42, 58, -28); g.closePath(); g.fill(); g.stroke(); g.restore();
  }
  function man(m) {
    const t = m.t, by = base(m.x), R = m.R, r = m.r, u = r / 68, top = by - R * 2 - r + r * .36;
    const j = seg(t, 0, .42), sq = 1 - .07 * Math.sin(seg(t, .42, .68) * Math.PI), k = pop(seg(t, .75, 1.1)), wob = t > 1.5 ? Math.sin(t * 1.6 + m.x) * .018 : 0;
    g.save(); g.translate(m.x, by); g.scale(2 - sq, sq); ball(0, -R, R); g.restore();
    const hr = m.r0 + (r - m.r0) * j, hx = m.fx + (m.x - m.fx) * j, hy = m.fy + (top - m.fy) * j - 80 * Math.sin(j * Math.PI);
    g.save(); g.translate(hx, hy + (1 - sq) * 60); g.rotate(wob);
    if (m.who === 'ja') {           // 쥐: 동그란 귀
      if (k > 0) for (const s of [-1, 1]) { const ex = s * r * .8, ey = -r * .8, er = r * .54 * k; blob([[ex, ey, er]]) }
      blob([[0, 0, hr]]);
    } else if (k > 0) {             // 양: 구름처럼 몽실한 머리
      const cs = [[0, 0, hr]]; for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + i * 6.2832 / 9; cs.push([Math.cos(a) * r * .93, Math.sin(a) * r * .86 - 3 * u, (i % 2 ? 27 : 31) * u * k]) }
      for (const s of [-1, 1]) horn(s, r, k); blob(cs);
    } else { blob([[0, 0, hr]]) }
    g.restore();
    if (t >= .42 && m.d < 1) { m.d = 1; burst(m.x, top + r, 14) } if (t >= .75 && m.d < 2) { m.d = 2; burst(m.x, top - 30, 12) }
  }
  function snowflakes(dt, near) {
    g.fillStyle = SNOW;
    for (const p of flakes) {
      if (p.z > .72 !== near) continue;
      p.y += (45 + 95 * p.z) * dt; p.p += dt; const x = p.x + Math.sin(p.p) * 22 * (.4 + p.z);
      if (p.y > ground(x)) { settle(x, p.z); p.y = rnd(-60, -5); p.x = rnd(0, W) }
      g.beginPath(); g.arc(x, p.y, 1.8 + 4.4 * p.z, 0, 6.3); g.fill();
    }
    g.globalAlpha = 1;
  }
  function draw(dt) {
    g.setTransform(q, 0, 0, q, 0, 0); g.clearRect(0, 0, W, H); snowflakes(dt, false);
slump(); g.fillStyle = SNOW; g.beginPath(); g.moveTo(0, H); for (let i = 0; i < N; i++) g.lineTo(i * CELL, FLOOR - (hs[Math.max(0, i - 1)] + hs[i] * 2 + hs[Math.min(N - 1, i + 1)]) / 4); g.lineTo(W, H); g.fill();
    for (const m of men) man(m);
    for (const b of balls) { if (b !== held) { const y = base(b.x) - b.r; if (b.y < y - 5) { b.v = (b.v || 0) + 2600 * dt; b.y = Math.min(y, b.y + b.v * dt); if (b.y === y && b.v > 1150 && b.r > 24) { balls = balls.filter(o => o !== b); shatter(b.x, y, b.r); continue } if (b.y === y && b.v > 300) burst(b.x, y + b.r, 8) } else { b.y = y; b.v = 0 } } if (b !== held) ball(b.x, b.y, b.r) }
    if (held) ball(held.x, held.y, held.r);
    puffs = puffs.filter(p => (p.l -= dt * 1.7) > 0); g.fillStyle = SNOW;
    for (const p of puffs) { p.vy += (p.big ? 1500 : 620) * dt; if (p.big) { if (p.y > ground(p.x) - p.r * .3 && p.vy > 0) { for (let i = 0; i < 1 + p.r / 5; i++) settle(p.x + rnd(-p.r, p.r), 1); p.l = 0 } p.r *= 1 - .25 * dt } p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = Math.min(1, p.l * 1.6); g.beginPath(); g.arc(p.x, p.y, p.r, 0, 6.3); g.fill() }
    g.globalAlpha = 1; snowflakes(dt, true);
  }
  function tick(now) {
    if (!on) return; raf = requestAnimationFrame(tick); if (now - last < 14) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    for (const m of men) m.t += dt * .75; draw(dt);
  }
  return {
    start() {
      if (on) return; on = true; q = Math.max(1, Math.min(2, cv.getBoundingClientRect().width / W * devicePixelRatio || 1)); cv.width = W * q; cv.height = H * q;
      men = []; puffs = []; held = null; made = 0; first = ''; hs.fill(still ? 22 : 0); last = performance.now();
      balls = [{ x: 450, y: base(450) - 30, r: 30 }];   // 굴려 보라고 놓아 둔 작은 눈덩이
      if (still) { on = false; draw(0); return }
      raf = requestAnimationFrame(tick);
    },
    stop() { on = false; held = null; cancelAnimationFrame(raf) },
    /* 눈덩이를 잡거나, 눈밭을 누르면 새로 뭉치기 */
    grab(x, y) {
      held = [...balls].reverse().find(b => Math.hypot(b.x - x, b.y - y) < b.r + 16) || null;
      if (!held) {
        const m = [...men].reverse().find(m => m.t > 1.5 && (Math.hypot(m.x - x, base(m.x) - m.R - y) < m.R || Math.hypot(m.x - x, base(m.x) - m.R * 2 - m.r * .64 - y) < m.r * 1.35)); if (m) { smash(m); if (still) draw(0); return false }
        if (y < ground(x) - 24 || x < LEFT + SMALL) return false;
        held = { x, y: base(x) - SMALL, r: SMALL }; balls.push(held);
        if (balls.length > 6) { const o = balls.shift(); burst(o.x, o.y, 12) }
      }
      held.ox = held.x - x; held.oy = held.y - y; return true;
    },
    move(x, y) {
      const b = held; if (!b) return;
      const nx = Math.max(LEFT + b.r, Math.min(W - b.r, x + b.ox)), dx = nx - b.x; b.x = nx;
      const floor = base(nx) - b.r, want = y + b.oy, up = floor - want > 70;   // 위로 확 들면 들립니다
      if (!up) { b.r = Math.min(BIG, b.r + Math.abs(dx) * GROW / b.r); b.y = base(nx) - b.r; for (let d = 0; d < Math.abs(dx); d += 14) plow(nx - Math.sign(dx) * d, b.r); } else b.y = Math.min(floor, want);
      if (!up && Math.abs(dx) > 1 && b.r >= NEED) for (const m of men) if (m.t > 1.5 && Math.abs(m.x - nx) < (m.R + b.r) * .72) smash(m, Math.sign(dx));
      if (still) draw(0);
    },
    /* 다른 눈덩이 옆이나 위에서 놓으면 눈사람 완성 */
    drop() {
      const b = held; held = null; if (!b) return false; b.v = 0;
      const o = b.r >= NEED && balls.filter(c => c !== b && c.r >= NEED && over(b, c)).sort((p, c) => Math.abs(p.x - b.x) - Math.abs(c.x - b.x))[0];
      if (o) stack(b, o); if (still) draw(0); return !!o;
    },
    cursor(x, y) { return held ? 'grabbing' : men.some(m => m.t > 1.5 && Math.abs(m.x - x) < m.R && y > base(m.x) - m.R * 2 - m.r * 1.6 && y < base(m.x)) ? 'pointer' : balls.some(b => Math.hypot(b.x - x, b.y - y) < b.r + 16) || (y > ground(x) - 24 && x >= LEFT + SMALL) ? 'grab' : '' },
    set onBreak(f) { onBreak = f },
    get balls() { return balls.length },
    get men() { return men.map(m => m.who) },
  };
};
