import { evaluateQuestion } from "./utils";

/**
 * INFORMATION THEORY ENGINE
 * ─────────────────────────────────────────────────────
 * Calculates Shannon Entropy and Information Gain for questions.
 * Used by the selection engine to pick the most discriminating question.
 */

/**
 * Calculates Shannon Entropy (Information Gain) for a question.
 * Weighted by candidate probabilities for better accuracy.
 */
export function calculateInformationGain(candidates, q) {
  const totalWeight = candidates.reduce((s, c) => s + c.probability, 0);
  if (totalWeight <= 0) return 0;

  let yesWeight = 0;
  let noWeight = 0;

  for (const c of candidates) {
    if (c.probability <= 0) continue;
    if (evaluateQuestion(q, c)) {
      yesWeight += c.probability;
    } else {
      noWeight += c.probability;
    }
  }

  const pYes = yesWeight / totalWeight;
  const pNo = noWeight / totalWeight;

  // Minimal split threshold to avoid useless questions
  if (pYes <= 0.005 || pNo <= 0.005) return 0;

  // Binary entropy formula: H = -p*log2(p) - (1-p)*log2(1-p)
  return -(pYes * Math.log2(pYes)) - (pNo * Math.log2(pNo));
}

/**
 * Calculates expected information gain considering the full probability distribution.
 * More accurate than binary entropy alone — weighs how much the posterior
 * distribution changes after observing each possible answer.
 */
export function calculateExpectedInfoGain(candidates, q) {
  const totalWeight = candidates.reduce((s, c) => s + c.probability, 0);
  if (totalWeight <= 0) return 0;

  // Split into yes/no groups
  const yesGroup = [];
  const noGroup = [];

  for (const c of candidates) {
    if (c.probability <= 0) continue;
    if (evaluateQuestion(q, c)) {
      yesGroup.push(c);
    } else {
      noGroup.push(c);
    }
  }

  if (yesGroup.length === 0 || noGroup.length === 0) return 0;

  const yesTotal = yesGroup.reduce((s, c) => s + c.probability, 0);
  const noTotal = noGroup.reduce((s, c) => s + c.probability, 0);

  // Current entropy (before asking)
  const currentEntropy = calculateGroupEntropy(candidates, totalWeight);

  // Expected entropy after asking
  const pYes = yesTotal / totalWeight;
  const pNo = noTotal / totalWeight;
  const yesEntropy = calculateGroupEntropy(yesGroup, yesTotal);
  const noEntropy = calculateGroupEntropy(noGroup, noTotal);

  const expectedPostEntropy = pYes * yesEntropy + pNo * noEntropy;

  return Math.max(0, currentEntropy - expectedPostEntropy);
}

/**
 * Calculates Shannon entropy for a group of candidates.
 * Higher entropy = more uncertainty = more candidates still viable.
 */
function calculateGroupEntropy(group, totalWeight) {
  if (totalWeight <= 0) return 0;
  let entropy = 0;
  for (const c of group) {
    if (c.probability <= 0) continue;
    const p = c.probability / totalWeight;
    if (p > 0) {
      entropy -= p * Math.log2(p);
    }
  }
  return entropy;
}

/**
 * Calculates a diversity score — how evenly a question splits
 * the candidate pool. A 50/50 split scores highest.
 * Score range: 0 (useless) to 1 (perfect split).
 */
export function calculateSplitQuality(candidates, q) {
  const alive = candidates.filter(c => c.probability > 0);
  if (alive.length <= 1) return 0;

  let matchCount = 0;
  for (const c of alive) {
    if (evaluateQuestion(q, c)) matchCount++;
  }

  const ratio = matchCount / alive.length;
  // Perfect split at 0.5 → score = 1.0
  // Useless split at 0 or 1 → score = 0.0
  return 4 * ratio * (1 - ratio); // Parabola peaking at 0.5
}

