import { NextResponse } from 'next/server';
import { loadMemory, saveMemory } from '@/lib/services/memoryService';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const data = await request.json();
    const { isCorrect, playerId, actualName, history, guessedId, confidence } = data;

    const memory = loadMemory();

    // Initialize analytics tracking if not present
    if (!memory.analytics) {
      memory.analytics = {
        total_games: 0,
        correct_guesses: 0,
        total_questions_asked: 0,
        sessions: []
      };
    }

    // 1. Update Player Stats
    if (isCorrect && playerId) {
      if (!memory.player_stats[playerId]) memory.player_stats[playerId] = { correct_guesses: 0 };
      memory.player_stats[playerId].correct_guesses += 1;
    }

    // 2. Update Question Stats (Learning which questions are good splitters)
    if (history && Array.isArray(history)) {
      history.forEach(entry => {
        if (!memory.question_stats[entry.questionId]) {
          memory.question_stats[entry.questionId] = { usage_count: 0, success_contribution: 0 };
        }
        memory.question_stats[entry.questionId].usage_count += 1;
        if (isCorrect) {
          memory.question_stats[entry.questionId].success_contribution += 1;
        }
      });
    }

    // 3. Record Session Analytics
    memory.analytics.total_games += 1;
    memory.analytics.total_questions_asked += (history?.length || 0);
    if (isCorrect) {
      memory.analytics.correct_guesses += 1;
    }

    // Store session summary (keep last 50 sessions)
    const session = {
      timestamp: new Date().toISOString(),
      isCorrect,
      guessedId: guessedId || null,
      actualName: isCorrect ? null : (actualName || null),
      questionsUsed: history?.length || 0,
      confidence: confidence || 0,
      questionIds: history?.map(h => h.questionId).filter(Boolean) || []
    };

    memory.analytics.sessions.push(session);
    if (memory.analytics.sessions.length > 50) {
      memory.analytics.sessions = memory.analytics.sessions.slice(-50);
    }

    // 4. Persist
    saveMemory(memory);

    return NextResponse.json({
      success: true,
      stats: {
        total_games: memory.analytics.total_games,
        accuracy: memory.analytics.total_games > 0
          ? Math.round((memory.analytics.correct_guesses / memory.analytics.total_games) * 100)
          : 0,
        avg_questions: memory.analytics.total_games > 0
          ? Math.round(memory.analytics.total_questions_asked / memory.analytics.total_games * 10) / 10
          : 0
      }
    });
  } catch (error) {
    console.error("Learning API error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

