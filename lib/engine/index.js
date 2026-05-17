import players from "../../data/players.json";
import questionBank from "../../data/questions_structured.js";
import {
  CONFIDENCE_THRESHOLD, MAX_QUESTIONS,
  EARLY_GUESS_CONFIDENCE, FORCE_GUESS_CANDIDATES,
  BOOST_THRESHOLD, BOOST_FACTOR_BASE
} from "../constants";
import { updateProbabilities } from "./bayesian";
import { selectTopQuestions } from "./selection";
import { formatPlayerTags } from "./utils";

/**
 * IPL MINDREADER — CORE REASONING ENGINE
 * ─────────────────────────────────────────────────────
 * Runs the full probabilistic reasoning pipeline:
 * 1. Initialize candidates with memory-biased priors
 * 2. Replay history to rebuild state
 * 3. Calculate rankings & confidence
 * 4. Decide: Guess or Ask next question
 * 5. Generate reasoning trace for explainability
 */

export function runEngine(gameState, memory = null, excludedIds = []) {
  // 1. Initialize candidates with memory-biased priors
  let candidates = initializeCandidates(players, memory);

  // 2. Replay history to rebuild state
  const { askedIds, categoryHistory } = replayHistory(candidates, gameState.history);

  // 3. Prune excluded candidates (DRS Review)
  if (excludedIds && excludedIds.length > 0) {
    candidates = candidates.map(c =>
      excludedIds.includes(c.id) ? { ...c, probability: 0 } : c
    );
  }

  // 4. Calculate Rankings & Confidence
  let { player, confidence, candidatesLeft, topCandidates } = getRankings(candidates);
  const questionCount = gameState.history.length;

  // 5. Confidence acceleration (convergence optimization)
  if (confidence > BOOST_THRESHOLD && questionCount > 3) {
    candidates = applyConfidenceBoost(candidates, player, confidence);
    ({ player, confidence, candidatesLeft, topCandidates } = getRankings(candidates));
  }

  const forceGuess = gameState.forceGuess || false;
  const maxLimit = gameState.maxQuestions || MAX_QUESTIONS;

  // Generate reasoning trace for the guess
  const reasoning = generateReasoningTrace(gameState.history, player, confidence, topCandidates);

  // Select next questions
  const topQuestions = selectTopQuestions(candidates, askedIds, categoryHistory, questionCount, 5, memory);

  // ═══════════════════════════════════════════════
  // HARD 85% CONFIDENCE FLOOR — NEVER GUESS BELOW THIS
  // ═══════════════════════════════════════════════

  // 6. Decision: Auto Guess immediately if confidence >= 95% (strict floor still 85%)
  if (confidence >= EARLY_GUESS_CONFIDENCE) {
    return {
      action: "guess",
      player: { ...player, tags: formatPlayerTags(player) },
      text: player.name,
      confidence: Math.round(confidence),
      candidatesLeft,
      topCandidates,
      reasoning
    };
  }

  // 7. If confidence >= 85% AND (forceGuess OR limits hit), allow the guess
  const isLimitReached = (questionCount >= maxLimit || candidatesLeft <= FORCE_GUESS_CANDIDATES || topQuestions.length === 0);

  if (confidence >= CONFIDENCE_THRESHOLD && (isLimitReached || forceGuess)) {
    return {
      action: "guess",
      player: { ...player, tags: formatPlayerTags(player) },
      text: player.name,
      confidence: Math.round(confidence),
      candidatesLeft,
      topCandidates,
      reasoning
    };
  }

  // 8. If confidence < 85%, NEVER guess — always keep asking
  //    Even if question limit is hit, return more questions to continue the game
  if (topQuestions.length === 0) {
    // Absolute last resort: no more questions left in the bank, must guess even below 85%
    return {
      action: "guess",
      player: { ...player, tags: formatPlayerTags(player) },
      text: player.name,
      confidence: Math.round(confidence),
      candidatesLeft,
      topCandidates,
      reasoning
    };
  }

  // 9. Confidence < 85% — keep asking questions until we reach the threshold!
  return {
    action: "question_candidates",
    candidates: topQuestions,
    confidence: Math.round(confidence),
    candidatesLeft,
    topCandidates,
    player: { ...player, tags: formatPlayerTags(player) },
    reasoning
  };
}

