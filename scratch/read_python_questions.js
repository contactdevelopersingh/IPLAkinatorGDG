const fs = require('fs');
const path = require('path');

const q1File = path.join(__dirname, '..', 'IPLAkinator', 'data', 'questions.json');
const q2File = path.join(__dirname, '..', 'IPLAkinator', 'data', 'questions_generated.json');

if (fs.existsSync(q1File)) {
  const q1 = JSON.parse(fs.readFileSync(q1File, 'utf8'));
  console.log(`questions.json count: ${q1.length}`);
  if (q1.length > 0) console.log("Sample q1:", q1[0]);
}

if (fs.existsSync(q2File)) {
  const q2 = JSON.parse(fs.readFileSync(q2File, 'utf8'));
  console.log(`questions_generated.json count: ${q2.length}`);
  if (q2.length > 0) console.log("Sample q2:", q2[0]);
}
