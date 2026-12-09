// Reusable scene templates for the Gyan Field 3D factory.
// Each template: {bg:[top,bottom], camf(u,t,o) -> {e,c} (u normalised 0..1), fn(u,t,d,o) (u = seconds into scene, d = scene length)}
// A story picks templates in data.js order: STORY = [{tpl, o}, ...] (falls back to JASWANT below).

const sandbag = (x, z, w = 6, h = 1.1, c = '#8b7d5a') => {
  for (let i = 0; i < Math.round(w / 0.9); i++) for (let r = 0; r < 2; r++)
    draw(G.ball, M(T(x - w / 2 + 0.45 + i * 0.9 + (r % 2) * 0.45, 0.28 + r * 0.42, z), S(0.95, 0.5, 0.6)), r ? '#9a8c66' : c);
};
const mgGun = (x, y, z, ry = 0, s = 1) => {
  push(M(T(x, y, z), RY(ry), S(s, s, s)));
  for (const k of [-1, 1]) draw(G.box, M(T(k * 0.25, 0.3, 0.15), RX(k * 0.0), RZ(k * 0.4), S(0.06, 0.7, 0.06)), '#1a1a1d');
  draw(G.box, M(T(0, 0.3, -0.35), RX(0.5), S(0.06, 0.7, 0.06)), '#1a1a1d');
  box(0, 0.68, 0.1, 0.22, 0.22, 0.7, '#222226'); box(0, 0.7, 0.9, 0.09, 0.09, 1.1, '#151518'); box(0, 0.82, 0.05, 0.12, 0.1, 0.35, '#2b2b30');
  pop();
};
const mgNest = (x, z, t, firing, s = 1, y = 0) => {
  push(M(T(x, y, z), S(s, s, s)));
  draw(G.cyl, M(T(0, 0.05, 0), S(5.2, 0.1, 5.2)), '#7c7356');
  for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.23; draw(G.ball, M(T(Math.sin(a) * 2.2, 0.35, Math.cos(a) * 2.2), RY(a), S(0.95, 0.55, 0.6)), i % 2 ? '#9a8c66' : '#8b7d5a'); draw(G.ball, M(T(Math.sin(a + 0.11) * 2.2, 0.78, Math.cos(a + 0.11) * 2.2), RY(a), S(0.9, 0.5, 0.55)), '#a39570'); }
  mgGun(0, 0.55, 0.9, 0, 1.1);
  if (firing) { flash(0, 1.3, 2.3, t, 1.6); }
  pop();
};
const helmetGrave = (x, z) => { box(x, 0.75, z, 0.08, 1.5, 0.08, '#2a2a2e'); box(x, 0.45, z + 0.12, 0.06, 0.3, 0.25, '#1a1a1d'); ball(x, 1.62, z, 0.62, 0.36, 0.66, '#55603a'); };
const memorialJ = (x, z, t) => {
  push(T(x, 0, z));
  box(0, 0.3, 0, 8, 0.6, 5, '#b9b2a2'); box(0, 0.8, 0, 6, 0.5, 3.8, '#c9c2b2'); box(0, 3.6, 0, 1.6, 5.4, 1.6, '#e8e2d2');
  draw(G.roof, M(T(0, 6.7, 0), S(1.9, 0.9, 1.9)), '#d4af37');
  sign(0, 2.2, 0.82, 1.4, 0.9, ['जसवंत', 'गढ़'], '#2f3a2a', '#ffd54f', { noShadow: 1 });
  for (const k of [-1, 1]) box(k * 2.6, 1.4, 1.2, 0.5, 0.8, 0.5, '#9e9785');
  pop();
};
const mvcTex = (back) => makeTex('mvc' + back, 512, 512, (x, W, H) => {
  x.clearRect(0, 0, W, H); const c = 256;
  if (!back) {
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#f4f6f8'); g.addColorStop(0.5, '#aab3bd'); g.addColorStop(1, '#e3e7eb');
    x.fillStyle = g; x.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 105 : 240, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); }
    x.closePath(); x.fill(); x.strokeStyle = '#6f7880'; x.lineWidth = 6; x.stroke();
    const gg = x.createRadialGradient(c - 20, c - 20, 10, c, c, 80); gg.addColorStop(0, '#ffe9a6'); gg.addColorStop(1, '#c9962e');
    x.fillStyle = gg; x.beginPath(); x.arc(c, c, 78, 0, 6.2832); x.fill(); x.strokeStyle = '#7a5a14'; x.lineWidth = 4; x.stroke();
    x.fillStyle = '#5a3a12'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 40px Pop'; x.fillText('सत्यमेव', c, c - 16); x.fillText('जयते', c, c + 28);
  } else {
    x.fillStyle = '#c3cad1'; x.beginPath();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 105 : 240, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r); }
    x.closePath(); x.fill(); x.fillStyle = '#3d454c'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 58px Pop'; x.fillText('महावीर', c, c - 30); x.fillText('चक्र', c, c + 40);
  }
});
const mvcMedal = (t) => {
  push(M(T(0, 6, 0), RY(Math.sin(t * 1.1) * 1.1)));
  box(-0.42, 4.3, -0.1, 0.84, 2.3, 0.18, '#f5f5f2'); box(0.42, 4.3, -0.1, 0.84, 2.3, 0.18, '#ff8c1a'); box(0, 5.55, -0.1, 1.8, 0.45, 0.18, '#c0c6cc');
  draw(G.quad, M(T(0, 0, 0.05), S(6, 6, 1)), '#ffffff', { tex: mvcTex(0), emis: 0.6, noShadow: 1 });
  draw(G.quad, M(T(0, 0, -0.05), RY(Math.PI), S(6, 6, 1)), '#ffffff', { tex: mvcTex(1), emis: 0.6, noShadow: 1 });
  pop();
};
const popSign = (u, t0, x, y, z, w, h, lines, bg = '#14141c', fg = '#ffd54f', o = { border: '#ffd54f' }) => {
  if (u < t0) return; const p = back((u - t0) / 0.45); push(M(T(x, y, z), S(p, p, p))); sign(0, 0, 0, w, h, lines, bg, fg, o); pop();
};
const nightGround = (c = '#7f93ad') => snowG(0, 0, 90, 90, c);

