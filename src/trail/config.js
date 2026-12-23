// Everything that names this trail. The engine in src/ is shared by the PCT and CDT games; what differs lives in src/trail/ and data/.
const at = (T, m) => { for (let i = 1; i < T.length; i++) if (m <= T[i][0]) { const [a, v] = T[i - 1], [b, w] = T[i]; return v + (w - v) * (m - a) / (b - a); } return T[T.length - 1][1]; };
export const TRAIL = {
  id: 'cdt', short: 'CDT', name: 'Continental Divide Trail', repo: 'CDT', worker: 'continental-divide-trail', miles: '3,040.4',
  url: 'https://tonyispht.github.io/CDT/', github: 'https://github.com/tonyispht/CDT',
  marker: ['#1d4e89', '#f4efdf'],
  south: { name: 'the Mexican border', place: 'Crazy Cook, New Mexico', short: 'Mexico' }, north: { name: 'the Canadian border', place: 'Waterton Lake, Montana', short: 'Canada' },
  span: 'Mexico to Canada', flip: { mile: 1757.4, name: 'South Pass City', ride: 'Montana and the Winds are behind you. A ride and a very long bus trip take you back to South Pass City, to walk south across the Basin, through Colorado in the fall and on to Mexico.' }, zone: -105, zoneName: 'Mountain Time',
  routes: { nobo: 'Northbound: Mexico to Canada', sobo: 'Southbound: Canada to Mexico', flip: 'Flip-flop: South Pass City north to Canada, then back to walk south to Mexico' },
  start: { nobo: '2027-04-20', sobo: '2027-06-20', flip: '2027-06-15' },
  // honest advice on the plan sheet: when this plan meets snow, heat or the end of the season
  warnings({ route, start, mpd, total, days, north, dateFor, fmt, HF, md }) {
    const out = [], s = dateFor(start, 1), at = (p) => dateFor(start, Math.ceil(p / mpd) + 1), end = dateFor(start, days), late = (d) => md(d) > 925 || d.getUTCFullYear() > s.getUTCFullYear();
    if (route === 'nobo') {
      const c = at(797), w = at(1800); if (md(s) > 510) out.push('A start after early May walks through the New Mexico bootheel in its worst heat.');
      if (md(c) < 610) out.push(`You reach Cumbres Pass and the San Juans about ${fmt(c)}. Before mid-June they are deep in snow, with avalanche slopes. Most hikers wait, or carry snowshoes and an ice axe.`); if (md(w) > 901) out.push(`You reach the Wind River Range about ${fmt(w)}: snow can come any day in September.`);
      if (late(end)) out.push(`You would reach Canada about ${fmt(end)}. Glacier National Park often gets its first big snow in late September.`);
    } else if (route === 'sobo') {
      if (md(s) < 612) out.push('Before mid-June the passes in Glacier are steep with snow. Most southbound hikers start in the second half of June.');
      const w = at(total - 797); if (md(w) > 1005 || w.getUTCFullYear() > s.getUTCFullYear()) out.push(`You leave the San Juans behind only after about ${fmt(w)}, when winter arrives in Colorado.`);
    } else { const c = dateFor(start, north || Math.ceil((total - HF) / mpd)), j = dateFor(start, (north || Math.ceil((total - HF) / mpd)) + Math.ceil((HF - 1300) / mpd)); if (md(s) < 610) out.push('Before mid-June the Wind River passes are under snow.'); if (md(c) > 915) out.push(`You would reach Canada about ${fmt(c)}, late in the season.`); if (md(j) > 1001 || j.getUTCFullYear() > s.getUTCFullYear()) out.push(`You would walk into the Colorado high country about ${fmt(j)}, with winter on the way.`); }
    return out;
  },
  startDays: 3, canNote: ' (Rocky Mountain National Park requires one, and it stops a grizzly)', mpd: 20, grizzly: true, pineSquirrel: 'Red squirrel',
  // the share of the seasonal sources that still run on a day (md = month * 100 + day): New Mexico drinks from the snow in spring and from the monsoon in August
  seasonal: (m, md) => { const t = md < 301 || md > 1110 ? 0.85 : m < 797 ? (md > 710 && md < 1005 ? 0.75 : 0.78 - Math.max(0, md - 401) / 480) : m < 1536 ? 1.2 - Math.max(0, md - 701) / 480 : m < 1760 ? 0.95 - Math.max(0, md - 601) / 420 : 1.15 - Math.max(0, md - 715) / 380; return Math.max(0.08, Math.min(1, t)); },
  // how likely a day of wildfire smoke is, 0..1
  smoke: (m, md) => (md < 601 || md > 1005 ? 0 : m < 797 ? (md < 705 ? 0.2 : 0.05) : md < 715 ? 0.05 : (md > 801 && md < 920 ? 0.36 : 0.2) * (m > 1930 ? 1 : 0.6)),
  // parks where pets may not walk the trail: [from mile, to mile, park, where they are looked after, where you get them back]
  noPets: [[1374.9, 1402.7, 'Rocky Mountain National Park', 'Grand Lake', 'the Kawuneeche Valley'], [1980.6, 2048.3, 'Yellowstone National Park', 'Fox Park', 'the Idaho line'], [2944.6, 3040.4, 'Glacier National Park', 'East Glacier', 'the end of the trail']],
  broadleaf: 'aspen',
  plants: { joshua: 0 },
  adobe: (m) => m < 712,
  // the height where the trees give up, in metres, along the trail
  treeline: (m) => at([[0, 3500], [650, 3560], [850, 3600], [1100, 3580], [1350, 3440], [1500, 3330], [1800, 3190], [1950, 2990], [2100, 2880], [2300, 2850], [2470, 2740], [2650, 2600], [2800, 2280], [2925, 2100], [3040, 2030]], m),
  // campfires on an ordinary night: not in the desert, not in the Basin, not in fire season (md = month * 100 + day)
  fires: (m, md) => m > 640 && !(m > 1570 && m < 1757) && (m < 797 ? md < 515 || md > 725 : m < 1536 ? md < 715 || md > 901 : md < 720 || md > 912),
  // snowmelt in the creeks, 0..1, by the hour: highest in the evening, lowest just after dawn
  meltPeak: (m) => (m < 797 ? 425 : m < 1536 ? 610 : m < 1757 ? 510 : m < 2100 ? 622 : 608),
  melt: (m, md, h) => { const t = Math.floor(md / 100) * 30.4 + (md % 100), P = m < 640 ? [120, 14, 0.12] : m < 797 ? [142, 16, 0.6] : m < 1536 ? [192, 20, 0.95] : m < 1757 ? [162, 20, 0.3] : m < 2050 ? [203, 21, 1] : m < 2750 ? [186, 20, 0.6] : [190, 20, 0.9]; return P[2] * Math.exp(-(((t - P[0]) / P[1]) ** 2)) * (0.72 + 0.28 * Math.cos((h - 19) / 24 * 6.283)); },
  bugs: (m, md) => (m > 797 && m < 1536 && md > 625 && md < 808) || (m > 1536 && m < 1640 && md > 605 && md < 725) || (m > 1757 && m < 2060 && md > 625 && md < 820) || (m > 2060 && md > 618 && md < 810),
  noFires: 'No campfires here at this time of year.',
  // grizzlies fatten up on berries in late summer
  bearBerries: (m) => m > 1880,
  // how full the camps are, 0..1: a few hundred thru-hikers a year, the Colorado Trail in July, and the national parks in summer
  crowd: (m, n) => { const w = (d, a, s) => a * Math.exp(-(((n - d) / s) ** 2)); return Math.min(1, w(112 + m / 20, 0.42, 24) + w(172 + (3040 - m) / 20, 0.24, 22) + (n > 172 && n < 262 ? ((m > 930 && m < 1265) ? 0.4 : m > 1370 && m < 1403 ? 0.45 : m > 1800 && m < 1870 ? 0.3 : m > 1980 && m < 2046 ? 0.4 : m > 2944 ? 0.55 : 0) : 0)); }
};
