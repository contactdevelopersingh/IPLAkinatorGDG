const fs = require('fs');
const path = require('path');

const PLAYERS_FILE = path.join(__dirname, '..', 'data', 'players.json');
const SQL_FILE = path.join(__dirname, '..', 'IPL.sql');

const raw = fs.readFileSync(PLAYERS_FILE, 'utf8');
const players = JSON.parse(raw);

let sqlContent = `-- IPL MindReader Player Database Dump\n`;
sqlContent += `-- Generated: ${new Date().toISOString()}\n`;
sqlContent += `-- Total Records: ${players.length} players\n\n`;

// 1. Create table schema
sqlContent += `CREATE TABLE IF NOT EXISTS players (\n`;
sqlContent += `  id VARCHAR(100) PRIMARY KEY,\n`;
sqlContent += `  name VARCHAR(100) NOT NULL,\n`;
sqlContent += `  runs INT DEFAULT 0,\n`;
sqlContent += `  wickets INT DEFAULT 0,\n`;
sqlContent += `  matches INT DEFAULT 0,\n`;
sqlContent += `  sr DECIMAL(5, 2) DEFAULT 0.00,\n`;
sqlContent += `  high_score INT DEFAULT 0,\n`;
sqlContent += `  nationality VARCHAR(50) DEFAULT 'Indian',\n`;
sqlContent += `  is_captain BOOLEAN DEFAULT FALSE,\n`;
sqlContent += `  is_left_handed BOOLEAN DEFAULT FALSE,\n`;
sqlContent += `  is_pacer BOOLEAN DEFAULT FALSE,\n`;
sqlContent += `  is_spinner BOOLEAN DEFAULT FALSE,\n`;
sqlContent += `  tags TEXT\n`;
sqlContent += `);\n\n`;

sqlContent += `-- INSERTING PLAYER DATA\n`;
sqlContent += `BEGIN TRANSACTION;\n\n`;

// 2. Write INSERT statements
for (const p of players) {
  const safeName = p.name.replace(/'/g, "''");
  const safeNationality = (p.nationality || 'Indian').replace(/'/g, "''");
  const tagsStr = (p.tags || []).join(',');
  const isCaptain = p.is_captain ? 'TRUE' : 'FALSE';
  const isLeftHanded = p.is_left_handed ? 'TRUE' : 'FALSE';
  const isPacer = p.is_pacer ? 'TRUE' : 'FALSE';
  const isSpinner = p.is_spinner ? 'TRUE' : 'FALSE';

  sqlContent += `INSERT INTO players (id, name, runs, wickets, matches, sr, high_score, nationality, is_captain, is_left_handed, is_pacer, is_spinner, tags) VALUES (\n`;
  sqlContent += `  '${p.id}', '${safeName}', ${p.runs || 0}, ${p.wickets || 0}, ${p.matches || 0}, ${p.sr || 0.00}, ${p.highScore || 0}, '${safeNationality}', ${isCaptain}, ${isLeftHanded}, ${isPacer}, ${isSpinner}, '${tagsStr}'\n`;
  sqlContent += `) ON CONFLICT (id) DO UPDATE SET\n`;
  sqlContent += `  name = EXCLUDED.name, runs = EXCLUDED.runs, wickets = EXCLUDED.wickets, matches = EXCLUDED.matches, sr = EXCLUDED.sr, high_score = EXCLUDED.high_score, nationality = EXCLUDED.nationality, is_captain = EXCLUDED.is_captain, is_left_handed = EXCLUDED.is_left_handed, is_pacer = EXCLUDED.is_pacer, is_spinner = EXCLUDED.is_spinner, tags = EXCLUDED.tags;\n\n`;
}

sqlContent += `COMMIT;\n`;

fs.writeFileSync(SQL_FILE, sqlContent);
console.log(`✅ Successfully generated SQL dump at ${SQL_FILE}`);
console.log(`📦 Written INSERT queries for all ${players.length} players!`);
