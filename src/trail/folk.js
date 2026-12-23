// The people and animals you keep running into on this trail. The hikers and their register notes are invented.
export const NAMES = ['Windmill', 'Cairn', 'Slowpoke', 'Lantern', 'Blister King', 'Kettle', 'Pronghorn', 'Sunny Side', 'Root Beer', 'Alternate', 'Piñon', 'Two Sticks', 'Snowshoe', 'Night Owl', 'Gravy', 'Dusty', 'Cowboy Camp', 'Geyser', 'Eight Liters', 'Compass'];
// four hikers you meet again and again (the ids are their looks in people/looks.js)
export const HIKERS = [
  { id: 'moss', name: 'Watershed', coat: 0x4f6b3a, pack: 0x6b4a2a, about: 'a retired river guide who tells you which ocean every puddle belongs to',
    lines: ['Spit left, it goes to the Pacific. Spit right, the Atlantic. I’ve been doing it since Mexico.', 'I ran rivers for thirty years. Thought I should see where they come from.', 'Slow is fine. The snow up here takes a year to reach the sea.'] },
  { id: 'tinman', name: 'Waypoint', coat: 0x3d5470, pack: 0x2f3236, about: 'a mapmaker who still gets lost, and enjoys it',
    lines: ['There’s a tread here. I’m sure there was a tread here.', 'Twenty-four dry miles, so six liters. Unless the stock tank has a cow in it. Then eight.', 'Three alternates to choose from. I made a flow chart. It has a loop in it.'] },
  { id: 'juniper', name: 'Thunder', coat: 0x7a4560, pack: 0x35596b, about: 'a fast hiker who is always just ahead of the storm',
    lines: ['Off the ridge by noon. That’s the whole secret of Colorado.', 'Next town has a hot spring AND a taco truck. I may stay there.', 'I cowboy camped again. Something large sniffed my hat. I chose not to look.'] },
  { id: 'biscuit', name: 'Green Chile', coat: 0x8a5a2c, pack: 0x55422f, about: 'a cook from Hatch who puts chile on everything',
    lines: ['Tortilla, cheese, green chile. You’re welcome.', 'Cook here, sleep a hundred yards over there. Bears read menus.', 'Trail magic at the next road, I heard. Or that was a mirage. There’s been a lot of those.'] }
];
export const TALK = {      // what they say while they walk with you
  moss: ['Hold up. This drip is going to New Orleans. Everyone hold up.', 'I used to be asleep in a hammock at this hour. Look at us.'], tinman: ['We’re averaging 2.7. That includes the half hour in the wrong valley.', 'Is that a cairn, or is that just three rocks? Is there a difference?'],
  juniper: ['See that cloud? I don’t like that cloud.', 'If the next town has pancakes I am moving there.'], biscuit: ['Dinner tonight is a surprise. It’s also green chile.', 'I’ve been carrying this chile for you people since Hachita.']
};
export const NOTES = ['Carried eight liters. Needed five. Drank all eight anyway.', 'The water in the tank was green. So am I, now.', 'Shared a stock tank with eleven cows. They were very polite.', 'Slept nine hours. Personal best.', 'If you find a green glove, it has a friend who misses it.', 'Followed the cairns. Then followed some rocks that were not cairns.',
  'Lightning at 11, 12, 1, 2 and 3. I lay in a ditch and thought about my choices.', 'Day hikers gave me strawberries. I may cry.', 'Knees have filed a formal complaint.', 'Elk bugled all night. It sounds like a rusty gate falling in love.', 'Zero day tomorrow. Do not try to stop me.', 'Saw nobody for four days. Then two people. It felt crowded.', 'Took the alternate. Then took the alternate of the alternate.', 'Feet: bad. Views: absurd. Net: good.', 'Bear track over my own shoe print. Fresh. Singing loudly now.', 'Walked in two oceans’ worth of rain today.'];