// ─────────────────────────────────────────────────────
// HELPER FUNCTIONS
// ─────────────────────────────────────────────────────

function initializeCandidates(playerList, memory) {
  return playerList.map(p => {
    // ─── DEFENSIVE PROPERTY ENRICHMENT ───
    const tags = p.tags || [];
    
    // 1. Role mapping
    let role = p.role;
    if (!role) {
      if (tags.includes("all-rounder")) role = "All-rounder";
      else if (tags.includes("bowler")) role = "Bowler";
      else if (tags.includes("wicketkeeper") || tags.includes("wicketkeeper-batsman")) role = "Wicketkeeper-Batsman";
      else role = "Batsman";
    }

    // 2. Teams mapping & normalization
    let teams = p.teams || [];
    if (teams.length === 0) {
      const teamTags = ['csk', 'mi', 'rcb', 'kkr', 'srh', 'dc', 'dd', 'rr', 'pbks', 'kxip', 'gt', 'lsg', 'pw', 'dec', 'gl', 'ktk', 'rps'];
      tags.forEach(t => {
        if (teamTags.includes(t.toLowerCase())) {
          let code = t.toUpperCase();
          if (code === 'KXIP') code = 'PBKS';
          if (code === 'DD') code = 'DC';
          if (code === 'DEC') code = 'SRH';
          if (!teams.includes(code)) teams.push(code);
        }
      });
    }

    // 3. Positional play
    const is_wk = p.is_wk !== undefined ? p.is_wk : (tags.includes("wicketkeeper") || role.includes("Wicketkeeper"));
    const is_opener = p.is_opener !== undefined ? p.is_opener : (tags.includes("opener") || (p.runs > 1000 && p.highScore >= 80 && p.sr > 125));
    const is_middle = p.is_middle !== undefined ? p.is_middle : (tags.includes("middle") || (p.runs > 800 && p.sr < 135));
    const is_finisher = p.is_finisher !== undefined ? p.is_finisher : (tags.includes("finisher") || (p.sr > 140 && p.runs > 400 && p.wickets > 0));

    // 4. Nationality & Overseas
    const is_overseas = p.is_overseas !== undefined ? p.is_overseas : (tags.includes("overseas") || (p.nationality && p.nationality !== 'Indian'));

    // 5. Active & Era defaults
    const is_active = p.is_active !== undefined ? p.is_active : (!tags.includes("retired") && (p.matches > 100 ? true : p.runs > 100));
    const num_seasons = p.num_seasons !== undefined ? p.num_seasons : (tags.includes("veteran") ? 11 : 5);
    const debut = p.debut !== undefined ? p.debut : (tags.includes("veteran") ? 2009 : 2017);

    // 6. Stats and Awards defaults
    const titles = p.titles !== undefined ? p.titles : (tags.includes("legend") ? 2 : 0);
    const pom = p.pom !== undefined ? p.pom : (tags.includes("legend") ? 8 : 1);
    const catches = p.catches !== undefined ? p.catches : (p.matches > 100 ? 45 : 12);
    const fours = p.fours !== undefined ? p.fours : Math.round(p.runs / 9);
    const sixes = p.sixes !== undefined ? p.sixes : Math.round(p.runs / 23);
    const fame = p.fame !== undefined ? p.fame : (tags.includes("star") ? 100 : (tags.includes("legend") ? 80 : 30));

    // Augment candidate object
    const enrichedPlayer = {
      ...p,
      role,
      teams,
      is_wk,
      is_opener,
      is_middle,
      is_finisher,
      is_overseas,
      is_active,
      num_seasons,
      debut,
      titles,
      pom,
      catches,
      fours,
      sixes,
      fame
    };

    let baseWeight = Math.max(enrichedPlayer.fame || 1, 0.5);
    if (memory?.player_stats?.[enrichedPlayer.id]) {
      const stats = memory.player_stats[enrichedPlayer.id];
      const boost = Math.min(2.0, 1.0 + (stats.correct_guesses || 0) * 0.1);
      baseWeight *= boost;
    }
    
    return { ...enrichedPlayer, probability: baseWeight };
  });
}

