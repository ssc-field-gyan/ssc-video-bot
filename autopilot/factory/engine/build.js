// builds the scene clock from STORY (story.js) + B (data.js)
const SC = STORY.map((s, i) => { const T0 = TPL[s.tpl]; if (!T0) throw new Error('unknown template ' + s.tpl); return { bg: (s.o && s.o.bg) || (T0.bgOf && T0.bgOf(s.o || {})) || (s.o && (s.o.plains || s.tpl === 'location') ? ['#5f92cc', '#efe0c0'] : T0.bg), a: B[i], b: B[i + 1], num: s.o && s.o.num, camf: (u, t) => T0.camf(u, t, s.o || {}), fn: (u, t, d) => T0.fn(u, t, d, s.o || {}) }; });
if (SC.length !== B.length - 1) console.log('WARN scenes', SC.length, 'vs intervals', B.length - 1);
