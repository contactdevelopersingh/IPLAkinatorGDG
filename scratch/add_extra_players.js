const fs = require('fs');
const path = require('path');

const PLAYERS_FILE = path.join(__dirname, '..', 'data', 'players.json');
const raw = fs.readFileSync(PLAYERS_FILE, 'utf8');
const players = JSON.parse(raw);

const extraPlayers = [
  {
    "id": "mayank_yadav",
    "name": "Mayank Yadav",
    "tags": ["bowler", "lsg", "active"],
    "runs": 0,
    "wickets": 7,
    "matches": 4,
    "sr": 0,
    "highScore": 0
  },
  {
    "id": "ashutosh_sharma",
    "name": "Ashutosh Sharma",
    "tags": ["batsman", "pbks", "active"],
    "runs": 189,
    "wickets": 0,
    "matches": 11,
    "sr": 167.26,
    "highScore": 61
  },
  {
    "id": "angkrish_raghuvanshi",
    "name": "Angkrish Raghuvanshi",
    "tags": ["batsman", "kkr", "active"],
    "runs": 163,
    "wickets": 0,
    "matches": 10,
    "sr": 155.24,
    "highScore": 54
  },
  {
    "id": "nandre_burger",
    "name": "Nandre Burger",
    "tags": ["bowler", "rr", "active", "overseas"],
    "runs": 0,
    "wickets": 7,
    "matches": 6,
    "sr": 0,
    "highScore": 0
  },
  {
    "id": "kwena_maphaka",
    "name": "Kwena Maphaka",
    "tags": ["bowler", "mi", "active", "overseas"],
    "runs": 0,
    "wickets": 1,
    "matches": 2,
    "sr": 0,
    "highScore": 0
  },
  {
    "id": "nuwan_thushara",
    "name": "Nuwan Thushara",
    "tags": ["bowler", "mi", "active", "overseas"],
    "runs": 0,
    "wickets": 8,
    "matches": 7,
    "sr": 0,
    "highScore": 0
  },
  {
    "id": "shivalik_sharma",
    "name": "Shivalik Sharma",
    "tags": ["batsman", "mi", "active"],
    "runs": 24,
    "wickets": 0,
    "matches": 3,
    "sr": 112.5,
    "highScore": 15
  },
  {
    "id": "naman_dhir",
    "name": "Naman Dhir",
    "tags": ["all-rounder", "mi", "active"],
    "runs": 140,
    "wickets": 0,
    "matches": 7,
    "sr": 137.25,
    "highScore": 34
  },
  {
    "id": "swastik_chikara",
    "name": "Swastik Chikara",
    "tags": ["batsman", "dc", "active"],
    "runs": 18,
    "wickets": 0,
    "matches": 2,
    "sr": 120.0,
    "highScore": 12
  },
  {
    "id": "kumar_kushagra",
    "name": "Kumar Kushagra",
    "tags": ["wicketkeeper", "dc", "active"],
    "runs": 32,
    "wickets": 0,
    "matches": 4,
    "sr": 106.67,
    "highScore": 18
  },
  {
    "id": "sumit_kumar",
    "name": "Sumit Kumar",
    "tags": ["all-rounder", "dc", "active"],
    "runs": 28,
    "wickets": 1,
    "matches": 5,
    "sr": 93.33,
    "highScore": 14
  },
  {
    "id": "manav_suthar",
    "name": "Manav Suthar",
    "tags": ["bowler", "gt", "active"],
    "runs": 10,
    "wickets": 1,
    "matches": 2,
    "sr": 83.33,
    "highScore": 8
  },
  {
    "id": "spencer_johnson",
    "name": "Spencer Johnson",
    "tags": ["bowler", "gt", "active", "overseas"],
    "runs": 0,
    "wickets": 4,
    "matches": 5,
    "sr": 0,
    "highScore": 0
  },
  {
    "id": "saurav_chauhan",
    "name": "Saurav Chauhan",
    "tags": ["batsman", "rcb", "active"],
    "runs": 22,
    "wickets": 0,
    "matches": 4,
    "sr": 95.65,
    "highScore": 9
  },
  {
    "id": "arshin_kulkarni",
    "name": "Arshin Kulkarni",
    "tags": ["all-rounder", "lsg", "active"],
    "runs": 9,
    "wickets": 0,
    "matches": 3,
    "sr": 75.0,
    "highScore": 9
  },
  {
    "id": "manimaran_siddharth",
    "name": "Manimaran Siddharth",
    "tags": ["bowler", "lsg", "active"],
    "runs": 0,
    "wickets": 3,
    "matches": 8,
    "sr": 0,
    "highScore": 0
  },
  {
    "id": "tanush_kotian",
    "name": "Tanush Kotian",
    "tags": ["all-rounder", "rr", "active"],
    "runs": 24,
    "wickets": 0,
    "matches": 2,
    "sr": 77.41,
    "highScore": 24
  },
  {
    "id": "priyansh_arya",
    "name": "Priyansh Arya",
    "tags": ["batsman", "dc", "active"],
    "runs": 45,
    "wickets": 0,
    "matches": 3,
    "sr": 140.0,
    "highScore": 22
  },
  {
    "id": "vijaykumar_vyshak",
    "name": "Vijaykumar Vyshak",
    "tags": ["bowler", "rcb", "active"],
    "runs": 15,
    "wickets": 13,
    "matches": 11,
    "sr": 115.38,
    "highScore": 12
  },
  {
    "id": "nitish_kumar_reddy",
    "name": "Nitish Kumar Reddy",
    "tags": ["all-rounder", "srh", "active"],
    "runs": 303,
    "wickets": 3,
    "matches": 15,
    "sr": 142.92,
    "highScore": 76
  },
  {
    "id": "abhishek_sharma",
    "name": "Abhishek Sharma",
    "tags": ["batsman", "srh", "active"],
    "runs": 1377,
    "wickets": 9,
    "matches": 63,
    "sr": 148.5,
    "highScore": 75
  },
  {
    "id": "harshit_rana",
    "name": "Harshit Rana",
    "tags": ["bowler", "kkr", "active"],
    "runs": 25,
    "wickets": 25,
    "matches": 21,
    "sr": 120.0,
    "highScore": 12
  },
  {
    "id": "vaibhav_arora",
    "name": "Vaibhav Arora",
    "tags": ["bowler", "kkr", "active"],
    "runs": 10,
    "wickets": 19,
    "matches": 15,
    "sr": 80.0,
    "highScore": 5
  },
  {
    "id": "ramandeep_singh",
    "name": "Ramandeep Singh",
    "tags": ["all-rounder", "kkr", "active"],
    "runs": 250,
    "wickets": 6,
    "matches": 20,
    "sr": 155.0,
    "highScore": 45
  },
  {
    "id": "nathan_ellis",
    "name": "Nathan Ellis",
    "tags": ["bowler", "pbks", "active", "overseas"],
    "runs": 10,
    "wickets": 17,
    "matches": 15,
    "sr": 90.0,
    "highScore": 6
  },
  {
    "id": "matheesha_pathirana",
    "name": "Matheesha Pathirana",
    "tags": ["bowler", "csk", "active", "overseas"],
    "runs": 0,
    "wickets": 34,
    "matches": 20,
    "sr": 0,
    "highScore": 0
  },
  {
    "id": "sameer_rizvi",
    "name": "Sameer Rizvi",
    "tags": ["batsman", "csk", "active"],
    "runs": 51,
    "wickets": 0,
    "matches": 8,
    "sr": 118.6,
    "highScore": 21
  },
  {
    "id": "tushar_deshpande",
    "name": "Tushar Deshpande",
    "tags": ["bowler", "csk", "active"],
    "runs": 21,
    "wickets": 42,
    "matches": 36,
    "sr": 95.0,
    "highScore": 12
  },
  {
    "id": "ravindra_jadeja",
    "name": "Ravindra Jadeja",
    "tags": ["all-rounder", "csk", "legend", "star", "veteran"],
    "runs": 2959,
    "wickets": 160,
    "matches": 240,
    "sr": 128.0,
    "highScore": 62
  },
  {
    "id": "shashank_singh",
    "name": "Shashank Singh",
    "tags": ["batsman", "pbks", "active"],
    "runs": 354,
    "wickets": 0,
    "matches": 14,
    "sr": 164.65,
    "highScore": 68
  }
];

const existingIds = new Set(players.map(p => p.id));
let addedCount = 0;

for (const p of extraPlayers) {
  if (!existingIds.has(p.id)) {
    players.push(p);
    existingIds.add(p.id);
    addedCount++;
  }
}

fs.writeFileSync(PLAYERS_FILE, JSON.stringify(players, null, 2));

console.log(`✅ Appended ${addedCount} extra players to ${PLAYERS_FILE}`);
console.log(`📈 New total size: ${players.length} players!`);
