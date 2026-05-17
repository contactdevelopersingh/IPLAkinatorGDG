/**
 * Centralized Constants for IPL MindReader AI
 * ─────────────────────────────────────────────
 * All tunable parameters for the probabilistic reasoning engine.
 */

// ═══════════════════════════════════════════════
// CORE ENGINE THRESHOLDS
// ═══════════════════════════════════════════════
export const CONFIDENCE_THRESHOLD = 85;
export const MAX_QUESTIONS = 8;

// Secondary guess triggers
export const EARLY_GUESS_CONFIDENCE = 95;    // Auto guess if extremely confident
export const FORCE_GUESS_CANDIDATES = 2;     // Force guess when only N candidates remain

// ═══════════════════════════════════════════════
// GAME PHASE BOUNDARIES
// ═══════════════════════════════════════════════
export const PHASE_1_END = 3;   // Broad categorical splits (Q1-Q3)
export const PHASE_2_END = 6;   // Targeted narrowing (Q4-Q6)
                                 // Phase 3: Precision identification (Q7-Q8)

// ═══════════════════════════════════════════════
// TEAM COLORS (IPL Franchise)
// ═══════════════════════════════════════════════
export const TEAM_COLORS = {
  csk: '#facc15',
  mi: '#00d9ff',
  rcb: '#ef4444',
  kkr: '#a855f7',
  srh: '#f97316',
  dc: '#3b82f6',
  rr: '#ec4899',
  pbks: '#ef4444',
  gt: '#0f172a',
  lsg: '#06b6d4',
  dd: '#3b82f6'
};

// ═══════════════════════════════════════════════
// ANSWER MAPPING & SCORING
// ═══════════════════════════════════════════════
export const ANSWER_MAP = {
  "yes": "Yes",
  "probably": "Maybe",
  "maybe": "Maybe",
  "dunno": "Dont Know",
  "probably_not": "Probably Not",
  "no": "No",
};

export const SCORE_MAP = {
  "Yes": 1.0,
  "Maybe": 0.6,
  "Dont Know": 0,
  "Probably Not": -0.6,
  "No": -1.0
};

// ═══════════════════════════════════════════════
// CATEGORY RELIABILITY WEIGHTS
// ═══════════════════════════════════════════════
// How trustworthy user answers are per category
export const CATEGORY_RELIABILITY = {
  "nat": 0.98,
  "team": 0.95,
  "role": 0.90,
  "era": 0.92,
  "pos": 0.85,
  "bat": 0.88,
  "bowl": 0.90,
  "exp": 0.92,
  "award": 0.94,
  "style": 0.85,
  "trait": 0.82,
  "milestone": 0.90,
  "specialty": 0.85,
};

export const DEFAULT_RELIABILITY = 0.85;

// ═══════════════════════════════════════════════
// SELECTION HEURISTIC WEIGHTS
// ═══════════════════════════════════════════════
export const NOVELTY_BONUS = 0.15;          // Bonus for question variety
export const CATEGORY_BUDGET_MAX = 3;       // Max questions per category before heavy penalty
export const ANTI_REPEAT_PENALTY = 0.35;    // Penalty for same-category back-to-back
export const DIVERSITY_WEIGHT = 0.2;        // Weight for cross-attribute diversity

// ═══════════════════════════════════════════════
// CONFIDENCE ACCELERATION
// ═══════════════════════════════════════════════
export const BOOST_THRESHOLD = 60;          // Start boosting leader above this confidence
export const BOOST_FACTOR_BASE = 200;       // Divisor for boost calculation
