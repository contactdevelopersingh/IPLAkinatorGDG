const fs = require('fs');
const path = require('path');

const q1File = path.join(__dirname, '..', 'IPLAkinator', 'data', 'questions.json');
const q2File = path.join(__dirname, '..', 'IPLAkinator', 'data', 'questions_generated.json');
const targetFile = path.join(__dirname, '..', 'data', 'questions_structured.js');

const rawQ1 = fs.existsSync(q1File) ? JSON.parse(fs.readFileSync(q1File, 'utf8')) : [];
const rawQ2 = fs.existsSync(q2File) ? JSON.parse(fs.readFileSync(q2File, 'utf8')) : [];

// Combine all raw question strings
const uniquePhrasings = new Set();
const rawStrings = [];

[...rawQ1, ...rawQ2].forEach(q => {
  if (typeof q === 'string') {
    const clean = q.trim();
    if (clean && !uniquePhrasings.has(clean.toLowerCase())) {
      uniquePhrasings.add(clean.toLowerCase());
      rawStrings.push(clean);
    }
  }
});

console.log(`✅ Loaded ${rawStrings.length} unique questions from Python assets.`);

// Handcrafted questions as the base to keep high-end splits at the top
const handcrafted = [
  {
    id: "role_bat",
    cat: "role",
    tier: 1,
    ph: "Would you say your player is best known for their batting performances?"
  },
  {
    id: "role_bowl",
    cat: "role",
    tier: 1,
    ph: "Is your player primarily a bowling specialist?"
  },
  {
    id: "role_ar",
    cat: "role",
    tier: 1,
    ph: "Does your player contribute significantly with both bat and ball — a genuine all-rounder?"
  },
  {
    id: "role_wk",
    cat: "role",
    tier: 2,
    ph: "Does your player don the gloves behind the stumps as a wicketkeeper?"
  },
  {
    id: "overseas",
    cat: "nat",
    tier: 1,
    ph: "Has your player represented a country outside India in international cricket?"
  },
  {
    id: "indian",
    cat: "nat",
    tier: 1,
    ph: "Is your player an Indian cricketer?"
  },
  {
    id: "opener",
    cat: "pos",
    tier: 1,
    ph: "Does your player walk out to bat in the powerplay as an opener?"
  },
  {
    id: "middle",
    cat: "pos",
    tier: 2,
    ph: "Is your player a middle-order maestro — batting at 3, 4, or 5?"
  },
  {
    id: "finisher",
    cat: "pos",
    tier: 2,
    ph: "Is your player known as a finisher — the one who closes out innings in the death overs?"
  },
  {
    id: "active",
    cat: "era",
    tier: 1,
    ph: "Is your player currently active in the IPL — playing in recent seasons?"
  }
];

// Deduplicate handcrafted vs rawStrings
const handcraftedPhrases = new Set(handcrafted.map(h => h.ph.toLowerCase().trim()));
const finalQuestionsList = [...handcrafted];

let genCount = 0;
rawStrings.forEach(phrase => {
  const cleanPhrase = phrase.trim();
  if (handcraftedPhrases.has(cleanPhrase.toLowerCase())) {
    return; // Already present in handcrafted
  }

  // 1. Determine Category
  let cat = 'misc';
  const qLower = cleanPhrase.toLowerCase();
  if (qLower.includes('played for') || qLower.includes('team') || qLower.includes('csk') || qLower.includes('mi') || qLower.includes('rcb') || qLower.includes('kkr')) {
    cat = 'team';
  } else if (qLower.includes('role') || qLower.includes('primarily a') || qLower.includes('batsman') || qLower.includes('bowler') || qLower.includes('wicket') || qLower.includes('all-rounder')) {
    cat = 'role';
  } else if (qLower.includes('debut') || qLower.includes('season') || qLower.includes('play in') || qLower.includes('played in') || qLower.includes('last play') || qLower.includes('active')) {
    cat = 'era';
  } else if (qLower.includes('scored') || qLower.includes('run') || qLower.includes('wicket') || qLower.includes('strike rate') || qLower.includes('economy') || qLower.includes('pom') || qLower.includes('match') || qLower.includes('catches') || qLower.includes('sixes') || qLower.includes('fours') || qLower.includes('century') || qLower.includes('fifty')) {
    cat = 'stat';
  } else if (qLower.includes('overseas') || qLower.includes('indian') || qLower.includes('australia') || qLower.includes('south africa') || qLower.includes('england') || qLower.includes('west indies')) {
    cat = 'nat';
  }

  // 2. Determine Tier
  let tier = 2;
  if (qLower.includes('indian player') || qLower.includes('overseas player') || qLower.includes('batsman') || qLower.includes('bowler')) {
    tier = 1;
  } else if (qLower.includes('more than') && (qLower.includes('runs') || qLower.includes('wickets')) && (qLower.includes('3000') || qLower.includes('4000') || qLower.includes('150'))) {
    tier = 3; // very narrow stat check
  }

  // 3. Generate descriptive clean ID
  const cleanId = 'gen_' + cleanPhrase
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .substring(0, 50);

  finalQuestionsList.push({
    id: cleanId,
    cat,
    tier,
    ph: cleanPhrase
  });
  genCount++;
});

console.log(`🚀 Combined list has ${finalQuestionsList.length} questions (Handcrafted: ${handcrafted.length}, Compiled: ${genCount})`);

// Write structured JS file
let fileContent = `// ──────────────────────────────────────────────────────────────
// IPL AKINATOR — STRUCTURED & COMPILED QUESTION BANK (240+ questions)
// ──────────────────────────────────────────────────────────────
// This file is auto-compiled and merged from duplicate question banks.
// Uses evaluator.js checkPlayerAttribute for robust deterministic checking.
// ──────────────────────────────────────────────────────────────

import { checkPlayerAttribute } from "../lib/engine/evaluator";

const questions = [
`;

finalQuestionsList.forEach(q => {
  fileContent += `    {
        id: ${JSON.stringify(q.id)},
        cat: ${JSON.stringify(q.cat)},
        tier: ${q.tier},
        ph: ${JSON.stringify(q.ph)},
        eval: (p) => checkPlayerAttribute(p, ${JSON.stringify(q.ph)})
    },
`;
});

fileContent += `];

export default questions;
`;

fs.writeFileSync(targetFile, fileContent, 'utf8');
console.log(`✅ Successfully compiled 240+ structured questions directly into ${targetFile}!`);
