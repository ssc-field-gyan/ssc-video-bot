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
        para({ x, z: -2 + ease(step) * 3, ry: 0, s: 1.3, t: t * 1.1 + i, pose: step > 0 && step < 1 ? 'walk' : o.plaster ? 'idle' : 'hold', kit: o.kit || 'white', seed: i * 3.1 }); if (o.plaster && i === 0) plasterArm(x, -2 + ease(step) * 3, 0, 1.3, 0);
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
      flagAt(-6, 11.6, -4, t, 3, 2); popSign(u, 0.6, 0.4, 8.1, 0, 8, 1.7, [o.cta || 'अगली कहानी?'], '#b71c1c', '#ffffff', {}); } },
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
      for (let i = 0; i < 3; i++) { const p = clamp((q * 1.2 + 0.2 - i * 0.16)); jet(-22 + p * 44, 7 - i * 0.6, -6 + i * 3, Math.PI / 2, 0.9, '#7c8692', -0.1); }
      for (let i = 0; i < 4; i++) { const hit = 0.15 + i * 0.12; if (q > hit) fire(-3 + i * 3, 0, -10 + i * 4, t + i, 1.1 + (i % 2) * 0.4); }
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
      for (let i = 0; i < 3; i++) tank(-8 + i * 7 - q * 6, -4 + (i % 2) * 3, -Math.PI / 2, 0.9, o.foe ? '#5f6b78' : '#5d6b3a', 0, ((t * 0.7 + i * 0.3) % 1) < 0.1 ? 1 : 0, t);
      // o.foe: ENEMY tank attack (blue-grey tanks + foe infantry, galti #14); default = our olive tanks
      for (let i = 0; i < 6; i++) { const P = { x: -6 + i * 2.6 - q * 6, z: 3 + (i % 2), ry: -Math.PI / 2, s: 1, t: t + i, pose: 'run', seed: i * 2.3 }; if (o.foe) foe(P); else para({ ...P, kit: 'olive' }); }
      if (o.label) popSign(u, 0.6, -ease(q) * 4, 5.2, -4, 6, 1.3, [o.label], '#b71c1c', '#ffffff', {});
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
      if (!o.noGuard) for (let i = 0; i < 5; i++) para({ x: -20 + i * 10 + ((t * 0.9) % 3), z: 1.6, ry: Math.PI / 2, s: 1, t: t + i, pose: 'walk', kit: 'olive', seed: 40 + i });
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
// upright wheel: axle along X, rolls with `spin` (rad); dark tyre + light hub + spokes so the rolling is visible (galti #21)
function wheel(x, y, z, r, w, spin) { push(M(T(x, y, z), RX(spin), RZ(Math.PI / 2))); const dsk = (rad, h, c) => draw(G.cyl, M(T(0, 0, 0), S(rad * 2, h, rad * 2)), c); dsk(r, w, '#1b1b1b'); dsk(r * 0.6, w + 0.04, '#b9bec4'); pop();
  push(M(T(x, y, z), RX(spin))); for (let i = 0; i < 2; i++) { push(RX(i * Math.PI / 2)); box(0, 0, 0, w + 0.07, r * 1.05, 0.09, '#4a4f55'); pop(); } pop(); }
