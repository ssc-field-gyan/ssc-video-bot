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
    fn(u, t, d, o) { if (o.plains) { box(0, -0.2, 0, 120, 0.4, 120, '#7f9a5a'); for (let i = 0; i < 10; i++) tree(-24 + i * 5.3, -14 - (i % 3) * 4, 1.3, t); } else { snowG(0, 0, 90, 90, '#cbd7e6'); starsT(t); ridge(1); mtn(-12, -10, 9, 6, 2, 0.4); mtn(13, -8, 8, 6, 3, 1.3); }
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


// ---------- generic war-machine props (added for 1971 and later stories) ----------
const flatG = (c = '#7f9a5a') => box(0, -0.2, 0, 120, 0.4, 120, c);
// low-poly tank facing +z; turret yaw ty, gun recoil r (0..1)
function tank(x, z, ry = 0, s = 1, c = '#5d6b3a', ty = 0, r = 0, t = 0) {
  push(M(T(x, 0, z), RY(ry), S(s, s, s)));
  box(0, 0.55, 0, 2.6, 0.7, 4.2, c); box(0, 0.35, 0, 3.0, 0.45, 4.0, '#2f3324');
  for (const k of [-1, 1]) for (let i = 0; i < 5; i++) cyl(k * 1.3, 0.35, -1.6 + i * 0.8, 0.32, 0.35, '#1d1f18');
  push(M(T(0, 1.15, -0.2), RY(ty))); box(0, 0, 0, 1.8, 0.6, 2.0, c); ball(0, 0.3, -0.2, 0.8, 0.4, 0.8, c);
  push(M(T(0, 0.05, 1.0 - r * 0.4), RX(Math.PI / 2))); cyl(0, 1.3, 0, 0.12, 2.6, '#3b4128'); pop(); pop();
  pop();
}
// low-poly jet flying along +x at (x,y,z); bank b
function jet(x, y, z, ry = 0, s = 1, c = '#8a96a3', b = 0) {
  push(M(T(x, y, z), RY(ry), RX(b), S(s, s, s)));
  draw(G.box, M(S(0.6, 0.6, 4.2)), c); draw(G.cone, M(T(0, 0, 2.6), RX(Math.PI / 2), S(0.6, 1.2, 0.6)), c);
  box(0, 0, -0.2, 4.6, 0.1, 1.3, c); box(0, 0.7, -1.8, 0.1, 1.2, 0.8, c); box(0, 0.1, -1.9, 1.8, 0.08, 0.6, c);
  ball(0, 0.35, 1.0, 0.4, 0.3, 0.9, '#9fd3ff', { emis: 0.4 }); ball(0, 0, -2.2, 0.35, 0.35, 0.35, '#ffb347', { emis: 1, noShadow: 1 });
  pop();
}
// small missile boat facing +z
function boat(x, z, ry = 0, s = 1, t = 0) {
  push(M(T(x, Math.sin(t * 2 + x) * 0.08, z), RY(ry), RZ(Math.sin(t * 1.6 + z) * 0.03), S(s, s, s)));
  box(0, 0.4, 0, 1.8, 0.8, 6, '#9aa4ae'); draw(G.cone, M(T(0, 0.4, 3.4), RX(Math.PI / 2), S(1.8, 1.4, 0.8)), '#9aa4ae');
  box(0, 1.2, -0.5, 1.2, 0.8, 2, '#c3cbd3'); cyl(0, 2.1, -0.5, 0.06, 1.2, '#556');
  for (const k of [-1, 1]) { push(M(T(k * 0.6, 1.0, -2.2), RX(-0.25))); box(0, 0, 0, 0.35, 0.35, 1.4, '#6b7580'); pop(); }
  pop();
}
const sea = (c = '#1d3e66') => box(0, -0.3, 0, 140, 0.4, 140, c);
function fire(x, y, z, t, s = 1) { for (let i = 0; i < 5; i++) { const p = ((t * 1.3 + i / 5) % 1); ball(x + Math.sin(i * 7 + t * 3) * 0.4 * s, y + p * 2.2 * s, z, (1.2 - p) * s, (1.4 - p) * s, (1.2 - p) * s, p < 0.5 ? '#ffb02e' : '#ff5a1f', { emis: 1, noShadow: 1, alpha: 1 - p }); } smoke(x, y + 1.5 * s, z, t, 5, s * 0.8); }
function building(x, z, w, h, d, c = '#c9b79a') { box(x, h / 2, z, w, h, d, c); for (let i = 1; i < h / 1.4; i++) box(x, i * 1.4, z + d / 2 + 0.01, w * 0.8, 0.35, 0.02, '#3d3a35', { noShadow: 1 }); }
function cityBlock(cx, cz, seed = 1) { for (let i = 0; i < 14; i++) { const a = i * 2.39 + seed, r = 2 + (i % 4) * 1.6; building(cx + Math.cos(a) * r, cz + Math.sin(a) * r, 1.4 + (i % 3) * 0.5, 1.5 + ((i * 7) % 5), 1.4 + (i % 2) * 0.6, ['#cdb89a', '#b9a58a', '#d8c9ad', '#a99478'][i % 4]); } }
// bangladesh flag texture (green field, red disc)
const bdFlagTex = () => makeTex('flagbd', 300, 180, (x, Wd, Hd) => { x.fillStyle = '#006a4e'; x.fillRect(0, 0, Wd, Hd); x.fillStyle = '#f42a41'; x.beginPath(); x.arc(Wd * 0.45, Hd / 2, Hd * 0.3, 0, 7); x.fill(); });
function flagTexAt(x, y, z, t, tex, w = 3.6, h = 2.2) { cyl(x, y - 3, z, 0.09, 6.4, '#cfd6dc'); ball(x, y + 0.3, z, 0.3, 0.3, 0.3, '#d4af37'); push(M(T(x + w / 2, y - h / 2 - 0.15, z + 0.02), RY(Math.sin(t * 4) * 0.18))); draw(G.quad, M(S(w, h, 1)), '#ffffff', { tex, emis: 0.9, noShadow: 1 }); pop(); }

Object.assign(TPL, {
  // airfield at dusk, enemy jets strike, explosions on runway
  air_raid: { bg: ['#1b1f3a', '#e0905a'], camf(u) { const s = ease(u); return { e: [14 - s * 6, 6 + s * 2, 22 - s * 4], c: [0, 2, -4] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#8b8a62'); sunT(-18, 5, -50, '#ffb070'); box(0, 0.02, -4, 6, 0.05, 40, '#3e3f44'); for (let i = 0; i < 8; i++) box(0, 0.06, -20 + i * 5, 0.3, 0.02, 2, '#e6e6e6', { noShadow: 1 });
      building(-8, -6, 4, 3, 5, '#a3a08a'); building(-8, 2, 4, 3, 5, '#a3a08a'); box(-8, 3.6, -6, 4.4, 0.4, 5.4, '#6b6a5c');
      for (let i = 0; i < 3; i++) { const p = clamp((q * 1.4 - i * 0.18)); jet(-30 + p * 60, 7 - i * 0.6, -6 + i * 3, Math.PI / 2, 0.9, '#7c8692', -0.1); }
      for (let i = 0; i < 4; i++) { const hit = 0.4 + i * 0.12; if (q > hit) fire(-3 + i * 3, 0, -10 + i * 4, t + i, 1.1 + (i % 2) * 0.4); }
      if (o.hud2) popSign(u, 0.8, 0, 9.5, -6, 8, 1.4, [o.hud2], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  // night sea strike: missile boats fire at a burning harbour
  naval_strike: { bg: ['#030612', '#1b2a4a'], camf(u) { const s = ease(u); return { e: [-10 + s * 6, 5, 18 - s * 3], c: [2, 1.5, -10] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sea(); starsT(t); for (let i = 0; i < 3; i++) boat(-6 + i * 4, 6 - i * 2, Math.PI, 0.8, t + i);
      box(6, 0.6, -26, 40, 1.4, 8, '#3b3a3f'); for (let i = 0; i < 6; i++) { building(-6 + i * 5, -27, 2.4, 2 + (i % 3), 2.4, '#4c4a50'); cyl(-4 + i * 5, 1.6, -23, 1, 1.8, '#5a5860'); }
      for (let i = 0; i < 3; i++) { const p = ((q * 2.5 + i * 0.3) % 1); tracer(-6 + i * 4, 1.4, 4 - i * 2, 4 + i * 4, 2, -22, p, 2.2); }
      for (let i = 0; i < 4; i++) if (q > 0.3 + i * 0.12) fire(-4 + i * 5, 1.5, -23, t + i, 1.6); } },
  // tanks + infantry advancing across green plains
  tank_advance: { bg: ['#4a6a8a', '#d9c08a'], camf(u) { const s = ease(u); return { e: [14 - s * 14, 7, 21], c: [-s * 4, 1.2, -3] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#6f8c4a'); sunT(16, 10, -50, '#ffe0a0'); for (let i = 0; i < 12; i++) tree(-30 + i * 5.5, -24 - (i % 3) * 3, 1.2, t);
      for (let i = 0; i < 3; i++) tank(-8 + i * 7 - q * 6, -4 + (i % 2) * 3, -Math.PI / 2, 0.9, '#5d6b3a', 0, ((t * 0.7 + i * 0.3) % 1) < 0.1 ? 1 : 0, t);
      for (let i = 0; i < 6; i++) para({ x: -6 + i * 2.6 - q * 6, z: 3 + (i % 2), ry: -Math.PI / 2, s: 1, t: t + i, pose: 'run', kit: 'olive', seed: i * 2.3 });
      for (let i = 0; i < 3; i++) if (((t * 0.7 + i * 0.3) % 1) < 0.12) flash(-8 + i * 7 - q * 6 - 3.4, 1.2, -4 + (i % 2) * 3, t, 1.6); } },
  // city encircled: arrows of troops converging
  city_encircle: { bg: ['#38507a', '#e2b37a'], camf(u) { const s = ease(u); return { e: [Math.sin(s * 1.0 + 0.3) * 30, 20 - s * 4, Math.cos(s * 1.0 + 0.3) * 30], c: [0, 1, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#7d9656'); cityBlock(0, 0, 2); const r = 16 - ease(q) * 6;
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; tank(Math.cos(a) * r, Math.sin(a) * r, -a - Math.PI / 2, 0.7, '#5d6b3a', 0, 0, t); }
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.4; draw(G.cone, M(T(Math.cos(a) * (r - 2.5), 0.3, Math.sin(a) * (r - 2.5)), RY(-a + Math.PI / 2), RX(Math.PI / 2), S(0.9, 2, 0.3)), '#e53935', { emis: 0.6 }); }
      if (o.place) popSign(u, 0.8, 0, 5.5, 0, 5, 1.5, [o.place], '#b71c1c', '#ffffff', {}); } },
  // surrender signing at a table under a tent
  surrender: { bg: ['#4b5a78', '#e6c48e'], camf(u) { const s = ease(u); return { e: [6 - s * 4, 5.5 - s * 0.8, 15 - s * 3], c: [0, 1.8, -1] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#8a9a6a'); box(0, 0.9, 0, 4.4, 0.12, 1.8, '#6b4a2b'); for (const k of [-1, 1]) for (const j of [-1, 1]) box(k * 2, 0.45, j * 0.8, 0.12, 0.9, 0.12, '#4e3520');
      box(0, 0.98, 0, 1.2, 0.02, 0.8, '#f4efe2', { noShadow: 1 }); box(0.3, 1.0, 0.1, 0.5, 0.02, 0.08, '#222');
      person({ x: -1.1, z: -1.4, s: 1, t, pose: 'sit', khaki: true }); person({ x: 1.1, z: -1.4, s: 1, t: t + 1, pose: 'sit', shirt: '#7a7655', pant: '#5d5a40', cap: false, khaki: false });
      for (let i = 0; i < 6; i++) person({ x: -5 + i * 2, z: -4.5, s: 1, t: t + i, pose: 'idle', khaki: true });
      flagAt(-4, 6.5, -6, t, 3, 2); if (o.paper) popSign(u, o.paperAt || 2, 0, 3.3, 1.2, 3.6, 0.8, [o.paper], '#f4efe2', '#14141c', { border: '#14141c' }); } },
  // long columns of prisoners walking, guarded
  pow_march: { bg: ['#55658a', '#e7c79a'], camf(u) { const s = ease(u); return { e: [16, 7 - s * 2, 14 - s * 4], c: [0, 1.2, -2] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#8c9a68'); box(0, 0.01, -2, 70, 0.04, 5, '#a68f6a');
      for (let r = 0; r < 3; r++) for (let i = 0; i < 14; i++) { const x = -26 + i * 3 + ((t * 0.9) % 3); foe({ x, z: -3.4 + r * 1.4, ry: Math.PI / 2, s: 0.9, t: t + i + r, pose: 'walk', seed: i * 3 + r }); }
      for (let i = 0; i < 5; i++) para({ x: -20 + i * 10 + ((t * 0.9) % 3), z: 1.6, ry: Math.PI / 2, s: 1, t: t + i, pose: 'walk', kit: 'olive', seed: 40 + i });
      if (o.count) popSign(u, 0.6, 0, 5, -2, 6.5, 1.5, [o.count], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  // new nation: flag rises with sunrise
  new_flag: { bg: ['#ffb070', '#ffe3b5'], camf(u) { const s = ease(u); return { e: [0, 4 + s * 2, 16 - s * 3], c: [0, 4.5, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#79a24f'); sunT(0, 4 + q * 4, -50, '#ffcf80'); const rise = ease(q / 0.6); flagTexAt(-1.8, 3 + rise * 4, 0, t, bdFlagTex());
      for (let i = 0; i < 7; i++) person({ x: -6 + i * 2, z: 3, s: 1, t: t + i, pose: q > 0.5 ? 'cheer' : 'idle', shirt: ['#2e7dd1', '#c62828', '#2e7d32', '#f9a825'][i % 4] });
      if (o.label) popSign(u, 1.2, 0, 10.5, -1, 6.5, 1.6, [o.label], '#006a4e', '#ffffff', {}); } },
});
