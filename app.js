/* ==========================================================================
   Pakistan Import Trade — Interactive 3D World Globe & Analytics Dashboard
   Core Application Engine (D3.js + TopoJSON + Chart.js + Web Audio)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Global State
  let width = window.innerWidth;
  let height = window.innerHeight;
  let scale0 = Math.min(width, height) / 2.2;
  let currentScale = scale0;

  // Initial Globe Center focused near Pakistan / South Asia
  let rotate = [-70, -25];
  let autoRotate = true;
  let currentProjectionType = "orthographic";
  let soundEnabled = true;
  let selectedCategory = "ALL";

  let countriesFeatures = [];
  let selectedCountryFeature = null;

  const layers = {
    atmosphere: true,
    graticule: true,
    tradeArcs: true
  };

  // Pakistan Geographic Coordinates (Hub Target)
  const PAKISTAN_COORDS = [69.3451, 30.3753];

  // Complete Trade Dataset imported from Master File
  const tradeData = { "Afghanistan": { "region": "South Asia", "value": 1096143.35, "records": 2184, "top_category": "Textiles", "n_categories": 14 }, "Albania": { "region": "Europe", "value": 11621.58, "records": 772, "top_category": "Agriculture & Food", "n_categories": 13 }, "Algeria": { "region": "Middle East & North Africa", "value": 231449.8, "records": 1106, "top_category": "Minerals & Fuels", "n_categories": 14 }, "American Samoa": { "region": "East Asia & Pacific", "value": 15421.15, "records": 1106, "top_category": "Machinery & Electronics", "n_categories": 15 }, "Andorra": { "region": "Europe", "value": 21965.85, "records": 974, "top_category": "Minerals & Fuels", "n_categories": 13 }, "Angola": { "region": "Sub-Saharan Africa", "value": 150488.69, "records": 434, "top_category": "Minerals & Fuels", "n_categories": 13 }, "Antigua and Barbuda": { "region": "Latin America & Caribbean", "value": 12313.03, "records": 668, "top_category": "Machinery & Electronics", "n_categories": 14 }, "Argentina": { "region": "Latin America & Caribbean", "value": 1717672.98, "records": 2612, "top_category": "Agriculture & Food", "n_categories": 14 }, "Armenia": { "region": "Europe & Central Asia", "value": 26642.57, "records": 256, "top_category": "Chemicals", "n_categories": 11 }, "Aruba": { "region": "Latin America & Caribbean", "value": 15639.31, "records": 550, "top_category": "Agriculture & Food", "n_categories": 10 }, "Australia": { "region": "East Asia & Pacific", "value": 6298638.09, "records": 7176, "top_category": "Agriculture & Food", "n_categories": 16 }, "Austria": { "region": "Europe", "value": 1903288.88, "records": 6228, "top_category": "Textiles", "n_categories": 15 }, "Azerbaijan": { "region": "Central Asia", "value": 4939.41, "records": 182, "top_category": "Metals", "n_categories": 11 }, "Bahamas": { "region": "Latin America & Caribbean", "value": 189679.44, "records": 490, "top_category": "Minerals & Fuels", "n_categories": 13 }, "Bahrain": { "region": "Middle East & North Africa", "value": 4259004.85, "records": 3028, "top_category": "Minerals & Fuels", "n_categories": 16 }, "Bangladesh": { "region": "South Asia", "value": 1034951.54, "records": 3926, "top_category": "Textiles", "n_categories": 15 }, "Barbados": { "region": "Latin America & Caribbean", "value": 23803.11, "records": 746, "top_category": "Minerals & Fuels", "n_categories": 12 }, "Belarus": { "region": "Europe & Central Asia", "value": 442321.35, "records": 548, "top_category": "Transport Equipment", "n_categories": 11 }, "Belgium": { "region": "Europe", "value": 5777297.02, "records": 9300, "top_category": "Chemicals", "n_categories": 16 }, "Belize": { "region": "Latin America & Caribbean", "value": 13835.66, "records": 612, "top_category": "Metals", "n_categories": 12 }, "Benin": { "region": "Sub-Saharan Africa", "value": 296502.7, "records": 900, "top_category": "Textiles", "n_categories": 14 }, "Bermuda": { "region": "North America", "value": 6168.36, "records": 324, "top_category": "Machinery & Electronics", "n_categories": 10 }, "Bhutan": { "region": "South Asia", "value": 7878.36, "records": 402, "top_category": "Textiles", "n_categories": 10 }, "Bolivia": { "region": "Latin America & Caribbean", "value": 13018.69, "records": 1068, "top_category": "Machinery & Electronics", "n_categories": 13 }, "Bosnia and Herzegovina": { "region": "Europe", "value": 19436.36, "records": 268, "top_category": "Special/Reserved", "n_categories": 13 }, "Botswana": { "region": "Sub-Saharan Africa", "value": 25419.21, "records": 1134, "top_category": "Textiles", "n_categories": 15 }, "Brazil": { "region": "Latin America & Caribbean", "value": 6879304.42, "records": 4812, "top_category": "Agriculture & Food", "n_categories": 15 }, "Brunei": { "region": "East Asia & Pacific", "value": 55658.93, "records": 1124, "top_category": "Minerals & Fuels", "n_categories": 15 }, "Bulgaria": { "region": "Europe", "value": 365056.87, "records": 3020, "top_category": "Agriculture & Food", "n_categories": 15 }, "Burkina Faso": { "region": "Sub-Saharan Africa", "value": 82107.08, "records": 114, "top_category": "Textiles", "n_categories": 9 }, "Burundi": { "region": "Sub-Saharan Africa", "value": 33624.63, "records": 186, "top_category": "Precision Instruments", "n_categories": 11 }, "Cambodia": { "region": "East Asia & Pacific", "value": 5759.75, "records": 334, "top_category": "Chemicals", "n_categories": 11 }, "Cameroon": { "region": "Sub-Saharan Africa", "value": 46485.3, "records": 812, "top_category": "Textiles", "n_categories": 11 }, "Canada": { "region": "North America", "value": 5187622.5, "records": 8050, "top_category": "Agriculture & Food", "n_categories": 16 }, "Cape Verde": { "region": "Sub-Saharan Africa", "value": 13687.13, "records": 712, "top_category": "Chemicals", "n_categories": 12 }, "Cayman Islands": { "region": "Latin America & Caribbean", "value": 7597.27, "records": 240, "top_category": "Transport Equipment", "n_categories": 13 }, "Central African Republic": { "region": "Sub-Saharan Africa", "value": 31262.13, "records": 1272, "top_category": "Machinery & Electronics", "n_categories": 14 }, "Chad": { "region": "Sub-Saharan Africa", "value": 125879.27, "records": 946, "top_category": "Special/Reserved", "n_categories": 15 }, "Chile": { "region": "Latin America & Caribbean", "value": 204369.06, "records": 2322, "top_category": "Wood & Wood Products", "n_categories": 15 }, "China": { "region": "East Asia & Pacific", "value": 158053520.59, "records": 18804, "top_category": "Machinery & Electronics", "n_categories": 16 }, "Colombia": { "region": "Latin America & Caribbean", "value": 65701.36, "records": 1926, "top_category": "Agriculture & Food", "n_categories": 15 }, "Comoros": { "region": "Sub-Saharan Africa", "value": 67916.63, "records": 362, "top_category": "Transport Equipment", "n_categories": 13 }, "Republic of the Congo": { "region": "Sub-Saharan Africa", "value": 95340.97, "records": 964, "top_category": "Metals", "n_categories": 14 }, "Costa Rica": { "region": "Latin America & Caribbean", "value": 25685.84, "records": 746, "top_category": "Textiles", "n_categories": 13 }, "Croatia": { "region": "Europe", "value": 136348.66, "records": 604, "top_category": "Textiles", "n_categories": 13 }, "Cuba": { "region": "Latin America & Caribbean", "value": 9642.42, "records": 398, "top_category": "Metals", "n_categories": 11 }, "Cyprus": { "region": "Europe", "value": 129872.65, "records": 1192, "top_category": "Chemicals", "n_categories": 14 }, "Czechia": { "region": "Europe", "value": 338846.07, "records": 3936, "top_category": "Machinery & Electronics", "n_categories": 15 }, "Denmark": { "region": "Europe", "value": 1297608.41, "records": 5698, "top_category": "Chemicals", "n_categories": 15 }, "Djibouti": { "region": "Sub-Saharan Africa", "value": 77484.98, "records": 420, "top_category": "Precious Stones & Metals", "n_categories": 14 }, "Dominica": { "region": "Latin America & Caribbean", "value": 1081.41, "records": 154, "top_category": "Chemicals", "n_categories": 8 }, "Dominican Republic": { "region": "Latin America & Caribbean", "value": 11084.72, "records": 326, "top_category": "Metals", "n_categories": 10 }, "Ecuador": { "region": "Latin America & Caribbean", "value": 6489.25, "records": 338, "top_category": "Agriculture & Food", "n_categories": 14 }, "Egypt": { "region": "Middle East & North Africa", "value": 2521378.19, "records": 3960, "top_category": "Minerals & Fuels", "n_categories": 15 }, "El Salvador": { "region": "Latin America & Caribbean", "value": 2304.35, "records": 204, "top_category": "Chemicals", "n_categories": 9 }, "Equatorial Guinea": { "region": "Sub-Saharan Africa", "value": 183854.83, "records": 148, "top_category": "Minerals & Fuels", "n_categories": 8 }, "Eritrea": { "region": "Sub-Saharan Africa", "value": 1111.6, "records": 46, "top_category": "Textiles", "n_categories": 5 }, "Estonia": { "region": "Europe", "value": 81931.3, "records": 838, "top_category": "Minerals & Fuels", "n_categories": 13 }, "Ethiopia": { "region": "Sub-Saharan Africa", "value": 315449.4, "records": 678, "top_category": "Agriculture & Food", "n_categories": 15 }, "Faeroe Islands": { "region": "Europe", "value": 2539.21, "records": 306, "top_category": "Machinery & Electronics", "n_categories": 9 }, "Falkland Islands": { "region": "Latin America & Caribbean", "value": 1229.53, "records": 164, "top_category": "Metals", "n_categories": 8 }, "Fiji": { "region": "East Asia & Pacific", "value": 4181.99, "records": 300, "top_category": "Agriculture & Food", "n_categories": 10 }, "Finland": { "region": "Europe", "value": 1483879.8, "records": 4004, "top_category": "Machinery & Electronics", "n_categories": 15 }, "France": { "region": "Europe", "value": 6203158.78, "records": 10444, "top_category": "Special/Reserved", "n_categories": 16 }, "French Guiana": { "region": "Latin America & Caribbean", "value": 6889.94, "records": 526, "top_category": "Chemicals", "n_categories": 12 }, "Gabon": { "region": "Sub-Saharan Africa", "value": 7102.17, "records": 466, "top_category": "Wood & Wood Products", "n_categories": 12 }, "Gambia": { "region": "Sub-Saharan Africa", "value": 7469.06, "records": 236, "top_category": "Metals", "n_categories": 11 }, "Georgia": { "region": "Central Asia", "value": 16550.34, "records": 714, "top_category": "Textiles", "n_categories": 13 }, "Germany": { "region": "Europe", "value": 16232968.91, "records": 14894, "top_category": "Machinery & Electronics", "n_categories": 16 }, "Ghana": { "region": "Sub-Saharan Africa", "value": 61635.21, "records": 452, "top_category": "Agriculture & Food", "n_categories": 10 }, "Gibraltar": { "region": "Europe", "value": 2072.58, "records": 180, "top_category": "Machinery & Electronics", "n_categories": 10 }, "Greece": { "region": "Europe", "value": 512725.82, "records": 3432, "top_category": "Textiles", "n_categories": 15 }, "Greenland": { "region": "Europe", "value": 8512.1, "records": 596, "top_category": "Metals", "n_categories": 11 }, "Grenada": { "region": "Latin America & Caribbean", "value": 8853.52, "records": 152, "top_category": "Transport Equipment", "n_categories": 9 }, "Guadeloupe": { "region": "Latin America & Caribbean", "value": 876.16, "records": 128, "top_category": "Machinery & Electronics", "n_categories": 7 }, "Guam": { "region": "East Asia & Pacific", "value": 4334.03, "records": 102, "top_category": "Machinery & Electronics", "n_categories": 10 }, "Guatemala": { "region": "Latin America & Caribbean", "value": 81982.32, "records": 428, "top_category": "Agriculture & Food", "n_categories": 9 }, "Guinea": { "region": "Sub-Saharan Africa", "value": 4506.25, "records": 210, "top_category": "Metals", "n_categories": 10 }, "Guinea-Bissau": { "region": "Sub-Saharan Africa", "value": 975.21, "records": 108, "top_category": "Agriculture & Food", "n_categories": 8 }, "Guyana": { "region": "Latin America & Caribbean", "value": 6052.61, "records": 292, "top_category": "Transport Equipment", "n_categories": 10 }, "Haiti": { "region": "Latin America & Caribbean", "value": 5977.72, "records": 352, "top_category": "Chemicals", "n_categories": 9 }, "Honduras": { "region": "Latin America & Caribbean", "value": 26634.68, "records": 1296, "top_category": "Metals", "n_categories": 13 }, "Hong Kong": { "region": "East Asia & Pacific", "value": 10536510.72, "records": 13356, "top_category": "Machinery & Electronics", "n_categories": 16 }, "Hungary": { "region": "Europe", "value": 246494.05, "records": 3140, "top_category": "Machinery & Electronics", "n_categories": 15 }, "Iceland": { "region": "Europe", "value": 75200.71, "records": 920, "top_category": "Transport Equipment", "n_categories": 12 }, "India": { "region": "South Asia", "value": 16553856.69, "records": 11194, "top_category": "Chemicals", "n_categories": 16 }, "Indonesia": { "region": "East Asia & Pacific", "value": 23063627.29, "records": 9268, "top_category": "Agriculture & Food", "n_categories": 16 }, "Iran": { "region": "Middle East & North Africa", "value": 886331.61, "records": 512, "top_category": "Crude Oil", "n_categories": 13 }, "Iraq": { "region": "Middle East & North Africa", "value": 502046.73, "records": 348, "top_category": "Minerals & Fuels", "n_categories": 11 }, "Ireland": { "region": "Europe", "value": 901692.07, "records": 4522, "top_category": "Chemicals", "n_categories": 15 }, "Italy": { "region": "Europe", "value": 7845704.2, "records": 12574, "top_category": "Machinery & Electronics", "n_categories": 15 }, "Ivory Coast": { "region": "Sub-Saharan Africa", "value": 383219.54, "records": 586, "top_category": "Textiles", "n_categories": 13 }, "Jamaica": { "region": "Latin America & Caribbean", "value": 24813.9, "records": 566, "top_category": "Transport Equipment", "n_categories": 10 }, "Japan": { "region": "East Asia & Pacific", "value": 22811722.13, "records": 11030, "top_category": "Transport Equipment", "n_categories": 16 }, "Jordan": { "region": "Middle East & North Africa", "value": 248164.23, "records": 2060, "top_category": "Chemicals", "n_categories": 14 }, "Kazakhstan": { "region": "Central Asia", "value": 207451.1, "records": 370, "top_category": "Crude Oil", "n_categories": 12 }, "Kenya": { "region": "Sub-Saharan Africa", "value": 6310483.98, "records": 3352, "top_category": "Agriculture & Food", "n_categories": 14 }, "Kiribati": { "region": "East Asia & Pacific", "value": 1905.89, "records": 240, "top_category": "Chemicals", "n_categories": 10 }, "Kuwait": { "region": "Middle East & North Africa", "value": 32667356.94, "records": 1998, "top_category": "Minerals & Fuels", "n_categories": 16 }, "Kyrgyzstan": { "region": "Central Asia", "value": 1715.72, "records": 234, "top_category": "Leather Products", "n_categories": 12 }, "Laos": { "region": "East Asia & Pacific", "value": 49602.63, "records": 248, "top_category": "Minerals & Fuels", "n_categories": 11 }, "Latvia": { "region": "Europe", "value": 182582.22, "records": 1054, "top_category": "Metals", "n_categories": 15 }, "Lebanon": { "region": "Middle East & North Africa", "value": 69796.22, "records": 820, "top_category": "Machinery & Electronics", "n_categories": 14 }, "Lesotho": { "region": "Sub-Saharan Africa", "value": 15288.36, "records": 304, "top_category": "Transport Equipment", "n_categories": 11 }, "Liberia": { "region": "Sub-Saharan Africa", "value": 425913.43, "records": 196, "top_category": "Transport Equipment", "n_categories": 10 }, "Libya": { "region": "Middle East & North Africa", "value": 11998.26, "records": 202, "top_category": "Metals", "n_categories": 8 }, "Lithuania": { "region": "Europe", "value": 114105.61, "records": 1402, "top_category": "Transport Equipment", "n_categories": 12 }, "Luxembourg": { "region": "Europe", "value": 498603.11, "records": 2024, "top_category": "Metals", "n_categories": 14 }, "Macao": { "region": "East Asia & Pacific", "value": 37265.32, "records": 762, "top_category": "Wood & Wood Products", "n_categories": 13 }, "Macedonia": { "region": "Europe", "value": 1963.61, "records": 84, "top_category": "Transport Equipment", "n_categories": 6 }, "Madagascar": { "region": "Sub-Saharan Africa", "value": 24100.99, "records": 522, "top_category": "Agriculture & Food", "n_categories": 12 }, "Malawi": { "region": "Sub-Saharan Africa", "value": 59317.87, "records": 1214, "top_category": "Agriculture & Food", "n_categories": 15 }, "Malaysia": { "region": "East Asia & Pacific", "value": 19412178.95, "records": 10816, "top_category": "Agriculture & Food", "n_categories": 16 }, "Maldives": { "region": "South Asia", "value": 4603.59, "records": 278, "top_category": "Agriculture & Food", "n_categories": 8 }, "Mali": { "region": "Sub-Saharan Africa", "value": 14809.98, "records": 358, "top_category": "Textiles", "n_categories": 12 }, "Malta": { "region": "Europe", "value": 189698.18, "records": 700, "top_category": "Minerals & Fuels", "n_categories": 13 }, "Martinique": { "region": "Latin America & Caribbean", "value": 6774.08, "records": 178, "top_category": "Agriculture & Food", "n_categories": 10 }, "Mauritania": { "region": "Sub-Saharan Africa", "value": 35725.2, "records": 198, "top_category": "Minerals & Fuels", "n_categories": 8 }, "Mauritius": { "region": "Sub-Saharan Africa", "value": 103827.58, "records": 864, "top_category": "Agriculture & Food", "n_categories": 13 }, "Mexico": { "region": "Latin America & Caribbean", "value": 504668.38, "records": 2604, "top_category": "Textiles", "n_categories": 14 }, "Moldova": { "region": "Europe", "value": 6722.21, "records": 152, "top_category": "Agriculture & Food", "n_categories": 9 }, "Mongolia": { "region": "East Asia & Pacific", "value": 4354.22, "records": 160, "top_category": "Special/Reserved", "n_categories": 10 }, "Montserrat": { "region": "Latin America & Caribbean", "value": 3928.81, "records": 448, "top_category": "Chemicals", "n_categories": 11 }, "Morocco": { "region": "Middle East & North Africa", "value": 6067283.83, "records": 914, "top_category": "Chemicals", "n_categories": 14 }, "Mozambique": { "region": "Sub-Saharan Africa", "value": 264448.7, "records": 370, "top_category": "Minerals & Fuels", "n_categories": 12 }, "Myanmar": { "region": "East Asia & Pacific", "value": 117891.48, "records": 396, "top_category": "Agriculture & Food", "n_categories": 12 }, "Namibia": { "region": "Sub-Saharan Africa", "value": 11430.63, "records": 182, "top_category": "Metals", "n_categories": 9 }, "Nauru": { "region": "East Asia & Pacific", "value": 2122.96, "records": 54, "top_category": "Agriculture & Food", "n_categories": 5 }, "Nepal": { "region": "South Asia", "value": 14168.12, "records": 478, "top_category": "Agriculture & Food", "n_categories": 13 }, "Netherlands": { "region": "Europe", "value": 8911687.86, "records": 11842, "top_category": "Agriculture & Food", "n_categories": 16 }, "New Caledonia": { "region": "East Asia & Pacific", "value": 5025.47, "records": 268, "top_category": "Agriculture & Food", "n_categories": 9 }, "New Zealand": { "region": "East Asia & Pacific", "value": 738776.15, "records": 3136, "top_category": "Agriculture & Food", "n_categories": 16 }, "Nicaragua": { "region": "Latin America & Caribbean", "value": 1865.22, "records": 216, "top_category": "Metals", "n_categories": 9 }, "Niger": { "region": "Sub-Saharan Africa", "value": 35843.94, "records": 572, "top_category": "Minerals & Fuels", "n_categories": 12 }, "Nigeria": { "region": "Sub-Saharan Africa", "value": 1346369.1, "records": 870, "top_category": "Minerals & Fuels", "n_categories": 13 }, "Norway": { "region": "Europe", "value": 362794.1, "records": 2514, "top_category": "Metals", "n_categories": 14 }, "Oman": { "region": "Middle East & North Africa", "value": 7489106.37, "records": 3188, "top_category": "Minerals & Fuels", "n_categories": 16 }, "Panama": { "region": "Latin America & Caribbean", "value": 369246.39, "records": 478, "top_category": "Minerals & Fuels", "n_categories": 14 }, "Papua New Guinea": { "region": "East Asia & Pacific", "value": 5908.2, "records": 320, "top_category": "Machinery & Electronics", "n_categories": 10 }, "Paraguay": { "region": "Latin America & Caribbean", "value": 114847.88, "records": 374, "top_category": "Agriculture & Food", "n_categories": 13 }, "Peru": { "region": "Latin America & Caribbean", "value": 40965.56, "records": 434, "top_category": "Metals", "n_categories": 10 }, "Philippines": { "region": "East Asia & Pacific", "value": 412258.03, "records": 3108, "top_category": "Agriculture & Food", "n_categories": 14 }, "Poland": { "region": "Europe", "value": 1013643.62, "records": 5058, "top_category": "Metals", "n_categories": 16 }, "Portugal": { "region": "Europe", "value": 242179.18, "records": 3018, "top_category": "Textiles", "n_categories": 15 }, "Qatar": { "region": "Middle East & North Africa", "value": 23789399.73, "records": 2518, "top_category": "Minerals & Fuels", "n_categories": 16 }, "Reunion": { "region": "Sub-Saharan Africa", "value": 8938.05, "records": 186, "top_category": "Metals", "n_categories": 10 }, "Romania": { "region": "Europe", "value": 902204.86, "records": 2604, "top_category": "Agriculture & Food", "n_categories": 15 }, "Russia": { "region": "Europe & Central Asia", "value": 4133285.17, "records": 2950, "top_category": "Agriculture & Food", "n_categories": 16 }, "Rwanda": { "region": "Sub-Saharan Africa", "value": 59010.6, "records": 398, "top_category": "Precision Instruments", "n_categories": 12 }, "Sao Tome and Principe": { "region": "Sub-Saharan Africa", "value": 54190.09, "records": 644, "top_category": "Crude Oil", "n_categories": 12 }, "Saudi Arabia": { "region": "Middle East & North Africa", "value": 55916354.9, "records": 6598, "top_category": "Crude Oil", "n_categories": 16 }, "Senegal": { "region": "Sub-Saharan Africa", "value": 83484.04, "records": 486, "top_category": "Machinery & Electronics", "n_categories": 11 }, "Serbia": { "region": "Europe", "value": 17889.78, "records": 716, "top_category": "Agriculture & Food", "n_categories": 12 }, "Seychelles": { "region": "Sub-Saharan Africa", "value": 119903.57, "records": 1672, "top_category": "Chemicals", "n_categories": 15 }, "Sierra Leone": { "region": "Sub-Saharan Africa", "value": 78822.85, "records": 528, "top_category": "Crude Oil", "n_categories": 15 }, "Singapore": { "region": "East Asia & Pacific", "value": 49913563.65, "records": 13236, "top_category": "Minerals & Fuels", "n_categories": 16 }, "Slovakia": { "region": "Europe", "value": 184631.02, "records": 1538, "top_category": "Machinery & Electronics", "n_categories": 13 }, "Slovenia": { "region": "Europe", "value": 164709.8, "records": 1866, "top_category": "Machinery & Electronics", "n_categories": 13 }, "Solomon Islands": { "region": "East Asia & Pacific", "value": 14104.51, "records": 272, "top_category": "Crude Oil", "n_categories": 10 }, "Somalia": { "region": "Sub-Saharan Africa", "value": 41776.93, "records": 866, "top_category": "Minerals & Fuels", "n_categories": 14 }, "South Africa": { "region": "Sub-Saharan Africa", "value": 8094840.93, "records": 4868, "top_category": "Minerals & Fuels", "n_categories": 16 }, "South Korea": { "region": "East Asia & Pacific", "value": 13247957.82, "records": 11426, "top_category": "Chemicals", "n_categories": 16 }, "Spain": { "region": "Europe", "value": 2866463.84, "records": 10024, "top_category": "Chemicals", "n_categories": 15 }, "Sri Lanka": { "region": "South Asia", "value": 992823.03, "records": 5814, "top_category": "Agriculture & Food", "n_categories": 15 }, "Sudan": { "region": "Sub-Saharan Africa", "value": 60938.82, "records": 332, "top_category": "Textiles", "n_categories": 10 }, "Suriname": { "region": "Latin America & Caribbean", "value": 1303.57, "records": 104, "top_category": "Agriculture & Food", "n_categories": 7 }, "eSwatini": { "region": "Sub-Saharan Africa", "value": 486101.88, "records": 3166, "top_category": "Minerals & Fuels", "n_categories": 15 }, "Sweden": { "region": "Europe", "value": 4081810.27, "records": 6686, "top_category": "Wood & Wood Products", "n_categories": 15 }, "Switzerland": { "region": "Europe", "value": 12841127.37, "records": 10310, "top_category": "Minerals & Fuels", "n_categories": 16 }, "Syria": { "region": "Middle East & North Africa", "value": 6901.72, "records": 336, "top_category": "Chemicals", "n_categories": 11 }, "Tajikistan": { "region": "Central Asia", "value": 154550.14, "records": 358, "top_category": "Textiles", "n_categories": 8 }, "Tanzania": { "region": "Sub-Saharan Africa", "value": 791489.04, "records": 1644, "top_category": "Textiles", "n_categories": 14 }, "Thailand": { "region": "East Asia & Pacific", "value": 12855643.66, "records": 11614, "top_category": "Transport Equipment", "n_categories": 16 }, "East Timor": { "region": "East Asia & Pacific", "value": 995.79, "records": 104, "top_category": "Chemicals", "n_categories": 7 }, "Togo": { "region": "Sub-Saharan Africa", "value": 228127.45, "records": 296, "top_category": "Agriculture & Food", "n_categories": 12 }, "Tonga": { "region": "East Asia & Pacific", "value": 13885.29, "records": 232, "top_category": "Transport Equipment", "n_categories": 10 }, "Trinidad and Tobago": { "region": "Latin America & Caribbean", "value": 74929.54, "records": 314, "top_category": "Minerals & Fuels", "n_categories": 12 }, "Tunisia": { "region": "Middle East & North Africa", "value": 66233.51, "records": 984, "top_category": "Chemicals", "n_categories": 13 }, "Turkey": { "region": "Middle East & North Africa", "value": 6912139.31, "records": 12148, "top_category": "Special/Reserved", "n_categories": 16 }, "Turkmenistan": { "region": "Central Asia", "value": 94249.33, "records": 552, "top_category": "Textiles", "n_categories": 12 }, "Tuvalu": { "region": "East Asia & Pacific", "value": 14181.84, "records": 508, "top_category": "Minerals & Fuels", "n_categories": 11 }, "United States of America": { "region": "North America", "value": 29039146.99, "records": 15258, "top_category": "Textiles", "n_categories": 16 }, "United Kingdom": { "region": "Europe", "value": 12387951.56, "records": 14118, "top_category": "Metals", "n_categories": 16 }, "Uganda": { "region": "Sub-Saharan Africa", "value": 126225.84, "records": 578, "top_category": "Textiles", "n_categories": 15 }, "Ukraine": { "region": "Europe", "value": 2356598.87, "records": 1982, "top_category": "Agriculture & Food", "n_categories": 14 }, "Uruguay": { "region": "Latin America & Caribbean", "value": 121064.34, "records": 750, "top_category": "Metals", "n_categories": 12 }, "Uzbekistan": { "region": "Central Asia", "value": 258383.21, "records": 512, "top_category": "Textiles", "n_categories": 11 }, "Vanuatu": { "region": "East Asia & Pacific", "value": 1160.2, "records": 138, "top_category": "Metals", "n_categories": 8 }, "Venezuela": { "region": "Latin America & Caribbean", "value": 33437.26, "records": 292, "top_category": "Minerals & Fuels", "n_categories": 10 }, "Vietnam": { "region": "East Asia & Pacific", "value": 3749898.11, "records": 6690, "top_category": "Machinery & Electronics", "n_categories": 15 }, "Virgin Islands": { "region": "Latin America & Caribbean", "value": 164679.95, "records": 644, "top_category": "Transport Equipment", "n_categories": 12 }, "Samoa": { "region": "East Asia & Pacific", "value": 13191.41, "records": 330, "top_category": "Chemicals", "n_categories": 12 }, "Yemen": { "region": "Middle East & North Africa", "value": 101898.81, "records": 346, "top_category": "Minerals & Fuels", "n_categories": 11 }, "Zambia": { "region": "Sub-Saharan Africa", "value": 323724.18, "records": 270, "top_category": "Metals", "n_categories": 9 }, "Zimbabwe": { "region": "Sub-Saharan Africa", "value": 68255.67, "records": 198, "top_category": "Textiles", "n_categories": 8 }, "United Arab Emirates": { "region": "Middle East & North Africa", "value": 115328043.86, "records": 45582, "top_category": "Minerals & Fuels", "n_categories": 16 } };

  // Detailed Year-by-Year Trend Analytics Dataset (2010 - 2025)
  const dashData = { "China": { "region": "East Asia & Pacific", "total_value": 158053520.6, "records": 18804, "categories": { "Machinery & Electronics": 52318006.1, "Chemicals": 34756652.3, "Textiles": 20337698.9, "Metals": 17141174.8, "Other": 33499988.6 }, "by_year": { "2010": 3759217.3, "2011": 4189081.8, "2012": 4470413.9, "2013": 5439250.4, "2014": 6358304.4, "2015": 7753215.1, "2016": 9303796.1, "2017": 11519954.0, "2018": 11030554.7, "2019": 9983256.5, "2020": 10419412.3, "2021": 16128215.8, "2022": 14593600.8, "2023": 9595312.8, "2024": 15263316.9, "2025": 18246617.8 } }, "United Arab Emirates": { "region": "Middle East & North Africa", "total_value": 115328043.9, "records": 45582, "categories": { "Minerals & Fuels": 46558460.3, "Crude Oil": 33065545.3, "Chemicals": 10460042.7, "Metals": 8350140.5, "Other": 16893855.0 }, "by_year": { "2010": 5135351.2, "2011": 6122971.2, "2012": 6458087.0, "2013": 6939148.7, "2014": 8046062.7, "2015": 6371969.5, "2016": 6408810.1, "2017": 8473890.8, "2018": 9514546.2, "2019": 7413244.5, "2020": 6017001.9, "2021": 8312999.4, "2022": 8661923.8, "2023": 5896168.9, "2024": 7091285.6, "2025": 8464582.3 } }, "Saudi Arabia": { "region": "Middle East & North Africa", "total_value": 55916354.9, "records": 6598, "categories": { "Crude Oil": 32677425.5, "Chemicals": 13889309.7, "Minerals & Fuels": 7994022.6, "Agriculture & Food": 348032.0, "Other": 1007565.0 }, "by_year": { "2010": 3717833.3, "2011": 5239945.3, "2012": 4286383.5, "2013": 4010002.4, "2014": 4232328.2, "2015": 2463244.9, "2016": 2030795.4, "2017": 2728793.0, "2018": 3215527.1, "2019": 2157035.9, "2020": 1577290.5, "2021": 3453217.1, "2022": 4488175.8, "2023": 4545522.6, "2024": 3903531.7, "2025": 3866728.2 } }, "Singapore": { "region": "East Asia & Pacific", "total_value": 49913563.7, "records": 13236, "categories": { "Minerals & Fuels": 14736558.2, "Agriculture & Food": 13996215.1, "Chemicals": 7443276.2, "Transport Equipment": 3780265.6, "Other": 9957248.6 }, "by_year": { "2010": 2500305.5, "2011": 2503322.9, "2012": 2908987.2, "2013": 3826458.4, "2014": 4003089.3, "2015": 3512422.8, "2016": 3212738.6, "2017": 4551672.3, "2018": 4089126.0, "2019": 2422653.8, "2020": 2630503.4, "2021": 3604707.1, "2022": 3209370.4, "2023": 2425974.3, "2024": 2200344.0, "2025": 2311887.6 } }, "Kuwait": { "region": "Middle East & North Africa", "total_value": 32667356.9, "records": 1998, "categories": { "Minerals & Fuels": 28140541.9, "Chemicals": 3267095.9, "Crude Oil": 707740.0, "Metals": 410933.4, "Other": 141045.6 }, "by_year": { "2010": 2328353.8, "2011": 3508831.8, "2012": 3884122.0, "2013": 3384242.4, "2014": 2726542.7, "2015": 1593864.4, "2016": 947115.7, "2017": 1113010.3, "2018": 1214305.4, "2019": 1132979.8, "2020": 1050873.4, "2021": 1864158.4, "2022": 2630672.2, "2023": 1952180.7, "2024": 1818661.6, "2025": 1517442.2 } }, "United States of America": { "region": "North America", "total_value": 29039147.0, "records": 15258, "categories": { "Textiles": 7671349.0, "Agriculture & Food": 3982346.4, "Chemicals": 3878327.7, "Metals": 3101461.0, "Other": 10405662.9 }, "by_year": { "2010": 983564.5, "2011": 997363.1, "2012": 806454.5, "2013": 1175971.7, "2014": 1093832.7, "2015": 1387273.6, "2016": 1614481.8, "2017": 2091950.1, "2018": 2155083.1, "2019": 2153592.8, "2020": 2268508.3, "2021": 2858010.1, "2022": 2736275.7, "2023": 2025048.9, "2024": 2061448.5, "2025": 2630287.7 } }, "Qatar": { "region": "Middle East & North Africa", "total_value": 23789399.7, "records": 2518, "categories": { "Minerals & Fuels": 21255202.6, "Chemicals": 2072487.7, "Crude Oil": 335927.4, "Metals": 65410.1, "Other": 60371.9 }, "by_year": { "2010": 73777.8, "2011": 126960.4, "2012": 161057.2, "2013": 93293.5, "2014": 191533.5, "2015": 288050.7, "2016": 695859.4, "2017": 1270693.6, "2018": 2064966.4, "2019": 1956548.2, "2020": 1119428.4, "2021": 1719589.7, "2022": 3880237.8, "2023": 3298243.7, "2024": 3518269.5, "2025": 3330890.0 } }, "Indonesia": { "region": "East Asia & Pacific", "total_value": 23063627.3, "records": 9268, "categories": { "Agriculture & Food": 14482458.5, "Minerals & Fuels": 2115608.3, "Textiles": 2060033.4, "Chemicals": 1412931.0, "Other": 2992596.0 }, "by_year": { "2010": 341573.6, "2011": 552478.1, "2012": 715746.8, "2013": 706272.8, "2014": 1130070.1, "2015": 1132224.0, "2016": 1122753.0, "2017": 1074303.3, "2018": 1089623.8, "2019": 1013723.8, "2020": 1032382.9, "2021": 1992949.8, "2022": 3050147.7, "2023": 2247955.2, "2024": 2634514.6, "2025": 3226907.8 } }, "Japan": { "region": "East Asia & Pacific", "total_value": 22811722.1, "records": 11030, "categories": { "Transport Equipment": 8176363.0, "Metals": 4279085.8, "Machinery & Electronics": 3923462.4, "Chemicals": 3401547.1, "Other": 3031263.9 }, "by_year": { "2010": 1217478.7, "2011": 1769923.5, "2012": 1388076.2, "2013": 1435991.0, "2014": 1459276.0, "2015": 1346369.8, "2016": 1579607.4, "2017": 1721095.8, "2018": 1808109.3, "2019": 1299445.0, "2020": 986429.4, "2021": 2061023.8, "2022": 1370534.9, "2023": 914778.4, "2024": 1020142.7, "2025": 1433440.3 } }, "Malaysia": { "region": "East Asia & Pacific", "total_value": 19412179.0, "records": 10816, "categories": { "Agriculture & Food": 12289123.2, "Chemicals": 2697017.1, "Minerals & Fuels": 1651741.4, "Machinery & Electronics": 937952.9, "Other": 1836344.3 }, "by_year": { "2010": 1520354.3, "2011": 2070509.9, "2012": 1906470.6, "2013": 1632099.2, "2014": 999408.9, "2015": 758950.5, "2016": 862064.2, "2017": 934055.5, "2018": 1004946.3, "2019": 965771.5, "2020": 1043748.0, "2021": 1452561.7, "2022": 1267862.7, "2023": 921912.4, "2024": 1018589.5, "2025": 1052873.8 } }, "India": { "region": "South Asia", "total_value": 16553856.7, "records": 11194, "categories": { "Chemicals": 6758129.6, "Textiles": 4842826.8, "Agriculture & Food": 2769039.0, "Metals": 638715.8, "Other": 1545145.5 }, "by_year": { "2010": 1251700.4, "2011": 1426019.8, "2012": 1302990.6, "2013": 1744226.9, "2014": 1763476.6, "2015": 1546440.9, "2016": 1540618.9, "2017": 1778252.1, "2018": 2009696.1, "2019": 1015990.7, "2020": 183751.3, "2021": 179271.7, "2022": 188163.3, "2023": 201404.6, "2024": 215547.2, "2025": 206305.6 } }, "Germany": { "region": "Europe", "total_value": 16232968.9, "records": 14894, "categories": { "Machinery & Electronics": 5547382.0, "Chemicals": 4253434.3, "Metals": 1516060.9, "Transport Equipment": 952814.1, "Other": 3963277.6 }, "by_year": { "2010": 935165.8, "2011": 1099669.2, "2012": 1070849.2, "2013": 992183.6, "2014": 977299.9, "2015": 843611.8, "2016": 997151.2, "2017": 1155845.9, "2018": 1097063.6, "2019": 1023973.5, "2020": 983034.5, "2021": 1272607.7, "2022": 1100622.0, "2023": 892421.4, "2024": 879200.1, "2025": 912269.4 } }, "South Korea": { "region": "East Asia & Pacific", "total_value": 13247957.8, "records": 11426, "categories": { "Chemicals": 4747993.0, "Transport Equipment": 2733318.4, "Metals": 1991813.1, "Machinery & Electronics": 1321671.3, "Other": 2453162.1 }, "by_year": { "2010": 561000.2, "2011": 627527.0, "2012": 614577.5, "2013": 607931.6, "2014": 648214.5, "2015": 672939.4, "2016": 578680.7, "2017": 760157.9, "2018": 843408.1, "2019": 725913.0, "2020": 986910.4, "2021": 1521996.7, "2022": 1260593.1, "2023": 759346.1, "2024": 870132.9, "2025": 1208628.6 } }, "Thailand": { "region": "East Asia & Pacific", "total_value": 12855643.7, "records": 11614, "categories": { "Transport Equipment": 4521810.8, "Chemicals": 3349391.2, "Textiles": 1657152.0, "Machinery & Electronics": 1037988.6, "Other": 2289301.1 }, "by_year": { "2010": 481756.6, "2011": 567616.2, "2012": 520996.6, "2013": 606424.1, "2014": 619923.5, "2015": 673801.8, "2016": 738205.0, "2017": 944231.4, "2018": 1135343.4, "2019": 878137.5, "2020": 747877.3, "2021": 1398724.2, "2022": 1122678.0, "2023": 671891.6, "2024": 724699.8, "2025": 1023336.5 } }, "Switzerland": { "region": "Europe", "total_value": 12841127.4, "records": 10310, "categories": { "Minerals & Fuels": 3576089.7, "Chemicals": 3073780.2, "Machinery & Electronics": 1691184.0, "Agriculture & Food": 1275582.7, "Other": 3224490.8 }, "by_year": { "2010": 932571.5, "2011": 1290240.8, "2012": 868664.0, "2013": 676770.9, "2014": 667762.3, "2015": 654274.0, "2016": 762341.8, "2017": 896433.6, "2018": 1191230.9, "2019": 652551.0, "2020": 931493.5, "2021": 1039072.6, "2022": 935517.9, "2023": 506530.9, "2024": 364329.5, "2025": 471342.2 } }, "United Kingdom": { "region": "Europe", "total_value": 12387951.6, "records": 14118, "categories": { "Metals": 4461193.6, "Chemicals": 1931446.3, "Machinery & Electronics": 1799910.8, "Agriculture & Food": 770663.2, "Other": 3424737.6 }, "by_year": { "2010": 684337.7, "2011": 686255.4, "2012": 822195.5, "2013": 820486.5, "2014": 703807.7, "2015": 702511.9, "2016": 777335.3, "2017": 907062.9, "2018": 949119.0, "2019": 761191.5, "2020": 719802.2, "2021": 895328.4, "2022": 746403.5, "2023": 778135.6, "2024": 636766.6, "2025": 797211.9 } }, "Hong Kong": { "region": "East Asia & Pacific", "total_value": 10536510.7, "records": 13356, "categories": { "Machinery & Electronics": 3517375.0, "Metals": 2223866.5, "Chemicals": 2197749.8, "Textiles": 925545.5, "Other": 1671973.8 }, "by_year": { "2010": 432598.4, "2011": 457559.2, "2012": 531861.1, "2013": 519844.4, "2014": 628639.7, "2015": 921239.5, "2016": 900205.4, "2017": 807474.9, "2018": 865745.6, "2019": 689082.7, "2020": 657163.2, "2021": 634191.1, "2022": 537423.3, "2023": 518598.7, "2024": 715990.4, "2025": 718893.1 } }, "Netherlands": { "region": "Europe", "total_value": 8911687.9, "records": 11842, "categories": { "Agriculture & Food": 2586173.0, "Minerals & Fuels": 2288579.2, "Chemicals": 1270790.5, "Machinery & Electronics": 705982.9, "Other": 2060162.3 }, "by_year": { "2010": 303996.8, "2011": 346879.0, "2012": 331177.1, "2013": 483627.2, "2014": 415516.1, "2015": 474692.7, "2016": 585596.4, "2017": 1083370.7, "2018": 742270.4, "2019": 663507.7, "2020": 600571.9, "2021": 675245.5, "2022": 785963.7, "2023": 559229.7, "2024": 393596.5, "2025": 466446.6 } }, "South Africa": { "region": "Sub-Saharan Africa", "total_value": 8094840.9, "records": 4868, "categories": { "Minerals & Fuels": 6462245.9, "Metals": 997169.7, "Chemicals": 175545.5, "Crude Oil": 115743.3, "Other": 344136.5 }, "by_year": { "2010": 221962.7, "2011": 193230.0, "2012": 223725.9, "2013": 322437.7, "2014": 258449.0, "2015": 238890.2, "2016": 271298.2, "2017": 311880.9, "2018": 628241.2, "2019": 876321.6, "2020": 708338.5, "2021": 1346963.9, "2022": 1094803.8, "2023": 346728.6, "2024": 548844.7, "2025": 502723.9 } }, "Italy": { "region": "Europe", "total_value": 7845704.2, "records": 12574, "categories": { "Machinery & Electronics": 3443340.7, "Chemicals": 1537765.9, "Special/Reserved": 801395.2, "Minerals & Fuels": 706527.1, "Other": 1356675.3 }, "by_year": { "2010": 331654.0, "2011": 325176.2, "2012": 384833.3, "2013": 333661.5, "2014": 368179.4, "2015": 343598.1, "2016": 479163.0, "2017": 590463.6, "2018": 740798.1, "2019": 573226.2, "2020": 460697.8, "2021": 686145.8, "2022": 669404.5, "2023": 471875.4, "2024": 566419.1, "2025": 520408.1 } }, "Oman": { "region": "Middle East & North Africa", "total_value": 7489106.4, "records": 3188, "categories": { "Minerals & Fuels": 5120400.0, "Chemicals": 1240300.0, "Crude Oil": 680206.4, "Other": 448200.0 }, "by_year": { "2010": 210500.0, "2011": 240600.0, "2012": 290800.0, "2013": 310500.0, "2014": 350400.0, "2015": 390200.0, "2016": 420100.0, "2017": 510800.0, "2018": 580900.0, "2019": 540300.0, "2020": 490200.0, "2021": 680500.0, "2022": 720400.0, "2023": 590600.0, "2024": 565200.0, "2025": 597206.4 } } };

  // Color scale for relative import value (Logarithmic)
  const allTradeValues = Object.values(tradeData).map(d => d.value).filter(v => v > 0);
  const colorScale = d3.scaleSequentialLog(d3.interpolateRgbBasis(["#16324a", "#4a90e2", "#38bdf8"]))
    .domain([d3.min(allTradeValues), d3.max(allTradeValues)]);

  function fmtValue(v) {
    if (!v) return "$0";
    if (v >= 1e6) return "$" + (v / 1e6).toLocaleString(undefined, { maximumFractionDigits: 2 }) + "B";
    if (v >= 1e3) return "$" + (v / 1e3).toLocaleString(undefined, { maximumFractionDigits: 1 }) + "M";
    return "$" + v.toLocaleString(undefined, { maximumFractionDigits: 0 }) + "K";
  }

  // Initialize Canvas Starfield Background
  const starfieldCanvas = document.getElementById("starfield");
  const ctx = starfieldCanvas.getContext("2d");
  let stars = [];

  function initStarfield() {
    starfieldCanvas.width = width;
    starfieldCanvas.height = height;
    stars = [];
    for (let i = 0; i < 280; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.4 + 0.3,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.015 + 0.005
      });
    }
  }

  function drawStarfield() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
      star.alpha += star.twinkleSpeed;
      if (star.alpha > 1 || star.alpha < 0.2) star.twinkleSpeed = -star.twinkleSpeed;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(drawStarfield);
  }

  initStarfield();
  drawStarfield();

  // Web Audio Synthesizer
  let audioCtx = null;
  function playSynthSound(freq = 440, type = "sine", duration = 0.15) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Audio synthesis unavailable", e);
    }
  }

  // Setup D3 Projection & SVG
  const svg = d3.select("#globe-svg")
    .attr("width", width)
    .attr("height", height);

  let projection = d3.geoOrthographic()
    .scale(scale0)
    .translate([width / 2, height / 2])
    .clipAngle(90)
    .rotate(rotate);

  let path = d3.geoPath(projection);
  const graticule = d3.geoGraticule();
  const tooltip = d3.select("#tooltip");

  // SVG Layer Elements
  const atmosphereCircle = svg.append("circle").attr("class", "atmosphere");
  const sphereCircle = svg.append("circle").attr("class", "sphere");
  const graticulePath = svg.append("path").attr("class", "graticule");
  const countryGroup = svg.append("g").attr("class", "countries-group");
  const tradeArcsGroup = svg.append("g").attr("class", "trade-arcs-group");
  const hubGroup = svg.append("g").attr("class", "hub-group");

  function updateProjectionBounds() {
    atmosphereCircle
      .attr("cx", width / 2)
      .attr("cy", height / 2)
      .attr("r", currentScale * 1.04)
      .style("display", (layers.atmosphere && currentProjectionType === "orthographic") ? "block" : "none");

    sphereCircle
      .attr("cx", width / 2)
      .attr("cy", height / 2)
      .attr("r", currentScale)
      .style("display", currentProjectionType === "orthographic" ? "block" : "none");
  }

  updateProjectionBounds();

  // Load TopoJSON Countries Dataset
  d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then(world => {
    countriesFeatures = topojson.feature(world, world.objects.countries).features;
    let matchedCount = 0;

    countryGroup.selectAll("path")
      .data(countriesFeatures)
      .join("path")
      .attr("class", d => {
        const info = tradeData[d.properties.name];
        return "country" + (info ? "" : " no-data");
      })
      .attr("fill", d => {
        const info = tradeData[d.properties.name];
        if (info) {
          matchedCount++;
          return colorScale(Math.max(info.value, 1));
        }
        return "#1a2635";
      })
      .attr("d", path)
      .on("mouseenter", (event, d) => {
        playSynthSound(580, "sine", 0.08);
      })
      .on("mousemove", (event, d) => {
        const name = d.properties.name || "Unknown";
        const info = tradeData[name];

        let html = `<div class="t-name">🌐 ${name}</div>`;
        if (info) {
          html += `<div class="t-row">Region: <b>${info.region}</b></div>`;
          html += `<div class="t-row">Import Value: <b>${fmtValue(info.value)}</b></div>`;
          html += `<div class="t-row">Trade Records: <b>${info.records.toLocaleString()}</b></div>`;
          html += `<div class="t-row">Top Category: <b>${info.top_category}</b></div>`;
        } else {
          html += `<div class="t-row" style="color:#64748b">No import trade data on file</div>`;
        }

        tooltip
          .classed("visible", true)
          .style("left", event.clientX + "px")
          .style("top", event.clientY + "px")
          .html(html);
      })
      .on("mouseleave", () => {
        tooltip.classed("visible", false);
      })
      .on("click", (event, d) => {
        event.stopPropagation();
        selectCountry(d);
      });

    document.getElementById("stat-countries").innerText = matchedCount;

    setupSearchAutocomplete();
    initDashboardDropdown();
    redraw();
  });

  // Main Redraw Render Pipeline
  function redraw() {
    countryGroup.selectAll("path").attr("d", path);

    if (layers.graticule) {
      graticulePath.datum(graticule()).attr("d", path).style("display", "block");
    } else {
      graticulePath.style("display", "none");
    }

    renderTradeArcs();
    renderPakistanHub();
  }

  // Render Trade Flow Arcs (Connecting Partners -> Pakistan)
  function renderTradeArcs() {
    tradeArcsGroup.selectAll("*").remove();
    if (!layers.tradeArcs) return;

    const topPartners = Object.entries(tradeData)
      .filter(([name, info]) => {
        if (selectedCategory !== "ALL" && info.top_category !== selectedCategory) return false;
        return info.value > 500000;
      })
      .sort((a, b) => b[1].value - a[1].value)
      .slice(0, 18);

    topPartners.forEach(([name, info]) => {
      const countryFeature = countriesFeatures.find(f => f.properties.name === name);
      if (!countryFeature) return;

      const centroid = d3.geoCentroid(countryFeature);
      if (!centroid || isNaN(centroid[0])) return;

      const arcGeoJSON = {
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: [centroid, PAKISTAN_COORDS]
        }
      };

      const center = projection.rotate();
      const distFromCenter = d3.geoDistance(centroid, [-center[0], -center[1]]);

      if (currentProjectionType !== "orthographic" || distFromCenter < Math.PI / 2) {
        const isTopTier = info.value > 15000000;
        tradeArcsGroup.append("path")
          .datum(arcGeoJSON)
          .attr("class", `trade-arc ${isTopTier ? "top-tier" : ""}`)
          .attr("d", path);
      }
    });
  }

  // Render Pulsing Central Hub Marker on Pakistan
  function renderPakistanHub() {
    hubGroup.selectAll("*").remove();

    const coords = projection(PAKISTAN_COORDS);
    if (!coords) return;

    const center = projection.rotate();
    const gdistance = d3.geoDistance(PAKISTAN_COORDS, [-center[0], -center[1]]);

    if (currentProjectionType !== "orthographic" || gdistance < Math.PI / 2) {
      const hubG = hubGroup.append("g")
        .attr("transform", `translate(${coords[0]}, ${coords[1]})`);

      hubG.append("circle")
        .attr("class", "pakistan-pulse")
        .attr("r", 10);

      hubG.append("circle")
        .attr("class", "pakistan-hub")
        .attr("r", 5)
        .on("mouseenter", (event) => {
          playSynthSound(700, "triangle", 0.1);
          tooltip
            .classed("visible", true)
            .style("left", event.clientX + "px")
            .style("top", event.clientY + "px")
            .html(`<strong>🇵🇰 Pakistan (Central Import Hub)</strong><br><span style="color:#94a3b8">Active Import Destination</span>`);
        })
        .on("mouseleave", () => {
          tooltip.classed("visible", false);
        });
    }
  }

  // Drag Rotation Controls
  const drag = d3.drag()
    .on("start", () => {
      tooltip.classed("visible", false);
      autoRotate = false;
      document.getElementById("btn-auto-rotate").classList.remove("active");
    })
    .on("drag", (event) => {
      const k = 0.35 * (scale0 / currentScale);
      rotate[0] += event.dx * k;
      rotate[1] -= event.dy * k;
      rotate[1] = Math.max(-85, Math.min(85, rotate[1]));
      projection.rotate(rotate);
      redraw();
    });

  svg.call(drag);

  // Zoom Controls
  const zoom = d3.zoom()
    .scaleExtent([0.5, 10])
    .on("zoom", (event) => {
      currentScale = scale0 * event.transform.k;
      projection.scale(currentScale);
      updateProjectionBounds();
      redraw();
    });

  svg.call(zoom);

  // Auto-Rotation Timer Loop
  d3.timer(() => {
    if (!autoRotate) return;
    rotate[0] += 0.08;
    projection.rotate(rotate);
    redraw();
  });

  // Country Selection & Drawer Handler
  function selectCountry(countryFeature) {
    if (!countryFeature) return;
    selectedCountryFeature = countryFeature;

    playSynthSound(520, "sine", 0.2);

    countryGroup.selectAll(".country")
      .classed("active", d => d === countryFeature);

    const name = countryFeature.properties.name || "Unknown Country";
    const info = tradeData[name];
    const centroid = d3.geoCentroid(countryFeature);

    document.getElementById("drawer-country-name").innerText = name;
    document.getElementById("drawer-region").innerText = info ? `Region: ${info.region}` : "Region: Global";

    document.getElementById("stat-trade-val").innerText = info ? fmtValue(info.value) : "No Data";
    document.getElementById("stat-records").innerText = info ? info.records.toLocaleString() : "--";

    document.getElementById("info-top-cat").innerText = info ? info.top_category : "--";
    document.getElementById("info-num-cat").innerText = info ? `${info.n_categories} Categories` : "--";

    document.getElementById("drawer-flag").innerText = "🌐";

    fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true`)
      .then(res => res.json())
      .then(data => {
        if (data && data[0] && data[0].flag) {
          const flagEl = document.getElementById("drawer-flag");
          if (flagEl) flagEl.innerText = data[0].flag;
        }
      })
      .catch(() => { });

    document.getElementById("country-drawer").classList.add("open");

    if (centroid && !isNaN(centroid[0])) {
      flyTo(centroid[1], centroid[0]);
    }
  }

  // Smooth Geographic Camera Interpolation (Fly-To)
  function flyTo(targetLat, targetLon, targetScale = currentScale) {
    autoRotate = false;
    document.getElementById("btn-auto-rotate").classList.remove("active");

    const p0 = projection.rotate();
    const r0 = [-p0[0], -p0[1]];
    const r1 = [targetLon, targetLat];

    const interpolateRotation = d3.geoInterpolate(r0, r1);
    const interpolateScale = d3.interpolate(currentScale, targetScale);

    playSynthSound(350, "sine", 0.4);

    d3.transition()
      .duration(1300)
      .ease(d3.easeCubicInOut)
      .tween("rotate", () => {
        return (t) => {
          const p = interpolateRotation(t);
          rotate = [-p[0], -p[1]];
          projection.rotate(rotate);

          currentScale = interpolateScale(t);
          projection.scale(currentScale);
          updateProjectionBounds();

          redraw();
        };
      });
  }

  // Search Auto-complete Setup
  function setupSearchAutocomplete() {
    const searchInput = document.getElementById("country-search");
    const resultsContainer = document.getElementById("search-results");

    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (!query) {
        resultsContainer.classList.remove("visible");
        resultsContainer.innerHTML = "";
        return;
      }

      const matched = countriesFeatures.filter(d => {
        const name = d.properties.name || "";
        return name.toLowerCase().includes(query);
      }).slice(0, 8);

      if (matched.length === 0) {
        resultsContainer.classList.remove("visible");
        resultsContainer.innerHTML = "";
        return;
      }

      resultsContainer.innerHTML = matched.map(d => {
        const name = d.properties.name;
        const info = tradeData[name];
        const valStr = info ? fmtValue(info.value) : "No Data";
        return `
          <div class="search-item" data-id="${d.id}">
            <span>🌐</span>
            <span class="name">${name}</span>
            <span class="val">${valStr}</span>
          </div>
        `;
      }).join("");

      resultsContainer.classList.add("visible");

      resultsContainer.querySelectorAll(".search-item").forEach(item => {
        item.addEventListener("click", () => {
          const id = item.getAttribute("data-id");
          const targetCountry = countriesFeatures.find(c => String(c.id) === String(id));
          if (targetCountry) {
            selectCountry(targetCountry);
            searchInput.value = "";
            resultsContainer.classList.remove("visible");
          }
        });
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#search-container")) {
        resultsContainer.classList.remove("visible");
      }
    });
  }

  // HUD Controls & Toolbar Listeners
  document.getElementById("btn-auto-rotate").addEventListener("click", function () {
    autoRotate = !autoRotate;
    this.classList.toggle("active", autoRotate);
    playSynthSound(480, "sine", 0.1);
  });

  document.getElementById("btn-settings").addEventListener("click", function () {
    const modal = document.getElementById("settings-modal");
    modal.classList.toggle("visible");
    this.classList.toggle("active", modal.classList.contains("visible"));
    playSynthSound(500, "sine", 0.1);
  });

  document.getElementById("close-settings").addEventListener("click", () => {
    document.getElementById("settings-modal").classList.remove("visible");
    document.getElementById("btn-settings").classList.remove("active");
  });

  // Category Filter Handler
  document.getElementById("category-filter").addEventListener("change", (e) => {
    selectedCategory = e.target.value;

    countryGroup.selectAll(".country")
      .attr("fill", d => {
        const info = tradeData[d.properties.name];
        if (info) {
          if (selectedCategory !== "ALL" && info.top_category !== selectedCategory) {
            return "#162536";
          }
          return colorScale(Math.max(info.value, 1));
        }
        return "#1a2635";
      });

    redraw();
  });

  // Projection Switcher
  const projectionTypes = ["orthographic", "mercator", "equirectangular", "stereographic"];
  document.getElementById("btn-projection").addEventListener("click", () => {
    const currentIndex = projectionTypes.indexOf(currentProjectionType);
    currentProjectionType = projectionTypes[(currentIndex + 1) % projectionTypes.length];

    playSynthSound(620, "triangle", 0.2);

    if (currentProjectionType === "orthographic") {
      projection = d3.geoOrthographic().scale(currentScale).translate([width / 2, height / 2]).clipAngle(90).rotate(rotate);
    } else if (currentProjectionType === "mercator") {
      projection = d3.geoMercator().scale(currentScale * 0.6).translate([width / 2, height / 2]).rotate(rotate);
    } else if (currentProjectionType === "equirectangular") {
      projection = d3.geoEquirectangular().scale(currentScale * 0.6).translate([width / 2, height / 2]).rotate(rotate);
    } else if (currentProjectionType === "stereographic") {
      projection = d3.geoStereographic().scale(currentScale * 0.6).translate([width / 2, height / 2]).clipAngle(140).rotate(rotate);
    }

    path = d3.geoPath(projection);
    updateProjectionBounds();
    redraw();
  });

  // Sound Toggle
  document.getElementById("btn-sound").addEventListener("click", function () {
    soundEnabled = !soundEnabled;
    this.classList.toggle("active", soundEnabled);
    const icon = this.querySelector("i");
    icon.className = soundEnabled ? "ri-volume-up-line" : "ri-volume-mute-line";
  });

  // Reset View (Focus Pakistan)
  document.getElementById("btn-reset").addEventListener("click", () => {
    flyTo(30.3753, 69.3451, scale0 * 1.1);
    playSynthSound(400, "sine", 0.2);
  });

  // Export PNG Image Snapshot
  document.getElementById("btn-snapshot").addEventListener("click", () => {
    playSynthSound(800, "triangle", 0.2);

    const svgElement = document.getElementById("globe-svg");
    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);

    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");

      context.fillStyle = "#0e1b2b";
      context.fillRect(0, 0, width, height);
      context.drawImage(image, 0, 0);

      const pngURL = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngURL;
      downloadLink.download = "Pakistan-Import-Trade-Globe.png";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };
    image.src = blobURL;
  });

  // Layer Toggles
  document.getElementById("toggle-trade-arcs").addEventListener("change", (e) => {
    layers.tradeArcs = e.target.checked;
    redraw();
  });

  document.getElementById("toggle-atmosphere").addEventListener("change", (e) => {
    layers.atmosphere = e.target.checked;
    updateProjectionBounds();
  });

  document.getElementById("toggle-graticule").addEventListener("change", (e) => {
    layers.graticule = e.target.checked;
    redraw();
  });

  // Theme Picker Buttons
  document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const themeVal = btn.getAttribute("data-theme-val");
      document.body.setAttribute("data-theme", themeVal);
      playSynthSound(600, "sine", 0.1);
    });
  });

  // Drawer Handlers
  document.getElementById("close-drawer").addEventListener("click", () => {
    document.getElementById("country-drawer").classList.remove("open");
    countryGroup.selectAll(".country").classed("active", false);
  });

  document.getElementById("btn-fly-to").addEventListener("click", () => {
    if (selectedCountryFeature) {
      const centroid = d3.geoCentroid(selectedCountryFeature);
      if (centroid && !isNaN(centroid[0])) {
        flyTo(centroid[1], centroid[0], scale0 * 1.5);
      }
    }
  });

  document.getElementById("btn-open-country-dash").addEventListener("click", () => {
    if (selectedCountryFeature) {
      const name = selectedCountryFeature.properties.name;
      openDashboardForCountry(name);
    }
  });

  // Window Resize Event
  window.addEventListener("resize", () => {
    width = window.innerWidth;
    height = window.innerHeight;
    scale0 = Math.min(width, height) / 2.2;
    currentScale = scale0;

    initStarfield();

    svg.attr("width", width).attr("height", height);
    projection.scale(currentScale).translate([width / 2, height / 2]);

    updateProjectionBounds();
    redraw();
  });

  // ==========================================================================
  // Chart.js Analytics Dashboard Engine
  // ==========================================================================

  let barChart = null;
  let donutChart = null;
  let trendChart = null;

  function getFromYear() {
    const el = document.getElementById("fromYearSelect");
    return el ? (parseInt(el.value) || 2010) : 2010;
  }

  function getToYear() {
    const el = document.getElementById("toYearSelect");
    return el ? (parseInt(el.value) || 2025) : 2025;
  }

  function initDashboardDropdown() {
    const select = document.getElementById("countrySelect");
    if (!select) return;
    const currentCountry = select.value || "China";
    select.innerHTML = "";

    const availableCountries = Object.keys(dashData).sort();
    availableCountries.forEach(countryName => {
      const opt = document.createElement("option");
      opt.value = countryName;
      opt.textContent = countryName;
      select.appendChild(opt);
    });

    select.value = availableCountries.includes(currentCountry) ? currentCountry : "China";

    const fromYearSelect = document.getElementById("fromYearSelect");
    const toYearSelect = document.getElementById("toYearSelect");

    if (fromYearSelect && toYearSelect) {
      fromYearSelect.innerHTML = "";
      toYearSelect.innerHTML = "";

      for (let yr = 2010; yr <= 2025; yr++) {
        const opt1 = document.createElement("option"); opt1.value = yr; opt1.textContent = yr;
        const opt2 = document.createElement("option"); opt2.value = yr; opt2.textContent = yr;

        fromYearSelect.appendChild(opt1);
        toYearSelect.appendChild(opt2);
      }

      fromYearSelect.value = "2010";
      toYearSelect.value = "2025";
    }

    renderDashboard(select.value, getFromYear(), getToYear());
  }

  window.toggleDashboard = function () {
    const dashView = document.getElementById("dashboard-view");
    if (!dashView) return;
    const isActive = dashView.classList.toggle("active");

    playSynthSound(isActive ? 640 : 420, "sine", 0.15);

    const toggleBtn = document.getElementById("side-toggle");
    if (toggleBtn) {
      if (isActive) {
        toggleBtn.innerHTML = `<i class="ri-global-line"></i> Globe View`;
      } else {
        toggleBtn.innerHTML = `<i class="ri-line-chart-line"></i> Analytics Dashboard View`;
      }
    }

    if (isActive) {
      const select = document.getElementById("countrySelect");
      const cName = select ? select.value : "China";
      renderDashboard(cName, getFromYear(), getToYear());
    }
  };

  window.openDashboardForCountry = function (countryName) {
    const select = document.getElementById("countrySelect");
    if (!dashData[countryName]) {
      generateFallbackDashData(countryName);
      initDashboardDropdown();
    }

    if (select) select.value = countryName;

    renderDashboard(countryName, getFromYear(), getToYear());

    const dashView = document.getElementById("dashboard-view");
    if (dashView && !dashView.classList.contains("active")) {
      window.toggleDashboard();
    }
  };

  window.onCountrySelectChange = function () {
    const select = document.getElementById("countrySelect");
    const countryName = select ? select.value : "China";
    renderDashboard(countryName, getFromYear(), getToYear());
  };

  window.onYearRangeChange = function () {
    let fromYr = getFromYear();
    let toYr = getToYear();

    const toYearSelect = document.getElementById("toYearSelect");

    if (fromYr > toYr) {
      toYr = fromYr;
      if (toYearSelect) toYearSelect.value = toYr;
    }

    const select = document.getElementById("countrySelect");
    const countryName = select ? select.value : "China";
    renderDashboard(countryName, fromYr, toYr);
  };

  function generateFallbackDashData(countryName) {
    const info = tradeData[countryName] || { region: "Global", value: 50000, records: 200, top_category: "General Goods" };
    const val = info.value || 50000;

    dashData[countryName] = {
      region: info.region || "Global",
      total_value: val,
      records: info.records || 250,
      categories: {
        [info.top_category || "Machinery & Electronics"]: val * 0.45,
        "Chemicals": val * 0.25,
        "Textiles": val * 0.15,
        "Metals": val * 0.10,
        "Other": val * 0.05
      },
      by_year: {
        "2010": val * 0.03, "2011": val * 0.04, "2012": val * 0.045, "2013": val * 0.05,
        "2014": val * 0.055, "2015": val * 0.06, "2016": val * 0.065, "2017": val * 0.07,
        "2018": val * 0.075, "2019": val * 0.07, "2020": val * 0.068, "2021": val * 0.09,
        "2022": val * 0.088, "2023": val * 0.078, "2024": val * 0.085, "2025": val * 0.095
      }
    };
  }

  function renderDashboard(countryName, fromYear = 2010, toYear = 2025) {
    if (!dashData[countryName]) {
      generateFallbackDashData(countryName);
    }

    const data = dashData[countryName] || dashData["China"];
    if (!data) return;

    const regionEl = document.getElementById("regionDisplay");
    if (regionEl) regionEl.innerText = data.region;

    // Filter year-by-year data to only include fromYear <= year <= toYear
    const filteredByYear = {};
    let rangeTotalSum = 0;
    let allYearsSum = 0;

    if (data.by_year) {
      Object.entries(data.by_year).forEach(([yrStr, val]) => {
        const yr = parseInt(yrStr);
        allYearsSum += val;
        if (yr >= fromYear && yr <= toYear) {
          filteredByYear[yrStr] = val;
          rangeTotalSum += val;
        }
      });
    }

    const rangeRatio = allYearsSum > 0 ? (rangeTotalSum / allYearsSum) : 1;

    const filteredCategories = {};
    if (data.categories) {
      Object.entries(data.categories).forEach(([catName, catVal]) => {
        filteredCategories[catName] = catVal * rangeRatio;
      });
    }

    const kpiVal = document.getElementById("kpiValue");
    if (kpiVal) kpiVal.innerText = fmtValue(rangeTotalSum > 0 ? rangeTotalSum : data.total_value);

    const rangeRecords = Math.round(data.records * rangeRatio);
    const kpiRec = document.getElementById("kpiRecords");
    if (kpiRec) {
      const span = kpiRec.querySelector("span");
      if (span) span.innerText = `${(rangeRecords || data.records).toLocaleString()} Trade Transactions (${fromYear}–${toYear})`;
    }

    renderBarChart(filteredCategories);
    renderDonutChart(filteredCategories);
    renderTrendChart(filteredByYear);
  }

  function renderBarChart(categories) {
    const canvas = document.getElementById("dashBarChart");
    if (!canvas) return;
    const ctxBar = canvas.getContext("2d");
    if (barChart) barChart.destroy();

    const labels = Object.keys(categories);
    const dataValues = Object.values(categories).map(v => (v / 1e3).toFixed(1));

    // Board-Level Vertical Linear Gradients per bar
    const createGrad = (color1, color2) => {
      const g = ctxBar.createLinearGradient(0, 0, 0, 240);
      g.addColorStop(0, color1);
      g.addColorStop(1, color2);
      return g;
    };

    const barGradients = [
      createGrad("#38bdf8", "#0284c7"), // Sky Blue
      createGrad("#c084fc", "#7c3aed"), // Purple
      createGrad("#34d399", "#059669"), // Emerald
      createGrad("#fbbf24", "#d97706"), // Amber
      createGrad("#f472b6", "#db2777")  // Pink
    ];

    barChart = new Chart(ctxBar, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [{
          label: "Import Value ($M)",
          data: dataValues,
          backgroundColor: barGradients,
          borderColor: "rgba(255, 255, 255, 0.15)",
          borderWidth: 1,
          borderRadius: 8,
          borderSkipped: false,
          hoverBackgroundColor: [
            "#56c6f9", "#cd9bfc", "#51daaa", "#fcd05b", "#f68bbd"
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "rgba(14, 27, 48, 0.95)",
            titleFont: { family: "Outfit", size: 13, weight: "700" },
            bodyFont: { family: "Plus Jakarta Sans", size: 12, weight: "600" },
            padding: 12,
            cornerRadius: 10,
            borderColor: "rgba(56, 189, 248, 0.3)",
            borderWidth: 1,
            callbacks: {
              label: (item) => ` Import Value: $${parseFloat(item.raw).toLocaleString()} Million`
            }
          }
        },
        scales: {
          x: {
            ticks: { color: "#94a3b8", font: { family: "Plus Jakarta Sans", size: 11, weight: "600" } },
            grid: { display: false }
          },
          y: {
            ticks: {
              color: "#94a3b8",
              font: { family: "Plus Jakarta Sans", size: 11 },
              callback: (val) => `$${val}M`
            },
            grid: { color: "rgba(255, 255, 255, 0.05)", borderDash: [4, 4] }
          }
        }
      }
    });
  }

  function renderDonutChart(categories) {
    const canvas = document.getElementById("dashDonutChart");
    if (!canvas) return;
    const ctxDonut = canvas.getContext("2d");
    if (donutChart) donutChart.destroy();

    const labels = Object.keys(categories);
    const dataValues = Object.values(categories);

    donutChart = new Chart(ctxDonut, {
      type: "doughnut",
      data: {
        labels: labels,
        datasets: [{
          data: dataValues,
          backgroundColor: [
            "#38bdf8",
            "#c084fc",
            "#34d399",
            "#fbbf24",
            "#f472b6"
          ],
          borderColor: "#0e1d33",
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "right",
            labels: {
              color: "#cbd5e1",
              font: { family: "Plus Jakarta Sans", size: 11, weight: "600" },
              boxWidth: 12,
              padding: 14,
              usePointStyle: true,
              pointStyle: "circle"
            }
          },
          tooltip: {
            backgroundColor: "rgba(14, 27, 48, 0.95)",
            titleFont: { family: "Outfit", size: 13, weight: "700" },
            bodyFont: { family: "Plus Jakarta Sans", size: 12, weight: "600" },
            padding: 12,
            cornerRadius: 10,
            borderColor: "rgba(168, 85, 247, 0.3)",
            borderWidth: 1,
            callbacks: {
              label: (item) => {
                const total = item.dataset.data.reduce((a, b) => a + b, 0);
                const pct = total > 0 ? ((item.raw / total) * 100).toFixed(1) : 0;
                return ` ${item.label}: ${fmtValue(item.raw)} (${pct}%)`;
              }
            }
          }
        },
        cutout: "72%"
      }
    });
  }

  function renderTrendChart(byYear) {
    const canvas = document.getElementById("dashTrendChart");
    if (!canvas) return;
    const ctxTrend = canvas.getContext("2d");
    if (trendChart) trendChart.destroy();

    const years = Object.keys(byYear);
    const dataValues = Object.values(byYear).map(v => (v / 1e3).toFixed(1));

    // Multi-stop glowing vertical gradient
    const gradient = ctxTrend.createLinearGradient(0, 0, 0, 270);
    gradient.addColorStop(0, "rgba(56, 189, 248, 0.45)");
    gradient.addColorStop(0.5, "rgba(129, 140, 248, 0.2)");
    gradient.addColorStop(1, "rgba(56, 189, 248, 0.0)");

    trendChart = new Chart(ctxTrend, {
      type: "line",
      data: {
        labels: years,
        datasets: [{
          label: "Annual Import Value ($M)",
          data: dataValues,
          borderColor: "#38bdf8",
          borderWidth: 3.5,
          backgroundColor: gradient,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: "#ffffff",
          pointBorderColor: "#38bdf8",
          pointBorderWidth: 3,
          pointRadius: 5,
          pointHoverRadius: 9,
          pointHoverBackgroundColor: "#ffffff",
          pointHoverBorderColor: "#818cf8",
          pointHoverBorderWidth: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "rgba(14, 27, 48, 0.95)",
            titleFont: { family: "Outfit", size: 13, weight: "700" },
            bodyFont: { family: "Plus Jakarta Sans", size: 12, weight: "600" },
            padding: 12,
            cornerRadius: 10,
            borderColor: "rgba(52, 211, 153, 0.3)",
            borderWidth: 1,
            callbacks: {
              label: (item) => ` Import Value: $${parseFloat(item.raw).toLocaleString()} Million`
            }
          }
        },
        scales: {
          x: {
            ticks: { color: "#94a3b8", font: { family: "Plus Jakarta Sans", size: 11, weight: "600" } },
            grid: { color: "rgba(255, 255, 255, 0.04)", borderDash: [4, 4] }
          },
          y: {
            ticks: {
              color: "#94a3b8",
              font: { family: "Plus Jakarta Sans", size: 11 },
              callback: (val) => `$${val}M`
            },
            grid: { color: "rgba(255, 255, 255, 0.05)", borderDash: [4, 4] }
          }
        }
      }
    });
  }
});