const TPL = {
  // night ridge: enemy machine-gun nest firing over an Indian trench, 3 soldiers appear
  hook_mg: { bg: ['#04060d', '#1f2a45'], camf(u) { const s = ease(u); return { e: [8 - s * 4, 6 - s * 1.5, 24 - s * 5], c: [0, 2.6, -6] }; },
    fn(u, t, d, o) { nightGround(); starsT(t); moonT(-14, 26, -46); ridge(0); box(0, 1.2, -13, 14, 2.4, 8, '#8fa3bb'); mgNest(0, -11, t, true, 1, 2.4);
      for (let i = 0; i < 6; i++) { const p = ((t * 2.3 + i * 0.29) % 1); tracer(0, 3.9, -9, -4 + (i % 3) * 3, 1.2, 5, p, 1.8); }
      sandbag(0, 5, 10); for (let i = 0; i < 3; i++) if (u > 2.9 + i * 0.25) { const p = back((u - 2.9 - i * 0.25) / 0.4); push(M(T(-2.5 + i * 2.5, 0, 6.2), S(p, p, p))); para({ ry: Math.PI, s: 1.25, t: t + i, pose: 'hold', kit: o.kit || 'white', seed: i }); pop(); }
      for (let i = 0; i < 24; i++) { const p = ((t * 0.4 + i * 0.137) % 1); ball(-14 + ((i * 5.3) % 28), 10 - p * 10, -6 + (i % 9) * 1.6, 0.13, 0.13, 0.13, '#ffffff', { noShadow: 1, emis: 1, alpha: 0.8 }); } } },
  // location: snowy plateau with a glowing pin and place signs
  location: { bg: ['#0a1230', '#3a4b72'], camf(u) { const s = ease(u); return { e: [Math.sin(s * 0.8 - 0.4) * 22, 12 - s * 5, 26 - s * 6], c: [0, 3.4, -2] }; },
    fn(u, t, d, o) { snowG(0, 0, 90, 90, '#cbd7e6'); starsT(t); ridge(1); mtn(-12, -10, 9, 6, 2, 0.4); mtn(13, -8, 8, 6, 3, 1.3);
      const drop = clamp((u - 0.3) / 0.6), py = 8 - ease(drop) * 8;
      draw(G.cone, M(T(0, py + 0.9, 0), RX(Math.PI), S(0.9, 1.8, 0.9)), '#e53935', { emis: 0.5 }); ball(0, py + 2.1, 0, 1.2, 1.2, 1.2, '#e53935', { emis: 0.5 }); ball(0, py + 2.1, 0.5, 0.5, 0.5, 0.2, '#ffffff', { emis: 1 });
      if (drop >= 1) { const r = 1 + ((t * 0.8) % 1) * 3; draw(G.cyl, M(T(0, 0.05, 0), S(r, 0.05, r)), '#ff8a80', { emis: 1, noShadow: 1, alpha: 1 - ((t * 0.8) % 1) }); }
      popSign(u, 1.0, 0, 6.4, -1, 6.5, 1.7, [o.place || 'नूरानांग'], '#b71c1c', '#ffffff', {});
      popSign(u, 1.6, 0, 4.7, -1, 5.5, 1.2, [o.near || 'तवांग के पास'], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  // Indian trench under machine-gun fire
  trench_fire: { bg: ['#05080f', '#2b3a55'], camf(u, t) { const s = ease(u), sh = Math.sin(t * 31) * 0.12; return { e: [7 - s * 9 + sh, 4.5 + sh, 17], c: [0, 2.2, -8] }; },
    fn(u, t, d, o) { nightGround(); starsT(t); ridge(2); box(0, 1.2, -16, 14, 2.4, 8, '#8fa3bb'); mgNest(0, -15, t, true, 1.2);
      sandbag(0, 1.4, 14); for (let i = 0; i < 6; i++) para({ x: -6 + i * 2.4, z: 2.6 + (i % 2) * 0.5, ry: Math.PI, s: 1.15, t: t + i * 0.4, pose: i % 2 ? 'idle' : 'hold', kit: o.kit || 'white', seed: i * 1.7 });
      for (let i = 0; i < 8; i++) { const p = ((t * 2.6 + i * 0.21) % 1); tracer(0, 3.5, -13, -7 + (i % 5) * 3.5, 2.0, 4, p, 2.2); }
      for (let i = 0; i < 10; i++) { const p = ((t * 1.4 + i * 0.17) % 1); ball(-7 + (i * 1.7) % 14, 1.5 + p * 1.5, 1.2, 0.18, 0.18, 0.18, '#d9cbb0', { noShadow: 1, alpha: 0.7 * (1 - p) }); } } },
  // volunteers step forward, a name sign pops for each
  names: { bg: ['#05080f', '#33415f'], camf(u) { const s = ease(u); return { e: [0, 4, 20 - s * 2], c: [0, 3, 0] }; },
    fn(u, t, d, o) { nightGround(); starsT(t); ridge(3); sandbag(0, -3, 14); const N = o.names || [];
      for (let i = 0; i < 4; i++) para({ x: -6 + i * 4, z: -4.2, ry: 0, s: 1.1, t: t + i, pose: 'idle', kit: o.kit || 'white', seed: 9 + i });
      N.forEach((n, i) => { const t0 = n.at; const step = clamp((u - t0 + 0.2) / 1.1); const x = (i - (N.length - 1) / 2) * 2.6;
        para({ x, z: -2 + ease(step) * 3, ry: 0, s: 1.3, t: t * 1.1 + i, pose: step > 0 && step < 1 ? 'walk' : 'hold', kit: o.kit || 'white', seed: i * 3.1 });
        popSign(u, t0, 0, 6.7 - i * 1.35, 1.2, 4.4, 1.2, n.lines, '#14141c', '#ffd54f', { border: '#ffd54f' }); }); } },
  // cover fire + two crawl to the gun nest and seize it
  crawl_grab: { bg: ['#05070f', '#2c3550'], camf(u, t) { const s = ease(u); return { e: [9 - s * 3, 4.2, 14 - s * 3], c: [0, 1.2, -5] }; },
    fn(u, t, d, o) { nightGround(); starsT(t); ridge(1); const grabAt = o.grabAt || 4.3; const seized = u > grabAt;
      mgNestEmpty(0, -9, t, !seized);
      push(M(T(-6, 0, 4), RY(-2.6))); para({ s: 1.15, t, pose: 'hold', kit: o.kit || 'white', seed: 2 }); pop(); if (u < grabAt + 0.5) { flash(-5.4, 1.9, 3.2, t + 0.5, 1.2); for (let i = 0; i < 3; i++) { const p = ((t * 3 + i * 0.33) % 1); tracer(-5.4, 1.9, 3.0, -0.5, 1.2, -8.5, p, 1.4); } }
      const mv = clamp(u / grabAt); if (seized) { for (let i = 0; i < 2; i++) para({ x: -1.2 + i * 2.4, z: -6.5, ry: Math.PI * 0, s: 1.15, t: t + i, pose: 'hold', kit: o.kit || 'white', seed: i * 5 }); } else for (let i = 0; i < 2; i++) { const z = 6 - mv * 12.5, x = -1.1 + i * 2.2; push(M(T(x, 0.42, z), RY(Math.PI), RX(1.5708))); para({ s: 1.1, t: t * 1.3 + i, pose: 'crawl', kit: o.kit || 'white', seed: i * 5 }); pop(); }
      for (let i = 0; i < 2; i++) { const f = clamp((u - grabAt + 0.6) / 0.6); push(M(T(-0.9 + i * 1.8, 0.2 * f, -10.4), RZ((i ? 1 : -1) * 1.5 * f))); foe({ s: 1.1, t: 0, pose: f > 0 ? 'idle' : 'hold' }); pop(); }
      if (seized) { const l = ease((u - grabAt) / 0.8); mgGun(0, 0.6 + l * 1.3, -6.2, Math.PI, 1.0); } } },
  // wounded hero carries the captured gun back; two fallen comrades remembered
  carry_back: { bg: ['#0b0f1e', '#3a4561'], camf(u) { const s = ease(u); return { e: [5 - s * 3, 2.8, 10 - s * 1], c: [0, 2, -2] }; },
    fn(u, t, d, o) { nightGround('#8ea2bb'); starsT(t); ridge(2); const z = -6 + u * 1.3;
      push(M(T(0, 0, z), RY(0))); para({ s: 1.3, t: t * 0.8, pose: 'walk', kit: o.kit || 'white', seed: 4 }); mgGun(0.45, 2.55, -0.1, Math.PI / 2, 0.8); pop();
      if (u > 0.4) { helmetGrave(-3.2, -9); helmetGrave(3.2, -9.5); }
      for (let i = 0; i < 26; i++) { const p = ((t * 0.3 + i * 0.137) % 1); ball(-9 + ((i * 3.3) % 18), 8 - p * 8, -8 + (i % 7) * 2.2, 0.12, 0.12, 0.12, '#ffffff', { noShadow: 1, emis: 1, alpha: 0.8 }); } } },
  medal_mvc: { bg: ['#10142a', '#b7835a'], camf(u) { const s = ease(u); return { e: [0, 6.5, 26 - s * 6], c: [0, 6, 0] }; },
    fn(u, t, d, o) { snowG(0, 0, 70, 60, '#e5edf5'); ridge(0); mvcMedal(t); if (o.honour) popSign(u, o.honourAt || 3.5, 0, 11, 1, 9, 1.7, [o.honour], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  memorial: { bg: ['#2a2f5a', '#f2b48a'], camf(u) { const s = ease(u); const a = 0.4 - s * 0.6; return { e: [Math.sin(a) * 22, 4 + s * 3, Math.cos(a) * 22], c: [0, 3.5, 0] }; },
    fn(u, t, d, o) { snowG(0, 0, 80, 80, '#eef3f8'); sunT(10, 6, -44, '#ffd0a0'); ridge(3); memorialJ(0, -1, t); flagAt(-5.5, 9, -1.5, t, 3.6, 2.4); } },
  cta_salute: { bg: ['#2b3660', '#f2b48a'], camf(u) { const s = ease(u); return { e: [-3 + s * 6, 6.5, 26], c: [0, 6.5, 0] }; },
    fn(u, t, d, o) { snowG(0, 0, 80, 80, '#f3f7fb'); sunT(6, 6, -46, '#ffd0a0'); ridge(2);
      for (let i = 0; i < 5; i++) para({ x: -5 + i * 2.5, z: 3 + (i % 2), ry: 0, s: 1.35, t: t + i, pose: u < 0.8 + i * 0.2 ? 'hold' : 'salute', kit: o.kit || 'white', seed: i * 1.9 });
      flagAt(-2.1, 14, -2, t, 4.2, 2.8); popSign(u, 0.6, 0, 9, 0, 8, 1.7, [o.cta || 'अगली कहानी?'], '#b71c1c', '#ffffff', {}); } },
};
// gun nest whose gun can be taken away
function mgNestEmpty(x, z, t, gunThere) {
  push(T(x, 0, z));
  draw(G.cyl, M(T(0, 0.05, 0), S(5.2, 0.1, 5.2)), '#7c7356');
  for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.23; draw(G.ball, M(T(Math.sin(a) * 2.2, 0.35, Math.cos(a) * 2.2), RY(a), S(0.95, 0.55, 0.6)), i % 2 ? '#9a8c66' : '#8b7d5a'); }
  if (gunThere) { mgGun(0, 0.55, 0.9, 0, 1.1); flash(0, 1.3, 2.3, t, 1.5); for (let i = 0; i < 4; i++) { const p = ((t * 2.5 + i * 0.25) % 1); tracer(0, 1.3, 2.3, -6 + i * 2, 1.4, 12, p, 1.6); } }
  pop();
}

