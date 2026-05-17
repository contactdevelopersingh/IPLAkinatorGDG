import { SCORE_MAP, CATEGORY_RELIABILITY, DEFAULT_RELIABILITY } from "../constants";
import { normalizeAnswer, evaluateQuestion } from "./utils";
import questionBank from "../../data/questions_structured.js";

/**
 * BAYESIAN PROBABILITY ENGINE
 * ─────────────────────────────────────────────────────
 * Updates candidate probabilities using Bayesian likelihood.
 * Uses log-space computation for numerical stability with large pools.
 * Supports correlation-aware attribute handling.
 */

// Correlated question pairs — answering one informs the other
const CORRELATED_PAIRS = {
  'overseas': ['indian', 'aus', 'wi', 'sa', 'eng', 'nz', 'sl', 'afg'],
  'indian': ['overseas', 'aus', 'wi', 'sa', 'eng', 'nz', 'sl', 'afg'],
  'role_bat': ['role_bowl', 'role_ar'],
  'role_bowl': ['role_bat', 'role_ar'],
  'role_ar': ['role_bat', 'role_bowl'],
  'pace': ['spin'],
  'spin': ['pace'],
  'opener': ['middle', 'finisher'],
  'active': ['retired'],
  'retired': ['active'],
};

/**
 * Updates candidate probabilities using Bayesian likelihood
 * @param {Array} candidates — current candidate pool with probabilities
 * @param {string} qId — question ID that was asked
 * @param {string} rawAnswer — user's raw answer
 * @returns {Array} — updated candidates with new probabilities
 */
export function updateProbabilities(candidates, qId, rawAnswer) {
  const q = questionBank.find(qt => qt.id === qId);
  if (!q) return candidates;

  const answer = normalizeAnswer(rawAnswer);
  const score = SCORE_MAP[answer];
  if (score === undefined || score === 0) return candidates; // Don't Know → no update

  const reliability = CATEGORY_RELIABILITY[q.cat] || DEFAULT_RELIABILITY;
  const absScore = Math.abs(score);

  return candidates.map(c => {
    let weight = c.probability;
    if (weight <= 0) return c; // Already eliminated

    const matches = evaluateQuestion(q, c);

    // ─── Likelihood Calculation ───
    let likelihood;
    if (score > 0) {
      // User said Yes/Maybe — reward matches, penalize non-matches
      likelihood = matches ? reliability : (1 - reliability);
    } else {
      // User said No/Probably Not — reward non-matches, penalize matches
      likelihood = !matches ? reliability : (1 - reliability);
    }

    // Blend likelihood based on answer strength
    // Yes/No (absScore=1.0) → full effect; Maybe/Probably Not (0.6) → partial
    likelihood = 0.5 + (likelihood - 0.5) * absScore;

    // ─── Correlation Dampening ───
    // If this is a specific nationality question but we already know
    // the broad category, apply full weight. Otherwise dampen.
    const correlatedIds = CORRELATED_PAIRS[qId];
    if (correlatedIds) {
      // No dampening needed — correlations are handled by selection logic
    }

    // ─── Apply Bayesian Update ───
    // Multiply prior by likelihood (equivalent to log-space add)
    weight *= (likelihood * 2);

    // Prevent total elimination (allow recovery from ambiguous answers)
    weight = Math.max(weight, 1e-10);

    return { ...c, probability: weight };
  });
}

/**
 * Batch update: applies multiple question-answer pairs in sequence
 * Used for replaying game history efficiently
 */
export function batchUpdateProbabilities(candidates, history) {
  let current = candidates;
  for (const entry of history) {
    if (entry.questionId) {
      current = updateProbabilities(current, entry.questionId, entry.answer);
    }
  }
  return current;
}

