// Reusable scene templates for the Gyan Field 3D factory.
// Each template: {bg:[top,bottom], camf(u,t,o) -> {e,c} (u normalised 0..1), fn(u,t,d,o) (u = seconds into scene, d = scene length)}
// A story picks templates in data.js order: STORY = [{tpl, o}, ...] (falls back to JASWANT below).

const sandbag = (x, z, w = 6, h = 1.1, c = '#8b7d5a') => {
  for (let i = 0; i < Math.round(w / 0.9); i++) for (let r = 0; r < 2; r++)
    draw(G.ball, M(T(x - w / 2 + 0.45 + i * 0.9 + (r % 2) * 0.45, 0.28 + r * 0.42, z), S(0.95, 0.5, 0.6)), r ? '#9a8c66' : c);
};
const mgGun = (x, y, z, ry = 0, s = 1, legs = true, rx = 0) => {
  push(M(T(x, y, z), RY(ry), RX(rx), S(s, s, s)));
  if (legs) for (const k of [-1, 1]) draw(G.box, M(T(k * 0.25, 0.3, 0.15), RX(k * 0.0), RZ(k * 0.4), S(0.06, 0.7, 0.06)), '#1a1a1d');
  if (legs) draw(G.box, M(T(0, 0.3, -0.35), RX(0.5), S(0.06, 0.7, 0.06)), '#1a1a1d');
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
const memorialJ = (x, z, t, label = ['जसवंत', 'गढ़']) => {
  push(T(x, 0, z));
  box(0, 0.3, 0, 8, 0.6, 5, '#b9b2a2'); box(0, 0.8, 0, 6, 0.5, 3.8, '#c9c2b2'); box(0, 3.6, 0, 1.6, 5.4, 1.6, '#e8e2d2');
  draw(G.roof, M(T(0, 6.7, 0), S(1.9, 0.9, 1.9)), '#d4af37');
  sign(0, 2.2, 0.82, 1.4, 0.9, label, '#2f3a2a', '#ffd54f', { noShadow: 1 });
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
// medal backdrop matches the story: o.ground = 'desert' | 'plains' | 'snow' (default)
const medalGround = (o) => { if (o.ground === 'desert') { box(0, -0.2, 0, 120, 0.4, 120, '#d6b27a'); } else if (o.ground === 'plains') { box(0, -0.2, 0, 120, 0.4, 120, '#7f9a5a'); } else { snowG(0, 0, 70, 60, '#e5edf5'); ridge(0); } };
const SIGN_SCALE = 0.6; // owner 2026-12-09: text was too big
const popSign = (u, t0, x, y, z, w, h, lines, bg = '#14141c', fg = '#ffd54f', o = { border: '#ffd54f' }) => {
  if (u < t0) return; const p = back((u - t0) / 0.45) * SIGN_SCALE; push(M(T(x, y, z), S(p, p, p))); sign(0, 0, 0, w, h, lines, bg, fg, o); pop();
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
      const mv = clamp(u / grabAt); if (seized) { const back = ease((u - grabAt) / 1.5) * 3; for (let i = 0; i < 2; i++) para({ x: -0.75 + i * 1.5, z: -6.8 + back, ry: 0, s: 1.15, t: t + i, pose: 'walk', kit: o.kit || 'white', seed: i * 5 }); } else for (let i = 0; i < 2; i++) { const z = 6 - mv * 12.5, x = -1.1 + i * 2.2; push(M(T(x, 0.42, z), RY(Math.PI), RX(1.5708))); para({ s: 1.1, t: t * 1.3 + i, pose: 'crawl', kit: o.kit || 'white', seed: i * 5 }); pop(); }
      for (let i = 0; i < 2; i++) { const f = clamp((u - grabAt + 0.6) / 0.6); push(M(T(-0.9 + i * 1.8, 0.2 * f, -10.4), RZ((i ? 1 : -1) * 1.5 * f))); foe({ s: 1.1, t: 0, pose: f > 0 ? 'idle' : 'hold' }); pop(); }
      if (seized) { const l = ease((u - grabAt) / 0.6), back = ease((u - grabAt) / 1.5) * 3; mgGun(0, 0.55 + l * 0.75, -6.0 + back, Math.PI / 2, 1.3, l < 0.3); } } },
  // wounded hero carries the captured gun back; two fallen comrades remembered
  carry_back: { bg: ['#0b0f1e', '#3a4561'], camf(u) { const s = ease(u); return { e: [5 - s * 3, 2.8, 10 - s * 1], c: [0, 2, -2] }; },
    fn(u, t, d, o) { nightGround('#8ea2bb'); starsT(t); ridge(2); const z = -6 + u * 1.3;
      push(M(T(0, 0, z), RY(0))); para({ s: 1.3, t: t * 0.8, pose: 'walk', kit: o.kit || 'white', seed: 4 }); mgGun(0.42, 2.05, 0.1, Math.PI, 1.1, false, -0.35); pop();
      if (u > 0.4) { helmetGrave(-3.2, -9); helmetGrave(3.2, -9.5); }
      for (let i = 0; i < 26; i++) { const p = ((t * 0.3 + i * 0.137) % 1); ball(-9 + ((i * 3.3) % 18), 8 - p * 8, -8 + (i % 7) * 2.2, 0.12, 0.12, 0.12, '#ffffff', { noShadow: 1, emis: 1, alpha: 0.8 }); } } },
  medal_mvc: { bg: ['#10142a', '#b7835a'], camf(u) { const s = ease(u); return { e: [0, 6.5, 26 - s * 6], c: [0, 6, 0] }; },
    fn(u, t, d, o) { medalGround(o); mvcMedal(t); if (o.honour) popSign(u, o.honourAt || 3.5, 0, 2.7, 1.5, 8.5, 1.3, [o.honour], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  memorial: { bg: ['#2a2f5a', '#f2b48a'], camf(u) { const s = ease(u); const a = 0.4 - s * 0.6; return { e: [Math.sin(a) * 22, 4 + s * 3, Math.cos(a) * 22], c: [0, 3.5, 0] }; },
    fn(u, t, d, o) { snowG(0, 0, 80, 80, '#eef3f8'); sunT(10, 6, -44, '#ffd0a0'); ridge(3); memorialJ(0, -1, t, o.label); flagAt(-5.5, 9, -1.5, t, 3.6, 2.4); if (o.sign) popSign(u, 0.8, 0, 2.6, 4, 7.5, 1.3, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  cta_salute: { bg: ['#2b3660', '#f2b48a'], camf(u) { const s = ease(u); return { e: [-3 + s * 6, 6.5, 26], c: [0, 6.5, 0] }; },
    fn(u, t, d, o) { snowG(0, 0, 80, 80, '#f3f7fb'); sunT(6, 6, -46, '#ffd0a0'); ridge(2);
      for (let i = 0; i < 5; i++) para({ x: -5 + i * 2.5, z: 3 + (i % 2), ry: 0, s: 1.35, t: t + i, pose: u < 0.8 + i * 0.2 ? 'hold' : 'salute', kit: o.kit || 'white', seed: i * 1.9 });
      flagAt(-7, 11, -4, t, 3.6, 2.4); popSign(u, 0.6, 0, 9, 0, 8, 1.7, [o.cta || 'अगली कहानी?'], '#b71c1c', '#ffffff', {}); } },
};
// gun nest whose gun can be taken away
function mgNestEmpty(x, z, t, gunThere) {
  push(T(x, 0, z));
  draw(G.cyl, M(T(0, 0.05, 0), S(5.2, 0.1, 5.2)), '#7c7356');
  for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.23; draw(G.ball, M(T(Math.sin(a) * 2.2, 0.35, Math.cos(a) * 2.2), RY(a), S(0.95, 0.55, 0.6)), i % 2 ? '#9a8c66' : '#8b7d5a'); }
  if (gunThere) { mgGun(0, 0.55, 0.9, 0, 1.5); flash(0, 1.3, 2.3, t, 1.5); for (let i = 0; i < 4; i++) { const p = ((t * 2.5 + i * 0.25) % 1); tracer(0, 1.3, 2.3, -6 + i * 2, 1.4, 12, p, 1.6); } }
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
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#79a24f'); sunT(0, 4 + q * 4, -50, '#ffcf80'); const rise = ease(q / 0.6); if (o.india) flagAt(-1.8, 3 + rise * 4, 0, t, 3.6, 2.4); else flagTexAt(-1.8, 3 + rise * 4, 0, t, bdFlagTex());
      for (let i = 0; i < 7; i++) person({ x: -6 + i * 2, z: 3, s: 1, t: t + i, pose: q > 0.5 ? 'cheer' : 'idle', shirt: ['#2e7dd1', '#c62828', '#2e7d32', '#f9a825'][i % 4] });
      if (o.label) popSign(u, 1.2, 0, 1.6, 1, 6, 1.3, [o.label], o.india ? '#b71c1c' : '#006a4e', '#ffffff', {}); } },
});

// ---------- city / security props (Parliament 2001 and other urban stories) ----------
const lawnG = (c = '#7fae5a') => box(0, -0.2, 0, 120, 0.4, 120, c);
// circular colonnaded hall (generic, sandstone)
function roundHall(x, z, r = 9, h = 4, t = 0) {
  push(T(x, 0, z)); cyl(0, 0.4, 0, r + 1.2, 0.8, '#c9a27a'); cyl(0, h / 2 + 0.8, 0, r - 0.8, h, '#d8b48a');
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; cyl(Math.cos(a) * r, h / 2 + 0.8, Math.sin(a) * r, 0.22, h, '#efe3cf'); }
  cyl(0, h + 1.0, 0, r + 0.3, 0.5, '#c4936a'); cyl(0, h + 1.6, 0, r - 2, 1.0, '#d8b48a'); pop();
}
function car(x, z, ry = 0, c = '#f2f2ee') { push(M(T(x, 0, z), RY(ry))); box(0, 0.6, 0, 1.8, 0.7, 4.2, c); box(0, 1.2, -0.2, 1.6, 0.6, 2.2, c); box(0, 1.2, 0.95, 1.5, 0.5, 0.05, '#7fa7c4', { noShadow: 1 }); for (const k of [-1, 1]) for (const j of [-1.3, 1.3]) cyl(k * 0.9, 0.35, j, 0.35, 0.25, '#1b1b1b'); box(0.5, 1.0, 2.11, 0.5, 0.25, 0.02, '#e53935', { noShadow: 1 }); pop(); }
function gate(x, z, w = 8) { for (const k of [-1, 1]) { box(x + k * w / 2, 1.6, z, 0.8, 3.2, 0.8, '#c9a27a'); box(x + k * (w / 2 + 4), 0.9, z, 7, 1.8, 0.5, '#c9a27a'); } }
const sirenLight = (x, y, z, t) => { const on = Math.sin(t * 14) > 0; ball(x, y, z, 0.35, 0.35, 0.35, on ? '#ff2d2d' : '#5a1010', { emis: on ? 1 : 0.2, noShadow: 1 }); };
function diya(x, z, t) { ball(x, 0.08, z, 0.28, 0.12, 0.28, '#b5651d'); ball(x, 0.28 + Math.sin(t * 9 + x) * 0.02, z, 0.08, 0.18, 0.08, '#ffcf4a', { emis: 1, noShadow: 1 }); }
// round gilt medal with chakra wheel, green ribbon with saffron stripe (generic, no emblem)
const wheelMedalTex = () => makeTex('wheelmedal', 512, 512, (x, W, H) => {
  const g = x.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 240); g.addColorStop(0, '#ffe08a'); g.addColorStop(1, '#b8860b');
  x.fillStyle = g; x.beginPath(); x.arc(W / 2, H / 2, 240, 0, 7); x.fill(); x.strokeStyle = '#8a6508'; x.lineWidth = 14; x.stroke();
  x.strokeStyle = '#7a5a06'; x.lineWidth = 8; x.beginPath(); x.arc(W / 2, H / 2, 120, 0, 7); x.stroke();
  for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832; x.beginPath(); x.moveTo(W / 2, H / 2); x.lineTo(W / 2 + Math.cos(a) * 120, H / 2 + Math.sin(a) * 120); x.lineWidth = 5; x.stroke(); }
  x.fillStyle = '#7a5a06'; x.beginPath(); x.arc(W / 2, H / 2, 18, 0, 7); x.fill();
});
function wheelMedal(t) { push(M(T(0, 6, 0), RY(Math.sin(t * 0.8) * 0.35)));
  box(-0.9, 5, 0, 1.6, 4, 0.06, '#1f7a3a'); box(0, 5, 0, 0.5, 4, 0.07, '#ff9933'); box(0.9, 5, 0, 1.6, 4, 0.06, '#1f7a3a');
  draw(G.quad, M(T(0, 0, 0.05), S(6, 6, 1)), '#ffffff', { tex: wheelMedalTex(), emis: 0.6, noShadow: 1 }); draw(G.quad, M(T(0, 0, -0.05), RY(Math.PI), S(6, 6, 1)), '#ffffff', { tex: wheelMedalTex(), emis: 0.6, noShadow: 1 }); pop(); }

