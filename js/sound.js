/* 소리: 파일 없이 전부 합성합니다.
   효과음은 FX, 깔리는 소리는 바람(눈)과 모닥불. 바람과 불의 크기는 config.js 의 ambient 에서 바꿉니다. */
const makeSound = () => {
  let ac, vol = .6, muted = false, master, noiseBuf, brownBuf, wind, fire, timer, nextPop = 0, want = { wind: 0, fire: 0, pan: 0 };
  const rnd = (a, b) => a + Math.random() * (b - a);
  function init() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    build(ac); level();
    addEventListener('visibilitychange', () => document.hidden ? ac.suspend() : ac.resume());
    timer = setInterval(() => { if (ac.state === 'running') tick(ac.currentTime) }, 120);
  }
  function build(c) {
    const n = c.sampleRate * 5, w = c.createBuffer(1, n, c.sampleRate), b = c.createBuffer(1, n, c.sampleRate), x = w.getChannelData(0), y = b.getChannelData(0);
    let l = 0; for (let i = 0; i < n; i++) { x[i] = Math.random() * 2 - 1; l = (l + .02 * x[i]) / 1.02; y[i] = l * 3.5 }
    const m = c.sampleRate * .2; for (let i = 0; i < m; i++) { const k = i / m; for (const d of [x, y]) d[i] = d[i] * k + d[n - m + i] * (1 - k) }   // 이음매 없이 반복
    noiseBuf = w; brownBuf = b; const loopEnd = 5 - .2;
    master = c.createGain(); const lim = c.createDynamicsCompressor(); lim.threshold.value = -8; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = .002; lim.release.value = .12; master.connect(lim).connect(c.destination);   // 갑자기 커지지 않게
    const loop = (buf, off) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = loopEnd; s.start(0, off); return s }, gain = v => { const g = c.createGain(); g.gain.value = v; return g }, filt = (t, f, q = .7) => { const k = c.createBiquadFilter(); k.type = t; k.frequency.value = f; k.Q.value = q; return k };
    /* 바람: 낮게 웅웅거리는 층 + 창틈으로 새는 가는 층. 세기와 높이가 제멋대로 천천히 변합니다 */
    const out = gain(0), a = filt('bandpass', 320, .6), ag = gain(.5), h = filt('bandpass', 760, 5), hg = gain(.05);
    loop(brownBuf, 0).connect(a).connect(ag).connect(out); loop(noiseBuf, 1.7).connect(h).connect(hg).connect(out); out.connect(master); wind = { out, a, ag, h, hg, next: 0 };
    /* 모닥불: 낮은 불 소리 위에 타닥타닥. 멀수록 높은 소리가 깎입니다 */
    const fo = gain(0), lp = filt('lowpass', 9000, .4), pan = c.createStereoPanner ? c.createStereoPanner() : gain(1), rg = gain(.11), bus = gain(1);
    loop(brownBuf, 2.3).connect(filt('lowpass', 190)).connect(rg).connect(bus); bus.connect(lp).connect(pan).connect(fo).connect(master); fire = { out: fo, lp, pan, bus, rg, next: 0 };
  }
  function pop(c, t, big) {          // 장작이 튀는 소리 한 번
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), d = big ? rnd(.018, .05) : rnd(.003, .012); s.buffer = noiseBuf;
    f.type = big ? 'bandpass' : 'highpass'; f.frequency.value = big ? rnd(500, 1500) : rnd(1400, 4200); f.Q.value = big ? 1.6 : .5;
    const v = big ? rnd(.9, 1.7) : .35 + 1.4 * Math.random() ** 2.5; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d * 2.2);
    s.connect(f).connect(g).connect(fire.bus); s.start(t, rnd(0, 4), d * 2.5);
  }
  function tick(now, c = ac, ahead = .35) {
    if (now > wind.next) { wind.next = now + rnd(1.2, 3.6); const k = Math.random(), T = rnd(.7, 1.6); wind.a.frequency.setTargetAtTime(240 + 260 * k, now, T); wind.ag.gain.setTargetAtTime(.28 + .5 * k, now, T); wind.h.frequency.setTargetAtTime(560 + 520 * k, now, T); wind.hg.gain.setTargetAtTime(.012 + .07 * k * k, now, T) }
    if (want.fire <= 0) { nextPop = now; return }
    if (nextPop < now) nextPop = now + .02;
    while (nextPop < now + ahead) {
      const n = Math.random() < .42 ? 2 + (Math.random() * 4 | 0) : 1; let t = nextPop;   // 타닥, 타다닥
      for (let i = 0; i < n; i++) { pop(c, t, i === 0 && Math.random() < .22); t += rnd(.028, .1) }
      nextPop = t + (Math.random() < .2 ? rnd(.35, .9) : rnd(.04, .3));
    }
  }
  function level() {
    if (!ac) return; const t = ac.currentTime, v = muted ? 0 : vol / .6; master.gain.setTargetAtTime(v, t, .08);
    const k = bgmOn ? CONFIG.musicDuck : 1;
    wind.out.gain.setTargetAtTime(want.wind * k, t, .5); fire.out.gain.setTargetAtTime(want.fire * k, t, .35); fire.lp.frequency.setTargetAtTime(700 + 9000 * Math.min(1, want.near || 0) ** 1.6, t, .3); fire.pan.pan?.setTargetAtTime(want.pan, t, .25);
  }
  /* ── 효과음 ── */
  function tone(f, t0, d, type = 'sine', g = .2, f2 = f) { const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + t0; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + d); a.gain.setValueAtTime(g * .6, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(master); o.start(t); o.stop(t + d) }
  function noise(t0, d, f, g = .3, f2 = f, q = 1) { const s = ac.createBufferSource(), k = ac.createBiquadFilter(), a = ac.createGain(), t = ac.currentTime + t0; s.buffer = noiseBuf; k.type = 'bandpass'; k.Q.value = q; k.frequency.setValueAtTime(f, t); k.frequency.exponentialRampToValueAtTime(f2, t + d); a.gain.setValueAtTime(g * .6, t); a.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(k).connect(a).connect(master); s.start(t, rnd(0, 4), d + .05) }
  /* 작은 창문을 옆으로 여는 소리. 바퀴가 걸리는 충격이 창틀(낮은 울림)과 유리(높은 떨림)를 흔듭니다. 열리면 바깥바람이 들어옴 */
  function drrr(sr) {
    const T = .148, len = Math.floor(sr * .9), out = new Float32Array(len), ex = new Float32Array(len), roll = new Float32Array(len), hit = (t, a, d) => { const s = Math.floor(t * sr), n = Math.floor(d * sr); for (let k = 0; k < n * 4 && s + k < len; k++) ex[s + k] += a * ((Math.random() * 2 - 1) * .45 * Math.exp(-k / n) + (k < sr * .0011 ? Math.sin(Math.PI * k / (sr * .0011)) * .55 : 0)) };
    /* 작은 창문: "드드" 두 번 걸리고, 살짝 쉬었다가, "륵" 하고 짧게 밀려 멈춤 [시간, 세기] */
    for (const [t, a] of [[.004, 1], [.044, .85], [.098, .85], [.12, 1]]) hit(t, a * rnd(.92, 1.08), .0026);
    let lp = 0; for (let k = 0; k < T * sr; k++) { const t = k / sr, e = t < .062 ? .3 : t < .092 ? .06 : Math.sin(Math.min(1, (t - .092) / .056) * Math.PI); lp += .22 * ((Math.random() * 2 - 1) - lp); roll[k] = lp * e }   // 레일에 쓸리는 소리
    hit(T, .7, .004);   // 턱
    const modes = [[124, .016, 1.1], [215, .013, 1.2], [355, .0105, 1.15], [590, .0085, 1.1], [940, .007, 1], [1520, .0055, .85], [2280, .009, .42], [3210, .008, .34], [4400, .006, .26]];   // [Hz, 울림 길이, 크기]
    for (const [f, d, g] of modes) { const r = Math.exp(-1 / (d * sr)), a1 = 2 * r * Math.cos(2 * Math.PI * f / sr), a2 = -r * r, k0 = (1 - r) * 6; let y1 = 0, y2 = 0; for (let k = 0; k < len; k++) { const y = k0 * (ex[k] + roll[k] * .1) + a1 * y1 + a2 * y2; y2 = y1; y1 = y; out[k] += y * g } }
    let b = 0, l = 0; for (let k = 0; k < len; k++) { const t = k / sr; out[k] += roll[k] * .3; l += .06 * ((Math.random() * 2 - 1) - l); b += .3 * (l - b); if (t > T) { const q = t - T, e = Math.min(1, q / .22) * Math.exp(-Math.max(0, q - .2) / .2); out[k] += b * e * .8 + Math.sin(2 * Math.PI * (96 + 40 * Math.exp(-q / .02)) * q) * Math.exp(-q / .035) * .55 } }   // 마지막은 창틀에 쿵
    return out;
  }
  /* 휙 던져 멀리 날아가는 소리: 팔을 휘두르는 바람 소리가 확 커졌다가, 슈우웅 하고 낮아지며 멀어짐 */
  function shung(sr) {
    const len = Math.floor(sr * 1.25), out = new Float32Array(len); let lo = 0, bd = 0, lo2 = 0, bd2 = 0, p = 0;
    for (let k = 0; k < len; k++) {
      const t = k / sr, up = Math.min(1, t / .13), f = t < .13 ? 380 + 2300 * up * up : 420 + 2260 * Math.exp(-(t - .13) / .21), e = t < .13 ? up ** 2.2 : Math.exp(-(t - .13) / .2), w = Math.random() * 2 - 1;
      const c = 2 * Math.sin(Math.PI * f / sr), q = .42; lo += c * bd; let h = w - lo - q * bd; bd += c * h;             // 넓은 바람
      const c2 = 2 * Math.sin(Math.PI * f * 1.02 / sr); lo2 += c2 * bd2; h = w - lo2 - .045 * bd2; bd2 += c2 * h;     // 물건이 가르는 휘파람
      p += f * .5 / sr; out[k] = (bd * .8 + bd2 * .16 + Math.sin(2 * Math.PI * p) * .05) * e * Math.min(1, (len - k) / (sr * .1));
    }
    return out;
  }
  const made = {};
  /* sounds/ 에 녹음 파일이 있으면 그걸 틀고, 없으면 만든 소리를 틉니다 */
  const files = { drrr: 'sounds/window.mp3', shung: 'sounds/throw.mp3' }, recs = {};
  for (const k in files) { const a = typeof Audio === 'function' ? new Audio : null; if (a) { a.preload = 'auto'; a.oncanplaythrough = () => recs[k] = a; a.onerror = () => { }; a.src = files[k] } }
  function play(k, make, g) {
    if (recs[k]) { const a = recs[k].cloneNode(); a.volume = Math.min(1, vol / .6 * .8); a.play().catch(() => { }); return }
    if (!made[k] || made[k].sampleRate !== ac.sampleRate) { const d = make(ac.sampleRate); let m = 0; for (const v of d) m = Math.max(m, Math.abs(v)); const b = made[k] = ac.createBuffer(1, d.length, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < d.length; i++) x[i] = Math.tanh(d[i] / m * 1.9) / .957 }
    const s = ac.createBufferSource(), a = ac.createGain(); s.buffer = made[k]; a.gain.value = g; s.connect(a).connect(master); s.start(ac.currentTime + .03);
  }
  const FX = {
    클릭: () => noise(0, .03, 1500, .5, 700),
    눈: () => { noise(0, .16, 520, 1.2, 220); noise(.02, .1, 2400, .2, 1200) },            // 눈덩이가 얹힐 때 푹
    부서짐: () => { noise(0, .13, 420, 1.5, 150); noise(0, .07, 1700, .5, 700); for (let i = 0; i < 9; i++) noise(.05 + i * rnd(.025, .05), rnd(.03, .07), rnd(500, 1500), .55 * (1 - i / 11), 300) },   // 퍽, 부스스
    상자: () => { noise(0, .05, 1800, .6); noise(.1, .08, 700, .6) },
    불: () => noise(0, 1.2, 300, .8, 1200),
    전등: () => noise(0, .04, 2600, .8),
    드르륵: () => play('drrr', drrr, .95),
    슝: () => play('shung', shung, .9),
  };
  /* 배경 음악: 3초에 걸쳐 잔잔하게 커지고, 끝나면 1.5초에 걸쳐 사라집니다. 소리 크기와 끄기 버튼을 따릅니다 */
  let bgm, bgmOn = false, bgmK = 0, bgmT;
  const bgmVol = () => { if (bgm) { bgm.volume = Math.min(1, bgmK * CONFIG.musicVol * vol / .6); bgm.muted = muted || !vol } };
  function music(on) {
    if (on === bgmOn) return; bgmOn = on; level(); if (typeof Audio !== 'function') return;
    if (on) { if (!bgm) { bgm = new Audio(CONFIG.music); bgm.loop = true } if (!bgmK) try { bgm.currentTime = 0 } catch { } bgmVol(); bgm.play().catch(() => { }) }
    clearInterval(bgmT); bgmT = setInterval(() => { bgmK = Math.max(0, Math.min(1, bgmK + (bgmOn ? .05 / 3 : -.05 / 1.5))); bgmVol(); if (bgmK === (bgmOn ? 1 : 0)) { clearInterval(bgmT); if (!bgmOn) bgm?.pause() } }, 50);
  }
  addEventListener('visibilitychange', () => { if (bgm && bgmOn) document.hidden ? bgm.pause() : bgm.play().catch(() => { }) });
  return {
    music, get bgm() { return bgm },
    wake() { if (bgmOn && bgm?.paused && !document.hidden) bgm.play().catch(() => { }); try { if (!ac) init(); if (ac.state === 'suspended' && !document.hidden) ac.resume() } catch { } },
    fx(n) { if (muted || !vol || !FX[n]) return; this.wake(); try { FX[n]() } catch { } },
    set(v, m) { vol = v; muted = m; level(); bgmVol() },
    /* wind, fire: 0~1 크기, near: 불까지 가까운 정도 0~1, pan: 왼쪽 -1 ~ 오른쪽 1 */
    ambient(o) { want = { wind: 0, fire: 0, near: 0, pan: 0, ...o }; level() },
    get want() { return want }, get state() { return ac?.state },
    /* 시험용: 바깥 AudioContext 로 깔리는 소리만 만들어 보기 */
    render(c, o, sec) { ac = c; want = o; build(c); wind.out.gain.value = o.wind; fire.out.gain.value = o.fire; fire.lp.frequency.value = 700 + 9000 * o.near ** 1.6; for (let t = 0; t < sec; t += .12) tick(t, c) }, renderFx(c, n) { ac = c; build(c); FX[n]() },
  };
};