export const AUTHORS = ['Barbed Wire', 'Old Boots', 'Hummingbird', 'Dr. Socks', 'Meander', 'Pickles', 'Snail Mail', 'Mirage', 'Sweet Tea', 'Bighorn', 'Cache Money', 'Lost Again'];
export const HYPNO = ['You are doing better than you think. Keep walking.', 'Look into the spiral... you feel an overwhelming urge to drink some water.', 'Whoever reads this: you have excellent socks.', 'Every mile is a free trance. Breathe out slowly.', 'Warning: this camp makes you sleep like a log. Side effects include pancakes.', 'Proud of you for being out here. Seriously.', 'When you read this, your pack gets 2 lb lighter. Results may vary.', 'The trail believes in you. So do I.', 'Coded half a game on a Steam Deck up here. Highly recommend.'];
// [every how many miles, chance]; where(kind, mile) says whether they live there
export const RATE = { hiker: [11, 0.7], magic: [44, 0.6], fork: [24, 0.6], bear: [38, 0.6], elk: [27, 0.6], goat: [21, 0.6], moose: [33, 0.62], griz: [41, 0.62], bison: [9, 0.75] };
export const bearCountry = (m) => (m > 165 && m < 300) || (m > 640 && m < 1570) || m > 1757;
const inn = (m, ...R) => R.some(([a, b]) => m > a && m < b);
export const where = (kind, m, luck) => (kind === 'bear' ? inn(m, [165, 300], [640, 1560], [1757, 1885]) || (m > 1885 && luck < 0.3) : kind === 'griz' ? m > 1890 : kind === 'elk' ? inn(m, [200, 300], [640, 670], [712, 1560], [1890, 2925]) : kind === 'goat' ? inn(m, [926, 965], [1090, 1175], [1225, 1300], [2430, 2485], [2950, 3028]) : kind === 'moose' ? inn(m, [1395, 1560], [1860, 2030], [2050, 2480], [2950, 3036]) : kind === 'bison' ? inn(m, [2019, 2044]) : kind === 'fork' ? m > 30 : true);
export const SNAKES = [[3, 200], [280, 640], [672, 712], [1600, 1740]];       // rattlesnake country
export const BERRIES = [[1960, 3036, 'huckleberries', 725, 915], [800, 1560, 'strawberries', 705, 815]];      // [from mile, to mile, kind, from month-day, to]
// round the fire (or the lamp): one-liners, and little conversations between A, B and C
export const CHAT = [
  '“Is that your first hundred miles? Don’t worry, your feet toughen up. Mostly.”', '“Anyone know if the next tank has water in it? Anyone know if the next tank has a cow in it?”', '“I did thirty today. Never again. Okay, tomorrow again.”', '“Pass the peanut butter.”',
  '“There’s a pie place in Pie Town. I don’t know what else you need to know.”', '“Food’s hung over there, tents over here, and nobody eats a candy bar in bed.”', '“My trail name is Soggy. I got it in a desert. Don’t ask.”', '“Look at that sky. There isn’t a light bulb between here and it.”',
  '“Hiker midnight is nine o’clock. Goodnight, everybody.”', '“How many liters are you carrying? …Okay, now I’m nervous.”', '“You’re the first person I’ve seen since Tuesday.”', '“Embrace the brutality. Somebody told me that. I’d like a word with them.”'
];
export const FIRE_NAMES = ['Soggy', 'Two Socks', 'Pebbles', 'Sunrise', 'Ranger Rick', 'Mac & Cheese', 'Tumbleweed', 'Half Pint', 'Duct Tape', 'Moonpie', 'Sherpa', 'Mirage', 'Granola', 'Wrongway', 'Barbed Wire', 'Eight Liters'];
export const TALKS = [
  [['A', 'What are you cooking? That smells unreal.'], ['B', 'Ramen with a whole bag of tortilla chips crushed in. Don’t knock it.'], ['A', 'No judgment. I put peanut butter in my oatmeal and cry happy tears.'], ['B', 'Trade you a spoonful of chips for a spoonful of peanut butter?'], ['A', 'Deal.']],
  [['A', 'How far is the next water?'], ['B', 'Twenty-four miles. Unless the windmill is turning. Which it is. Or isn’t.'], ['A', 'That is not an answer.'], ['B', 'That is the most accurate thing anyone will tell you all week.']],
  [['A', 'You know B? Walked four miles back to return somebody’s phone.'], ['B', 'Anyone would have.'], ['A', 'Nope. I would have waved it at the sky.'], ['B', 'Pay it forward, that’s the whole trail.']],
  [['A', 'Which way did you come?'], ['B', 'The official way. You?'], ['A', 'The other way. Then a road. Then, I think, somebody’s ranch.'], ['B', 'That’s also the official way.']],
  [['A', 'I nearly stepped on a rattlesnake today.'], ['B', 'How close?'], ['A', 'Close enough to apologize to it. It was very polite about it.'], ['B', 'They never read the guidebook. They just live here.']],
  [['A', 'My hair stood up today. On the ridge. All of it.'], ['B', 'And?'], ['A', 'And I found out I can still sprint.'], ['B', 'Off the high ground by noon. Every day. No exceptions.']],
  [['A', 'My feet hurt less today. Is that a lie the trail tells?'], ['B', 'No, that’s real. Week two, your body gives up arguing.'], ['A', 'Then I’m getting a second dinner as a reward.']],
  [['A', 'A marmot chewed my trekking pole handles off while I was looking at a lake.'], ['B', 'Ha! They want the salt.'], ['A', 'It looked me right in the eye the whole time.'], ['B', 'Power move.']],
  [['A', 'If I pour this water out right here, where does it go?'], ['B', 'Half to the Gulf of Mexico, half to California.'], ['A', '…I’m going to need a minute.'], ['B', 'Everybody does.']],
  [['A', 'Okay, hot take: the best part of the day is taking off your shoes.'], ['B', 'Second best. First is the first clean water after a week of cow.'], ['A', 'I will not be taking questions.']],
  [['A', 'Do you talk to yourself out here?'], ['B', 'I sing. For the bears. They hate it.'], ['A', 'What do you sing?'], ['B', 'One song. I only know the chorus. It’s been nine hundred miles.']],
  [['A', 'Trail magic at the road today. Ice-cold sodas!'], ['B', 'I got there as the cooler was empty. Heartbreak.'], ['A', 'Here, I saved you one. I’m not a monster.'], ['B', 'You’re my favorite hiker.']],
  [['A', 'I sent my snowshoes home.'], ['B', 'I bought my snowshoes today.'], ['A', '…One of us is going to be very wrong.'], ['B', 'That is what makes it the Divide.']]
];
export const NIGHT = ['Coyotes sing on the far side of the valley, close and then far.', 'A great horned owl talks to another one until two in the morning.', 'Elk walk through camp in the dark, breathing, their ankles clicking.', 'The Milky Way is so bright you can see your own hands.', 'Something small runs over your sleeping bag, stops, thinks about it, and runs on.', 'The wind drops at midnight, and the quiet wakes you up.', 'You get up at three and there are more stars than sky.', 'Heat lightning flickers behind the next range, too far off to hear.'];