Object.assign(TPL, {
  hall_hook: { bg: ['#6f9ccf', '#f0d9b0'], camf(u) { const s = ease(u); return { e: [Math.sin(0.6 - s * 0.6) * 34, 14 - s * 5, Math.cos(0.6 - s * 0.6) * 34], c: [0, 3, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); lawnG(); roundHall(0, -2, 9, 4, t); for (let i = 0; i < 8; i++) tree(-24 + i * 7, 14, 1.4, t); flagAt(0, 12, -2, t, 3, 2); if (o.alarm && q > 0.5) for (let i = 0; i < 3; i++) smoke(-6 + i * 6, 1, 8, t + i, 4, 0.6); } },
  car_gate: { bg: ['#7aa3d0', '#f0d9b0'], camf(u) { const s = ease(u); return { e: [9 - s * 3, 4, 12], c: [0, 1.2, -2] }; },
    fn(u, t, d, o) { const q = clamp(u / d); lawnG(); box(0, 0.02, 0, 7, 0.04, 60, '#4a4a4f'); gate(0, -6); roundHall(0, -26, 9, 4, t);
      car(0, 12 - ease(q) * 16, Math.PI, '#f2f2ee'); for (const k of [-1, 1]) person({ x: k * 5, z: -5, s: 1, t: t + k, pose: 'idle', khaki: true });
      if (o.label && q > 0.45) popSign(u, d * 0.45, 0, 3.0, 2, 3.8, 1.0, [o.label], '#b71c1c', '#ffffff', {}); } },
  alarm: { bg: ['#7aa3d0', '#f0d9b0'], camf(u) { const s = ease(u); return { e: [6 - s * 2, 3.6, 12 - s * 2], c: [0, 2, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); lawnG(); gate(0, -4); roundHall(0, -24, 9, 4, t);
      person({ x: 0, z: 0, s: 1.15, t, pose: q > 0.25 ? 'wave' : 'idle', khaki: true }); if (o.female) { const hy = 1.15 * 2.28; for (const k of [-1, 1]) ball(k * 0.33, hy - 0.25, -0.05, 0.22, 0.75, 0.3, '#1d1411'); ball(0, hy + 0.05, -0.38, 0.45, 0.45, 0.4, '#1d1411'); } for (let i = 0; i < 3; i++) sirenLight(-3 + i * 3, 3.6, -4, t + i);
      if (q > 0.6) for (let i = 0; i < 3; i++) { const p = ((t * 2 + i * 0.33) % 1); tracer(-6, 1.5, -2, 0, 1.5, 0, p, 1.4); }
      if (o.name) popSign(u, 0.6, 0, 4.4, 0.5, 5.2, 1.3, o.name, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  firefight: { bg: ['#7aa3d0', '#e9c79a'], camf(u, t) { const s = ease(u), sh = Math.sin(t * 31) * 0.04; return { e: [12 - s * 10 + sh, 5 + sh, 16], c: [0, 1.5, -4] }; },
    fn(u, t, d, o) { const q = clamp(u / d); lawnG(); roundHall(0, -22, 9, 4, t); sandbag(-4, 2, 8); sandbag(4, 2, 8);
      for (let i = 0; i < 4; i++) para({ x: -5 + i * 3.3, z: 3.2, ry: Math.PI, s: 1.1, t: t + i, pose: 'hold', kit: 'olive', seed: i * 2 });
      for (let i = 0; i < 3; i++) { foe({ x: -6 + i * 6, z: -9 - (i % 2), ry: 0, s: 1, t: t + i, pose: 'hold', seed: 10 + i }); flash(-6 + i * 6, 1.6, -8.2, t + i, 1); }
      for (let i = 0; i < 6; i++) { const p = ((t * 2.2 + i * 0.17) % 1); if (i % 2) tracer(-5 + (i % 4) * 3.3, 1.7, 2.6, -6 + (i % 3) * 6, 1.6, -8.5, p, 1.6); else tracer(-6 + (i % 3) * 6, 1.6, -8.5, -5 + (i % 4) * 3.3, 1.7, 2.6, p, 1.6); } } },
  enemy_down: { bg: ['#7aa3d0', '#e9c79a'], camf(u) { const s = ease(u); return { e: [8, 7 - s, 17 - s * 2], c: [0, 0.8, -4] }; },
    fn(u, t, d, o) { const q = clamp(u / d); lawnG(); roundHall(0, -24, 9, 4, t); const n = o.n || 5;
      for (let i = 0; i < n; i++) { const f = clamp((q * 2.2 - i * 0.18)); push(M(T(-6 + i * 3, 0.2 * f, -5 + (i % 2) * 1.5), RZ((i % 2 ? 1 : -1) * 1.5 * ease(f)))); foe({ s: 1, t: 0, pose: 'idle', seed: i }); pop(); }
      for (let i = 0; i < 3; i++) para({ x: -4 + i * 4, z: 2.5, ry: Math.PI, s: 1.1, t: t + i, pose: 'hold', kit: 'olive', seed: 20 + i }); } },
  tribute: { bg: ['#141a33', '#6b4a6a'], camf(u) { const s = ease(u); return { e: [0, 6 + s, 18 - s * 3], c: [0, 1.6, -1] }; },
    fn(u, t, d, o) { lawnG('#3b4a33'); starsT(t); const n = o.n || 9; for (let i = 0; i < n; i++) { const x = -8 + i * 2; helmetGrave(x, -2); diya(x, -1.2, t); diya(x + 0.4, -1.1, t + 1); }
      flagAt(-10, 7, -4, t, 3, 2); if (o.count) popSign(u, 0.6, 0, 4.2, -2, 5.5, 1.3, [o.count], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  medal_wheel: { bg: ['#10142a', '#b7835a'], camf(u) { const s = ease(u); return { e: [0, 6.5, 26 - s * 6], c: [0, 6, 0] }; },
    fn(u, t, d, o) { lawnG('#556b45'); wheelMedal(t); if (o.honour) popSign(u, o.honourAt || 2.5, 0, 2.7, 1.5, 8, 1.3, [o.honour], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  cta_plains: { bg: ['#2b3660', '#f2b48a'], camf(u) { const s = ease(u); return { e: [-3 + s * 6, 6.5, 26], c: [0, 6.5, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); lawnG('#8aa45e'); sunT(6, 6, -46, '#ffd0a0'); for (let i = 0; i < 9; i++) tree(-26 + i * 6.5, -16, 1.5, t);
      for (let i = 0; i < 5; i++) para({ x: -5 + i * 2.5, z: 3 + (i % 2), ry: 0, s: 1.35, t: t + i, pose: q < 0.15 + i * 0.04 ? 'hold' : 'salute', kit: o.kit || 'olive', seed: i * 1.9 });
      flagAt(-7, 11, -4, t, 3.6, 2.4); popSign(u, 0.6, 0, 9, 0, 8, 1.7, [o.cta || 'अगली कहानी?'], '#b71c1c', '#ffffff', {}); } },
});

// ---------- frontier fort props (Saragarhi and other forts) ----------
const rockG = (c = '#b39a72') => box(0, -0.2, 0, 140, 0.4, 140, c);
function mound(x, z, r = 10, h = 4, c = '#a88d64') { ball(x, 0, z, r * 2, h * 2, r * 2, c); }
function stoneFort(x, y, z, s = 1, t = 0, burning = 0) {
  push(M(T(x, y, z), S(s, s, s)));
  for (const [a, b, w, d] of [[0, -3, 8, 0.6], [0, 3, 8, 0.6], [-4, 0, 0.6, 6], [4, 0, 0.6, 6]]) box(a, 1.3, b, w, 2.6, d, '#a39684');
  for (let i = 0; i < 8; i++) box(-3.5 + i, 2.8, 3, 0.5, 0.4, 0.62, '#948774');
  box(3, 3, -2, 2.2, 6, 2.2, '#9a8d7a'); box(3, 6.2, -2, 2.6, 0.4, 2.6, '#8a7d6a');
  if (burning) { fire(-2, 2.6, 2.5, t, 1.4 * burning); fire(2, 2.6, -2.5, t + 1, 1.2 * burning); }
  pop();
}
const sikh = (o) => person({ shirt: '#b59a62', pant: '#a88d57', hair: '#1d1411', turban: '#23306e', ...o });
const starTex = () => makeTex('star8', 512, 512, (x, W, H) => { x.translate(W / 2, H / 2); const g = x.createRadialGradient(0, 0, 10, 0, 0, 240); g.addColorStop(0, '#f5f5f5'); g.addColorStop(1, '#9aa3ad');
  x.fillStyle = g; x.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 120 : 240, a = i / 16 * 6.2832 - Math.PI / 2; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.strokeStyle = '#6b737c'; x.lineWidth = 6; x.stroke();
  x.fillStyle = '#d4af37'; x.beginPath(); x.arc(0, 0, 80, 0, 7); x.fill(); x.strokeStyle = '#8a6508'; x.lineWidth = 8; x.stroke(); });
function starMedal(t, ribbon = ['#1c3f94', '#b71c1c']) { push(M(T(0, 6, 0), RY(Math.sin(t * 0.8) * 0.35))); box(-0.8, 5, 0, 1.6, 4, 0.06, ribbon[0]); box(0.8, 5, 0, 1.6, 4, 0.06, ribbon[1]);
  draw(G.quad, M(T(0, 0, 0.05), S(6, 6, 1)), '#ffffff', { tex: starTex(), emis: 0.6, noShadow: 1 }); draw(G.quad, M(T(0, 0, -0.05), RY(Math.PI), S(6, 6, 1)), '#ffffff', { tex: starTex(), emis: 0.6, noShadow: 1 }); pop(); }

Object.assign(TPL, {
  fort_hook: { bg: ['#c9874e', '#f3d39a'], camf(u) { const s = ease(u); return { e: [Math.sin(0.5 - s) * 34, 14 - s * 4, Math.cos(0.5 - s) * 34], c: [0, 5, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); rockG(); sunT(-14, 8, -50, '#ffd08a'); ridge(4); mound(0, 0, 9, 4); stoneFort(0, 3.6, 0, 0.9, t);
      for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 1.6 + 2.0, r = 19 - ease(q) * 4 + (i % 3); foe({ x: Math.cos(a) * r, z: Math.sin(a) * r, ry: -a - Math.PI / 2, s: 0.9, t: t + i, pose: 'run', seed: i }); } } },
  rocky_location: { bg: ['#4a6fa0', '#e6c38c'], camf(u) { const s = ease(u); return { e: [Math.sin(s * 0.8 - 0.4) * 22, 12 - s * 5, 26 - s * 6], c: [0, 3.4, -2] }; },
    fn(u, t, d, o) { const q = clamp(u / d); rockG(); ridge(5); mound(-12, -8, 8, 5, '#9e845c'); mound(13, -6, 7, 4, '#a88d64');
      const drop = clamp((q - 0.1) / 0.4), py = 8 - ease(drop) * 8;
      draw(G.cone, M(T(0, py + 0.9, 0), RX(Math.PI), S(0.9, 1.8, 0.9)), '#e53935', { emis: 0.5 }); ball(0, py + 2.1, 0, 1.2, 1.2, 1.2, '#e53935', { emis: 0.5 }); ball(0, py + 2.1, 0.5, 0.5, 0.5, 0.2, '#ffffff', { emis: 1 });
      popSign(u, 0.6, 0, 6.4, -1, 6.5, 1.7, [o.place || ''], '#b71c1c', '#ffffff', {}); if (o.near) popSign(u, 1.2, 0, 4.7, -1, 6.5, 1.2, [o.near], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  signal_post: { bg: ['#5b7fb0', '#efd29c'], camf(u) { const s = ease(u); return { e: [0, 24 - s * 4, 46 - s * 6], c: [0, 3, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d); rockG(); ridge(5); mound(-9, -10, 5, 4); mound(9, -10, 5, 4); mound(0, -2, 5, 3);
      stoneFort(-9, 3.5, -10, 0.6, t); stoneFort(9, 3.5, -10, 0.6, t); stoneFort(0, 2.4, -2, 0.55, t);
      for (let i = 0; i < 2; i++) { const p = ((t * 0.9 + i * 0.5) % 1); const L = i ? -1 : 1; tracer(0, 5.5, -2, L * 9, 7, -10, p, 1.2); }
      for (let i = 0; i < 2; i++) if (Math.sin(t * 9 + i) > 0.2) ball(i ? 9.8 : -8.2, 7.6, -9.4, 0.5, 0.5, 0.5, '#fff6a0', { emis: 1, noShadow: 1 });
      if (o.labels) { popSign(u, 0.8, -6, 12.5, -10, 6, 1.4, [o.labels[0]], '#14141c', '#ffd54f', { border: '#ffd54f' }); popSign(u, 1.1, 6, 10.5, -10, 6, 1.4, [o.labels[1]], '#14141c', '#ffd54f', { border: '#ffd54f' }); popSign(u, 1.4, 0, 8.4, -2, 5.5, 1.4, [o.labels[2]], '#b71c1c', '#ffffff', {}); } } },
  horde: { bg: ['#c9874e', '#f3d39a'], camf(u) { const s = ease(u); return { e: [14 - s * 4, 7, 28 - s * 3], c: [0, 3, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d); rockG(); ridge(4); mound(0, -14, 9, 4); stoneFort(0, 3.6, -14, 0.9, t);
      for (let i = 0; i < 42; i++) { const row = Math.floor(i / 7), x = -12 + (i % 7) * 4 + (row % 2) * 2, z = 8 + row * 2.5 - q * 8; foe({ x, z, ry: Math.PI, s: 0.95, t: t * 1.2 + i, pose: 'run', seed: i * 1.7 }); }
      for (let i = 0; i < 4; i++) { const p = ((t * 2 + i * 0.25) % 1); tracer(-3 + i * 2, 5.5, -11, -10 + i * 6, 1.4, 8 - q * 8, p, 1.5); } } },
  fort_fight: { bg: ['#c9874e', '#f3d39a'], camf(u, t) { const s = ease(u), sh = Math.sin(t * 29) * 0.04; return { e: [6 - s * 8 + sh, 9 + sh, 20], c: [0, 3, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); rockG(); ridge(4); stoneFort(0, 0, 0, 1.2, t, o.burning ? clamp(q * 2) : 0);
      for (let i = 0; i < 5; i++) { const x = -3.6 + i * 1.8; sikh({ x, y: 1.4, z: 2.6, ry: 0, s: 0.95, t: t + i, pose: 'hold' }); flash(x, 3.6, 4.4, t + i * 0.7, 0.8); }
      for (let i = 0; i < 4; i++) { const p = ((t * 2.3 + i * 0.25) % 1); tracer(-3 + i * 2, 3.2, 4.3, -6 + i * 4, 1.2, 16, p, 1.6); }
      for (let i = 0; i < 10; i++) foe({ x: -12 + i * 2.6, z: 14 + (i % 3) * 1.5, ry: Math.PI, s: 0.9, t: t + i, pose: 'run', seed: 50 + i });
      if (o.name) popSign(u, 0.6, 0, 5.9, 0, 5.4, 1.3, o.name, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  signal_flash: { bg: ['#9a5a3a', '#e6b07a'], camf(u) { const s = ease(u); return { e: [12 - s * 3, 10, 17 - s * 2], c: [2.4, 6, -2] }; },
    fn(u, t, d, o) { rockG(); stoneFort(0, 0, 0, 1.2, t, 0.6); sikh({ x: 3.6, y: 7.7, z: -2.4, ry: 0.6, s: 0.9, t, pose: 'wave' });
      const on = Math.sin(t * 7) > 0; ball(4.3, 9.6, -2.1, 0.45, 0.45, 0.45, on ? '#fff6a0' : '#6a6a50', { emis: on ? 1 : 0.2, noShadow: 1 }); if (on) draw(G.box, M(T(-8, 11, -9), RY(0.7), RZ(0.12), S(26, 0.12, 0.12)), '#fff6a0', { emis: 1, noShadow: 1, alpha: 0.6 });
      if (o.name) popSign(u, 0.6, 2.4, 2.6, 4, 5.4, 1.3, o.name, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  last_stand: { bg: ['#4a2a2a', '#c27a4a'], camf(u) { const s = ease(u); return { e: [Math.sin(s * 0.8) * 32, 15 - s * 2, Math.cos(s * 0.8) * 32], c: [0, 3, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); rockG('#8f7a5a'); ridge(4); mound(0, 0, 9, 4, '#8f7a5a'); stoneFort(0, 3.6, 0, 0.9, t, 1);
      for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2, r = 12 - q * 3 + (i % 3); foe({ x: Math.cos(a) * r, z: Math.sin(a) * r, ry: -a - Math.PI / 2, s: 0.9, t: t + i, pose: 'run', seed: i }); } } },
  medal_star: { bg: ['#10142a', '#b7835a'], camf(u) { const s = ease(u); return { e: [0, 6.5, 26 - s * 6], c: [0, 6, 0] }; },
    fn(u, t, d, o) { rockG('#8a7a5a'); starMedal(t, o.ribbon); if (o.honour) popSign(u, o.honourAt || 1.2, 0, 2.7, 1.5, 8.5, 1.3, [o.honour], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
});

// ---------- desert armour (Longewala etc.) ----------
const sandG = (c = '#d6b27a') => box(0, -0.2, 0, 160, 0.4, 160, c);
function dune(x, z, r = 8, h = 2.5, c = '#cfa970') { ball(x, 0, z, r * 2.4, h * 2, r * 1.6, c); }
function wire(x, z, w = 20) { for (let i = 0; i < w / 1.2; i++) { const xx = x - w / 2 + i * 1.2; cyl(xx, 0.5, z, 0.05, 1, '#555'); } for (let k = 0; k < 3; k++) box(x, 0.25 + k * 0.3, z, w, 0.03, 0.03, '#777', { noShadow: 1 }); }
function jeepRCL(x, z, ry, t, firing) { push(M(T(x, 0, z), RY(ry))); box(0, 0.6, 0, 1.6, 0.6, 3, '#55603a'); box(0, 1.1, -0.6, 1.5, 0.5, 1.2, '#4b5532'); for (const k of [-1, 1]) for (const j of [-1, 1]) cyl(k * 0.85, 0.35, j * 1, 0.35, 0.25, '#1b1b1b');
  push(M(T(0, 1.5, 0.4), RX(Math.PI / 2))); cyl(0, 0.9, 0, 0.1, 2.2, '#2f3324'); pop(); pop(); if (firing) flash(x + Math.sin(ry) * 1.8, 1.5, z + Math.cos(ry) * 1.8, t, 1.2); }
Object.assign(TPL, {
  tank_column: { bg: ['#05070f', '#1e2a46'], camf(u) { const s = ease(u); return { e: [16 - s * 8, 5 + s * 2, 22 - s * 4], c: [0, 1.4, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sandG(o.night ? '#7d6e58' : '#d6b27a'); if (o.night) { starsT(t); moonT(-14, 26, -46); }
      for (let i = 0; i < 8; i++) { const z = -34 + i * 5 + q * 6; tank(-3 + (i % 2) * 5, z, 0, 0.9, '#6b6a45', 0, 0, t); if (o.night) for (const k of [-0.6, 0.6]) ball(-3 + (i % 2) * 5 + k, 0.8, z + 2.1, 0.18, 0.18, 0.1, '#fff4c0', { emis: 1, noShadow: 1 }); }
      dune(-14, -6, 8, 2.4, o.night ? '#6f6250' : '#cfa970'); dune(14, -12, 9, 2.8, o.night ? '#6f6250' : '#cfa970'); } },
  desert_location: { bg: ['#3e6aa8', '#f1d6a0'], camf(u) { const s = ease(u); return { e: [Math.sin(s * 0.8 - 0.4) * 22, 12 - s * 5, 26 - s * 6], c: [0, 3.4, -2] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sandG(); sunT(14, 12, -50, '#ffe0a0'); dune(-12, -8, 8, 3); dune(13, -6, 7, 2.6); dune(0, -20, 12, 3.5);
      const drop = clamp((q - 0.1) / 0.4), py = 8 - ease(drop) * 8;
      draw(G.cone, M(T(0, py + 0.9, 0), RX(Math.PI), S(0.9, 1.8, 0.9)), '#e53935', { emis: 0.5 }); ball(0, py + 2.1, 0, 1.2, 1.2, 1.2, '#e53935', { emis: 0.5 }); ball(0, py + 2.1, 0.5, 0.5, 0.5, 0.2, '#ffffff', { emis: 1 });
      popSign(u, 0.6, 0, 6.4, -1, 6.5, 1.7, [o.place || ''], '#b71c1c', '#ffffff', {}); if (o.near) popSign(u, 1.2, 0, 4.7, -1, 6.5, 1.2, [o.near], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  dune_post: { bg: ['#0b1124', '#33456a'], camf(u) { const s = ease(u); return { e: [9 - s * 3, 5.5, 16 - s * 2], c: [0, 2.6, 0] }; },
    fn(u, t, d, o) { sandG('#7d6e58'); starsT(t); dune(0, -2, 7, 2.2, '#8a7a60'); sandbag(0, 1.8, 8);
      person({ x: 0, y: 1.6, z: 0.4, s: 1.15, t, pose: 'idle', khaki: true }); for (let i = 0; i < 4; i++) para({ x: -4.5 + i * 3 + (i > 1 ? 1.5 : 0), y: 1.2, z: 0.8, ry: 0, s: 1, t: t + i, pose: 'hold', kit: 'olive', seed: i * 3 });
      if (o.name) popSign(u, 0.6, 0, 4.6, 2.5, 6, 1.3, o.name, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  desert_fight: { bg: ['#05070f', '#2a2034'], camf(u, t) { const s = ease(u), sh = Math.sin(t * 31) * 0.05; return { e: [-8 + s * 12 + sh, 4.5 + sh, 12], c: [0, 1.4, -8] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sandG('#6f6250'); starsT(t); wire(0, -4, 30); sandbag(0, 2, 12);
      jeepRCL(-3, 3, Math.PI, t, ((t * 0.8) % 1) < 0.15); for (let i = 0; i < 3; i++) para({ x: 1 + i * 2.2, z: 3, ry: Math.PI, s: 1, t: t + i, pose: 'hold', kit: 'olive', seed: i });
      for (let i = 0; i < 5; i++) { const x = -10 + i * 5, z = -10 - (i % 2) * 3; tank(x, z, 0, 0.9, '#6b6a45', 0, 0, t); if (i < 2 || q > 0.4 + i * 0.1) fire(x, 1.8, z, t + i, 1.3); }
      for (let i = 0; i < 4; i++) { const p = ((t * 2 + i * 0.25) % 1); tracer(-3 + i * 2, 1.5, 2, -10 + i * 5, 1.2, -10, p, 1.6); } } },
  air_strike: { bg: ['#ffb070', '#ffe3b5'], camf(u) { const s = ease(u); return { e: [16 - s * 8, 9, 22], c: [0, 2, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sandG(); sunT(-10, 4 + q * 4, -50, '#ffcf80');
      for (let i = 0; i < 2; i++) { const p = ((q * 1.4 + i * 0.5) % 1); jet(-34 + p * 68, 9 - i, -8 + i * 4, Math.PI / 2, 1, '#6f7b6a', -0.15); for (let k = 0; k < 2; k++) tracer(-34 + p * 68, 8.5 - i, -8 + i * 4, -34 + p * 68 + 6, 1, -6, ((t * 3 + k * 0.5) % 1), 1.6); }
      for (let i = 0; i < 7; i++) { const x = -14 + i * 4.6, z = -8 + (i % 2) * 4; tank(x, z, 0.3, 0.9, '#6b6a45', 0, 0, t); if (q > 0.15 + i * 0.1) fire(x, 1.6, z, t + i, 1.4); }
      if (o.count && q > 0.5) popSign(u, d * 0.5, 0, 5.2, 4, 6, 1.4, [o.count], '#b71c1c', '#ffffff', {}); } },
});

Object.assign(TPL, {
  snow_assault: { bg: ['#1a2440', '#9aaccc'], camf(u, t) { const s = ease(u), sh = Math.sin(t * 29) * 0.06; return { e: [10 - s * 12 + sh, 6 + sh, 18], c: [0, 2, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d); snowG(0, 0, 120, 120, '#dfe8f2'); ridge(1); sandbag(0, 2, 16);
      for (let i = 0; i < 6; i++) { const x = -7 + i * 2.8; para({ x, z: 3, ry: Math.PI, s: 1.1, t: t + i, pose: 'hold', kit: o.kit || 'olive', seed: i * 2.2 }); flash(x, 1.8, 1.6, t + i * 0.6, 0.8); }
      for (let i = 0; i < 24; i++) { const row = Math.floor(i / 8), x = -14 + (i % 8) * 4 + row * 1.5, z = -22 + row * 3 + q * 8; foe({ x, z, ry: 0, s: 0.95, t: t * 1.2 + i, pose: 'run', seed: i * 1.3 }); }
      for (let i = 0; i < 6; i++) { const p = ((t * 2.4 + i * 0.17) % 1); if (i % 2) tracer(-7 + i * 2.8, 1.8, 2, -10 + i * 4, 1.4, -18 + q * 8, p, 1.8); else tracer(-10 + i * 4, 1.4, -18 + q * 8, -7 + i * 2.8, 1.8, 2, p, 1.8); }
      for (let i = 0; i < 3; i++) if (((t * 0.6 + i * 0.33) % 1) < 0.25) { fire(-8 + i * 8, 0, -8 - i * 3, t + i, 1); } } },
  officer_rounds: { bg: ['#1a2440', '#9aaccc'], camf(u) { const s = ease(u); return { e: [10 - s * 8, 6, 17], c: [-s * 4, 1.6, -1] }; },
    fn(u, t, d, o) { const q = clamp(u / d); snowG(0, 0, 120, 120, '#dfe8f2'); ridge(2); sandbag(-6, 0, 6); sandbag(6, 0, 6);
      for (let i = 0; i < 4; i++) para({ x: -8 + i * (i > 1 ? 5.3 : 2.6), z: 1, ry: Math.PI, s: 1.05, t: t + i, pose: 'hold', kit: 'olive', seed: i * 4 });
      para({ x: 6 - q * 12, z: 2.6, ry: -Math.PI / 2, s: 1.15, t, pose: 'run', kit: 'olive', seed: 99 });
      for (let i = 0; i < 4; i++) { const p = ((t * 2 + i * 0.25) % 1); tracer(-12 + i * 8, 2.5, -20, -6 + i * 4, 1, 2, p, 1.6); }
      if (o.name) popSign(u, 0.5, -q * 4, 4.4, 3, 4.8, 1.1, o.name, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  medal_pvc: { bg: ['#10142a', '#b7835a'], camf(u) { const s = ease(u); return { e: [0, 6.5, 26 - s * 6], c: [0, 6, 0] }; },
    fn(u, t, d, o) { medalGround(o); medal(t); if (o.honour) popSign(u, o.honourAt || 1.0, 0, 2.7, 1.5, 8.5, 1.3, [o.honour], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
});

// ---------- glacier / high-altitude (Siachen, Operation Rajiv) ----------
const blizzard = (t, n = 70, a = 0.8) => { for (let i = 0; i < n; i++) { const p = ((t * 0.9 + i * 0.0137) % 1); ball(-14 + ((i * 7.3) % 28) + p * 6, 12 - p * 12, -8 + (i % 11) * 1.8, 0.1, 0.1, 0.1, '#ffffff', { noShadow: 1, emis: 1, alpha: a }); } };
Object.assign(TPL, {
  ice_peak: { bg: ['#4e6c98', '#c8d6ea'], camf(u) { const s = ease(u); return { e: [Math.sin(0.4 - s * 0.6) * 42, 16 + s * 6, Math.cos(0.4 - s * 0.6) * 42], c: [0, 19, -10] }; },
    fn(u, t, d, o) { snowG(0, 0, 160, 160, '#e8eff7'); mtn(0, -10, 26, 10, 2, 0.3); mtn(-20, -24, 22, 9, 1, 1.1); mtn(22, -22, 24, 9, 3, 0.6); ridge(1);
      bunker(0, 25.5, -10, 2.4, 1.2, 1.6); if (o.flag) flagAt(1.5, 31, -10, t, 4.4, 2.9); blizzard(t, 40, 0.6);
      if (o.sign) popSign(u, 0.8, 0, 12, 8, 10, 1.8, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  ice_wall: { bg: ['#3f5a85', '#b9c9df'], camf(u) { const s = ease(u); return { e: [6, 6 + s * 10, 22], c: [0, 6 + s * 10, -4] }; },
    fn(u, t, d, o) { const q = clamp(u / d); snowG(0, 0, 120, 120, '#e3ebf4'); cliff(30, 40, -4); rope(-2, -2.2, 0, 30); rope(2, -2.2, 0, 30);
      for (let i = 0; i < 3; i++) para({ x: -2 + (i % 2) * 4, y: 2 + i * 5 + q * 6, z: -1.8, ry: Math.PI, s: 1, t: t + i, pose: 'climb', kit: 'white', seed: i * 3 }); blizzard(t, 50, 0.7); } },
  blizzard_climb: { bg: ['#6f84a6', '#d8e2ee'], camf(u) { const s = ease(u); return { e: [8 - s * 4, 5 + s * 2, 14], c: [0, 2.5 + s * 1.5, -4] }; },
    fn(u, t, d, o) { const q = clamp(u / d); snowG(0, 0, 120, 120, '#eef3f8'); push(RX(-0.18)); box(0, -0.2, -10, 60, 0.4, 40, '#e8eff7'); pop(); ridge(1);
      for (let i = 0; i < 5; i++) para({ x: -4 + i * 2, y: 0.2 + q * 1.2 + i * 0.3, z: 2 - i * 1.6 - q * 3, ry: Math.PI + 0.3, s: 1, t: t * 0.8 + i, pose: 'walk', kit: 'white', seed: 30 + i });
      blizzard(t, 110, 0.9); if (o.name) popSign(u, 0.5, 3.5, 4.6, 3, 5.4, 1.2, o.name, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  bunker_blast: { bg: ['#4a5878', '#c9d4e4'], camf(u, t) { const s = ease(u), sh = Math.sin(t * 33) * (u > 0.45 ? 0.12 : 0.02); return { e: [7 - s * 3 + sh, 5 + sh, 14], c: [0, 1.6, -2] }; },
    fn(u, t, d, o) { const q = clamp(u / d); snowG(0, 0, 120, 120, '#e3ebf4'); ridge(2); bunker(0, 0, -4, 5, 2.6, 3.2);
      para({ x: -2 + q * 1.5, z: 2.5, ry: Math.PI - 0.4, s: 1.1, t, pose: q < 0.3 ? 'run' : 'hold', kit: 'white', seed: 7 });
      if (q > 0.2 && q < 0.45) { const p = (q - 0.2) / 0.25; ball(-2 + p * 2, 1.8 + Math.sin(p * 3.14) * 1.5, 1 - p * 3.4, 0.25, 0.25, 0.25, '#3b4a2a'); }
      if (q > 0.45) { fire(0, 1.5, -2.4, t, 1.5 + (q < 0.6 ? (0.6 - q) * 6 : 0)); flash(0, 1.6, -2.3, t, 2); }
      for (let i = 0; i < 2; i++) if (q > 0.6) para({ x: 1.5 + i * 1.8, z: 0.5, ry: Math.PI, s: 1.05, t: t + i, pose: 'hold', kit: 'white', seed: 40 + i }); blizzard(t, 50, 0.6); } },
});

// ---------- special forces training (Para SF, MARCOS, NSG) ----------
function chute(x, y, z, t, c = '#c9b98a') { push(M(T(x, y, z), RZ(Math.sin(t * 1.3 + x) * 0.08))); ball(0, 3.2, 0, 3.6, 1.4, 3.6, c); for (const k of [-1, 1]) for (const j of [-1, 1]) draw(G.box, M(T(k * 0.8, 1.7, j * 0.8), RZ(-k * 0.45), RX(j * 0.45), S(0.03, 2.6, 0.03)), '#444'); para({ y: -0.6, s: 0.9, t, pose: 'idle', kit: 'olive', seed: x }); pop(); }
const beretTex = () => makeTex('balidan', 512, 512, (x, W, H) => { x.fillStyle = '#7a1424'; x.beginPath(); x.arc(W / 2, H / 2, 240, 0, 7); x.fill(); x.fillStyle = '#d9d9d9'; x.beginPath(); x.moveTo(W / 2, 90); x.lineTo(W / 2 + 40, 300); x.lineTo(W / 2, 360); x.lineTo(W / 2 - 40, 300); x.closePath(); x.fill();
  x.strokeStyle = '#d9d9d9'; x.lineWidth = 18; for (const k of [-1, 1]) { x.beginPath(); x.moveTo(W / 2, 250); x.quadraticCurveTo(W / 2 + k * 160, 180, W / 2 + k * 200, 300); x.stroke(); } x.fillStyle = '#d4af37'; x.fillRect(W / 2 - 110, 380, 220, 40); });
Object.assign(TPL, {
  lineup: { bg: ['#6a8fc0', '#e8d3a8'], camf(u) { const s = ease(u); return { e: [-8 + s * 16, 4, 14], c: [0, 1.8, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#8a9a62'); for (let i = 0; i < 10; i++) tree(-30 + i * 6.5, -18, 1.4, t);
      for (let i = 0; i < 9; i++) para({ x: -10 + i * 2.5, z: 0, ry: 0, s: 1, t: t + i, pose: 'idle', kit: 'olive', seed: i * 2.9 });
      if (o.sign) popSign(u, 0.6, 0, 4.4, 2, 5.4, 1.2, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  training_run: { bg: ['#ff9a5a', '#ffe0b0'], camf(u) { const s = ease(u); return { e: [12 - s * 6, 3.5, 10], c: [-s * 6, 1.6, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG(o.beach ? '#e3cf9a' : '#a8925f'); if (o.beach) box(0, -0.1, -30, 160, 0.4, 50, '#2f6fa8'); sunT(-12, 4, -50, '#ffcf80'); box(0, 0.01, 0, 120, 0.04, 4, o.beach ? '#d8c28a' : '#8a7650');
      for (let i = 0; i < 7; i++) para({ x: 8 - i * 2.6 - q * 10, z: (i % 2) * 1.2 - 0.6, ry: -Math.PI / 2, s: 1, t: t * 1.1 + i, pose: 'run', kit: 'olive', seed: i * 3.7 });
      for (let i = 0; i < 12; i++) { const p = ((t * 0.5 + i / 12) % 1); ball(10 - p * 30, 0.3 + p * 0.8, (i % 3) - 1, 0.8 + p, 0.4 + p * 0.5, 0.8 + p, '#cbb488', { noShadow: 1, alpha: 0.5 * (1 - p) }); }
      if (o.sign) popSign(u, 0.6, -q * 6, 4.4, 2, 5.4, 1.2, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  para_jump: { bg: ['#4f86c8', '#cfe3f5'], camf(u) { const s = ease(u); return { e: [14, 12 - s * 4, 22], c: [0, 10 - s * 4, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#8fae62'); for (let i = 0; i < 4; i++) cloud(-12 + i * 9, 16 + (i % 2) * 2, -10, t);
      push(M(T(-20 + q * 40, 18, -6), RY(Math.PI / 2))); box(0, 0, 0, 2.2, 2.2, 12, '#6b7a5a'); box(0, 0, -0.5, 14, 0.3, 2.4, '#5d6b4e'); box(0, 1.6, -5.5, 0.3, 2.6, 1.8, '#5d6b4e'); pop();
      for (let i = 0; i < 5; i++) { const st = i * 0.12; if (q > st) chute(-14 + i * 6 + q * 2, 16 - (q - st) * 14, -4 + (i % 2) * 2, t + i); }
      if (o.sign) popSign(u, 0.8, 5, 6.5, 6, 6, 1.2, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  beret_badge: { bg: ['#2a1020', '#b7835a'], camf(u) { const s = ease(u); return { e: [0, 6.5, 24 - s * 5], c: [0, 6, 0] }; },
    fn(u, t, d, o) { flatG('#3c3a30'); push(M(T(0, 6, 0), RY(Math.sin(t * 0.8) * 0.35))); draw(G.quad, M(S(6.5, 6.5, 1)), '#ffffff', { tex: beretTex(), emis: 0.6, noShadow: 1 }); draw(G.quad, M(RY(Math.PI), S(6.5, 6.5, 1)), '#ffffff', { tex: beretTex(), emis: 0.6, noShadow: 1 }); pop();
      if (o.honour) popSign(u, o.honourAt || 0.8, 0, 2.4, 1.5, 8.5, 1.3, [o.honour], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  night_raid: { bg: ['#03050c', '#12203a'], camf(u, t) { const s = ease(u); return { e: [10 - s * 12, 5, 16], c: [-s * 3, 1.2, -4] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#2f3a2a'); starsT(t); for (let i = 0; i < 8; i++) tree(-24 + i * 6.5, -20 - (i % 2) * 3, 1.5, t);
      for (let i = 0; i < 3; i++) building(-6 + i * 6, -10, 3, 2.4, 3, '#4a4a40');
      for (let i = 0; i < 6; i++) para({ x: -8 + i * 3 + q * 3, z: 3 - q * 6, ry: Math.PI, s: 1, t: t + i, pose: 'walk', kit: 'olive', seed: 60 + i });
      for (let i = 0; i < 6; i++) ball(-8 + i * 3 + q * 3 + 0.12, 2.35, 3 - q * 6 - 0.3, 0.08, 0.08, 0.08, '#4cff6a', { emis: 1, noShadow: 1 });
      if (q > 0.6) for (let i = 0; i < 3; i++) fire(-6 + i * 6, 2.4, -10, t + i, 1.1); } },
});

// ---------- naval special forces ----------
// scuba diver swimming along local +z (black wetsuit, air tank, mask, kicking fins)
function diver(x, y, z, t, ry = 0) { const k = Math.sin(t * 6 + x);
  push(M(T(x, y + Math.sin(t * 1.5 + x) * 0.1, z), RY(ry)));
  box(0, 0, 0, 0.55, 0.35, 1.3, '#15171c'); draw(G.cyl, M(T(0, 0.3, -0.05), RX(Math.PI / 2), S(0.32, 0.9, 0.32)), '#d4d9de');
  ball(0, 0.05, 0.85, 0.42, 0.4, 0.42, '#15171c'); box(0, 0.08, 1.05, 0.34, 0.16, 0.06, '#7fd0ff', { emis: 0.4 });
  for (const sd of [-1, 1]) { push(M(T(sd * 0.32, 0, 0.45), RX(-0.3))); box(0, 0, 0.35, 0.14, 0.14, 0.7, '#15171c'); pop(); }
  for (const sd of [-1, 1]) { push(M(T(sd * 0.14, 0, -0.65), RX(sd * k * 0.35))); box(0, 0, -0.45, 0.16, 0.16, 0.9, '#15171c'); box(0, -0.02, -1.05, 0.32, 0.04, 0.45, '#ffb300'); pop(); }
  pop(); }
function bigShip(x, z, ry = 0, c = '#7d858f') { push(M(T(x, 0, z), RY(ry))); box(0, 1.4, 0, 5, 2.8, 22, c); box(0, 3.6, -5, 4, 1.8, 6, '#c9ced4'); box(0, 5, -5, 2.4, 1.2, 3, '#aab1b8'); cyl(0, 6.2, -6, 0.3, 2.4, '#555'); pop(); }
function hotel(x, z, t, burn = 0) { box(x, 7, z, 12, 14, 6, '#c9a27a'); for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const lit = ((r * 7 + c * 3) % 5) < 2; box(x - 4.8 + c * 2.4, 1.5 + r * 2.2, z + 3.02, 1.2, 1.1, 0.04, lit ? '#ffd27a' : '#2a2a34', { emis: lit ? 0.8 : 0, noShadow: 1 }); }
  draw(G.cone, M(T(x, 15.5, z), S(5, 3, 5)), '#a0522d'); if (burn) { fire(x - 3, 9, z + 3, t, 1.4 * burn); fire(x + 2, 12.5, z + 3, t + 1, 1.1 * burn); } }
Object.assign(TPL, {
  sea_lineup: { bg: ['#4f86c8', '#cfe3f5'], camf(u) { const s = ease(u); return { e: [-6 + s * 12, 4.5, 15], c: [0, 2, -2] }; },
    fn(u, t, d, o) { sea('#2c6aa3'); box(0, 0.3, 0, 30, 0.6, 6, '#8a8f96'); bigShip(0, -18, Math.PI / 2, '#7d858f');
      for (let i = 0; i < 7; i++) para({ x: -8 + i * 2.7, y: 0.6, z: 0.5, ry: 0, s: 1, t: t + i, pose: 'idle', kit: 'olive', seed: 80 + i * 1.3 });
      if (o.sign) popSign(u, 0.6, 0, 4.6, 3, 5.2, 1.2, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  underwater: { bg: ['#06304f', '#0d6a8a'], camf(u) { const s = ease(u); return { e: [8 - s * 10, 2, 10], c: [-s * 4, 1, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); box(0, -2, 0, 120, 0.4, 120, '#c8b98a'); for (let i = 0; i < 10; i++) cone(-20 + i * 4.5, -1.5, -8 - (i % 3) * 2, 0.4, 2 + (i % 3), '#2f8a5a');
      for (let i = 0; i < 4; i++) diver(6 - i * 3 - q * 8, 1.2 + (i % 2) * 0.9, -1 + (i % 2) * 1.5, t + i, -Math.PI / 2);
      for (let i = 0; i < 30; i++) { const p = ((t * 0.5 + i * 0.033) % 1); ball(-10 + ((i * 3.7) % 20), -1 + p * 8, -2 + (i % 5), 0.12, 0.12, 0.12, '#bfe8ff', { noShadow: 1, emis: 0.6, alpha: 0.7 * (1 - p) }); }
      if (o.sign) popSign(u, 0.6, -q * 4, 4.2, -3, 6, 1.3, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  ship_board: { bg: ['#4f86c8', '#e9d6b0'], camf(u) { const s = ease(u); return { e: [14 - s * 4, 7, 20 - s * 4], c: [0, 2.6, -2] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sea('#2c6aa3'); bigShip(0, -4, 0, '#6d6a62'); boat(7, 4, -0.6, 0.6, t);
      for (let i = 0; i < 3; i++) { const cl = clamp(q * 1.6 - i * 0.2); para({ x: 2.6, y: 0.2 + cl * 2.6, z: -2 + i * 2, ry: -Math.PI / 2, s: 0.95, t: t + i, pose: cl < 1 ? 'climb' : 'hold', kit: 'olive', seed: 90 + i }); }
      if (q > 0.6) for (let i = 0; i < 3; i++) foe({ x: -1 + i, y: 2.8, z: -4 + i, ry: Math.PI / 2, s: 0.9, t: 0, pose: 'cheer', seed: i }); } },
  hotel_night: { bg: ['#03050c', '#2a1a2a'], camf(u) { const s = ease(u); return { e: [14 - s * 6, 6 + s * 2, 30], c: [0, 6, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#2a2a30'); starsT(t); hotel(0, -8, t, 1); box(0, 0.02, 4, 60, 0.04, 6, '#3a3a40');
      for (let i = 0; i < 6; i++) para({ x: -7 + i * 2.6 + q * 2, z: 4 - q * 5, ry: Math.PI, s: 1, t: t + i, pose: 'walk', kit: 'olive', seed: 100 + i });
      for (let i = 0; i < 3; i++) sirenLight(-10 + i * 3, 1.2, 8, t + i); if (o.sign) popSign(u, 0.6, 0, 3.6, 6, 7, 1.4, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
});

Object.assign(TPL, {
  militia: { bg: ['#3a2a30', '#c98a5a'], camf(u) { const s = ease(u); return { e: [12 - s * 6, 6, 18 - s * 3], c: [0, 1.5, -3] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#8f8a5a'); for (let i = 0; i < 5; i++) hut(-10 + i * 5, -8 - (i % 2) * 3, '#d9b98a', i * 0.4);
      for (let i = 0; i < 3; i++) if (q > 0.2 + i * 0.2) fire(-10 + i * 10, 2.4, -8, t + i, 1.2);
      for (let i = 0; i < 10; i++) foe({ x: -9 + i * 2, z: -2 + (i % 3), ry: Math.PI * 0.1 * (i % 3), s: 0.95, t: t + i, pose: i % 2 ? 'hold' : 'run', seed: 120 + i });
      if (o.sign) popSign(u, 0.6, 4, 4.6, 3, 6.5, 1.4, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
});