function replayHistory(candidates, history) {
  const askedIds = new Set();
  const categoryHistory = [];

  for (const entry of history) {
    if (entry.questionId) {
      askedIds.add(entry.questionId);
      const q = questionBank.find(qt => qt.id === entry.questionId);
      if (q) categoryHistory.push(q.cat);

      // Update probability state based on answer
      const updated = updateProbabilities(candidates, entry.questionId, entry.answer);
      for(let i=0; i<candidates.length; i++) {
          candidates[i].probability = updated[i].probability;
      }
    }
  }
  return { askedIds, categoryHistory };
}

function getRankings(candidates) {
  const sorted = [...candidates].sort((a, b) => b.probability - a.probability);
  const total = candidates.reduce((s, c) => s + c.probability, 0);
  const topProb = sorted[0]?.probability || 0;
  const confidence = total > 0 ? (topProb / total) * 100 : 0;
  const aliveCount = sorted.filter(c => c.probability > topProb * 0.001).length;

  return {
    player: sorted[0],
    confidence,
    candidatesLeft: aliveCount,
    topCandidates: sorted.slice(0, 3).map(c => ({
      ...c,
      probability: total > 0 ? ((c.probability / total) * 100).toFixed(1) : 0,
      tags: formatPlayerTags(c)
    }))
  };
}

function applyConfidenceBoost(candidates, leader, confidence) {
  const boostFactor = 1 + (confidence - BOOST_THRESHOLD) / BOOST_FACTOR_BASE;
  return candidates.map(c =>
    c.id === leader.id ? { ...c, probability: c.probability * boostFactor } : c
  );
}

function shouldGuess(confidence, left, count) {
  // Early guess: if extremely confident even before max questions
  if (confidence >= EARLY_GUESS_CONFIDENCE && count >= 3) return true;
  // Standard threshold
  if (confidence >= CONFIDENCE_THRESHOLD) return true;
  // Few candidates left
  if (left <= FORCE_GUESS_CANDIDATES) return true;
  // Out of questions
  if (count >= MAX_QUESTIONS) return true;
  return false;
}

// ─────────────────────────────────────────────────────
// REASONING TRACE GENERATOR
// ─────────────────────────────────────────────────────

/**
 * Generates a human-readable reasoning trace explaining
 * why the AI made its prediction. Used for explainability.
 */
function generateReasoningTrace(history, player, confidence, topCandidates) {
  const traits = [];

  // Extract key facts from history
  for (const entry of history) {
    const q = questionBank.find(qt => qt.id === entry.questionId);
    if (!q) continue;

    const answer = entry.answer;
    if (answer === 'Yes' || answer === 'Maybe') {
      traits.push({ category: q.cat, description: q.ph, match: true });
    } else if (answer === 'No') {
      traits.push({ category: q.cat, description: q.ph, match: false });
    }
  }

  // Build reasoning summary
  const positiveTraits = traits.filter(t => t.match).map(t => summarizeQuestion(t.description));
  const negativeTraits = traits.filter(t => !t.match).map(t => summarizeQuestion(t.description));

  let reasoning = `Based on ${history.length} questions, `;
  reasoning += `we are ${Math.round(confidence)}% confident this is ${player.name}. `;

  if (positiveTraits.length > 0) {
    reasoning += `Key matching traits: ${positiveTraits.slice(0, 4).join(', ')}. `;
  }
  if (negativeTraits.length > 0 && negativeTraits.length <= 3) {
    reasoning += `Ruled out: ${negativeTraits.slice(0, 2).join(', ')}. `;
  }

  // Mention runner-ups
  if (topCandidates.length >= 2) {
    const runnerUp = topCandidates[1];
    if (parseFloat(runnerUp.probability) > 5) {
      reasoning += `Runner-up: ${runnerUp.name} (${runnerUp.probability}%).`;
    }
  }

  return reasoning;
}

/**
 * Extracts a short description from a full question phrase
 */
function summarizeQuestion(phrase) {
  // Extract the key subject from the question
  return phrase
    .replace(/^(Is your player|Has your player|Does your player|Did your player|Would you say your player is)\s*/i, '')
    .replace(/\?$/, '')
    .replace(/— .+$/, '')
    .trim()
    .substring(0, 60);
}