function car(x, z, ry = 0, c = '#f2f2ee') { const spin = Math.cos(ry) * z / 0.42; push(M(T(x, 0, z), RY(ry))); box(0, 0.6, 0, 1.8, 0.7, 4.2, c); box(0, 1.2, -0.2, 1.6, 0.6, 2.2, c); box(0, 1.2, 0.95, 1.5, 0.5, 0.05, '#7fa7c4', { noShadow: 1 }); for (const k of [-1, 1]) for (const j of [-1.3, 1.3]) wheel(k * 0.92, 0.42, j, 0.42, 0.26, spin); box(0.5, 1.0, 2.11, 0.5, 0.25, 0.02, '#e53935', { noShadow: 1 }); pop(); }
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
  car_gate: { bg: ['#7aa3d0', '#f0d9b0'], camf(u) { const s = ease(u); return { e: [6 - s * 2, 4, 19 - s * 3], c: [0, 1.6, 3 - s * 4] }; },
    fn(u, t, d, o) { const q = clamp(u / d); lawnG(); box(0, 0.02, 0, 7, 0.04, 60, '#4a4a4f'); gate(0, -6); roundHall(0, -26, 9, 4, t);
      car(0, 12 - ease(q) * 16, Math.PI, '#f2f2ee'); for (const k of [-1, 1]) person({ x: k * 5, z: -5, s: 1, t: t + k, pose: 'idle', khaki: true });
      if (o.label && q > 0.45) popSign(u, d * 0.45, 0, 3.6, -3, 3.8, 1.0, [o.label], '#b71c1c', '#ffffff', {}); } },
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
  tribute: { bg: ['#141a33', '#6b4a6a'], camf(u) { const s = ease(u); return { e: [-2.2 + s * 4.4, 5.6 + s * 1.2, 18.5 - s * 4], c: [0, 2.2, -2] }; }, // QA 2026-12-11: stronger orbit, no 9 s static shot
    fn(u, t, d, o) { if (o.snow) snowG(0, 0, 120, 120, '#dfe8f2'); else lawnG('#3b4a33'); starsT(t); const n = o.n || 9; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (n > 5 ? 1.3 : 1.8); helmetGrave(x, -2); diya(x, -1.2, t); diya(x + 0.4, -1.1, t + 1); }
      flagAt(o.flagX ?? 1.6, 6.3, -5, t, 2.4, 1.6); if (o.count) popSign(u, 0.6, 0.4, 3.2, -2, 5.5, 1.3, [o.count], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  medal_wheel: { bg: ['#10142a', '#b7835a'], camf(u) { const s = ease(u); return { e: [0, 6.5, 26 - s * 6], c: [0, 6, 0] }; },
    fn(u, t, d, o) { lawnG('#556b45'); wheelMedal(t); if (o.honour) popSign(u, o.honourAt || 2.5, 0, 2.7, 1.5, 8, 1.3, [o.honour], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  cta_plains: { bg: ['#2b3660', '#f2b48a'], camf(u) { const s = ease(u); return { e: [-3 + s * 6, 6.5, 26], c: [0, 6.5, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); lawnG('#8aa45e'); sunT(6, 6, -46, '#ffd0a0'); for (let i = 0; i < 9; i++) tree(-26 + i * 6.5, -16, 1.5, t);
      for (let i = 0; i < 5; i++) para({ x: -5 + i * 2.5, z: 3 + (i % 2), ry: 0, s: 1.35, t: t + i, pose: q < 0.15 + i * 0.04 ? 'hold' : 'salute', kit: o.kit || 'olive', seed: i * 1.9 });
      flagAt(-6, 11.6, -4, t, 3, 2); popSign(u, 0.6, 0.4, 8.1, 0, 8, 1.7, [o.cta || 'अगली कहानी?'], '#b71c1c', '#ffffff', {}); } },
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
      if (o.name) popSign(u, 0.6, 0, 5.4, 0.5, 6, 1.3, o.name, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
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
      para({ x: -2 + q * 1.5, z: 2.5, ry: Math.PI - 0.4, s: 1.1, t, pose: q < 0.3 ? 'run' : 'hold', kit: o.kit || 'white', seed: 7 });
      if (q > 0.2 && q < 0.45) { const p = (q - 0.2) / 0.25; ball(-2 + p * 2, 1.8 + Math.sin(p * 3.14) * 1.5, 1 - p * 3.4, 0.25, 0.25, 0.25, '#3b4a2a'); }
      if (q > 0.45) { fire(0, 1.5, -2.4, t, 1.5 + (q < 0.6 ? (0.6 - q) * 6 : 0)); flash(0, 1.6, -2.3, t, 2); }
      for (let i = 0; i < 2; i++) if (q > 0.6) para({ x: 1.5 + i * 1.8, z: 0.5, ry: Math.PI, s: 1.05, t: t + i, pose: 'hold', kit: o.kit || 'white', seed: 40 + i }); blizzard(t, 50, 0.6); } },
});

// ---------- special forces training (Para SF, MARCOS, NSG) ----------
function chute(x, y, z, t, c = '#c9b98a') { push(M(T(x, y, z), RZ(Math.sin(t * 1.3 + x) * 0.08))); ball(0, 3.2, 0, 3.6, 1.4, 3.6, c); for (const k of [-1, 1]) for (const j of [-1, 1]) draw(G.box, M(T(k * 0.8, 1.7, j * 0.8), RZ(-k * 0.45), RX(j * 0.45), S(0.03, 2.6, 0.03)), '#444'); para({ y: -0.6, s: 0.9, t, pose: 'idle', kit: 'olive', seed: x }); pop(); }
const beretTex = () => makeTex('balidan', 512, 512, (x, W, H) => { x.fillStyle = '#7a1424'; x.beginPath(); x.arc(W / 2, H / 2, 240, 0, 7); x.fill(); x.fillStyle = '#d9d9d9'; x.beginPath(); x.moveTo(W / 2, 90); x.lineTo(W / 2 + 40, 300); x.lineTo(W / 2, 360); x.lineTo(W / 2 - 40, 300); x.closePath(); x.fill();
  x.strokeStyle = '#d9d9d9'; x.lineWidth = 18; for (const k of [-1, 1]) { x.beginPath(); x.moveTo(W / 2, 250); x.quadraticCurveTo(W / 2 + k * 160, 180, W / 2 + k * 200, 300); x.stroke(); } x.fillStyle = '#d4af37'; x.fillRect(W / 2 - 110, 380, 220, 40); });
Object.assign(TPL, {
  lineup: { bg: ['#6a8fc0', '#e8d3a8'], camf(u) { const s = ease(u); return { e: [-8 + s * 16, 4, 14], c: [0, 1.8, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#8a9a62'); for (let i = 0; i < 10; i++) tree(-30 + i * 6.5, -18, 1.4, t);
      for (let i = 0; i < 9; i++) (o.foe ? foe : para)({ x: -10 + i * 2.5, z: 0, ry: 0, s: 1, t: t + i, pose: 'idle', kit: o.kit || 'olive', seed: i * 2.9 });
      if (o.sign) popSign(u, 0.6, 0, 4.4, 2, 5.4, 1.2, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  training_run: { bg: ['#ff9a5a', '#ffe0b0'], camf(u) { const s = ease(u); return { e: [12 - s * 6, 3.5, 10], c: [-s * 6, 1.6, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG(o.beach ? '#e3cf9a' : '#a8925f'); if (o.beach) box(0, -0.1, -30, 160, 0.4, 50, '#2f6fa8'); sunT(-12, 4, -50, '#ffcf80'); box(0, 0.01, 0, 120, 0.04, 4, o.beach ? '#d8c28a' : '#8a7650');
      for (let i = 0; i < 7; i++) { const R = { x: 8 - i * 2.6 - q * 10, z: (i % 2) * 1.2 - 0.6, ry: -Math.PI / 2, s: 1, t: t * 1.1 + i, pose: 'run' }; if (o.civil) person({ ...R, shirt: ['#2e7dd1', '#c62828', '#2e7d32', '#f9a825', '#6a1b9a', '#f4f4ee', '#00838f'][i], pant: '#263238' }); else para({ ...R, kit: o.kit || 'olive', seed: i * 3.7 }); } // o.civil: candidates in sports kit (recruitment PFT)
      for (let i = 0; i < 12; i++) { const p = ((t * 0.5 + i / 12) % 1); ball(10 - p * 30, 0.3 + p * 0.8, (i % 3) - 1, 0.8 + p, 0.4 + p * 0.5, 0.8 + p, '#cbb488', { noShadow: 1, alpha: 0.5 * (1 - p) }); }
      if (o.sign) popSign(u, 0.6, -q * 6, 4.4, 2, 5.4, 1.2, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  para_jump: { bg: ['#4f86c8', '#cfe3f5'], camf(u) { const s = ease(u); return { e: [14, 12 - s * 4, 22], c: [0, 10 - s * 4, 0] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#8fae62'); for (let i = 0; i < 4; i++) cloud(-12 + i * 9, 16 + (i % 2) * 2, -10, t);
      push(M(T(-20 + q * 40, 18, -6), RY(Math.PI / 2))); box(0, 0, 0, 2.2, 2.2, 12, '#6b7a5a'); box(0, 0, -0.5, 14, 0.3, 2.4, '#5d6b4e'); box(0, 1.6, -5.5, 0.3, 2.6, 1.8, '#5d6b4e'); pop();
      for (let i = 0; i < 5; i++) { const st = i * 0.12; if (q > st - 0.4) chute(-5 + i * 2.6 + q * 2, 15 - (q - st + 0.3) * 10, -4 + (i % 2) * 2, t + i); }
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
      for (let i = 0; i < 6; i++) para({ x: -7 + i * 2.6 + q * 2, z: 4 - q * 5, ry: Math.PI, s: 1, t: t + i, pose: 'walk', kit: o.kit || 'olive', seed: 100 + i });
      for (let i = 0; i < 3; i++) sirenLight(-10 + i * 3, 1.2, 8, t + i); if (o.sign) popSign(u, 0.6, 0, 3.6, 6, 7, 1.4, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
});

Object.assign(TPL, {
  militia: { bg: ['#3a2a30', '#c98a5a'], camf(u) { const s = ease(u); return { e: [12 - s * 6, 6, 18 - s * 3], c: [0, 1.5, -3] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#8f8a5a'); for (let i = 0; i < 5; i++) hut(-10 + i * 5, -8 - (i % 2) * 3, '#d9b98a', i * 0.4);
      for (let i = 0; i < 3; i++) if (q > 0.2 + i * 0.2) fire(-10 + i * 10, 2.4, -8, t + i, 1.2);
      for (let i = 0; i < 10; i++) foe({ x: -9 + i * 2, z: -2 + (i % 3), ry: Math.PI * 0.1 * (i % 3), s: 0.95, t: t + i, pose: i % 2 ? 'hold' : 'run', seed: 120 + i });
      if (o.sign) popSign(u, 0.6, 4, 4.6, 3, 6.5, 1.4, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
});

// ---------- 2026-12-10: air combat, armour duel, post defence, missiles, NSG ----------
// fighter facing local +z; bank (rz), pitch (rx, + = nose down); kind 'small' | 'delta'
function fighter(x, y, z, ry = 0, s = 1, c = '#8a96a3', rz = 0, rx = 0, o = {}) {
  push(M(T(x, y, z), RY(ry), RX(rx), RZ(rz), S(s, s, s)));
  push(RX(Math.PI / 2)); cyl(0, 0, 0, 0.42, 3.6, c); draw(G.cone, M(T(0, 2.5, 0), S(0.84, 1.5, 0.84)), o.nose || c); pop();
  ball(0, 0.36, 1.0, 0.5, 0.45, 1.3, '#7fb4dc', { emis: 0.35 });
  if (o.delta) { for (let i = 0; i < 6; i++) box(0, -0.05, 0.9 - i * 0.5, 0.9 + i * 0.62, 0.1, 0.52, c); }
  else { for (const k of [-1, 1]) { push(M(T(k * 1.15, -0.05, -0.2), RY(k * 0.5))); box(0, 0, 0, 2.1, 0.1, 1.0, c); pop(); push(M(T(k * 0.6, 0.1, -1.7), RY(k * 0.5))); box(0, 0, 0, 1.0, 0.08, 0.5, c); pop(); } }
  push(M(T(0, 0.75, -1.45), RX(-0.35))); box(0, 0, 0, 0.1, 1.1, 0.8, c); pop();
  ball(0, 0, -1.9, 0.5, 0.5, 0.8, '#ffb347', { emis: 1, noShadow: 1 });
  if (o.ind) { for (const k of [-1, 1]) { draw(G.cyl, M(T(k * 1.4, 0.03, -0.5), S(0.5, 0.06, 0.5)), '#ff9933'); draw(G.cyl, M(T(k * 1.4, 0.05, -0.5), S(0.34, 0.06, 0.34)), '#ffffff'); draw(G.cyl, M(T(k * 1.4, 0.07, -0.5), S(0.18, 0.06, 0.18)), '#138808'); } }
  pop();
}
// four-engine transport, nose +z
function bigPlane(x, y, z, ry = 0, s = 1, rx = 0, c = '#8d969c') {
  push(M(T(x, y, z), RY(ry), RX(rx), S(s, s, s)));
  push(RX(Math.PI / 2)); cyl(0, 0, 0, 1.0, 9, c); pop(); ball(0, 0, 4.5, 2, 2, 2.6, c); ball(0, 0.35, 5.2, 1.0, 0.5, 0.8, '#33475a'); push(M(T(0, 0.2, -5.2), RX(-Math.PI / 2 - 0.1))); draw(G.cone, M(S(2, 2.6, 2)), c); pop();
  for (const k of [-1, 1]) { push(M(T(k * 3.6, 0.7, 0), RY(k * 0.28))); box(0, 0, 0, 6.4, 0.22, 1.7, c); pop(); for (const e of [2, 3.8]) { push(M(T(k * e, 0.25, 0.7 - e * 0.28), RX(Math.PI / 2))); cyl(0, 0, 0, 0.36, 1.6, '#5d666c'); pop(); } box(k * 1.4, 2.6, -5.4, 2.6, 0.15, 1.1, c); }
  box(0, 1.6, -5.2, 0.2, 2.2, 1.5, c); pop();
}
const scrollMtn = (t, y = -14, sp = 18) => { push(T(0, y, 0)); box(0, -0.4, -30, 220, 0.4, 260, '#dfe8f1'); for (let i = 0; i < 10; i++) { const z = -110 + ((i * 13 + t * sp) % 130), x = (i % 2 ? 1 : -1) * (9 + (i * 5) % 11); mtn(x, z, 11 + (i % 3) * 3, 7, i, i); } pop(); };
const jetTrail = (x, y, z, t, dz = 1, c = '#2c2c32', n = 8) => { for (let i = 0; i < n; i++) { const p = (i + (t * 4) % 1) / n; ball(x + Math.sin(i * 3 + t) * 0.2, y + p * 0.8, z + dz * p * 9, 0.7 + p * 1.6, 0.7 + p * 1.6, 0.9 + p * 1.6, i < 2 ? '#ff8a2a' : c, { noShadow: 1, emis: i < 2 ? 1 : 0.1, alpha: 0.75 * (1 - p) }); } };
const cloudsBy = (t, y = 1, sp = 22) => { for (let i = 0; i < 7; i++) { const z = -60 + ((i * 11 + t * sp) % 75), x = (i % 2 ? 1 : -1) * (5 + (i * 3) % 7); ball(x, y - 3 + (i % 3) * 2.4, z, 5, 1.3, 2.4, '#ffffff', { noShadow: 1, emis: 0.6, alpha: 0.55 }); } };
const shipGrey = (x, z, ry, s, t, c = '#8b949d') => { push(M(T(x, Math.sin(t * 1.4 + x) * 0.1, z), RY(ry), S(s, s, s))); box(0, 0.7, 0, 2.6, 1.6, 12, c); draw(G.cone, M(T(0, 0.8, 7.2), RX(Math.PI / 2), S(2.6, 2.6, 1.5)), c); box(0, 2.1, -0.5, 1.9, 1.5, 4, '#b4bcc4'); box(0, 3.3, 0.3, 1.5, 0.9, 1.6, '#a2abb3'); cyl(0, 5, -0.6, 0.09, 3, '#59626b'); cyl(0, 3.4, -2, 0.5, 1.6, '#6b747c'); for (const gz of [3.6, -4]) { ball(0, 1.8, gz, 1.2, 0.9, 1.2, '#7b848d'); push(M(T(0, 1.95, gz), RX(gz > 0 ? 1.45 : -1.45))); cyl(0, 0.9, 0, 0.09, 1.6, '#4a525a'); pop(); } pop(); };
const palm = (x, y, z, t) => { push(M(T(x, y, z), RZ(Math.sin(t + x) * 0.04 + 0.08))); cyl(0, 1.6, 0, 0.13, 3.2, '#7a5a3a'); for (let i = 0; i < 6; i++) { push(M(T(0, 3.2, 0), RY(i * 1.047), RX(0.45))); box(0, 0, 0.8, 0.4, 0.05, 1.6, '#3c8a48'); pop(); } pop(); };
function missile(x, y, z, t, s = 1, dir = 'z', flame = 1) { push(M(T(x, y, z), dir === 'up' ? I() : dir === 'x' ? RZ(-Math.PI / 2) : RX(-Math.PI / 2), S(s, s, s))); cyl(0, 0, 0, 0.32, 4.6, '#e9ecef'); draw(G.cone, M(T(0, 2.9, 0), S(0.64, 1.3, 0.64)), '#c62828'); cyl(0, 1.1, 0, 0.33, 0.3, '#2b2f36'); for (let i = 0; i < 4; i++) { push(RY(i * 1.571 + 0.785)); box(0.55, -1.4, 0, 0.7, 0.9, 0.06, '#8c959d'); pop(); }
  if (flame) for (let i = 0; i < 6; i++) { const p = ((t * 3 + i / 6) % 1); ball(0, -2.5 - p * 2.4, 0, 0.7 * (1 - p) + 0.1, 0.9, 0.7 * (1 - p) + 0.1, p < 0.45 ? '#fff0b0' : '#ff8a2a', { emis: 1, noShadow: 1, alpha: 1 - p }); } pop(); }
const launcher = (x, z, ry = 0, up = 1) => { push(M(T(x, 0, z), RY(ry))); box(0, 0.9, 0, 2, 0.6, 7, '#5f6b42'); box(0, 1.7, 3, 2, 1.4, 1.5, '#69764a'); box(0, 1.95, 3.78, 1.7, 0.6, 0.05, '#9cc4dd'); for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { push(M(T(k * 1, 0.5, -2.6 + i * 1.75), RZ(Math.PI / 2))); cyl(0, 0, 0, 0.5, 0.4, '#1b1b1b'); pop(); }
  push(M(T(0, 1.4, -2.8), RX(-Math.PI / 2 * (1 - up)))); for (const k of [-0.55, 0.55]) cyl(k, 2.6, 0, 0.45, 5.2, '#6e7a50'); pop(); pop(); };
const plasterArm = (x, z, y, s, ry) => { push(M(T(x, y, z), RY(ry), S(s, s, s))); push(M(T(-0.42, 1.72, 0.18), RX(-1.2))); cyl(0, 0, 0, 0.12, 0.6, '#f6f3ea'); pop(); push(M(T(-0.2, 1.52, 0.42), RZ(1.4))); cyl(0, 0, 0, 0.14, 0.5, '#f6f3ea'); pop(); pop(); };
Object.assign(TPL, {
  dogfight: { bg: ['#4f86c8', '#dbe9f6'], camf(u, t, o) { const s = ease(u); return o.mode === 'face' ? { e: [2 - s * 3, 2.5, 13], c: [0, 1.2, -8] } : o.mode === 'down' ? { e: [4 - s * 2, 3 - s * 3, 13], c: [0, 0.5 - s * 4, -8] } : { e: [5 - s * 8, 3.2 + s, 14], c: [0, 0.8, -8] }; },
    fn(u, t, d, o) { const q = clamp(u / d), n = o.n ?? 2, E = '#a89a78', Hc = '#6f8296'; scrollMtn(t); cloudsBy(t);
      const sw = Math.sin(t * 1.3), hx = sw * 1.2, hy = Math.sin(t * 1.7) * 0.5;
      if (o.mode === 'face') { fighter(hx * 0.5, hy - 0.8, 3 - q * 2, Math.PI, 0.85, Hc, sw * 0.3, 0, { ind: 1 }); for (let i = 0; i < n; i++) fighter(-2.6 + (i % 3) * 2.6, 1 + Math.floor(i / 3) * 2.4 + Math.sin(t * 2 + i) * 0.2, -22 + q * 9 - (i % 3) * 1.5, 0, 0.85, E, Math.sin(t + i) * 0.2); }
      else if (o.mode === 'chase') { fighter(hx, hy, 2, Math.PI, 0.9, Hc, -sw * 0.5, 0, { ind: 1 }); for (let i = 0; i < n; i++) { const ex = (i ? 2.2 : -1.8) + Math.sin(t * 1.5 + i * 2) * 0.8, ey = 1.2 + i * 1.3, ez = -10 - i * 4; fighter(ex, ey - (i === 0 ? Math.max(0, q - 0.6) * 8 : 0), ez, Math.PI, 0.9, E, Math.sin(t * 1.5 + i) * 0.7); if (q > 0.35 + i * 0.25) jetTrail(ex, ey - (i === 0 ? Math.max(0, q - 0.6) * 8 : 0), ez + 2, t, 1); }
        flash(hx - 0.4, hy, -0.2, t, 0.8); for (let i = 0; i < 5; i++) tracer(hx + (i % 2 ? 0.4 : -0.4), hy, -0.6, i % 2 ? 2.2 : -1.8, 1.4, -11, (t * 2.4 + i * 0.2) % 1, 1.6); }
      else if (o.mode === 'chased') { const bx = sw * 1.8; fighter(bx, hy - 0.4, -6, Math.PI, 0.85, Hc, -Math.cos(t * 1.3) * 0.9, 0, { ind: 1 }); for (let i = 0; i < n; i++) { const ex = -2.7 + i * 1.8, ey = 1.4 + (i % 2) * 1.6 + Math.sin(t + i) * 0.2, ez = 1.5 - (i % 2) * 3; fighter(ex, ey, ez, Math.PI, 0.62, E, Math.sin(t * 1.4 + i) * 0.4); tracer(ex, ey - 0.1, ez - 1.5, bx, hy - 0.3, -6.5, (t * 2.2 + i * 0.27) % 1, 1.4); } }
      else if (o.mode === 'down') { const dy = -ease(q) * 8, dz = -3 - q * 8; fighter(Math.sin(t * 2) * 0.6, 1.5 + dy, dz, Math.PI, 0.95, Hc, t * 1.1, 0.35 * q, { ind: 1 }); jetTrail(0, 1.8 + dy, dz + 2, t, 1, '#26262b', 12); for (let i = 0; i < n; i++) fighter(-1.8 + i * 3.6, 4 + i, -14 - q * 10, Math.PI, 0.7, E, 0.3); }
      else { for (let i = 0; i < n; i++) { const k = i - (n - 1) / 2; fighter(k * 2.3, Math.sin(t * 1.2 + i) * 0.25 + 0.4, Math.abs(k) * 2.6 - 2, Math.PI, 0.85, i % 2 ? '#7f8d9b' : Hc, Math.sin(t * 0.9) * 0.2, 0, { ind: 1, delta: o.delta }); } } } },
  pilot_jet: { bg: ['#6f9ccf', '#efe0c0'], camf(u) { const s = ease(u); return { e: [5 - s * 4, 3.4, 13 - s * 2], c: [0, 2.2, -1] }; },
    fn(u, t, d, o) { box(0, -0.2, 0, 120, 0.4, 120, '#8e9688'); ridge(1); box(0, 0.02, -2, 30, 0.04, 9, '#6a6d70'); fighter(o.crew === false ? 0 : 1.4, 1.5, -2.5, 0.5, 1.15, '#8494a2', 0, 0, { ind: 1, delta: o.delta }); for (const k of [-0.6, 0.6]) cyl((o.crew === false ? 0 : 1.4) + k, 0.6, -2.8, 0.07, 1.2, '#444');
      if (o.crew !== false) { push(M(T(-0.8, 0, 1.2), RY(0.15))); person({ s: 1.2, t, pose: u > 1 && u < 3 ? 'salute' : 'idle', shirt: '#5f6b45', pant: '#5f6b45', turban: '#23306e' }); pop(); }
      if (o.name) popSign(u, 0.5, 0, 4.7, 0, 5.8, 1.2, o.name, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  runway_scramble: { bg: ['#8fa9c6', '#efd9b4'], camf(u, t) { const s = ease(u), sh = Math.sin(t * 33) * 0.07; return { e: [4 - s * 2 + sh, 2.6 + s * 1.5 + sh, 15 - s * 6], c: [0, 1.6 + s * 3, -10] }; },
    fn(u, t, d, o) { const q = clamp(u / d); box(0, -0.2, 0, 160, 0.4, 200, '#b9bfae'); ridge(1); box(0, 0.02, -20, 7, 0.05, 90, '#45474c'); for (let i = 0; i < 14; i++) box(0, 0.06, 12 - i * 5, 0.3, 0.02, 2, '#eeeeee', { noShadow: 1 });
      const z = 6 - ease(q) * 30, y = 1.1 + Math.max(0, q - 0.45) * 11; fighter(0, y, z, Math.PI, 1, '#6f8296', 0, -Math.max(0, q - 0.45) * 0.5, { ind: 1 });
      for (let i = 0; i < 5; i++) { const ph = (t * 0.55 + i * 0.2) % 1; const x = (i % 2 ? 1 : -1) * (4.4 + (i % 3)); fire(x, 0, -4 - i * 6, t + i, 0.8 + ph); for (let k = 0; k < 4; k++) ball(x + Math.sin(k * 2) * ph * 2, ph * 4 + k * 0.3, -4 - i * 6, 0.4, 0.4, 0.4, '#6a5a48', { noShadow: 1, alpha: 1 - ph }); }
      for (let i = 0; i < 2; i++) { const p = (q * 1.5 + i * 0.4) % 1; fighter(-9 + p * 18, 9 + i * 1.4, -26, Math.PI / 2, 0.9, '#a89a78', -0.2); } } },
  tank_duel: { bg: ['#6f86a0', '#e0c08a'], camf(u, t, o) { const s = ease(u), sh = Math.sin(t * 31) * 0.05; return o.close ? { e: [4 - s * 3 + sh, 3.9, 14], c: [0, 1.2, -4] } : { e: [3 - s * 6 + sh, 5 + sh, 16 - s * 2], c: [0, 1.4, -7] }; },
    fn(u, t, d, o) { const q = clamp(u / d), n = o.n || 3; flatG('#8d8a52'); for (let i = 0; i < 9; i++) tree(-18 + i * 4.5, -30 - (i % 3) * 3, 1.3, t); for (let i = 0; i < 12; i++) ball(-8 + (i * 5.3) % 16, 0, -14 + (i * 3.7) % 18, 0.7, 0.4, 0.7, '#7a7a44');
      const rc = ((t * 0.8) % 1), fr = rc < 0.12 ? 1 : 0; tank(-0.6, 4, Math.PI - 0.05, 1.15, '#5d6b3a', 0.03, fr, t); if (fr) flash(-0.5, 1.5, 0.2, t, 2.2); if (rc < 0.35) tracer(-0.5, 1.5, 0.2, (n - 1) * -1.0, 1.3, o.close ? -6 : -13, rc / 0.35, 2.2);
      if (o.heroFire) { fire(0.5, 1.7, 5.0, t, 0.75); fire(-1.2, 1.4, 5.6, t + 0.6, 0.5); }
      for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 3.6, z = (o.close ? -6 : -13) - (i % 2) * 4 + (o.kills ? 0 : q * 2); tank(x, z, 0.1 * (i - 1), 1, '#a08a55', 0, ((t * 0.7 + i * 0.37) % 1) < 0.1 ? 1 : 0, t); const dead = o.kills && q > 0.2 + i * 0.18; if (dead) fire(x, 1.6, z, t + i, 1.4); else if (((t * 0.7 + i * 0.37) % 1) < 0.1) flash(x, 1.3, z + 3.4, t, 1.8); }
      for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i * 0.33) % 1; for (let k = 0; k < 5; k++) ball(-5 + i * 5 + Math.sin(k * 3) * ph * 1.6, ph * 2.6 + k * 0.2, -4 + i * 2, 0.5, 0.5, 0.5, '#8a7650', { noShadow: 1, alpha: 0.8 * (1 - ph) }); } } },
  tank_hero: { bg: ['#6f9ccf', '#e8d3a8'], camf(u) { const s = ease(u); return { e: [6 - s * 5, 4, 15 - s * 3], c: [0, 2.2, 0] }; },
    fn(u, t, d, o) { flatG('#8d9a5a'); for (let i = 0; i < 9; i++) tree(-18 + i * 4.5, -18 - (i % 3) * 3, 1.3, t); tank(1.2, -2.5, 0.35, 1.5, '#5d6b3a', 0, 0, t); push(T(-1.1, 0, 2)); person({ s: 1.2, t, pose: 'idle', shirt: '#66713f', pant: '#4f5831', skin: '#b9825a' }); push(S(1.2, 1.2, 1.2)); ball(0, 2.46, -0.02, 0.66, 0.34, 0.64, '#1b1b1f'); pop(); pop();
      if (o.name) popSign(u, 0.5, 0, 4.9, 0, 5.6, 1.4, o.name, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  two_men: { bg: ['#4a5a7a', '#e8c69a'], camf(u) { const s = ease(u); return { e: [3 - s * 4, 3.4, 12 - s * 2], c: [0, 2, 0] }; },
    fn(u, t, d, o) { flatG('#86956a'); for (let i = 0; i < 8; i++) tree(-16 + i * 4.5, -14, 1.4, t); building(0, -10, 7, 4, 3, '#d4c3a0'); box(0, 0.9, 0, 1.2, 0.1, 0.9, '#6b4a2b'); cyl(0, 0.45, 0, 0.1, 0.9, '#4e3520');
      push(M(T(-1.35, 0, 0.2), RY(1.05))); person({ s: 1.15, t, shirt: '#d8d4c8', pant: '#5a5a60', hair: '#d9d9d9', skin: '#c48f66', pose: 'idle' }); pop(); push(M(T(1.35, 0, 0.2), RY(-1.05))); person({ s: 1.15, t: t + 1, shirt: '#5b6b52', pant: '#4a4a44', hair: '#8f8f8f', skin: '#cf9b70', pose: u > 2.6 && u < 5.5 ? 'salute' : 'idle', mouth: 1 }); pop();
      if (o.sign) popSign(u, 0.5, 0, 4.6, 0, 5.6, 1.2, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  transport_flight: { bg: ['#3a4a78', '#e8a470'], camf(u) { const s = ease(u); return { e: [10 - s * 5, 3 + s * 2, 24], c: [0, 1.5, -6] }; },
    fn(u, t, d, o) { const n = o.n || 2; if (o.night) { starsT(t); moonT(-9, 24, -60); } push(T(0, -14, 0)); box(0, -0.4, -30, 240, 0.4, 260, o.night ? '#132c4c' : '#62784a'); pop(); for (let i = 0; i < 9; i++) { const z = -60 + ((i * 9 + t * 14) % 85), x = (i % 2 ? 1 : -1) * (3 + (i * 3) % 8); ball(x, -5 + (i % 3) * 1.2, z, 7, 1.5, 3.2, o.night ? '#5f7396' : '#ffffff', { noShadow: 1, emis: 0.5, alpha: 0.6 }); }
      for (let i = 0; i < n; i++) { const x = n === 2 ? -1.6 + i * 3.4 : (i % 2 ? 2.2 : -2.2), z = n === 2 ? 2 - i * 9 : 4 - i * 8, y = Math.sin(t * 0.9 + i) * 0.3 + i * 1.5; bigPlane(x, y, z, Math.PI - 0.3, 0.42, 0, o.night ? '#7c8794' : '#8d9679'); if (o.night && Math.sin(t * 8 + i) > 0) ball(x, y + 0.5, z, 0.25, 0.25, 0.25, '#ff4040', { emis: 1, noShadow: 1 }); } } },
  capture_bridge: { bg: ['#2c3560', '#e39a62'], camf(u) { const s = ease(u); return { e: [9 - s * 4, 7 - s * 1.5, 19 - s * 2], c: [0, 1.4, -3] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#5f7048'); box(0, 0.02, -3, 80, 0.06, 8, '#2b5c86'); for (let i = 0; i < 14; i++) box(-18 + ((i * 5.1 + t) % 36), 0.07, -6 + (i % 5) * 1.5, 1.6, 0.02, 0.08, '#8fc1de', { noShadow: 1 });
      box(0, 1.2, -3, 3.4, 0.3, 11, '#8d8a80'); for (const k of [-1, 1]) { box(k * 1.6, 2.2, -3, 0.12, 0.12, 11, '#5c5a52'); for (let i = 0; i < 6; i++) box(k * 1.6, 1.75, -8 + i * 2, 0.12, 1, 0.12, '#5c5a52'); } for (const z of [-6, 0]) box(0, 0.5, z, 2.6, 1.2, 0.6, '#77756c'); for (const z of [3.6, -9.6]) { push(M(T(0, 0.66, z), RX(z > 0 ? 0.5 : -0.5))); box(0, 0, 0, 3.4, 0.25, 2.8, '#8d8a80'); pop(); }
      for (let i = 0; i < 6; i++) { const z = 9 + i * 1.5 - q * 13; const y = z > 5 ? 0 : z > 2.5 ? (5 - z) / 2.5 * 1.35 : 1.35; para({ x: i % 2 ? 0.8 : -0.8, y, z, ry: Math.PI, s: 0.95, t: t + i, pose: 'run', kit: 'olive', seed: i * 2.1 }); }
      for (let i = 0; i < 3; i++) { const f = clamp(q * 3 - 1.4 - i * 0.3); push(M(T(-2.5 + i * 2.5, 0, -12 - i), RZ(1.5 * f))); foe({ s: 0.95, t, pose: f > 0 ? 'idle' : 'hold', seed: i }); pop(); if (f === 0) tracer(-2.5 + i * 2.5, 1.5, -11.5, 0, 1.8, 6, (t * 2 + i * 0.3) % 1, 1.4); }
      for (let i = 0; i < 9; i++) tree(-18 + i * 4.5, -20 - (i % 2) * 2, 1.4, t); if (o.sign && q > 0.3) popSign(u, d * 0.3, 0, 6.2, -3, 4.6, 1.3, [o.sign], '#b71c1c', '#ffffff', {}); } },
  // generic defence of a post: hero officer (optional plaster arm), attackers running in
  defense: { bg: ['#6f8fb8', '#e2cfa2'], camf(u, t, o) { const s = ease(u), sh = Math.sin(t * 31) * 0.05; return o.hero ? { e: [6 - s * 4 + sh, 3.6 + sh, 13 - s * 2], c: [0, 1.6, -3] } : o.wave ? { e: [-6 + s * 4, 6.5, 19 - s * 2], c: [0, 1.4, -9] } : { e: [7 - s * 9 + sh, 4.8 + sh, 17], c: [0, 1.6, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d), n = o.n || 14, night = o.night; box(0, -0.2, 0, 140, 0.4, 140, o.ground || '#a3a868'); if (night) { starsT(t); moonT(-9, 24, -50); } if (o.mtn) { ridge(1); for (let i = 0; i < 6; i++) tree(-13 + i * 5.4, -24 - (i % 2) * 3, 1.3, t); }
      if (o.bridge) { box(0, 0.02, -2.5, 80, 0.06, 5, '#1d3f60'); box(0, 0.6, -2.5, 3.4, 0.3, 8, '#77756c'); for (const k of [-1, 1]) box(k * 1.6, 1.3, -2.5, 0.12, 0.12, 8, '#4c4a44'); }
      sandbag(0, 2, 11); for (let i = 0; i < 5; i++) { const x = -4.4 + i * 2.2; if (o.hero && i === 2) continue; para({ x, z: 3.2, ry: Math.PI, s: 1.05, t: t + i, pose: 'hold', kit: 'olive', seed: i * 2.2 }); flash(x, 1.75, 1.7, t + i * 0.6, 0.8); }
      if (o.hero) { const hx = Math.sin(t * 0.5) * 1.6; para({ x: hx, z: 4.2, ry: 0.15, s: 1.2, t, pose: o.plaster ? 'idle' : 'hold', kit: 'olive', seed: 5 }); if (o.plaster) plasterArm(hx, 4.2, 0, 1.2, 0.15); }
      const cols = 6; for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), x = -6.5 + (i % cols) * 2.6 + (r % 2) * 1.1, z = (o.near ? -8 : -15) - r * 3 + q * (o.near ? 3 : 6); const dn = (i * 7) % 5 === 0 && q > 0.35; push(M(T(x, dn ? 0.25 : 0, z), dn ? RZ(1.5) : I())); foe({ s: 0.95, t: t * 1.1 + i, pose: dn ? 'idle' : i % 3 ? 'run' : 'hold', seed: i * 1.3 }); pop(); }
      for (let i = 0; i < 8; i++) { const p = (t * 2.2 + i * 0.13) % 1, zz = (o.near ? -7 : -14) + q * 5; if (i % 2) tracer(-4.4 + (i % 5) * 2.2, 1.7, 1.5, -6 + i * 1.7, 1.2, zz, p, 1.6); else tracer(-6 + i * 1.8, 1.4, zz, -4.4 + ((i + 1) % 5) * 2.2, 1.6, 1.5, p, 1.6); }
      if (o.mortar) for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i * 0.33) % 1; const x = -4.5 + i * 4.5, z = -3 - (i % 2) * 2; if (ph < 0.4) fire(x, 0.1, z, t + i, 1 + ph * 2); for (let k = 0; k < 6; k++) ball(x + Math.sin(k * 1.1) * ph * 2.4, ph * (3 + k % 3) + 0.2, z, 0.4, 0.4, 0.4, '#5f5138', { noShadow: 1, alpha: 1 - ph }); }
      if (o.sign) popSign(u, 1.0, 0, 4.1, 0, 4.4, 1.1, [o.sign], '#b71c1c', '#ffffff', {}); } },
  airfield: { bg: ['#6f9ccf', '#efe0c0'], camf(u) { const s = ease(u); return { e: [8 - s * 5, 8 - s * 2, 23 - s * 3], c: [0, 2, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d); box(0, -0.2, 0, 160, 0.4, 160, '#97a56a'); ridge(1); box(0, 0.02, -10, 7, 0.05, 60, '#55575b'); for (let i = 0; i < 12; i++) box(0, 0.06, 14 - i * 5, 0.3, 0.02, 2, '#eeeeee', { noShadow: 1 }); building(-6, -4, 3.4, 2.6, 4, '#b7ae95');
      const z = -24 + ease(q) * 22, y = 1.3 + (1 - ease(clamp(q * 1.4))) * 5; bigPlane(0, y, z, 0, 0.5, 0.06 * (1 - q), '#8d9679'); for (let i = 0; i < 5; i++) para({ x: 4.2 + (i % 2) * 1.2, z: 5 - i * 2.2, ry: -0.4, s: 1, t: t + i, pose: 'walk', kit: 'olive', seed: 70 + i });
      if (o.sign) popSign(u, 0.6, 0, 6.6, 0, 6.6, 1.2, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  precision_strike: { bg: ['#4f86c8', '#d6e4f2'], camf(u, t, o) { const s = ease(u), sh = o.hit && u > 0.5 ? Math.sin(t * 33) * 0.12 : 0; return { e: [9 - s * 5 + sh, 15 + s * 2 + sh, 24 - s * 3], c: [0, 13, -10] }; },
    fn(u, t, d, o) { const q = clamp(u / d); snowG(0, 0, 160, 160, '#dfe8f1'); mtn(0, -10, 17, 9, 2, 0.3); mtn(-15, -26, 17, 9, 1, 1); mtn(15, -24, 18, 9, 3, 0.5); ridge(0); ball(0, 11, -9, 9, 4, 6, '#c9d3de'); bunker(-1.8, 12.4, -8, 2.4, 1.4, 1.8); bunker(1.4, 12.5, -8.4, 2.4, 1.4, 1.8);
      fighter(-7 + q * 14, 20.5, -12, Math.PI / 2, 1.1, '#7f8d9b', -0.25, 0, { ind: 1, delta: true });
      const hitAt = o.hit ? 0.35 : 0.85, p = clamp(q / hitAt); if (p < 1) { const bx = -4 + p * 4, by = 19.5 - p * p * 6; push(M(T(bx, by, -9.5), RZ(-0.9 - p * 0.5))); cyl(0, 0, 0, 0.2, 1.4, '#4a5548'); draw(G.cone, M(T(0, 0.95, 0), S(0.4, 0.5, 0.4)), '#c9a227'); box(0, -0.6, 0, 0.9, 0.35, 0.06, '#4a5548'); pop(); const lx = -7 + q * 14; const A = [lx, 20.2, -12], Bq = [0, 13.6, -8], L = Math.hypot(A[0] - Bq[0], A[1] - Bq[1], A[2] - Bq[2]); push(M(T((A[0] + Bq[0]) / 2, (A[1] + Bq[1]) / 2, (A[2] + Bq[2]) / 2), RY(Math.atan2(Bq[0] - A[0], Bq[2] - A[2])), RX(-Math.atan2(Bq[1] - A[1], Math.hypot(Bq[0] - A[0], Bq[2] - A[2]))))); box(0, 0, 0, 0.04, 0.04, L, '#ff3030', { emis: 1, noShadow: 1, alpha: 0.75 }); pop(); }
      else { fire(-1.8, 13, -7, t, 1.8); fire(1.4, 13.2, -7, t + 0.5, 1.6); const b = clamp((q - hitAt) * 4); if (b < 1) ball(0, 14, -7, 2 + b * 7, 2 + b * 6, 2 + b * 6, '#ffcf6a', { emis: 1, noShadow: 1, alpha: 1 - b }); for (let i = 0; i < 10; i++) { const r = ((q - hitAt) * 3 + i * 0.07) % 1; ball(Math.sin(i * 2.4) * r * 5, 13.5 + Math.sin(r * 3) * 3, -7 + Math.cos(i * 2.4) * r * 2, 0.5, 0.5, 0.5, '#6a6a70', { noShadow: 1 }); } } } },
  island_town: { bg: ['#060b22', '#3a4878'], camf(u) { const s = ease(u); return { e: [9 - s * 6, 8 - s, 24 - s * 3], c: [0, 2, -4] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sea('#16406a'); starsT(t); moonT(-9, 22, -60); ball(0, -0.5, -6, 24, 2.2, 16, '#d8c592'); for (let i = 0; i < 9; i++) building(-6.4 + (i % 5) * 3.1, -9 + Math.floor(i / 5) * 3.6, 2, 2 + (i * 5) % 4 * 0.8, 2, ['#e0d2b4', '#b8cfd0', '#d9b89a'][i % 3]); for (let i = 0; i < 6; i++) palm(-7.5 + i * 3, 0.5, 0.2 + (i % 2), t);
      if (o.fire) { fire(-3.3, 3, -8, t, 1.3); fire(3.2, 3.4, -5, t + 1, 1.1); } if (o.foes) for (let i = 0; i < 7; i++) { foe({ x: -4.5 + i * 1.5, y: 0.5, z: 0.5 + (i % 2) * 1.1 - q, ry: Math.PI, s: 0.95, t: t + i, pose: 'run', seed: i * 2 }); if (i % 3 === 0) flash(-4.5 + i * 1.5, 2, -0.6, t + i, 0.9); }
      if (o.boats) for (let i = 0; i < 3; i++) { const bx = -3.2 + i * 3.2, bz = 12 - q * 8 + (i % 2) * 2; push(M(T(bx, 0.1 + Math.sin(t * 2 + i) * 0.08, bz))); box(0, 0.2, 0, 1.5, 0.6, 3.6, '#8a6a42'); draw(G.cone, M(T(0, 0.2, -2.3), RX(-Math.PI / 2), S(1.5, 1.2, 0.6)), '#8a6a42'); for (let k = 0; k < 3; k++) para({ x: k % 2 ? 0.3 : -0.3, y: -0.2, z: -1 + k, ry: Math.PI, s: 0.85, t: t + k, pose: 'hold', kit: 'olive', seed: i * 4 + k }); pop(); }
      if (o.sign) popSign(u, 0.4, 0, 7.4, 0, 5.6, 1.4, [o.sign], '#b71c1c', '#ffffff', {}); } },
  island_landing: { bg: ['#050a1e', '#2d3f6c'], camf(u) { const s = ease(u); return { e: [7 - s * 4, 5 + s, 21 - s * 2], c: [0, 2.4, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sea('#123a60'); starsT(t); moonT(9, 24, -60); box(0, -0.02, -14, 13, 0.4, 60, '#cdbb8a'); box(0, 0.2, -14, 5, 0.05, 58, '#3a3c42'); for (let i = 0; i < 14; i++) for (const k of [-2.8, 2.8]) ball(k, 0.35, 14 - i * 4, 0.2, 0.2, 0.2, '#ffe9a0', { emis: 1, noShadow: 1 }); for (let i = 0; i < 6; i++) for (const k of [-5, 5]) palm(k, 0.2, 2 - i * 6, t);
      const z = -32 + ease(q) * 30, y = 1.7 + (1 - ease(clamp(q * 1.5))) * 7; bigPlane(0, y, z, 0, 0.7, 0.08 * (1 - q), '#8d979f'); for (const k of [-0.7, 0.7]) ball(k, y - 0.3, z + 3.4, 0.35, 0.35, 0.35, '#fff6cc', { emis: 1, noShadow: 1 });
      if (q > 0.55) for (let i = 0; i < 4; i++) para({ x: (i % 2 ? 1 : -1) * (1.8 + (q - 0.55) * 2), y: 0.2, z: 3 + i * 1.3, ry: i % 2 ? 1 : -1, s: 1, t: t + i, pose: 'run', kit: 'olive', seed: i }); } },
  sea_battle: { bg: ['#6f9ccf', '#e9dcc0'], camf(u) { const s = ease(u); return { e: [8 - s * 6, 6, 24 - s * 2], c: [0, 2, -8] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sea('#2c6aa3'); ball(6, -1, -36, 50, 7, 14, '#6f8c4a'); box(0, 0, -28, 60, 0.3, 4, '#dcc998'); for (let i = 0; i < 12; i++) { const a = (i * 4.7 + t * 1.5) % 26 - 13; box(a, -0.08, -20 + (i * 3) % 26, 2, 0.03, 0.12, '#bfe0f2', { noShadow: 1 }); }
      for (let i = 0; i < 2; i++) { const x = -2.6 + i * 5, z = 3 - i * 4; shipGrey(x, z, Math.PI + 0.25 - i * 0.5, 0.62, t + i, '#8b949d'); if (((t * 0.9 + i * 0.5) % 1) < 0.15) flash(x, 1.6, z - 3, t, 2); const p = (t * 0.9 + i * 0.5) % 1; tracer(x, 1.5, z - 3, 0.5, 1.6, -17, p, 2); }
      const ez = -17 - ease(clamp(q * 1.2)) * 6; shipGrey(0.5, ez, 1.35, 0.75, t + 3, '#a8a08c'); if (q > 0.2) fire(-1.2, 1.8, ez + 1, t, 1.5); if (q > 0.45) fire(2, 2, ez + 1, t + 1, 1.3); for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i * 0.33) % 1; ball(-3 + i * 3.5, ph * 3, -13 - i, 0.6 + ph, 2.2 * Math.sin(ph * 3.14), 0.6 + ph, '#eaf5fc', { noShadow: 1, alpha: 0.7 * (1 - ph) }); } } },
  missile_launch: { bg: ['#3e6aa8', '#f0cf9a'], camf(u) { const s = ease(u); return { e: [8 - s * 3, 4 + s * 5, 23], c: [0, 4 + s * 7, -3] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#a8a06a'); box(0, -0.15, -40, 160, 0.4, 40, '#2f6fa8'); for (let i = 0; i < 6; i++) palm(-12 + i * 5, 0, -15, t); for (const x of o.two ? [-2.6, 2.6] : [0]) { launcher(x, -1, 0.15, 1); const st = x > 0 ? 0.35 : 0.15, p = clamp((q - st) / (1 - st)); if (p > 0) { const y = 4.5 + p * p * 22; missile(x, y, -3.8, t, 1.1, 'up'); for (let i = 0; i < 12; i++) { const r = i / 12; ball(x + Math.sin(i * 2 + t) * 0.5, 1.5 + r * (y - 4), -3.8, 1.2 + (1 - r) * 1.6, 1.2 + (1 - r), 1.4 + (1 - r), '#e8e4dc', { noShadow: 1, emis: 0.3, alpha: 0.6 }); } for (let i = 0; i < 8; i++) { const r = (t * 0.6 + i / 8) % 1; ball(x + Math.cos(i * 0.8) * r * 4, 0.6, -3.6 + Math.sin(i * 0.8) * r * 3, 1.6 + r, 1.2, 1.6 + r, '#d8d0c0', { noShadow: 1, alpha: 0.6 * (1 - r) }); } } } } },
  missile_sea: { bg: ['#4a7fc0', '#e9d6b0'], camf(u, t, o) { const s = ease(u); return o.hit ? { e: [8 - s * 2, 4, 18], c: [0, 1.6, -10] } : { e: [4 - s * 7, 2.2 + s * 0.8, 10], c: [0, 1.3, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sea('#1f5f96'); sunT(8, 8, -90, '#ffe3a0'); for (let i = 0; i < 26; i++) { const z = -60 + ((i * 7.3 + (o.hit ? t * 3 : t * 46)) % 75); box(-9 + (i * 5.3) % 18, -0.07, z, 0.14, 0.03, 3, '#a9d4ee', { noShadow: 1 }); }
      const hitAt = 0.55; if (!o.hit) { missile(Math.sin(t * 2) * 0.15, 1.3 + Math.sin(t * 3) * 0.08, 0, t, 0.9); for (let i = 0; i < 10; i++) { const p = (i + (t * 5) % 1) / 10; for (const k of [-1, 1]) ball(k * (0.4 + p * 1.6), 0.1 + p * 0.3, 2 + p * 10, 0.6 + p, 0.5 + p * 0.5, 1, '#eaf6ff', { noShadow: 1, alpha: 0.55 * (1 - p) }); ball(0, 1.3, 3 + p * 12, 0.5 + p, 0.5 + p, 0.8 + p, '#dcdcdc', { noShadow: 1, alpha: 0.5 * (1 - p) }); } }
      else { shipGrey(0, -18, 1.4, 0.95, t, '#80766a'); if (q < hitAt) missile(0.3, 1.5, 8 - (q / hitAt) * 25, t, 0.9); else { const b = clamp((q - hitAt) * 4); if (b < 1) ball(0, 2, -16, 2 + b * 9, 2 + b * 8, 4, '#ffcf6a', { emis: 1, noShadow: 1, alpha: 1 - b }); fire(-2.4, 1.8, -16.5, t, 2); fire(0.4, 2.2, -16.5, t + 0.5, 2.4); fire(3, 1.6, -16.5, t + 1, 1.8); } } } },
  two_rivers: { bg: ['#1f3558', '#d8b98a'], camf(u) { const s = ease(u); return { e: [0, 17 - s * 3, 21 - s * 2], c: [0, 1, -2] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#5f7f4a'); const river = (sx, c) => { for (let i = 0; i < 30; i++) { const r = i / 29; if (r > q * 2.2) break; const x = sx * (6.5 - r * 5.6) + Math.sin(i * 0.55) * 0.7, z = -13 + r * 13; push(M(T(x, 0.04 + i * 0.001, z))); draw(G.cyl, M(S(1.7, 0.08, 1.7)), c); pop(); if ((i + (t * 8 | 0)) % 6 === 0) ball(x, 0.12, z, 0.5, 0.06, 0.2, '#e9f6ff', { noShadow: 1, emis: 0.6 }); } }; river(-1, '#2f7fc0'); river(1, '#3f9fb0'); for (let i = 0; i < 8; i++) { tree(-4 + (i % 4) * 2.6, -10 - Math.floor(i / 4) * 3, 1, t); }
      if (q > 0.4) { const p = back((q - 0.4) * 3); push(M(T(0, 2.4, 3), S(p, p, p), RY(t * 0.8))); missile(0, 0, 0, t, 0.75, 'up', 0); pop(); }
      popSign(u, 1.4, -2.1, 3.2, -6, 4.4, 1.3, ['ब्रह्मपुत्र'], '#14141c', '#ffd54f', { border: '#ffd54f' }); popSign(u, 2.6, 2.1, 1.5, -2, 4.4, 1.3, ['मोस्कवा'], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  platforms: { bg: ['#4a7fc0', '#e6d3ac'], camf(u) { const s = u * 4 % 1; return { e: [7 - ease(u) * 4, 5, 20], c: [0, 3, -3] }; },
    fn(u, t, d, o) { const q = clamp(u / d) * 4, k = Math.min(3, q | 0), p = q - k; if (k === 0) { flatG('#b0a56f'); launcher(0, -2, 0.3, 1); } else { sea('#1f5f96'); for (let i = 0; i < 12; i++) box(-9 + (i * 4.7 + t * 2) % 18, -0.07, -16 + (i * 3) % 22, 1.6, 0.03, 0.1, '#a9d4ee', { noShadow: 1 }); }
      if (k === 1) shipGrey(0, -3, 0.9, 0.85, t); if (k === 2) { push(M(T(0, -0.1, -3), RY(0.9))); push(M(RX(Math.PI / 2))); cyl(0, 0, 0, 1.1, 9, '#2b3138'); pop(); ball(0, 0, 4.5, 2.2, 2.2, 2.6, '#2b3138'); box(0, 1.6, 0.4, 0.7, 1.6, 2, '#2b3138'); pop(); }
      if (k < 3) { const y = 3 + p * p * 16; missile(0, y, -3.6, t, 0.8, 'up'); for (let i = 0; i < 8; i++) ball(Math.sin(i * 2 + t) * 0.4, 1 + (i / 8) * (y - 2.4), -3.6, 1.4, 1.2, 1.4, '#eae6de', { noShadow: 1, emis: 0.3, alpha: 0.6 }); }
      else { cloudsBy(t, 5, 16); fighter(0, 6, -2, Math.PI - 0.6, 1.1, '#8a9aa8', 0.15, 0, { ind: 1 }); push(M(T(-1.2 - p * 4, 4.6 - p * 0.8, -3 - p * 10), RY(-0.6))); missile(0, 0, 0, t, 0.5, 'z', p > 0.15 ? 1 : 0); pop(); }
      sign(0, 8.3, -3, 2.9, 0.85, [['ज़मीन', 'जहाज़', 'पनडुब्बी', 'सुखोई'][k]], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  rappel: { bg: ['#04060d', '#26304e'], camf(u) { const s = ease(u); return { e: [6 - s * 4, 5 + s * 2, 21 - s * 4], c: [0, 5.6, -4] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#23262c'); starsT(t); box(0, 5, -8, 11, 10, 4, '#8f8878'); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) box(-3.9 + c * 2.6, 1.4 + r * 2.4, -5.97, 1.3, 1.3, 0.06, (r + c) % 3 ? '#22262e' : '#ffd88a', { emis: (r + c) % 3 ? 0 : 0.8, noShadow: 1 }); box(0, 10.2, -8, 11.6, 0.4, 4.6, '#6d685c');
      for (let i = 0; i < 4; i++) { const x = -3.9 + i * 2.6, y = 8.2 - ((q * 7 + i * 1.3) % 6.6); rope(x, -5.0, 0, 10.4); push(M(T(x, y, -4.7), RX(-0.12))); para({ ry: Math.PI, s: 1.05, t: t + i, pose: 'hold', kit: 'black', seed: i * 3 }); pop(); }
      push(M(T(Math.sin(t * 0.6) * 0.6, 14.4, -7))); ball(0, 0, 0, 2.2, 1.8, 4.6, '#3a4450'); box(0, 0.3, -3.2, 0.5, 0.5, 4, '#3a4450'); push(M(T(0, 1.1, 0), RY(t * 22))); box(0, 0, 0, 9, 0.06, 0.35, '#15181c'); pop(); pop(); for (let i = 0; i < 3; i++) para({ x: -2.6 + i * 2.6, z: 2, ry: 0.3 * (i - 1), s: 1.1, t: t + i, pose: 'hold', kit: 'black', seed: 40 + i }); } },
  obstacle: { bg: ['#ff9a5a', '#ffe0b0'], camf(u) { const s = ease(u); return { e: [8 - s * 5, 4, 17 - s * 2], c: [0, 2, -2] }; },
    fn(u, t, d, o) { const q = clamp(u / d); flatG('#a8925f'); sunT(-9, 6, -60, '#ffcf80'); for (let i = 0; i < 8; i++) tree(-15 + i * 4.5, -18, 1.4, t); box(0, 1.6, -5, 9, 3.2, 0.5, '#8a6a44'); for (let i = 0; i < 4; i++) box(0, 0.4 + i * 0.8, -4.7, 9.1, 0.08, 0.06, '#5f452a');
      for (let i = 0; i < 4; i++) { const p = (t * 0.28 + i * 0.25) % 1, x = -3.3 + i * 2.2; if (p < 0.45) para({ x, z: 8 - (p / 0.45) * 12.2, ry: Math.PI, s: 1, t: t + i, pose: 'run', kit: 'olive', seed: i * 3 }); else if (p < 0.85) para({ x, y: (p - 0.45) / 0.4 * 2.9, z: -4.3, ry: Math.PI, s: 1, t: t + i, pose: 'climb', kit: 'olive', seed: i * 3 }); else para({ x, y: 3 - (p - 0.85) * 12, z: -6.2, ry: Math.PI, s: 1, t: t + i, pose: 'climb', kit: 'olive', seed: i * 3 }); }
      for (let i = 0; i < 2; i++) { const x = i ? 4 : -4; push(M(T(x, 0.45, 4 - ((t * 0.8 + i * 2) % 5)), RY(Math.PI), RX(1.5708))); para({ s: 0.95, t: t * 1.2 + i, pose: 'crawl', kit: 'olive', seed: 20 + i }); pop(); } if (o.sign) popSign(u, 0.5, 0, 5.6, -4, 6, 1.2, [o.sign], '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  shoot_range: { bg: ['#5b7fb0', '#efd9b0'], camf(u) { const s = ease(u); return { e: [5 - s * 3, 3.4, 10], c: [0, 1.6, -6] }; },
    fn(u, t, d, o) { flatG('#9c915f'); box(0, 2, -18, 26, 4, 2, '#8a7650'); for (let i = 0; i < 5; i++) { const x = -4.4 + i * 2.2 + Math.sin(t * 1.4 + i) * 0.7, hit = Math.sin(t * 2 + i * 1.7) > 0.55; push(M(T(x, 0, -13), RX(hit ? -1.1 : 0))); cyl(0, 0.6, 0, 0.06, 1.2, '#5f452a'); box(0, 1.7, 0, 0.9, 1.3, 0.08, '#e8e2d2'); ball(0, 1.8, 0.06, 0.5, 0.5, 0.05, '#c62828'); pop(); }
      for (let i = 0; i < 3; i++) { const x = -2.6 + i * 2.6; para({ x, z: 1.5 - (i % 2), ry: Math.PI, s: 1.1, t: t + i, pose: 'hold', kit: o.kit || 'black', seed: i * 4 }); flash(x, 1.85, 0 - (i % 2), t + i * 0.7, 0.8); tracer(x, 1.85, -0.2, -2.2 + i * 2.2, 1.7, -13, (t * 2.4 + i * 0.3) % 1, 1.4); } } },
  desert_down: { bg: ['#6f9ccf', '#efd9ae'], camf(u) { const s = ease(u); return { e: [7 - s * 4, 6 - s, 17 - s * 2], c: [0, 1, -3] }; },
    fn(u, t, d, o) { const q = clamp(u / d); sandG('#d6c29a'); dune(-12, -20, 9, 2); dune(12, -22, 10, 2.4); for (let i = 0; i < 6; i++) { push(M(T(-5 + i * 2, 0.25, -9 - (i % 2) * 2), RZ((i % 2 ? 1 : -1) * 1.5))); foe({ s: 0.95, t: 0, pose: 'idle', seed: i }); pop(); }
      for (let i = 0; i < 4; i++) foe({ x: -2.4 + i * 1.6, z: -2, ry: 0, s: 1, t: t + i, pose: 'cheer', seed: 30 + i }); for (let i = 0; i < 3; i++) para({ x: -2.6 + i * 2.6, z: 2.6, ry: Math.PI, s: 1.1, t: t + i, pose: 'hold', kit: 'olive', seed: 20 + i }); } },
});

// ---------- JOINING GUIDES ("<post> kaise bane", force comparisons) — added 2026-12-11 ----------
// Generic uniforms only (no emblems/logos/real photos). Options shared by guide templates:
//   who: 'police' (khaki) | 'army' | 'capf' (olive soldier) | 'cadet' (white shirt, navy trousers) | 'airforce' (blue-grey) | 'civil' (candidate in t-shirt) | 'black' (commando)
//   place: 'station' | 'academy' | 'border' | 'airbase' | 'jungle' | 'airport' | 'ground' | 'snow'
//   female: true -> long hair + bun (galti #12)
function hairF(x, z, s) { const hy = s * 2.28; push(T(x, 0, z)); for (const k of [-1, 1]) ball(k * 0.33 * s, hy - 0.25 * s, -0.05 * s, 0.22 * s, 0.75 * s, 0.3 * s, '#1d1411'); ball(0, hy + 0.05 * s, -0.38 * s, 0.45 * s, 0.45 * s, 0.4 * s, '#1d1411'); pop(); }
function guideWho(who, x, z, t, pose, s = 1.15, seed = 0, female = false, ry = 0) {
  if (who === 'army' || who === 'capf' || who === 'black') { para({ x, z, ry, s: s * 0.95, t, pose: pose === 'salute' ? 'salute' : pose === 'run' ? 'run' : pose === 'hold' ? 'hold' : 'idle', kit: who === 'black' ? 'black' : 'olive', seed }); return; }
  const P = { x, z, ry, s, t, pose: pose === 'hold' ? 'idle' : pose };
  if (who === 'police') person({ ...P, khaki: true });
  else if (who === 'cadet') person({ ...P, shirt: '#f4f4ee', pant: '#1d2a44' });
  else if (who === 'airforce') person({ ...P, shirt: '#9db8d6', pant: '#34455e' });
  else person({ ...P, shirt: ['#2e7dd1', '#c62828', '#2e7d32', '#f9a825', '#6a1b9a'][seed % 5], pant: '#37474f' });
  if (female) hairF(x, z, s);
}
function guidePlace(place, t, placeSign) {
  if (place === 'station') { lawnG('#8f9a6a'); box(0, 0.02, -2, 60, 0.04, 6, '#55565c'); box(0, 2.2, -10, 13, 4.4, 5, '#efe6d2'); box(0, 4.5, -10, 13.3, 0.4, 5.3, '#b71c1c'); box(0, 1.2, -7.47, 2, 2.4, 0.06, '#5d3a22');
    for (const k of [-4.5, -2.8, 2.8, 4.5]) box(k, 2.6, -7.47, 1.1, 1.1, 0.06, '#8ecae6'); sign(0, 3.4, -7.4, 4.4, 0.8, [placeSign || 'पुलिस थाना'], '#1d3a7a', '#ffffff', { noShadow: 1 }); car(6.5, -2, 0.2, '#f2f2ee'); sirenLight(6.5, 1.75, -2, t); for (let i = 0; i < 6; i++) tree(-24 + i * 3.2, -12, 1.3, t); }
  else if (place === 'academy') { flatG('#a59a74'); box(0, 0.01, -4, 40, 0.03, 14, '#c9b98e'); box(0, 2.4, -17, 30, 4.8, 4, '#e8dcc4'); for (let i = 0; i < 9; i++) box(-12 + i * 3, 1.6, -14.97, 1.4, 2.6, 0.06, '#6b5a44');
    box(0, 7, -17, 3.4, 9.5, 3.4, '#d9c9a8'); ball(0, 9.6, -15.25, 1.1, 1.1, 0.1, '#ffffff', { noShadow: 1 }); draw(G.roof, M(T(0, 12.3, -17), S(2.4, 1.2, 2.4)), '#a8442f'); flagAt(-9, 10.4, -12, t, 2.6, 1.7);
    for (let i = 0; i < 6; i++) person({ x: -7 + i * 1.4 + ((t * 0.6) % 4), z: -8, s: 0.9, t: t * 0.8 + i, pose: 'walk', ry: Math.PI / 2, shirt: '#f4f4ee', pant: '#1d2a44' }); }
  else if (place === 'border') { flatG('#9c8f62'); for (let i = 0; i < 26; i++) { cyl(-26 + i * 2, 1.3, -9, 0.07, 2.6, '#6a6a6a'); } for (const y of [0.6, 1.3, 2.0, 2.5]) box(0, y, -9, 52, 0.03, 0.03, '#9aa0a6', { noShadow: 1 });
    push(T(-7, 0, -6)); for (const a of [-1, 1]) for (const b of [-1, 1]) cyl(a * 0.9, 2.5, b * 0.9, 0.1, 5, '#6d5a3c'); box(0, 5.4, 0, 2.6, 1.6, 2.6, '#7b6a48'); draw(G.roof, M(T(0, 6.7, 0), S(2, 0.8, 2)), '#5d4a30'); pop(); flagAt(7, 7.5, -6, t, 2.4, 1.6); ridge(4); }
  else if (place === 'airbase') { flatG('#7f8f5a'); box(0, 0.02, -10, 90, 0.04, 7, '#3d3f44'); for (let i = 0; i < 12; i++) box(-30 + i * 5.5, 0.05, -10, 2.4, 0.02, 0.25, '#f2f2f2'); box(-9, 2.6, -20, 12, 5.2, 8, '#8f969e'); box(-9, 2, -15.97, 9, 4, 0.06, '#3a3f46');
    fighter(4 + Math.sin(t * 0.3) * 0.3, 0.9, -10, Math.PI / 2 + 0.3, 1, '#8a9aa8', 0, 0, { ind: 1 }); for (let i = 0; i < 3; i++) cloud(-8 + i * 8, 13, -30, t); }
  else if (place === 'airport') { flatG('#8a9a6a'); box(0, 0.02, -5, 60, 0.04, 5, '#55565c'); box(0, 3, -16, 30, 6, 6, '#cfd8dc'); box(0, 3, -12.97, 28, 4.6, 0.06, '#5f8fb0', { emis: 0.15 }); box(0, 6.2, -16, 31, 0.5, 7, '#90a4ae');
    jet(10 - ((t * 2) % 40), 3 + ((t * 2) % 40) * 0.15, -24, -Math.PI / 2, 1.1, '#f2f2f2'); for (let i = 0; i < 4; i++) person({ x: -8 + i * 3, z: -7, s: 0.9, t: t + i, pose: 'walk', ry: Math.PI / 2, shirt: ['#2e7dd1', '#c62828', '#f9a825', '#6a1b9a'][i] }); }
  else if (place === 'snow') { snowG(0, 0, 120, 120, '#e3ebf4'); ridge(1); for (let i = 0; i < 10; i++) { const x = -18 + i * 4; draw(G.cone, M(T(x, 1.6, -9 - (i % 3) * 2), S(1.1, 3.2, 1.1)), '#2f5a44'); ball(x, 2.6, -9 - (i % 3) * 2, 0.7, 0.3, 0.7, '#f4f8fc', { noShadow: 1 }); } box(-7, 1.4, -6, 4, 2.8, 3, '#7b6a48'); draw(G.roof, M(T(-7, 3.3, -6), S(2.6, 1, 2)), '#eef3f8'); flagAt(7, 7.5, -6, t, 2.4, 1.6); blizzard(t, 30, 0.5); } // 2026-12-12: snow camp (HAWS, Siachen guides)
  else if (place === 'jungle') { flatG('#4d6b3a'); for (let i = 0; i < 26; i++) tree(-18 + (i % 13) * 3 + (i > 12 ? 1.5 : 0), -6 - (i > 12 ? 5 : 0) - (i % 3), 1.6 + (i % 4) * 0.3, t); for (let i = 0; i < 8; i++) ball(-10 + i * 3, 0.4, -2 - (i % 2) * 2, 1.4, 0.8, 1.2, '#3f5f2f'); }
  else { flatG('#8a9a62'); sunT(-12, 6, -60, '#ffcf80'); for (let i = 0; i < 10; i++) tree(-30 + i * 6.5, -16, 1.4, t); flagAt(-7, 9, -8, t, 2.6, 1.7); }
}
const guideBg = { station: ['#6f9ccf', '#f0d9b0'], academy: ['#5b86c0', '#f3d9a8'], border: ['#4a6fa0', '#e6c38c'], airbase: ['#5b8fd0', '#d8e6f2'], airport: ['#6fa0d8', '#e8eef2'], jungle: ['#2f4a3a', '#a8c08a'], snow: ['#4e6c98', '#d8e2ee'], ground: ['#6a8fc0', '#e8d3a8'] };
Object.assign(TPL, {
  // one numbered point: character(s) in front of the place, a card pops above. o: {who, place, card:[lines ≤3], num:'1', crowd:n, pose, female}
  guide: { bg: ['#5b86c0', '#f0d9b0'], bgOf: o => guideBg[o.place || 'ground'], camf(u, t, o) { const s = ease(u), k = (o && o.cam === 'r') ? -1 : 1; return { e: [k * (2.4 - s * 4.8) * 0.6, 3.4, 13.5 - s * 1.2], c: [0, 3.5, 0] }; },
    fn(u, t, d, o) { guidePlace(o.place || 'ground', t, o.placeSign); const n = o.crowd || 0, who = o.who || 'police';
      guideWho(who, 0, 1.5, t, o.pose || (u > 0.6 ? 'salute' : 'idle'), 1.15, 1, o.female);
      for (let i = 0; i < n; i++) guideWho(o.crowdWho || who, (i % 2 ? 1 : -1) * (1.6 + Math.floor(i / 2) * 1.4), 0.2 - Math.floor(i / 2) * 0.6, t + i, 'idle', 1.05, 3 + i, o.crowdFemale && i % 2);
      // number badge is drawn in 2D by frame.js for every template (o.num)
      if (o.card) popSign(u, 0.5, 0, 4.75, 1, 7, 1.05 * o.card.length + 0.5, o.card, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  // two forces / two routes side by side. o: {a:{who,card,female}, b:{who,card,female}, place}
  vs_split: { bg: ['#1d2a4a', '#c98a5a'], camf(u) { const s = ease(u); return { e: [0, 3.8, 19.5 - s * 1.5], c: [0, 3.8, 0] }; },
    fn(u, t, d, o) { flatG('#6d7a52'); sunT(0, 5, -60, '#ffcf80'); box(0, 0.03, 0, 0.12, 0.04, 30, '#ffd54f', { emis: 0.5 });
      const A = o.a || {}, Bb = o.b || {}; guideWho(A.who || 'army', -2.1, 1.2, t, u > 1.2 ? 'salute' : 'idle', 1.15, 2, A.female, 0.25); guideWho(Bb.who || 'police', 2.1, 1.2, t + 1, u > 1.6 ? 'salute' : 'idle', 1.15, 4, Bb.female, -0.25);
      if (A.card) popSign(u, 0.3, -1.6, 5.9, 1, 4.8, 1.05 * A.card.length + 0.5, A.card, A.bg || '#1b5e20', '#ffffff', {});
      if (Bb.card) popSign(u, 0.6, 1.6, 5.9, 1, 4.8, 1.05 * Bb.card.length + 0.5, Bb.card, Bb.bg || '#0d47a1', '#ffffff', {});
      popSign(u, 0.9, 0, 3.6, 2, 1.6, 1.2, ['VS'], '#b71c1c', '#ffd54f', {}); } },
  // written exam: candidates at desks, board text. o: {sign:[lines]}
  exam_hall: { bg: ['#d8d2c4', '#f4efe4'], camf(u) { const s = ease(u); return { e: [3 - s * 6, 5.5, 12 - s], c: [0, 2.4, -3] }; },
    fn(u, t, d, o) { box(0, -0.2, 0, 60, 0.4, 60, '#b9a98a'); box(0, 4, -9, 20, 8, 0.4, '#efe9dc'); box(0, 4.2, -8.75, 9, 3.4, 0.08, '#2f4f3f');
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = -4.5 + c * 3, z = -4 + r * 3; box(x, 0.95, z + 0.7, 1.6, 0.08, 0.9, '#8a6a44'); box(x, 0.48, z + 1.12, 1.5, 0.9, 0.06, '#6d5232'); person({ x, z, s: 0.85, t: t + r * 4 + c, pose: 'sit', ry: 0, shirt: ['#2e7dd1', '#c62828', '#2e7d32', '#f9a825', '#6a1b9a'][(r + c) % 5] }); box(x, 1.0, z + 0.7, 0.5, 0.02, 0.6, '#ffffff'); }
      if (o.sign) popSign(u, 0.4, 0, 4.3, -8.6, 9.5, 1.05 * o.sign.length + 0.5, o.sign, '#2f4f3f', '#ffffff', {}); } },
  // running test on a track: candidates in t-shirts, stopwatch card. o: {sign:[lines], female}
  run_test: { bg: ['#ff9a5a', '#ffe0b0'], camf(u) { const s = ease(u); return { e: [9 - s * 4, 3.6, 12], c: [-s * 3, 2.2, 0] }; },
    fn(u, t, d, o) { flatG('#6f8f4a'); sunT(-12, 5, -55, '#ffcf80'); box(0, 0.02, 0, 120, 0.04, 6, '#b5553a'); for (const z of [-1.5, 0, 1.5]) box(0, 0.05, z, 120, 0.02, 0.06, '#f2f2f2');
      for (let i = 0; i < 6; i++) { const x = 6 - i * 2.3 - ((u * 3) % 30) * 0.4, z = -1.6 + (i % 3) * 1.5; person({ x, z, s: 1, t: t * 1.1 + i, pose: 'run', ry: -Math.PI / 2, shirt: ['#2e7dd1', '#c62828', '#2e7d32', '#f9a825', '#6a1b9a', '#00838f'][i] }); if (o.female && i % 2 === 0) hairF(x, z, 1); }
      for (let i = 0; i < 8; i++) tree(-30 + i * 7, -12, 1.4, t);
      if (o.sign) popSign(u, 0.5, -1.5, 4.5, 1, 6.6, 1.05 * o.sign.length + 0.5, o.sign, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  // height / chest measurement (PST). o: {sign:[lines], female}
  measure: { bg: ['#6f9ccf', '#f0d9b0'], camf(u) { const s = ease(u); return { e: [2.5 - s * 2, 3, 12], c: [0, 2.8, 0] }; },
    fn(u, t, d, o) { lawnG('#8f9a6a'); box(0, 2.5, -4, 14, 5, 0.3, '#e8e2d2'); cyl(0.9, 1.6, -0.3, 0.06, 3.2, '#c9c9c9'); for (let i = 0; i < 12; i++) box(0.98, 0.4 + i * 0.22, -0.3, 0.12, 0.02, 0.06, '#b71c1c');
      const bar = 2.45 + Math.sin(t * 2) * 0.03 + (1 - ease(clamp(u / 1.2))) * 0.7; box(0.45, bar + 0.4, -0.3, 1.0, 0.06, 0.3, '#5f6a72'); person({ x: 0, z: 0, s: 1, t, pose: 'idle', shirt: '#2e7dd1' }); if (o.female) hairF(0, 0, 1);
      person({ x: -2.4, z: 0.6, s: 1.05, t: t + 2, pose: 'idle', ry: 0.6, khaki: !!o.khakiJudge, shirt: '#4e5b31', pant: '#4e5b31' });
      if (o.sign) popSign(u, 0.5, 0, 4.35, 0.5, 6, 1.05 * o.sign.length + 0.5, o.sign, '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
  // call to action with the right uniform. o: {who, cta, place}
  guide_cta: { bg: ['#2b3660', '#f2b48a'], camf(u) { const s = ease(u); return { e: [-2 + s * 4, 3.6, 15], c: [0, 3.6, 0] }; },
    fn(u, t, d, o) { guidePlace(o.place || 'ground', t, o.placeSign); const who = o.who || 'police'; for (let i = 0; i < 5; i++) guideWho(i === 2 && o.who2 ? o.who2 : who, -3.4 + i * 1.7, 1.4 + (i % 2) * 0.5, t + i, u > 0.4 + i * 0.12 ? 'salute' : 'idle', 1.1, i, o.female && i % 2 === 1);
      popSign(u, 0.5, 0, 5.6, 1.5, 7.6, 1.6, [o.cta || 'कमेंट करो'], '#b71c1c', '#ffffff', {}); } },
});

// ---------- 2026-12-12: hotel corridor (indoor CQB at night) — modes: fight | rescue | solo | intro ----------
// fight: commandos (backs to camera) exchange fire with foes at the far end; rescue: two commandos carry a wounded
// comrade (lying face-up at waist height) toward camera while one covers; solo: one commando advances alone;
// intro: one commando faces camera, o.sign = name board (<= 3 words per line).
Object.assign(TPL, {
  hotel_corridor: { bg: ['#0a0a12', '#3a2a20'], camf(u, t) { const s = ease(u), sh = Math.sin(t * 29) * 0.03; return { e: [2.4 - s * 2 + sh, 3.0 + sh, 11 - s * 4], c: [0, 1.7, -8] }; },
    fn(u, t, d, o) { const q = clamp(u / d), m = o.mode || 'fight', K = o.kit || 'black';
      box(0, -0.2, -6, 8.6, 0.4, 52, '#5a1e22'); box(0, -0.15, -6, 3, 0.32, 52, '#7a2a2e');
      box(-4.3, 3, -6, 0.3, 6.4, 52, '#cbb48c'); box(4.3, 3, -6, 0.3, 6.4, 52, '#cbb48c'); box(0, 6.3, -6, 8.9, 0.3, 52, '#3a3026');
      for (let i = 0; i < 9; i++) { const z = 14 - i * 5; ball(0, 6.05, z, 0.5, 0.18, 0.5, '#ffe2a0', { emis: 1, noShadow: 1 });
        box(-4.12, 2.1, z - 2.4, 0.08, 4.2, 1.6, '#5b3a22'); box(4.12, 2.1, z - 2.4, 0.08, 4.2, 1.6, '#5b3a22'); }
      box(0, 3, -31.6, 8.6, 6.4, 0.3, '#2a2018'); smoke(0.5, 0.5, -24, t, 6, 0.8);
      const foes = n => { for (let i = 0; i < n; i++) { const x = -1.6 + i * 3.2; foe({ x, z: -20 - i, ry: 0, s: 1, t: t + i, pose: 'hold', seed: 60 + i }); flash(x, 1.6, -19.2 - i, t + i * 0.6, 0.9); } };
      if (m === 'fight') { foes(2);
        for (let i = 0; i < 3; i++) { const x = -2.2 + i * 2.2, z = 1 - (i % 2) * 1.2 - q * 2; para({ x, z, ry: Math.PI, s: 1.05, t: t + i, pose: 'hold', kit: K, seed: i * 5 }); flash(x, 1.8, z - 0.9, t + i * 0.7, 0.8); }
        for (let i = 0; i < 6; i++) { const p = ((t * 2.2 + i * 0.17) % 1); if (i % 2) tracer(-2.2 + (i % 3) * 2.2, 1.8, -0.5, -1.6 + (i % 2) * 3.2, 1.6, -19.5, p, 1.4); else tracer(-1.6 + (i % 4 > 1) * 3.2, 1.6, -19.5, -2.2 + (i % 3) * 2.2, 1.8, 0, p, 1.4); } }
      if (m === 'rescue') { foes(1); const z = -7 + q * 4;
        para({ x: -1.6, z, ry: 0, s: 1.05, t, pose: 'walk', kit: K, seed: 7 }); para({ x: 1.6, z: z - 0.3, ry: 0, s: 1.05, t: t + 0.5, pose: 'walk', kit: K, seed: 8 });
        push(M(T(0.9, 1.25, z + 0.35), RY(Math.PI / 2), RX(-Math.PI / 2))); para({ s: 1.0, t: 0, pose: 'idle', kit: K, seed: 9 }); pop(); // wounded lies across, seen side-on
        para({ x: 2.4, z: z - 4, ry: Math.PI, s: 1.05, t: t + 1, pose: 'hold', kit: K, seed: 10 }); flash(2.4, 1.8, z - 4.9, t, 0.8);
        for (let i = 0; i < 3; i++) tracer(2.4, 1.8, z - 5, -1.6, 1.6, -19.5, (t * 2.3 + i * 0.33) % 1, 1.4); }
      if (m === 'solo') { foes(2); const z = 1 - q * 7; para({ x: 0, z, ry: Math.PI, s: 1.1, t, pose: q < 0.5 ? 'run' : 'hold', kit: K, seed: 3 }); flash(0, 1.85, z - 0.9, t, 0.9);
        for (let i = 0; i < 5; i++) { const p = ((t * 2.4 + i * 0.2) % 1); if (i % 2) tracer(0, 1.85, z - 1, -1.6 + (i % 4 > 1) * 3.2, 1.6, -19.5, p, 1.4); else tracer(-1.6 + (i % 3 > 0) * 3.2, 1.6, -19.5, 0.6, 1.8, z + 2, p, 1.4); } }
      if (m === 'intro') { para({ x: 0, z: 1.2, ry: 0, s: 1.15, t, pose: 'idle', kit: K, seed: 2 });
        if (o.sign) popSign(u, 0.5, 0, 4.4, -4, 3.6, 0.3 + 0.75 * [].concat(o.sign).length, [].concat(o.sign), '#14141c', '#ffd54f', { border: '#ffd54f' }); } } },
});

// ---------- 2026-12-12 19:xx: jungle_patrol (dense jungle, mist) — modes: patrol | ambush | track | river ----------
// patrol: single file of soldiers walks toward camera between dense trees; ambush: soldiers kneel in the undergrowth and fire
// at foes crossing a trail (foe colours, galti #23); track: lead soldier points at footprints on the trail, others follow;
// river: soldiers wade a jungle stream holding rifles high. o.kit (default olive), o.sign (<= 3 words/line), o.female.
function jungleBed(t, dense = 1, zMax = 99) { flatG('#3f5a30'); box(0, 0.01, 0, 2.4, 0.04, 80, '#6b5a3a'); // zMax: no trees/bushes nearer than this (keeps the camera out of canopies)
  for (let i = 0; i < 34 * dense; i++) { const side = i % 2 ? 1 : -1, x = side * (2.6 + (i * 1.7) % 9), z = 10 - (i * 2.3) % 46; if (z < zMax) tree(x, z, 1.5 + (i % 5) * 0.35, t); }
  for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1, z = 8 - i * 2.6; if (z < zMax) ball(side * (1.8 + (i % 3) * 0.6), 0.35, z, 1.1, 0.7, 1.0, i % 3 ? '#2f5a2a' : '#3d6b33'); }
  for (let i = 0; i < 6; i++) { const p = ((t * 0.05 + i / 6) % 1); ball(-12 + i * 5, 1.2, -26 + p * 4, 9, 1.6, 4, '#cfe0d0', { noShadow: 1, alpha: 0.18 }); } }
Object.assign(TPL, {
  jungle_patrol: { bg: ['#1f3a2c', '#9fbf8a'], camf(u, t, o) { const s = ease(u), m = (o && o.mode) || 'patrol';
      return m === 'ambush' ? { e: [3 - s * 4, 3.6, 8.5 - s * 1.5], c: [0, 1.0, -8] } : m === 'river' ? { e: [6 - s * 7, 3.6, 13 - s * 2], c: [0, 1, -3] } : m === 'track' ? { e: [4 - s * 3, 3.4, 9 - s * 1.5], c: [0, 1.0, -2] } : { e: [2.2 - s * 4.4, 3.0, 13 - s * 2], c: [0, 1.6, -6] }; },
    fn(u, t, d, o) { const q = clamp(u / d), m = o.mode || 'patrol', K = o.kit || 'olive';
      if (m === 'river') { flatG('#3f5a30'); box(0, 0.0, -3, 60, 0.12, 7, '#3f6f7a'); for (let i = 0; i < 24; i++) tree((i % 2 ? 1 : -1) * (3 + (i * 1.3) % 12), -10 - (i % 6) * 2.5, 1.7 + (i % 4) * 0.3, t); for (let i = 0; i < 12; i++) tree((i % 2 ? 1 : -1) * (9 + (i >> 1) * 1.6), 3 + (i % 3) * 1.6, 1.5, t);
        for (let i = 0; i < 5; i++) { const x = -6 + i * 2.6 + q * 4; para({ x, y: -0.55, z: -3 + Math.sin(i) * 0.6, ry: Math.PI / 2, s: 1, t: t + i, pose: 'hold', kit: K, seed: i * 4 }); }
        for (let i = 0; i < 5; i++) { const p = ((t * 0.7 + i / 5) % 1); draw(G.cyl, M(T(-6 + i * 2.6 + q * 4, 0.08, -3), S(0.5 + p * 1.4, 0.03, 0.5 + p * 1.4)), '#bfe3ea', { noShadow: 1, alpha: 0.6 * (1 - p) }); } }
      else { jungleBed(t, 1, m === 'patrol' ? 99 : -1.5);
        if (m === 'patrol') for (let i = 0; i < 6; i++) { const z = -14 + i * 2.2 + q * 8; para({ x: Math.sin(i * 1.7) * 0.3, z, ry: 0, s: 1, t: t * 0.9 + i, pose: 'walk', kit: K, seed: i * 3.3 }); if (o.female && i === 1) hairF(Math.sin(1.7) * 0.3, z, 1); }
        if (m === 'track') { for (let i = 0; i < 9; i++) box((i % 2 ? 0.18 : -0.18), 0.04, -1 - i * 0.7, 0.16, 0.02, 0.34, '#3a2e1c', { noShadow: 1 });
          para({ x: 1.5, z: 0.4, ry: -0.6, s: 1, t, pose: 'hold', kit: K, seed: 2 }); for (let i = 0; i < 3; i++) para({ x: 0.3 * (i % 2) - 0.6, z: -3.5 - i * 1.8 + q * 1.5, ry: 0, s: 1, t: t + i, pose: 'walk', kit: K, seed: 10 + i }); }
        if (m === 'ambush') { const fx = -10 + q * 12; for (let i = 0; i < 3; i++) foe({ x: fx + i * 1.8, z: -9, ry: Math.PI / 2, s: 0.95, t: t + i, pose: q > 0.45 ? 'run' : 'walk', seed: 70 + i });
          for (let i = 0; i < 4; i++) { const x = -3 + i * 2, z = 1 + (i % 2) * 0.8; push(M(T(x, -0.55, z))); para({ ry: Math.PI + 0.1, s: 1, t: t + i, pose: 'hold', kit: K, seed: 30 + i }); pop(); ball(x, 0.4, z - 0.9, 1.2, 0.8, 0.6, '#2f5a2a');
            if (q > 0.35) { flash(x, 1.3, z - 1, t + i * 0.7, 0.8); tracer(x, 1.3, z - 1, fx + (i % 3) * 1.8, 1.4, -9, (t * 2.3 + i * 0.27) % 1, 1.4); } } } }
      if (o.sign) popSign(u, 0.6, 0, 4.6, -2, 6, 1.05 * [].concat(o.sign).length + 0.3, [].concat(o.sign), '#14141c', '#ffd54f', { border: '#ffd54f' }); } },
});
