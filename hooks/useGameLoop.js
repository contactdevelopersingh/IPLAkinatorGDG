import { useState, useCallback } from 'react';
import { MAX_QUESTIONS, CONFIDENCE_THRESHOLD } from '../lib/constants';

/**
 * Custom hook to manage the IPL MindReader AI gameplay loop.
 * Tracks game state, reasoning, confidence progression, and session analytics.
 */
export function useGameLoop() {
  const [gameState, setGameState] = useState('START'); // START, PLAYING, RESULT
  const [history, setHistory] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [currentQuestionId, setCurrentQuestionId] = useState(null);
  const [hostReaction, setHostReaction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [guess, setGuess] = useState(null);
  const [playerData, setPlayerData] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [candidatesLeft, setCandidatesLeft] = useState(0);
  const [topCandidates, setTopCandidates] = useState([]);
  const [error, setError] = useState(null);
  const [hasUsedDRS, setHasUsedDRS] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);

  // Enhanced state
  const [reasoning, setReasoning] = useState(null);
  const [questionMeta, setQuestionMeta] = useState(null);
  const [confidenceHistory, setConfidenceHistory] = useState([]);
  const [maxQuestions, setMaxQuestions] = useState(12);

  const fetchNextStep = useCallback(async (currentHistory, excludedIds = [], forceGuess = false, maxQuestionsOverride = null) => {
    setIsLoading(true);
    setError(null);
    try {
      const limit = maxQuestionsOverride !== null ? maxQuestionsOverride : maxQuestions;
      const response = await fetch('/api/akinator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: currentHistory,
          questionCount: currentHistory.length,
          excludedIds,
          forceGuess,
          maxQuestions: limit
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to fetch next step');
      }

      const data = await response.json();
      setConfidence(data.confidence || 0);
      setCandidatesLeft(data.remaining_candidates || 0);
      setTopCandidates(data.topCandidates || []);
      setHostReaction(data.reaction || null);

      // Track confidence progression
      if (data.confidence > 0) {
        setConfidenceHistory(prev => [...prev, {
          question: currentHistory.length,
          confidence: data.confidence,
          candidates: data.remaining_candidates
        }]);
      }

      if (data.action === 'guess') {
        setGuess(data.question);
        setPlayerData(data.playerData);
        setReasoning(data.reasoning || null);
        setGameState('RESULT');
      } else if (data.action === 'low_confidence_prompt') {
        // Below 85% confidence — auto-extend the question limit and keep playing
        setMaxQuestions(prev => prev + 4);
        // Use the question from the response to continue asking
        setCurrentQuestion(data.question);
        setCurrentQuestionId(data.questionId);
        setQuestionMeta(data.questionMeta || null);
        setReasoning(data.reasoning || null);
        setGameState('PLAYING');
      } else {
        setCurrentQuestion(data.question);
        setCurrentQuestionId(data.questionId);
        setQuestionMeta(data.questionMeta || null);
        setGameState('PLAYING');
      }
    } catch (err) {
      console.error("Game Loop Error:", err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [maxQuestions]);

  const startGame = async () => {
    setHistory([]);
    setGuess(null);
    setPlayerData(null);
    setConfidence(0);
    setHasUsedDRS(false);
    setIsReviewing(false);
    setError(null);
    setHostReaction(null);
    setReasoning(null);
    setQuestionMeta(null);
    setConfidenceHistory([]);
    setMaxQuestions(MAX_QUESTIONS);
    await fetchNextStep([], [], false, MAX_QUESTIONS);
  };

  const handleAnswer = async (answer) => {
    if (isLoading) return;

    const newHistory = [
      ...history,
      {
        question: currentQuestion,
        questionId: currentQuestionId,
        answer: answer
      }
    ];
    setHistory(newHistory);
    setHostReaction(null);
    await fetchNextStep(newHistory);
  };

  const handleDRSReview = async () => {
    if (isReviewing || hasUsedDRS) return;
    setIsReviewing(true);
    setHasUsedDRS(true);

    // Aesthetic pause for immersion
    await new Promise(resolve => setTimeout(resolve, 2000));

    await fetchNextStep(history, [playerData?.id]);
    setIsReviewing(false);
  };

  const handleUndo = async () => {
    if (history.length === 0 || isLoading) return;
    const newHistory = history.slice(0, -1);
    setHistory(newHistory);
    setHostReaction(null);
    await fetchNextStep(newHistory);
  };

  const handleAskMoreQuestions = () => {
    setMaxQuestions(prev => prev + 5);
    setGameState('PLAYING');
  };

  const handleForceGuess = async () => {
    // Only allow force guess if confidence >= 85%
    if (confidence >= CONFIDENCE_THRESHOLD) {
      await fetchNextStep(history, [], true);
    }
    // If below 85%, do nothing — game continues
  };

  const resetToStart = () => {
    setGameState('START');
    setError(null);
  };

  return {
    gameState,
    history,
    currentQuestion,
    hostReaction,
    isLoading,
    guess,
    playerData,
    confidence,
    candidatesLeft,
    topCandidates,
    error,
    hasUsedDRS,
    isReviewing,
    // Enhanced
    reasoning,
    questionMeta,
    confidenceHistory,
    maxQuestions,
    // Actions
    startGame,
    handleAnswer,
    handleUndo,
    handleDRSReview,
    handleAskMoreQuestions,
    handleForceGuess,
    resetToStart,
    fetchNextStep // Expose for retries
  };
}

