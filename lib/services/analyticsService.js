import { loadMemory } from '@/lib/services/memoryService';

/**
 * ANALYTICS SERVICE
 * ─────────────────────────────────────────────────────
 * Aggregates session data from memory for the analytics dashboard.
 */

export function getAnalytics() {
  const memory = loadMemory();
  const analytics = memory.analytics || { total_games: 0, correct_guesses: 0, total_questions_asked: 0, sessions: [] };

  // Aggregate statistics
  const totalGames = analytics.total_games || 0;
  const correctGuesses = analytics.correct_guesses || 0;
  const accuracy = totalGames > 0 ? Math.round((correctGuesses / totalGames) * 100) : 0;
  const avgQuestions = totalGames > 0
    ? Math.round((analytics.total_questions_asked || 0) / totalGames * 10) / 10
    : 0;

  // Most effective questions
  const questionEffectiveness = Object.entries(memory.question_stats || {})
    .map(([id, stats]) => ({
      questionId: id,
      usageCount: stats.usage_count || 0,
      successRate: stats.usage_count > 0
        ? Math.round((stats.success_contribution / stats.usage_count) * 100)
        : 0
    }))
    .sort((a, b) => b.successRate - a.successRate)
    .slice(0, 10);

  // Most guessed players
  const playerGuesses = Object.entries(memory.player_stats || {})
    .map(([id, stats]) => ({
      playerId: id,
      correctGuesses: stats.correct_guesses || 0
    }))
    .sort((a, b) => b.correctGuesses - a.correctGuesses)
    .slice(0, 10);

  // Recent sessions
  const recentSessions = (analytics.sessions || []).slice(-10).reverse();

  return {
    totalGames,
    correctGuesses,
    accuracy,
    avgQuestions,
    questionEffectiveness,
    playerGuesses,
    recentSessions
  };
}
