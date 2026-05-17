const fs = require('fs');
const readline = require('readline');

async function processCSV() {
  console.log("Processing IPL.csv...");
  
  const fileStream = fs.createReadStream('IPL.csv');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const players = new Map();
  let isFirstLine = true;
  let headers = [];

  const teamMap = {
    'Chennai Super Kings': 'csk',
    'Mumbai Indians': 'mi',
    'Royal Challengers Bangalore': 'rcb',
    'Kolkata Knight Riders': 'kkr',
    'Sunrisers Hyderabad': 'srh',
    'Delhi Capitals': 'dc',
    'Delhi Daredevils': 'dd',
    'Rajasthan Royals': 'rr',
    'Punjab Kings': 'pbks',
    'Kings XI Punjab': 'kxip',
    'Gujarat Titans': 'gt',
    'Gujarat Lions': 'gl',
    'Lucknow Super Giants': 'lsg',
    'Rising Pune Supergiant': 'rps',
    'Rising Pune Supergiants': 'rps',
    'Pune Warriors': 'pw',
    'Deccan Chargers': 'dec',
    'Kochi Tuskers Kerala': 'ktk'
  };

  for await (const line of rl) {
    if (isFirstLine) {
      headers = line.split(',');
      isFirstLine = false;
      continue;
    }

    // Basic CSV parsing (ignores quotes, but good enough for this dataset format usually)
    const row = line.split(',');
    if (row.length < 20) continue;

    // We know roughly where columns are based on the preview:
    // 0: , 1: match_id, 2: date, 3: match_type, 4: event_name, 5: innings,
    // 6: batting_team, 7: bowling_team, 8: over, 9: ball, 10: ball_no,
    // 11: batter, 12: bat_pos, 13: runs_batter, 14: balls_faced, 15: bowler,
    // ...
    // Let's use header indices dynamically.
    const getVal = (col) => {
      const idx = headers.indexOf(col);
      return idx > -1 ? row[idx] : null;
    };

    const batter = getVal('batter');
    const bowler = getVal('bowler');
    const runs_batter = parseInt(getVal('runs_batter') || getVal('batsman_runs') || '0', 10);
    const extra_type = getVal('extra_type');
    const match_id = getVal('match_id') || getVal('id');
    const bat_team = getVal('batting_team');
    const bowl_team = getVal('bowling_team');
    const wicket_kind = getVal('wicket_kind');

    // Process Batter
    if (batter && batter !== 'Unknown' && batter !== 'NA' && batter.trim() !== '') {
      if (!players.has(batter)) {
        players.set(batter, {
          name: batter,
          runs: 0,
          wickets: 0,
          matchesSet: new Set(),
          balls: 0,
          highScoreMap: new Map(),
          teams: new Set()
        });
      }
      const p = players.get(batter);
      p.runs += (isNaN(runs_batter) ? 0 : runs_batter);
      p.matchesSet.add(match_id);
      if (!extra_type || extra_type === 'legbyes' || extra_type === 'byes' || extra_type === 'noballs' || extra_type === 'NA') {
        p.balls++;
      }
      if (bat_team && bat_team !== 'NA') p.teams.add(bat_team);
      
      const currentHS = p.highScoreMap.get(match_id) || 0;
      p.highScoreMap.set(match_id, currentHS + (isNaN(runs_batter) ? 0 : runs_batter));
    }

    // Process Bowler
    if (bowler && bowler !== 'Unknown' && bowler !== 'NA' && bowler.trim() !== '') {
      if (!players.has(bowler)) {
        players.set(bowler, {
          name: bowler,
          runs: 0,
          wickets: 0,
          matchesSet: new Set(),
          balls: 0,
          highScoreMap: new Map(),
          teams: new Set()
        });
      }
      const p = players.get(bowler);
      p.matchesSet.add(match_id);
      if (bowl_team && bowl_team !== 'NA') p.teams.add(bowl_team);
      
      if (wicket_kind && wicket_kind !== 'NA' && wicket_kind !== 'run out' && wicket_kind !== 'retired hurt' && wicket_kind !== 'obstructing the field' && wicket_kind !== 'retired out') {
        p.wickets++;
      }
    }
  }

  // Finalize stats
  const finalPlayers = [];
  
  for (const [name, p] of players.entries()) {
    const matches = p.matchesSet.size;
    
    // Include all players who have played at least 1 match
    if (matches < 1) continue;

    const sr = p.balls > 0 ? (p.runs / p.balls) * 100 : 0;
    
    let highScore = 0;
    for (const score of p.highScoreMap.values()) {
      if (score > highScore) highScore = score;
    }

    const tags = new Set();
    
    // Role logic
    if (p.runs > 500 && p.wickets > 20) tags.add("all-rounder");
    else if (p.wickets >= 10) tags.add("bowler");
    else tags.add("batsman");

    if (p.runs > 3000 || p.wickets > 100) {
      tags.add("legend");
      tags.add("star");
    }

    if (matches >= 100) tags.add("veteran");

    // Add teams
    for (const t of p.teams) {
      if (teamMap[t]) tags.add(teamMap[t]);
    }

    finalPlayers.push({
      id: name.toLowerCase().replace(/[^a-z0-9]/g, '_'),
      name: name,
      tags: Array.from(tags),
      runs: p.runs,
      wickets: p.wickets,
      matches: matches,
      sr: parseFloat(sr.toFixed(2)),
      highScore: highScore
    });
  }

  // Sort by matches so famous players are at the top
  finalPlayers.sort((a, b) => b.matches - a.matches);

  console.log(`Extracted ${finalPlayers.length} significant players from CSV.`);
  
  // Create backup of old players.json just in case
  if (fs.existsSync('data/players.json')) {
     fs.copyFileSync('data/players.json', 'data/players_old.json');
  }

  // Write to players.json
  fs.writeFileSync('data/players.json', JSON.stringify(finalPlayers, null, 2));
  console.log("Successfully overwrote data/players.json with accurate CSV data.");
}

processCSV().catch(console.error);
