const fs = require('fs');
const path = require('path');

const EXACT_FILE = path.join(__dirname, '..', 'IPLAkinator', 'players_exact.json');
if (!fs.existsSync(EXACT_FILE)) {
  console.log("❌ players_exact.json not found!");
  process.exit(1);
}

const raw = fs.readFileSync(EXACT_FILE, 'utf8');
const players = JSON.parse(raw);
console.log(`✅ Loaded ${players.length} players from players_exact.json`);

// Check some properties on the first player
console.log("Sample Player:", JSON.stringify(players[0], null, 2));
