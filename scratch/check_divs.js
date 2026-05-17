const fs = require('fs'); 
const txt = fs.readFileSync('app/page.jsx', 'utf8'); 
let depth = 0; 
const lines = txt.split('\n'); 
for (let i = 0; i < lines.length; i++) { 
  const l = lines[i]; 
  const o = (l.match(/<div/g) || []).length; 
  const c = (l.match(/<\/div/g) || []).length; 
  depth += o - c; 
  if(o !== c) console.log((i+1) + ': depth ' + depth + ' - ' + l.trim()); 
}
