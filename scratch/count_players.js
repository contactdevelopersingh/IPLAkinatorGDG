const fs = require('fs');
const readline = require('readline');

async function countPlayers() {
  const fileStream = fs.createReadStream('IPL.csv');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const players = new Set();
  let headers = [];
  let isFirst = true;

  for await (const line of rl) {
    if (isFirst) {
      headers = line.split(',');
      isFirst = false;
      continue;
    }

    // Simple split but handle quotes if present
    const row = line.split(',');
    if (row.length < 16) continue;

    const batterIdx = headers.indexOf('batter');
    const bowlerIdx = headers.indexOf('bowler');

    const batter = row[batterIdx];
    const bowler = row[bowlerIdx];

    if (batter && batter !== 'Unknown' && batter !== 'NA' && batter.trim() !== '') {
      players.add(batter.trim());
    }
    if (bowler && bowler !== 'Unknown' && bowler !== 'NA' && bowler.trim() !== '') {
      players.add(bowler.trim());
    }
  }

  console.log("Total Unique Players in CSV:", players.size);
}

countPlayers().catch(console.error);
