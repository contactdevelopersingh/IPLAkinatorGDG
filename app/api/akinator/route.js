import { NextResponse } from 'next/server';
import { runEngine } from '@/lib/engine';
import { loadMemory } from '@/lib/services/memoryService';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const gameState = await request.json();

    if (!gameState || !Array.isArray(gameState.history)) {
      return NextResponse.json({ error: 'Invalid game state received' }, { status: 400 });
    }

    const excludeIds = gameState.excludedIds || [];
    const memory = loadMemory();
    
    // 1. Run Pure Deterministic Engine using accurate CSV Data
    const engineResult = runEngine(gameState, memory, excludeIds);

    // 2. Formatting the Response
    let finalAction = 'guess';
    if (engineResult.action === 'question_candidates') {
      finalAction = 'question';
    } else if (engineResult.action === 'low_confidence_prompt') {
      finalAction = 'low_confidence_prompt';
    }

    let questionText = engineResult.text;
    let questionId = engineResult.questionId;
    let questionMeta = null;
    let reactionText = "Let's keep going.";
    let reasoningText = null;

    if (finalAction === 'question' || finalAction === 'low_confidence_prompt') {
       const topQ = engineResult.candidates && engineResult.candidates.length > 0 ? engineResult.candidates[0] : null;
       if (topQ) {
         questionText = topQ.ph;
         questionId = topQ.id;
         questionMeta = { category: topQ.cat, tier: topQ.tier };
       }
       if (finalAction === 'low_confidence_prompt') {
         reactionText = "Holographic calibration complete. Confidence is below 80%.";
       } else {
         const reactions = ["Interesting...", "Hmm...", "Got it.", "I see...", "Let me think..."];
         reactionText = reactions[gameState.history.length % reactions.length];
       }
       reasoningText = engineResult.reasoning || (engineResult.player ? `Potential candidate: ${engineResult.player.name}` : null);
    } else {
      reactionText = "I've analyzed the stats. I think I have it!";
      reasoningText = engineResult.reasoning || `Based on the deep IPL dataset (${engineResult.player?.runs} runs, ${engineResult.player?.wickets} wickets), this matches ${engineResult.text}.`;
    }

    return NextResponse.json({
      action: finalAction,
      question: questionText || "Is your player active in the IPL?",
      questionId: questionId || "fb_" + Date.now(),
      confidence: engineResult.confidence,
      remaining_candidates: engineResult.candidatesLeft,
      topCandidates: engineResult.topCandidates || [],
      reaction: reactionText,
      playerData: engineResult.player || null,
      reasoning: reasoningText,
      questionMeta
    });

  } catch (error) {
    console.error('CRITICAL API ERROR:', error);
    return NextResponse.json(
      { error: 'Engine overload! Please try again.' },
      { status: 500 }
    );
  }
}