// what passing hikers say about the place you are in: [does it fit?, lines]. c is described in passerby.js
export const PASSERS = [
  [(c) => c.mi < 60 && c.dir > 0, ['“Just started? Me too! The shuttle ride out here nearly killed me.”', '“Next stop, Canada!”', '“Only three thousand miles to go. When you say it fast it’s nothing.”', '“Is this the trail? I’ve been following signposts. Is that a signpost, or is that a yucca?”']],
  [(c) => c.mi > 60 && c.mi < 160, ['“There’s a cow standing in the water. Drink from the other side.”', '“Everything here has a thorn on it. I sat on three of them.”']],
  [(c) => c.mi > 200 && c.mi < 300, ['“The canyon! Forty crossings! I stopped taking my shoes off at two.”', '“I can hear water. I just stood there and listened to it.”']],
  [(c) => c.mi > 380 && c.mi < 470, ['“Pie Town. There’s pie. I had four kinds.”', '“You can stay at a house covered in toasters. I didn’t dream it. I have pictures.”']],
  [(c) => c.mi > 500 && c.mi < 513, ['“This lava eats shoes. Follow the cairns, and don’t blink.”']],
  [(c) => c.mi > 600 && c.mi < 640, ['“Those mesas! It’s like walking on the edge of a cake.”']],
  [(c) => c.mi > 688 && c.mi < 712, ['“Look at the color of those cliffs. No wonder that painter never left.”']],
  [(c) => c.mi > 780 && c.mi < 1000, ['“The San Juans! I’ve been above eleven thousand feet for a week. My lips are blue and I love it.”', '“I postholed for six hours. That’s when the snow lets you through to the hip. You’ll see.”', '“Off the ridge by noon. The thunder here has an appointment.”']],
  [(c) => c.mi > 1000 && c.mi < 1240, ['“The Colorado Trail people have such clean clothes.”', '“Lake Ann Pass was a wall. A pretty wall.”', '“A marmot ate my hat strap. I respect him.”']],
  [(c) => c.mi > 1265 && c.mi < 1345, ['“Grays Peak! The trail goes right over the top of it. Who thought of that?”', '“Fourteen thousand feet. I said something profound up there, but nobody could hear me over the wind.”']],
  [(c) => c.mi > 1575 && c.mi < 1757, ['“The Basin. Rain that falls here never gets to an ocean. Neither, it feels like, will I.”', '“I’ve been walking toward that hill since yesterday.”', '“Wild horses! They ran along with me for a minute. A whole minute.”', '“It’s flat. It’s windy. I had a long talk with an antelope.”']],
  [(c) => c.mi > 1798 && c.mi < 1884, ['“The Winds. I’ve run out of words. I’ve been saying ‘dang’.”', '“I swam in three lakes today and I’m still not clean.”', '“There were so many mosquitoes that they had mosquitoes.”']],
  [(c) => c.mi > 1890 && c.mi < 2050, ['“Did you see the creek that splits in two? One half goes to each ocean!”', '“Fresh tracks. Big ones. With claws. I’m going to sing now.”', '“I got to the geyser with one minute to spare. Then I had two ice creams.”']],
  [(c) => c.mi > 2050 && c.mi < 2420, ['“One foot in Idaho, one foot in Montana, all day long.”', '“This fence line goes straight up. Everything out here goes straight up.”', '“Lewis and Clark came over that pass and said something like ‘oh no, more mountains’.”']],
  [(c) => c.mi > 2430 && c.mi < 2500, ['“The Pintlers! Why does nobody ever talk about the Pintlers?”']],
  [(c) => c.mi > 2756 && c.mi < 2925, ['“The Chinese Wall. A thousand feet high and it just… keeps going.”', '“Five days without a road. I forgot what a car sounds like.”']],
  [(c) => c.mi > 2940 && c.dir > 0, ['“Glacier. It’s like they saved up all the good mountains for the end.”', '“A goat, a bear and a sheep, all before breakfast.”', '“I don’t want it to end. My knees do.”']]
];
