// scene list for this story; one entry per B interval. Extra templates may be added to TPL here.
const STORY = [
  { tpl: 'hook_mg', o: { kit: 'olive' } },
  { tpl: 'location', o: { place: 'नूरानांग', near: 'तवांग के पास' } },
  { tpl: 'trench_fire', o: { kit: 'olive' } },
  { tpl: 'names', o: { kit: 'olive', names: [
    { at: 1.67, lines: ['राइफलमैन', 'जसवंत सिंह रावत'] }, { at: 3.36, lines: ['लांस नायक', 'त्रिलोक सिंह नेगी'] }, { at: 5.22, lines: ['राइफलमैन', 'गोपाल सिंह गुसाईं'] }] } },
  { tpl: 'crawl_grab', o: { kit: 'olive', grabAt: 4.3 } },
  { tpl: 'carry_back', o: { kit: 'olive' } },
  { tpl: 'medal_mvc', o: { honour: 'बैटल ऑनर: नूरानांग', honourAt: 3.7 } },
  { tpl: 'memorial', o: {} },
  { tpl: 'cta_salute', o: { kit: 'olive', cta: 'अगली कहानी?' } },
];
