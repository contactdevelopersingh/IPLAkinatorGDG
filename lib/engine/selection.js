import { calculateInformationGain, calculateSplitQuality } from "./entropy";
import { evaluateQuestion } from "./utils";
import questionBank from "../../data/questions_structured.js";
import {
  PHASE_1_END, PHASE_2_END,
  NOVELTY_BONUS, CATEGORY_BUDGET_MAX,
  ANTI_REPEAT_PENALTY, DIVERSITY_WEIGHT
} from "../constants";

/**
 * ADAPTIVE QUESTION SELECTION ENGINE
 * ─────────────────────────────────────────────────────
 * Selects the optimal next question using information gain,
 * game phase awareness, novelty scoring, and multi-candidate
 * disambiguation.
 */

export function selectTopQuestions(candidates, askedIds, categoryHistory, questionCount, n = 5, memory = null) {
  const alive = candidates.filter(c => c.probability > 1e-6);
  if (alive.length <= 1) return [];

  const phase = getGamePhase(questionCount);
  const categoryCounts = getCategoryCounts(categoryHistory);
  const recentCats = categoryHistory.slice(-3);

  // Get top 3 candidates for disambiguation targeting
  const sorted = [...alive].sort((a, b) => b.probability - a.probability);
  const topCandidates = sorted.slice(0, 3);

  const scored = [];

  for (const q of questionBank) {
    if (askedIds.has(q.id)) continue;

    // Base score: information gain (entropy-based)
    let score = calculateInformationGain(alive, q);
    if (score <= 0) continue;

    // ─── Apply Heuristic Modifiers ───

    // 1. Anti-repetition: penalize same category back-to-back
    score = applyAntiRepetitionPenalty(score, q, recentCats);

    // 2. Category budget: prevent over-asking in any single category
    score = applyCategoryBudgetPenalty(score, q, categoryCounts);

    // 3. Phase-aware bias: prefer broad questions early, specific late
    score = applyPhaseBias(score, q, phase, questionCount);

    // 4. Nationality gating: don't ask specific nation before overseas/indian
    score = applyNationalityLogic(score, q, askedIds);

    // 5. Memory bias: prefer historically successful questions
    score = applyMemoryBias(score, q, memory);

    // 6. Multi-candidate disambiguation: bonus if it separates top candidates
    score = applyDisambiguationBonus(score, q, topCandidates, phase);

    // 7. Split quality: small bonus for questions with balanced splits
    const splitQ = calculateSplitQuality(alive, q);
    score += splitQ * DIVERSITY_WEIGHT * 0.1;

    // 8. Novelty: slight randomization for session uniqueness
    score *= (1 + (Math.random() * NOVELTY_BONUS));

    scored.push({ score, q });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map(item => item.q);
}

// ─────────────────────────────────────────────────────
// GAME PHASE DETERMINATION
// ─────────────────────────────────────────────────────

function getGamePhase(count) {
  if (count < PHASE_1_END) return 1;   // Broad categorical splits
  if (count < PHASE_2_END) return 2;   // Targeted narrowing
  return 3;                             // Precision identification
}

// ─────────────────────────────────────────────────────
// HEURISTIC FUNCTIONS
// ─────────────────────────────────────────────────────

function getCategoryCounts(history) {
  const counts = {};
  for (const cat of history) {
    counts[cat] = (counts[cat] || 0) + 1;
  }
  return counts;
}

function applyAntiRepetitionPenalty(score, q, recent) {
  if (recent.length >= 1 && q.cat === recent[recent.length - 1]) return score * ANTI_REPEAT_PENALTY;
  if (recent.length >= 2 && q.cat === recent[recent.length - 2]) return score * 0.65;
  if (recent.length >= 3 && q.cat === recent[recent.length - 3]) return score * 0.85;
  return score;
}

function applyCategoryBudgetPenalty(score, q, counts) {
  const count = counts[q.cat] || 0;
  if (count >= CATEGORY_BUDGET_MAX + 1) return score * 0.1;  // Heavily penalize 3+
  if (count >= CATEGORY_BUDGET_MAX) return score * 0.35;      // Penalize at budget
  return score;
}

function applyPhaseBias(score, q, phase, questionCount) {
  const tier = q.tier || 2;

  if (phase === 1) {
    // Phase 1: Prefer broad splitters (tier 1), avoid specific (tier 3)
    if (tier === 1) return score * 1.4;
    if (tier === 3) return score * 0.4;
  } else if (phase === 2) {
    // Phase 2: Balanced — slight preference for mid-tier
    if (tier === 2) return score * 1.15;
    if (tier === 1) return score * 0.85; // Already asked broad questions
  } else {
    // Phase 3: Precision mode — favor specific + team questions
    if (tier === 3) return score * 1.3;
    if (q.cat === 'team') return score * 1.25;
    if (tier === 1) return score * 0.6; // Too broad for late game
  }
  return score;
}

function applyNationalityLogic(score, q, askedIds) {
  const specificNats = ['aus', 'wi', 'sa', 'eng', 'nz', 'sl', 'afg'];
  if (specificNats.includes(q.id)) {
    // Don't ask specific nationality before establishing overseas/indian
    if (!askedIds.has('overseas') && !askedIds.has('indian')) {
      return score * 0.15;
    }
  }
  return score;
}

function applyMemoryBias(score, q, memory) {
  if (memory?.question_stats?.[q.id]) {
    const stats = memory.question_stats[q.id];
    const usageCount = stats.usage_count || 1;
    const successRate = (stats.success_contribution || 0) / usageCount;
    // Boost historically effective questions
    return score * (1.0 + successRate * 0.25);
  }
  return score;
}

/**
 * Multi-candidate disambiguation:
 * When top 2-3 candidates are close in probability,
 * give a bonus to questions that differentiate between them.
 */
function applyDisambiguationBonus(score, q, topCandidates, phase) {
  if (topCandidates.length < 2 || phase < 2) return score;

  // Check if the question splits the top candidates
  const topResults = topCandidates.map(c => evaluateQuestion(q, c));
  const allSame = topResults.every(r => r === topResults[0]);

  if (!allSame) {
    // This question separates the top candidates — bonus!
    const bonusMult = phase === 3 ? 1.5 : 1.2;
    return score * bonusMult;
  }

  return score;
}

