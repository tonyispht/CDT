// The Continental Divide Trail's year: temperatures fitted to weather stations near the trail (Lordsburg, Silver City, Cuba, Wolf Creek Pass, Leadville, Grand Lake, Rawlins,
// Pinedale, Old Faithful, Butte, East Glacier), the rise and fall of the snow line, and how often it storms. All tables run January to December, mid-month values. Pure numbers.
export const HIGH = [37, 41, 49, 57, 66, 78, 84.5, 82, 74, 61, 46, 37], REF = { lat: 40, ele: 2000 };            // daily highs in °F at that latitude and height
export const PER_LAT = [1.6, 1.55, 1.5, 1.45, 1.4, 1.2, 1.0, 1.0, 1.2, 1.35, 1.5, 1.6], PER_KM = [8, 9, 11, 12.5, 13.5, 13.5, 13, 13, 12.5, 11.5, 9.5, 8], SWING = 15;      // colder per degree north, per 1000 m up; half the day-night swing
export const SNOWLINE = { lat: 37.5, per: 145, m: [2350, 2350, 2500, 2850, 3250, 3700, 4400, 5400, 5000, 3300, 2700, 2400] };        // metres above which snow lies at that latitude, and how much lower it is for each degree north
const mix = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
const FR = { nm: [0.3, 0.3, 0.28, 0.16, 0.12, 0.06, 0.06, 0.08, 0.14, 0.18, 0.22, 0.3], co: [0.62, 0.62, 0.66, 0.56, 0.42, 0.18, 0.1, 0.12, 0.24, 0.36, 0.52, 0.6], wy: [0.55, 0.55, 0.58, 0.55, 0.52, 0.35, 0.16, 0.18, 0.32, 0.4, 0.5, 0.55], mt: [0.7, 0.68, 0.64, 0.6, 0.6, 0.55, 0.24, 0.26, 0.4, 0.5, 0.64, 0.7] };
const ST = { nm: [0, 0, 0.01, 0.03, 0.08, 0.18, 0.5, 0.52, 0.28, 0.08, 0.01, 0], co: [0, 0, 0, 0.03, 0.14, 0.26, 0.5, 0.48, 0.22, 0.04, 0, 0], wy: [0, 0, 0, 0.02, 0.12, 0.22, 0.27, 0.25, 0.1, 0.01, 0, 0], mt: [0, 0, 0, 0.02, 0.12, 0.22, 0.22, 0.2, 0.08, 0.01, 0, 0] };
// m: month 0..11. A dry, windy spring in New Mexico, then the summer monsoon there and in Colorado: storms build over the Divide almost every July afternoon
export function storms(m, lat) {
  const p = (F) => (lat < 37 ? mix(F.nm[m], F.co[m], (lat - 35.6) / 1.4) : lat < 42 ? mix(F.co[m], F.wy[m], (lat - 40.6) / 1.4) : mix(F.wy[m], F.mt[m], (lat - 44.2) / 1.8));
  return { front: p(FR), storm: p(ST), cool: [15, 15, 15, 14, 13, 12, 9, 9, 12, 14, 15, 15][m], len: m > 8 || m < 5 ? 11 : 6, fog: lat > 46 ? 0.1 : 0.04, monsoon: lat < 40.5 && m > 5 && m < 9 ? 1 : 0 };
}
// how green the grass is (0..1) and how much is in flower: New Mexico greens up with the monsoon, the mountains after the snow goes
export function ground(n, lat, ele, melt) {
  const S = Math.max(0, Math.min(1, (36.6 - lat) / 0.8)), hi = Math.max(0, Math.min(1, (ele - 2500) / 400)), cure = 150 + ele * 0.028 + (lat - 37) * 1.2;
  const mount = Math.max(0, Math.min(1, (n - melt) / 16)) * Math.max(0, Math.min(1, (cure + 16 - n) / 28)), rainy = Math.max(0, Math.min(1, (n - 198) / 18)) * Math.max(0, Math.min(1, (282 - n) / 26)), green = Math.max(mount * (1 - S * (1 - hi)), rainy * S * 0.9);
  const peak = S > 0.5 && hi < 0.5 ? 236 : Math.max(melt + 26, cure - 40), flower = Math.exp(-(((n - peak) / 22) ** 2)) * 0.62 + 0.06;
  return { green, flower };
}
