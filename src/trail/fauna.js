// Who lives beside the Continental Divide Trail. Weights, not chances: the bigger the number, the more often you meet one.
// c: { mi, bio (habitat), month 0-11.99, hour, night, rain, temp, open 0..1, high 0..1, snow }
const dry = (b) => /creosote|mojave|chihua|sagescrub|saltbush|playa/.test(b), brush = (b) => /chap|sagebrush|mtnshrub|pj|grass|oak/.test(b), wet = (b) => /rainforest|sprucefir|mtnhem|parkland/.test(b), talus = (b) => /rock|tundra|parkland|lava/.test(b), woods = (b) => /con|fir|lodge|hem|forest|oak|ponderosa|aspen|eastcasc|limber/.test(b), open = (b) => /sagebrush|saltbush|grass|meadow/.test(b);
const on = (m, ...R) => R.some(([a, b]) => m > a && m < b);
// herds well off the trail (src/wildlife.js): [kind, smallest group, largest, how far off, weight(c)]
export const HERDS = [
  ['deer', 1, 4, 1, (c) => (dry(c.bio) ? 0.25 : 0.8)],
  ['elk', 4, 9, 1.6, (c) => (on(c.mi, [195, 300], [370, 420], [640, 670], [712, 1575], [1757, 2925]) && !dry(c.bio) ? (c.mi > 1400 && c.mi < 1540 ? 1 : 0.6) : 0)],
  ['pronghorn', 3, 9, 2, (c) => (open(c.bio) || dry(c.bio) ? (on(c.mi, [1560, 1800]) ? 1.6 : on(c.mi, [0, 150], [290, 520], [2100, 2310]) ? 0.6 : 0) : 0)],
  ['horse', 3, 8, 2.2, (c) => (on(c.mi, [1600, 1756]) ? 0.8 : on(c.mi, [712, 760]) ? 0.12 : 0)],
  ['cow', 3, 8, 1.2, (c) => (on(c.mi, [0, 160], [280, 500], [540, 640], [672, 760], [1575, 1760], [2110, 2300], [2520, 2760]) ? (c.high > 0.5 ? 0.2 : 0.9) : 0)],
  ['bighorn', 3, 7, 1.5, (c) => (on(c.mi, [830, 1000], [1085, 1160], [1255, 1345], [1385, 1392], [1840, 1870], [2820, 2850], [2943, 3030]) ? 0.6 : 0)],
  ['goat', 2, 5, 1.4, (c) => (on(c.mi, [926, 965], [1090, 1175], [1225, 1300], [2430, 2485], [2820, 2842], [2943, 3030]) ? 0.9 : 0)],
  ['bison', 2, 6, 2.2, (c) => (on(c.mi, [2018, 2046]) ? 1.8 : 0)],
  ['moose', 1, 2, 1.6, (c) => ((on(c.mi, [1370, 1570], [1757, 2480], [2780, 3040]) && /riparian|wet|meadow|spruce|lodge|willow/.test(c.bio)) ? 0.5 : 0)],
  ['turkey', 3, 7, 1, (c) => (/oak|ponderosa/.test(c.bio) && c.mi < 780 ? 0.6 : 0)],
  ['coyote', 1, 2, 1.3, (c) => (dry(c.bio) || brush(c.bio) ? 0.45 : 0.15)],
  ['wolf', 1, 4, 2.4, (c) => (on(c.mi, [190, 300], [1880, 2130], [2300, 2925]) ? 0.08 : 0)],
  ['griz', 1, 1, 2.4, (c) => (c.mi > 1850 ? (c.mi > 2750 || (c.mi > 1890 && c.mi < 2110) ? 0.2 : 0.06) : 0)],
  ['bear', 1, 1, 1.7, (c) => (on(c.mi, [165, 300], [640, 1560], [1757, 3040]) ? 0.12 : 0)],
  ['lion', 1, 1, 1.9, (c) => (c.mi < 1000 ? 0.02 + 0.03 * c.dusk : 0.015)]
];
// the small ones right by the path (src/smallwild.js). day, low (sun low), warm, dryAir, out (the season they are about), north: see there
export const SMALL = (c, { day, low, warm, dryAir, out }) => {
  const b = c.bio, D = dry(b), T = talus(b), w = {}, sunny = out * warm * dryAir * day, awake = c.month > 3.8 && c.month < 9.2 ? 1 : 0, cold = Math.max(0, Math.min(1, (c.temp - 12) / 16)), hills = c.mi > 640 && !(c.mi > 1575 && c.mi < 1757);
  w.squirrel = day * dryAir * cold * (/oak|ponderosa/.test(b) && c.mi < 800 ? 0.9 : 0); w.redsquirrel = day * dryAir * cold * (woods(b) && !/oak|ponderosa/.test(b) ? 1.3 : 0);
  w.mantled = day * dryAir * awake * (hills && (woods(b) || T) ? 0.9 : 0); w.chipmunk = day * dryAir * awake * (woods(b) ? 1.0 : T ? 0.5 : c.mi > 1575 && c.mi < 1757 ? 0.3 : 0);
  w.marmot = day * dryAir * awake * (c.mi > 797 && hills && (T || /meadow/.test(b)) ? 1.5 : 0); w.pika = day * awake * (T && c.mi > 797 && hills ? 1.4 : 0);
  w.rabbit = Math.max(low, 0.14 * day) * (brush(b) || D ? 0.8 : 0.12); w.jack = Math.max(low, 0.2 * day) * (D || /sagebrush|grass|pj/.test(b) ? 1.0 : 0); w.hare = Math.max(low, 0.1) * (c.mi > 797 && wet(b) ? 0.9 : 0);
  w.grouse = day * (c.mi > 797 && woods(b) ? 0.4 : 0);
  w.rattler = sunny * (c.mi < 640 || (c.mi > 672 && c.mi < 712) ? 0.32 : c.mi > 1590 && c.mi < 1750 ? 0.1 : 0); w.gopher = sunny * (c.mi < 720 || (c.mi > 1575 && c.mi < 1757) ? 0.32 : 0); w.king = sunny * (c.mi < 400 ? 0.12 : 0); w.mtnking = sunny * (c.mi > 100 && c.mi < 300 && /con|oak|ponderosa/.test(b) ? 0.14 : 0); w.garter = sunny * (/meadow|riparian|wet/.test(b) || c.mi > 1757 ? 0.3 : 0.04);
  w.fencelizard = sunny * (c.high < 0.5 && c.mi < 790 ? 1.0 : 0); w.sideblotch = sunny * (D && c.mi < 640 ? 1.1 : 0); w.horned = sunny * (!woods(b) && (c.mi < 640 || (c.mi > 1575 && c.mi < 1757)) ? 0.6 : 0); w.skink = sunny * (c.mi > 95 && c.mi < 640 && woods(b) ? 0.25 : 0);
  return w;
};
export const FROGS = ['chorus', 'toad'];
export const MARMOT = (mi) => (mi > 2925 ? 'hoary' : '');
// birds of prey, ravens and owls (src/raptors.js): circling overhead, and sitting on a branch by the path. c as above
export const BIRDS_SKY = (c) => { const fair = (1 - Math.min(1, c.rain * 2)) * (1 - c.night), summer = c.month > 2.5 && c.month < 9 ? 1 : 0.05, D = dry(c.bio) || brush(c.bio) || open(c.bio); return { redtail: fair * (D ? 0.55 : 0.35), vulture: fair * summer * (c.mi < 800 ? 0.55 : 0.2), golden: fair * (D || c.high ? 0.4 : 0.12), eagle: fair * (c.mi > 1757 ? 0.2 : 0.05), raven: fair * (0.35 + 0.25 * c.high), peregrine: fair * 0.07 }; };
export const BIRDS_TREE = (c) => { const day = 1 - c.night; return { greathorn: c.night * 0.8, barnowl: c.night * (c.mi < 640 && !c.high ? 0.2 : 0), raven: day * 0.4, redtail: day * (c.high ? 0.04 : 0.12), golden: day * 0.04 }; };
export const BIRD_FACT = {};
