// The trailer (open the game with ?trailer): it plays itself through these places. One line to change a place, a time or a caption.
//   mile, dur (seconds)   hour: [from, to], clock hours or 'r+0.5' / 's-1.2' / 'n+1' = relative to sunrise / sunset / solar noon there
//   wx: 'clear' | 'fog' | 'rain' | 'snow'   walk: the hiker walks   cam: yaw (0 behind, 1.57 beside, 3.14 in front), pitch, dist (metres), fov, each [from, to]
//   drone: a free camera in the path's own frame, [ahead, right, up] in metres   cap: kicker (the feature), title (the place), note (a real detail)
const S = (id, mile, dur, hour, yaw, dist, fov, kicker, title, note, o = {}) => ({ id, mile, dur, hour, wx: o.wx || 'clear', walk: o.walk ?? true, hit: o.hit, big: o.big, end: o.end, fire: o.fire, cam: { yaw, pitch: o.pitch || [0.06, 0.05], dist, fov }, cap: { kicker, title, note, ...(o.cap || { auto: 1 }) } });
export const SCENES = [
  S('south', 0.03, 9, ['r+0.2', 'r+0.9'], [0.4, 1.2], [4.5, 6.5], [50, 52], 'THE CONTINENTAL DIVIDE TRAIL', 'Every mile of it', 'The Crazy Cook monument, the end of a very long dirt road', { hit: 1, cap: { sub: '3,040.4 miles · Mexico to Canada', big: 1 } }),
  S('malpais', 505, 7, ['s-1.2', 's-0.3'], [2.5, 3.1], [5.5, 4.5], [50, 47], '700 MILES OF NEW MEXICO', 'El Malpais', 'Cairn to cairn over black lava'),
  S('ghost', 700.5, 7, ['r+0.5', 'r+1.3'], [0.5, 1.0], [6, 8], [52, 54], 'EVERY SECTION LOOKS DIFFERENT', 'Red rock near Ghost Ranch', 'Fifty-nine kinds of country, drawn from the national vegetation map'),
  S('sanjuan', 943.5, 8, ['r+1.4', 'r+2.3'], [2.4, 3.1], [7, 5.5], [52, 48], 'COLORADO, ABOVE THE TREES', 'The San Juan Mountains', 'Off the ridge by noon: storms build almost every July afternoon', { hit: 1 }),
  S('grays', 1288.62, 9, ['r+1.6', 'r+2.6'], [0.5, 1.3], [6, 8.5], [52, 56], 'TRUE TO SCALE', 'Grays Peak', '14,278 feet: the trail goes right over the top', { hit: 1 }),
  S('basin', 1690, 7, ['s-0.6', 's+0.1'], [0.3, 0.9], [6, 9], [52, 56], 'NO WATER, NO SHADE, NO TREES', 'The Great Divide Basin', 'Rain that falls here never reaches an ocean'),
  S('winds', 1845.2, 8, ['r+0.5', 'r+1.3'], [0.4, 1.1], [6, 8], [52, 56], 'LIDAR LAND, TREE BY TREE', 'The Wind River Range', 'Fremont Peak over the Highline'),
  S('camp', 1868.6, 8, ['s-0.4', 's+0.4'], [0.6, 1.4], [7, 9], [52, 56], '482 CAMPS', 'An evening by the Green River', 'Pitch your tent anywhere, cook, hang your food, listen for bears', { fire: 1 }),
  S('geyser', 2032.5, 8, ['r+0.8', 'r+1.6'], [0.2, 0.7], [6, 8], [52, 54], 'REAL LANDMARKS AT THEIR REAL MILES', 'Old Faithful', 'The trail walks through the whole geyser basin'),
  S('wall', 2826.5, 8, ['r+0.8', 'r+1.8'], [0.5, 1.2], [6, 9], [52, 57], 'WEATHER, WILDLIFE AND SEASONS', 'The Chinese Wall', 'A thousand-foot limestone cliff, and grizzlies in the meadows', { hit: 1 }),
  S('piegan', 2996.8, 9, ['s-1.6', 's-0.6'], [0.4, 1.3], [6, 9], [52, 57], 'GLACIER NATIONAL PARK', 'Piegan Pass', 'Red and green rock a billion years old', { hit: 1 }),
  S('north', 3040.2, 9, ['n-1', 'n+0.4'], [1.5, 2.6], [7, 5], [52, 48], 'THE END OF THE TRAIL', 'The Canadian border', 'A line cut through the forest beside Waterton Lake', { hit: 1, big: 1 }),
  S('end', 1847.1, 8, ['s-0.7', 's-0.1'], [1.2, 1.8], [9, 12], [52, 58], '', 'CONTINENTAL DIVIDE TRAIL', 'Free to play in your browser · tonyispht.github.io/CDT', { walk: false, end: 1, cap: { sub: 'Hike the whole thing, mile by mile', big: 1, last: 1 } })
];
