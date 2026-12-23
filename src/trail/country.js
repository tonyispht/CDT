// The rock and soil of the Continental Divide Trail, region by region (linear colours).
//   bed: colour of bedrock and boulders   soil: the packed tread under trees   boulders: 0..1 how many big rounded blocks   sharp: broken, angular stone   cairns: marked with them in the open
const R = [
  [0, { bed: [0.3, 0.24, 0.195], soil: [0.36, 0.285, 0.21], boulders: 0.2, sharp: 1, cairns: 1 }],                 // the bootheel: volcanic hills, limestone and gravel
  [96, { bed: [0.42, 0.34, 0.265], soil: [0.34, 0.265, 0.19], boulders: 0.6, cairns: 1 }],                       // Burro Mountains granite
  [165, { bed: [0.33, 0.27, 0.225], soil: [0.3, 0.225, 0.165], boulders: 0.35, sharp: 1, cairns: 1 }],           // Gila and the Black Range, volcanic tuff
  [300, { bed: [0.28, 0.225, 0.19], soil: [0.33, 0.265, 0.195], boulders: 0.2, sharp: 1, cairns: 1 }],            // Plains of San Agustin, Mangas Mountains
  [457, { bed: [0.46, 0.35, 0.225], soil: [0.37, 0.28, 0.19], boulders: 0.3, cairns: 1 }],                       // Armijo and Cebolla canyons: sandstone
  [502.9, { bed: [0.085, 0.078, 0.078], soil: [0.25, 0.195, 0.145], boulders: 0.1, sharp: 1, cairns: 1 }],          // El Malpais: black lava
  [512.3, { bed: [0.48, 0.355, 0.22], soil: [0.37, 0.28, 0.19], boulders: 0.3, cairns: 1 }],
  [538, { bed: [0.24, 0.205, 0.185], soil: [0.29, 0.22, 0.16], boulders: 0.25, sharp: 1, cairns: 1 }],            // Mount Taylor
  [588, { bed: [0.5, 0.39, 0.25], soil: [0.4, 0.315, 0.215], boulders: 0.4, cairns: 1 }],                       // the Cuba mesas: tan and yellow sandstone, grey badlands
  [644, { bed: [0.4, 0.32, 0.26], soil: [0.27, 0.205, 0.15], boulders: 0.6 }],                                  // San Pedro Parks
  [672, { bed: [0.47, 0.245, 0.145], soil: [0.41, 0.24, 0.15], boulders: 0.4, cairns: 1 }],                      // Rio Chama and Ghost Ranch: red rock
  [712, { bed: [0.38, 0.33, 0.27], soil: [0.28, 0.215, 0.155], boulders: 0.25 }],                               // Carson National Forest
  [797, { bed: [0.27, 0.245, 0.235], soil: [0.265, 0.21, 0.16], boulders: 0.3, sharp: 1, cairns: 1 }],            // San Juans, grey and purple volcanics
  [1000, { bed: [0.31, 0.27, 0.24], soil: [0.29, 0.225, 0.165], boulders: 0.3, sharp: 1, cairns: 1 }],            // La Garita and Cochetopa
  [1070, { bed: [0.38, 0.355, 0.33], soil: [0.29, 0.235, 0.18], boulders: 0.6, sharp: 1, cairns: 1 }],            // Sawatch gneiss and granite
  [1203, { bed: [0.33, 0.27, 0.235], soil: [0.28, 0.22, 0.165], boulders: 0.4, sharp: 1, cairns: 1 }],            // Tenmile Range
  [1258, { bed: [0.37, 0.34, 0.315], soil: [0.3, 0.25, 0.195], boulders: 0.5, sharp: 1, cairns: 1 }],             // the Front Range Divide
  [1405, { bed: [0.28, 0.24, 0.215], soil: [0.28, 0.22, 0.165], boulders: 0.3, sharp: 1, cairns: 1 }],            // Never Summer and Rabbit Ears volcanics
  [1476, { bed: [0.45, 0.4, 0.36], soil: [0.28, 0.22, 0.165], boulders: 0.7, cairns: 1 }],                      // Park Range, Sierra Madre
  [1575, { bed: [0.45, 0.4, 0.32], soil: [0.41, 0.355, 0.275], boulders: 0.1, cairns: 1 }],                      // the Great Divide Basin: pale dust
  [1750, { bed: [0.43, 0.4, 0.36], soil: [0.33, 0.27, 0.205], boulders: 0.7, cairns: 1 }],                      // South Pass
  [1798, { bed: [0.5, 0.49, 0.47], soil: [0.31, 0.265, 0.21], boulders: 1, cairns: 1 }],                        // Wind River granite
  [1884, { bed: [0.35, 0.3, 0.25], soil: [0.27, 0.215, 0.16], boulders: 0.35, cairns: 1 }],                     // Gros Ventre, Absaroka breccia
  [1980, { bed: [0.43, 0.39, 0.35], soil: [0.33, 0.28, 0.22], boulders: 0.2 }],                                 // Yellowstone rhyolite and obsidian sand
  [2048, { bed: [0.4, 0.37, 0.33], soil: [0.27, 0.22, 0.165], boulders: 0.3, cairns: 1 }],                      // Henrys Lake Mountains, Centennials
  [2182, { bed: [0.43, 0.33, 0.27], soil: [0.32, 0.255, 0.19], boulders: 0.2, sharp: 1, cairns: 1 }],             // the Red Conglomerate Peaks and Beaverheads
  [2290, { bed: [0.44, 0.4, 0.37], soil: [0.29, 0.235, 0.18], boulders: 0.5, sharp: 1, cairns: 1 }],              // quartzite
  [2407, { bed: [0.44, 0.42, 0.395], soil: [0.28, 0.225, 0.17], boulders: 0.8, cairns: 1 }],                    // Anaconda-Pintler granite
  [2540, { bed: [0.46, 0.42, 0.37], soil: [0.34, 0.275, 0.205], boulders: 1 }],                                 // the Boulder Batholith round Butte
  [2680, { bed: [0.33, 0.3, 0.27], soil: [0.28, 0.225, 0.17], boulders: 0.3, sharp: 1, cairns: 1 }],
  [2790, { bed: [0.46, 0.445, 0.42], soil: [0.29, 0.24, 0.185], boulders: 0.4, sharp: 1, cairns: 1 }],             // Bob Marshall limestone
  [2925, { bed: [0.34, 0.25, 0.235], soil: [0.29, 0.21, 0.17], boulders: 0.35, sharp: 1, cairns: 1 }],             // Glacier: red argillite
  [2968, { bed: [0.29, 0.3, 0.265], soil: [0.26, 0.215, 0.17], boulders: 0.4, sharp: 1, cairns: 1 }],              // and green
  [3003, { bed: [0.36, 0.265, 0.245], soil: [0.28, 0.21, 0.17], boulders: 0.4, sharp: 1, cairns: 1 }]
];
for (const [, r] of R) r.tint = r.bed.map((v) => v / 0.31);
export function rockType(mi) { let r = R[0][1]; for (const [m, v] of R) if (mi >= m) r = v; else break; return r; }
export const treadSoil = (mi) => rockType(mi).soil;
// the color of the picture, region by region: [from mile, red, green, blue, saturation, contrast]
export const GRADES = [
  [0, 1.045, 1.005, 0.94, 0.99, 1.03], [165, 1.025, 1.005, 0.965, 1.01, 1.02], [300, 1.04, 1.005, 0.945, 0.99, 1.03], [535, 1.02, 1.0, 0.975, 1.02, 1.02], [588, 1.045, 1.0, 0.94, 1.02, 1.03], [644, 1.0, 1.01, 0.99, 1.02, 1.02], [672, 1.045, 0.995, 0.945, 1.05, 1.03],
  [712, 1.005, 1.005, 0.985, 1.03, 1.02], [797, 0.995, 1.0, 1.02, 1.05, 1.04], [1000, 1.01, 1.005, 0.985, 1.02, 1.02], [1070, 0.995, 1.0, 1.02, 1.05, 1.04], [1440, 1.0, 1.01, 0.995, 1.03, 1.02], [1575, 1.035, 1.005, 0.955, 0.96, 1.03], [1757, 1.0, 1.0, 1.02, 1.05, 1.04], [1880, 1.0, 1.01, 1.0, 1.04, 1.02], [1980, 1.01, 1.01, 0.98, 1.02, 1.02], [2048, 1.01, 1.005, 0.985, 1.02, 1.02], [2407, 0.995, 1.005, 1.01, 1.03, 1.03], [2540, 1.01, 1.005, 0.985, 1.01, 1.02], [2790, 0.995, 1.005, 1.015, 1.04, 1.03], [2940, 0.99, 1.01, 1.02, 1.07, 1.04]
];
