'use client';

import { useState, useEffect } from 'react';
import { useGameLoop } from '../hooks/useGameLoop';
import ErrorBoundary from '../components/ErrorBoundary';
import QuestionCard from '../components/game/QuestionCard';
import GuessReveal from '../components/game/GuessReveal';
import DRSModal from '../components/game/DRSModal';

export default function Home() {
  const {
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
    reasoning,
    questionMeta,
    confidenceHistory,
    maxQuestions,
    startGame,
    handleAnswer,
    handleUndo,
    handleDRSReview,
    handleAskMoreQuestions,
    handleForceGuess,
    resetToStart,
    fetchNextStep
  } = useGameLoop();

  const [activeTab, setActiveTab] = useState('Arena'); // Arena or Cockpit
  const [showCorrectionModal, setShowCorrectionModal] = useState(false);
  const [actualPlayerName, setActualPlayerName] = useState('');
  const [isLearning, setIsLearning] = useState(false);
  const [telemetryLogs, setTelemetryLogs] = useState([]);

  // Generate dynamic telemetry logs based on history
  useEffect(() => {
    const logs = [];
    if (gameState === 'PLAYING') {
      logs.push(`> Neural link established. Session active.`);
      logs.push(`> Calculating question entropy vectors...`);
      
      history.forEach((h, idx) => {
        logs.push(`> Q.${idx + 1}: answered "${h.answer}"`);
      });

      if (candidatesLeft > 0) {
        logs.push(`> Dataset pruned: ${candidatesLeft} candidates remain.`);
      }
      if (confidence > 0) {
        logs.push(`> Bayesian probability updated. Confidence: ${Math.round(confidence)}%`);
      }
    } else if (gameState === 'START') {
      logs.push(`> System Idle. Ready for Neural Link.`);
    } else if (gameState === 'RESULT') {
      logs.push(`> Target Match Found! Resolving projection...`);
      logs.push(`> Accuracy confirmed at ${confidence}% confidence.`);
    } else if (gameState === 'LOW_CONFIDENCE') {
      logs.push(`> Warning: Calibration is below 80% threshold.`);
      logs.push(`> Target resolved at ${Math.round(confidence)}% confidence.`);
      logs.push(`> Ready for manual override or extended telemetry collection.`);
    }
    setTelemetryLogs(logs);
  }, [history, candidatesLeft, confidence, gameState]);

  const handleLearn = async (isCorrect, correctionName = null) => {
    setIsLearning(true);
    try {
      const payload = {
        isCorrect,
        history: history.map(h => ({ questionId: h.questionId, answer: h.answer })),
        confidence,
        guessedId: playerData?.id,
        ...(isCorrect ? { playerId: playerData?.id } : { actualName: correctionName })
      };

      await fetch('/api/learn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Learning failed:", err);
    } finally {
      setIsLearning(false);
      setShowCorrectionModal(false);
      resetToStart();
    }
  };

  // Profile image for user aviator (Pro strategist)
  const avatarImage = "https://upload.wikimedia.org/wikipedia/en/thumb/8/84/Indian_Premier_League_Official_Logo.svg/500px-Indian_Premier_League_Official_Logo.svg.png";

  return (
    <ErrorBoundary>
      {/* Background Stadium Visual & Overlays */}
      <div className="fixed inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDok1V6mN1Z-PN4AFJ6W4VXh6zzv9wF70vYO4TUnlQl67jz_BMsfdWgezuf1oPr2FmPBPJcAKN9-OzQrowWzSh2uWYeBExutnVF6aPxnZjmQlkGtVjDHYef_ymZXgThVBU3eqV10vix0owXaiZ9cqJL9wtxMMr1DSMoajfDyCTPbRMkQBa85mu-EchWM-ijNekgPtDmyKwGTjIze5p9tG96YIyPjP_4mIvGlhdABL7rgzOPmo5DRtiPlpYMZp51aeO9WD-xOV3hGWKZ')" }}>
        <div className="absolute inset-0 bg-obsidian-base/85 backdrop-blur-[12px]"></div>
        {/* Neon 3D light ribbons */}
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-electric-purple/30 to-transparent -skew-y-3 blur-sm"></div>
        <div className="absolute bottom-1/3 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent skew-y-6 blur-md"></div>
      </div>

      {/* Main Container with Sidebar Grid */}
      <div className="min-h-screen flex flex-col md:flex-row relative z-10 selection:bg-neon-cyan selection:text-obsidian-base">
        
        {/* Navigation Sidebar Drawer (Desktop) */}
        <aside className="hidden md:flex flex-col w-80 bg-obsidian-base/95 border-r border-silver-accent/10 py-8 px-0 shadow-2xl relative shrink-0">
          {/* Header Info */}
          <div className="px-6 mb-8 mt-4">
            <div className="w-16 h-16 rounded-xl mb-4 border-2 border-electric-purple overflow-hidden relative shadow-[0_0_15px_rgba(112,0,255,0.4)] bg-white p-1">
              <img src={avatarImage} alt="IPL Logo" className="w-full h-full object-contain" />
            </div>
            <h2 className="font-headline-md text-lg text-neon-cyan font-bold mb-1 tracking-wider">IPL ANALYST</h2>
            <p className="font-body-md text-xs text-on-surface-variant/80">Premium Mind Reader</p>
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-col gap-1 w-full">
            <li>
              <button 
                onClick={() => setActiveTab('Arena')}
                className={`w-full flex items-center gap-4 px-6 py-4 hover:bg-surface-variant/30 hover:text-silver-accent transition-all font-label-caps text-xs tracking-wider uppercase ${
                  activeTab === 'Arena' 
                    ? 'bg-primary-container/30 text-neon-cyan border-l-4 border-neon-cyan shadow-[inset_0_0_15px_rgba(112,0,255,0.05)] font-bold' 
                    : 'text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'Arena' ? "'FILL' 1" : "'FILL' 0" }}>stadium</span>
                <span>Arena (Play)</span>
              </button>
            </li>
            
            <li>
              <button 
                onClick={() => setActiveTab('Cockpit')}
                className={`w-full flex items-center gap-4 px-6 py-4 hover:bg-surface-variant/30 hover:text-silver-accent transition-all font-label-caps text-xs tracking-wider uppercase ${
                  activeTab === 'Cockpit' 
                    ? 'bg-primary-container/30 text-neon-cyan border-l-4 border-neon-cyan shadow-[inset_0_0_15px_rgba(112,0,255,0.05)] font-bold' 
                    : 'text-on-surface-variant'
                }`}
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'Cockpit' ? "'FILL' 1" : "'FILL' 0" }}>history</span>
                <span className="drop-shadow-[0_0_8px_#00E5FF]">Prediction History</span>
              </button>
            </li>


          </ul>

          {/* Drawer Footer GDG Ranchi */}
          <div className="mt-auto px-6 py-6 border-t border-silver-accent/15 flex flex-col items-center justify-center text-center">
            <p className="font-label-caps text-[10px] text-silver-accent/60 tracking-[0.2em] uppercase mb-2">
              Proudly Built For
            </p>
            <h3 className="font-display-hero-mobile text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ea4335] via-[#fbbc05] to-[#34a853] drop-shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:scale-105 transition-transform duration-300">
              GDG RANCHI
            </h3>
            <div className="flex items-center gap-1.5 mt-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#ea4335] shadow-[0_0_8px_#ea4335]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#fbbc05] shadow-[0_0_8px_#fbbc05]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#34a853] shadow-[0_0_8px_#34a853]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#4285f4] shadow-[0_0_8px_#4285f4]"></div>
            </div>
          </div>
        </aside>

        {/* Outer Workspace Content Container */}
        <div className="flex-grow flex flex-col min-w-0 pb-24 md:pb-8">
          
          {/* Top Header Bar */}
          <header className="flex justify-between items-center w-full px-6 md:px-10 h-16 bg-obsidian-base/60 backdrop-blur-xl border-b border-silver-accent/10 shadow-lg relative z-30">
            <div className="flex items-center gap-2">
              <h1 className="font-display-hero-mobile text-2xl font-black tracking-tighter text-neon-cyan drop-shadow-[0_0_8px_#00E5FF] uppercase">
                Cricket Mind
              </h1>
            </div>
            
            {/* Trailing Actions */}
            <div className="flex items-center gap-4 text-neon-cyan">
              <button className="text-neon-cyan hover:text-white hover:scale-110 active:scale-95 transition-all">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="text-neon-cyan hover:text-white hover:scale-110 active:scale-95 transition-all">
                <span className="material-symbols-outlined">settings</span>
              </button>
              <div className="w-8 h-8 rounded-md border border-neon-cyan/50 overflow-hidden md:hidden shadow-[0_0_10px_rgba(0,229,255,0.3)] bg-white p-0.5">
                <img src={avatarImage} alt="IPL Logo" className="w-full h-full object-contain" />
              </div>
            </div>
          </header>

          {/* MAIN PAGE BODY */}
          <main className="flex-grow px-6 md:px-10 py-8 max-w-7xl mx-auto w-full relative z-20 flex flex-col">
            
            {activeTab === 'Arena' && (
              <div className="flex-grow flex flex-col justify-center items-center">
                {/* 1. START STATE */}
                {gameState === 'START' && (
                  <div className="flex flex-col items-center text-center space-y-12 max-w-4xl py-6 relative z-10">
                    {/* Hero Graphic: 3D Animated Cricket Ball Container */}
                    <div className="relative w-56 h-56 md:w-72 md:h-72 flex items-center justify-center rounded-full bg-surface-variant/10 backdrop-blur-2xl border border-silver-accent/10 shadow-[0_0_60px_rgba(0,229,255,0.15)] group">
                      {/* Internal Glow Element */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-electric-purple/20 to-neon-cyan/20 blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-500"></div>
                      
                      {/* The Ball Image */}
                      <img 
                        className="w-3/4 h-3/4 object-cover rounded-full drop-shadow-[0_0_25px_#00E5FF] relative z-10 animate-[spin_20s_linear_infinite]" 
                        alt="Detailed 3D Cricket Ball Render" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7NHUZ85cnkCDiwda9Ws0MDD5bWY7WtOKWWQy7zQqxjRrXpteXLQjEmjcWaEiknrykYzUF1apU1lAS0FTt3z4TTCr8oFn68ydboBAa7hV0pzDIdp-11JFu9yHn_jIvOfHRfuQYJbVv30bt1heDNrJ-Yzl5V4UhYeMt1Il24G-k9QvRdEpi4YvRLm_fPmlmGrPjNvn3SoTzfaCA_SvWXhI0-4SFrBUZJ9iKQmR5h5UtUzMZu6KkjDf-7fizm3iLfSWot88BCDiLY9Yh"
                      />
                      
                      {/* Orbital Ring */}
                      <div className="absolute w-[110%] h-[110%] rounded-full border border-neon-cyan/30 border-dashed transform -rotate-45"></div>
                    </div>

                    {/* Typography & Messaging */}
                    <div className="space-y-6 max-w-3xl">
                      {/* Kinetic Headline */}
                      <h1 className="font-display-hero text-5xl md:text-[72px] md:leading-[1.1] md:tracking-[-0.04em] font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-neon-cyan to-electric-purple drop-shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:scale-[1.02] hover:tracking-wide transition-all duration-500 cursor-default uppercase">
                        IPL AKINATOR
                      </h1>
                      
                      {/* Subtext */}
                      <p className="font-headline-md text-xl md:text-[28px] text-on-surface-variant leading-relaxed">
                        Think of any IPL legend, and I will read your mind!
                      </p>
                    </div>

                    {/* Primary CTA */}
                    <div className="pt-4">
                      <button 
                        onClick={startGame}
                        className="px-12 py-5 rounded-full bg-gradient-to-r from-electric-purple to-neon-cyan text-white font-label-caps text-[16px] tracking-[0.1em] font-bold shadow-[0_0_25px_rgba(112,0,255,0.5)] hover:shadow-[0_0_40px_rgba(0,229,255,0.8)] hover:scale-105 transition-all duration-300 relative overflow-hidden group"
                      >
                        <span className="relative z-10 flex items-center gap-3">
                          ENTER THE STADIUM
                          <span className="material-symbols-outlined text-[20px]">arrow_forward_ios</span>
                        </span>
                        {/* Flash Overlay on Hover */}
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                      </button>
                    </div>

                    {/* Telemetry Accent */}
                    <div className="flex items-center space-x-2 pt-4 opacity-50">
                      <div className="w-2 h-2 rounded-full bg-neon-cyan shadow-[0_0_8px_#00E5FF]"></div>
                      <span className="font-data-mono text-data-mono text-neon-cyan text-[10px] tracking-widest uppercase">System Ready // Neural Link Active</span>
                      <div className="w-2 h-2 rounded-full bg-electric-purple shadow-[0_0_8px_#7000FF]"></div>
                    </div>
                  </div>
                )}

                {/* 2. PLAYING STATE (Dual column cockpit) */}
                {gameState === 'PLAYING' && (
                  <div className="w-full flex flex-col lg:flex-row gap-8 items-center justify-center min-h-[500px]">
                    
                    {/* Main Question Section */}
                    <div className="w-full max-w-2xl">
                      <QuestionCard 
                        question={currentQuestion}
                        reaction={hostReaction}
                        onAnswer={handleAnswer}
                        onUndo={handleUndo}
                        isLoading={isLoading}
                        questionNumber={history.length + 1}
                        candidatesLeft={candidatesLeft}
                        confidence={confidence}
                        questionMeta={questionMeta}
                        historyLength={history.length}
                      />
                    </div>

                    {/* Sidebar Telemetry & AI Status (HUD Overlay Pane) */}
                    <aside className="w-full lg:w-[320px] flex flex-col gap-6 shrink-0 relative z-10">
                      
                      {/* Mind Read Gauge */}
                      <div className="bg-obsidian-base/40 backdrop-blur-xl border border-silver-accent/10 rounded-xl p-6 flex flex-col items-center relative overflow-hidden">
                        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#00E5FF 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
                        <h2 className="font-label-caps text-[10px] text-silver-accent/80 mb-6 w-full text-left uppercase tracking-widest flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse shadow-[0_0_8px_#00E5FF]"></span>
                          Mind Read Status
                        </h2>
                        
                        {/* Circle SVG */}
                        <div className="relative flex items-center justify-center w-36 h-36">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" fill="none" r="42" stroke="#222525" strokeDasharray="4 2" strokeWidth="4"></circle>
                          </svg>
                          <svg className="w-full h-full transform -rotate-90 absolute top-0 left-0" viewBox="0 0 100 100">
                            <circle 
                              className="drop-shadow-[0_0_8px_#00E5FF] transition-all duration-1000 ease-in-out" 
                              cx="50" 
                              cy="50" 
                              fill="none" 
                              r="42" 
                              stroke="#00E5FF" 
                              strokeDasharray="263.89" 
                              strokeDashoffset={263.89 - (263.89 * confidence) / 100}
                              strokeLinecap="round" 
                              strokeWidth="4"
                            ></circle>
                          </svg>
                          
                          {/* Centered Percentage */}
                          <div className="absolute flex flex-col items-center">
                            <span className="font-headline-lg text-3xl font-extrabold text-on-surface drop-shadow-md">
                              {Math.round(confidence)}%
                            </span>
                            <span className="font-data-mono text-[9px] text-neon-cyan tracking-wider uppercase mt-1">Entropy</span>
                          </div>
                        </div>
                      </div>

                      {/* Live Telemetry Logger Feed */}
                      <div className="bg-obsidian-base/40 backdrop-blur-xl border border-silver-accent/10 rounded-xl p-5 flex flex-col h-[260px] relative overflow-hidden">
                        <h3 className="font-label-caps text-[10px] text-silver-accent/80 mb-4 pb-2 border-b border-silver-accent/10 uppercase tracking-widest flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm text-electric-purple animate-pulse">memory</span>
                          Live Telemetry
                        </h3>
                        <div className="flex-1 overflow-y-auto telemetry-scroll pr-1 flex flex-col gap-2.5 font-data-mono text-[11px] leading-relaxed text-silver-accent/60">
                          {telemetryLogs.map((log, idx) => (
                            <div key={idx} className={`${idx === telemetryLogs.length - 1 ? 'text-neon-cyan drop-shadow-[0_0_3px_rgba(0,229,255,0.4)] font-bold' : ''}`}>
                              {log}
                            </div>
                          ))}
                        </div>
                      </div>
                    </aside>

                  </div>
                )}

                {/* 3. RESULT / GUESS STATE */}
                {gameState === 'RESULT' && (
                  <GuessReveal 
                    guess={guess}
                    playerData={playerData}
                    confidence={confidence}
                    topCandidates={topCandidates}
                    hostReaction={hostReaction}
                    isReviewing={isReviewing}
                    hasUsedDRS={hasUsedDRS}
                    onPlayAgain={() => handleLearn(true)}
                    onDRS={handleDRSReview}
                    onWrong={() => setShowCorrectionModal(true)}
                    reasoning={reasoning}
                    confidenceHistory={confidenceHistory}
                    questionsUsed={history.length}
                  />
                )}

                {/* 4. LOW CONFIDENCE PROMPT STATE */}
                {gameState === 'LOW_CONFIDENCE' && (
                  <div className="w-full max-w-2xl bg-obsidian-base/60 backdrop-blur-2xl border-2 border-silver-accent/15 rounded-2xl p-8 md:p-10 flex flex-col items-center justify-center text-center space-y-8 relative overflow-hidden shadow-[0_0_50px_rgba(112,0,255,0.15)] animate-fadeIn">
                    {/* Decorative cyber grid overlay */}
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#00E5FF 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
                    <div className="absolute -top-24 -left-24 w-48 h-48 bg-electric-purple/10 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-neon-cyan/10 rounded-full blur-3xl"></div>

                    {/* Hologram Alert Badge */}
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-electric-purple/20 to-neon-cyan/20 border border-neon-cyan/30 flex items-center justify-center relative group">
                      <div className="absolute inset-0 rounded-full bg-neon-cyan/10 blur-md animate-ping"></div>
                      <span className="material-symbols-outlined text-4xl text-neon-cyan drop-shadow-[0_0_8px_#00E5FF]">query_stats</span>
                    </div>

                    {/* Simple, Easy Text */}
                    <div className="space-y-4 max-w-xl">
                      <h2 className="font-display-hero-mobile text-3xl font-black tracking-tight text-white uppercase">
                        Confidence Check!
                      </h2>
                      <p className="font-headline-md text-lg text-silver-accent/80 leading-relaxed">
                        I think your player might be <span className="text-neon-cyan font-bold drop-shadow-[0_0_5px_#00E5FF]">{guess}</span>, but I am only <span className="text-electric-purple font-bold drop-shadow-[0_0_5px_#7000FF]">{Math.round(confidence)}%</span> sure right now (which is below my 80% accuracy target).
                      </p>
                      <p className="font-body-md text-sm text-silver-accent/50 max-w-md mx-auto leading-relaxed">
                        To guarantee a perfect 100% accurate prediction, should I ask you a few more questions, or would you like me to make my guess right now anyway?
                      </p>
                    </div>

                    {/* Progress Bar visual indicator */}
                    <div className="w-full max-w-md space-y-2">
                      <div className="flex justify-between font-data-mono text-[10px] uppercase text-silver-accent/40 tracking-wider">
                        <span>Current Confidence</span>
                        <span className="text-neon-cyan">{Math.round(confidence)}% / 80% Target</span>
                      </div>
                      <div className="w-full h-2.5 bg-obsidian-base rounded-full overflow-hidden border border-silver-accent/10 relative p-0.5">
                        <div 
                          className="h-full bg-gradient-to-r from-electric-purple to-neon-cyan rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_#00E5FF]"
                          style={{ width: `${(confidence / 80) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Premium action buttons side-by-side */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-4 relative z-10">
                      {/* Button A: Ask More Questions */}
                      <button
                        onClick={handleAskMoreQuestions}
                        className="flex-1 py-4 px-6 rounded-xl bg-gradient-to-r from-electric-purple to-neon-cyan text-white font-bold font-label-caps text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(112,0,255,0.4)] hover:shadow-[0_0_30px_#00E5FF] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
                      >
                        <span className="material-symbols-outlined text-base">forum</span>
                        <span>Ask More Questions</span>
                      </button>

                      {/* Button B: Correct / Just Right */}
                      <button
                        onClick={handleForceGuess}
                        className="flex-1 py-4 px-6 rounded-xl bg-surface-container-highest/20 hover:bg-surface-container-highest/40 text-silver-accent hover:text-white font-bold font-label-caps text-xs tracking-wider uppercase border border-silver-accent/15 hover:border-silver-accent/40 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <span className="material-symbols-outlined text-base">done</span>
                        <span>Correct / Just Right</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}


            {/* STRATEGY COCKPIT DASHBOARD TAB */}
            {activeTab === 'Cockpit' && (
              <div className="w-full space-y-8 animate-fadeIn pb-12">
                
                {/* Header */}
                <div className="mb-4">
                  <h2 className="font-headline-lg text-3xl font-extrabold text-on-surface">AI Metrics & Analytics Dashboard</h2>
                  <p className="font-body-md text-sm text-on-surface-variant mt-2 max-w-2xl">
                    Live telemetry, confidence progression, and probability calculations from the core reasoning engine.
                  </p>
                </div>

                {/* Top KPI row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-obsidian-base/60 backdrop-blur-2xl border border-silver-accent/10 rounded-xl p-5 flex flex-col shadow-[inset_0_0_15px_rgba(0,229,255,0.05)]">
                    <h3 className="font-label-caps text-[10px] text-silver-accent/60 uppercase tracking-wider mb-2">Live Certainty</h3>
                    <div className="text-3xl font-display-hero font-black text-neon-cyan drop-shadow-[0_0_8px_#00E5FF]">{Math.round(confidence)}%</div>
                    <div className="mt-auto pt-2 flex items-center text-[10px] text-silver-accent/40 font-data-mono">
                      <span className="material-symbols-outlined text-[12px] mr-1">target</span> Auto-Guess at 95%
                    </div>
                  </div>
                  
                  <div className="bg-obsidian-base/60 backdrop-blur-2xl border border-silver-accent/10 rounded-xl p-5 flex flex-col shadow-[inset_0_0_15px_rgba(112,0,255,0.05)]">
                    <h3 className="font-label-caps text-[10px] text-silver-accent/60 uppercase tracking-wider mb-2">Candidates Remaining</h3>
                    <div className="text-3xl font-display-hero font-black text-electric-purple drop-shadow-[0_0_8px_#7000FF]">{candidatesLeft || 0}</div>
                    <div className="mt-auto pt-2 flex items-center text-[10px] text-silver-accent/40 font-data-mono">
                      <span className="material-symbols-outlined text-[12px] mr-1">filter_list</span> Narrowed from 800+
                    </div>
                  </div>

                  <div className="bg-obsidian-base/60 backdrop-blur-2xl border border-silver-accent/10 rounded-xl p-5 flex flex-col shadow-[inset_0_0_15px_rgba(255,180,171,0.05)]">
                    <h3 className="font-label-caps text-[10px] text-silver-accent/60 uppercase tracking-wider mb-2">Questions Asked</h3>
                    <div className="text-3xl font-display-hero font-black text-on-surface">{history.length}</div>
                    <div className="mt-auto pt-2 flex items-center text-[10px] text-silver-accent/40 font-data-mono">
                      <span className="material-symbols-outlined text-[12px] mr-1">speed</span> Efficiency Matrix
                    </div>
                  </div>

                  <div className="bg-obsidian-base/60 backdrop-blur-2xl border border-silver-accent/10 rounded-xl p-5 flex flex-col shadow-[inset_0_0_15px_rgba(224,224,224,0.05)]">
                    <h3 className="font-label-caps text-[10px] text-silver-accent/60 uppercase tracking-wider mb-2">Session Status</h3>
                    <div className="text-xl font-display-hero font-black text-white uppercase tracking-widest">{gameState}</div>
                    <div className="mt-auto pt-2 flex items-center text-[10px] text-silver-accent/40 font-data-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse mr-2"></span> Engine Active
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
                  
                  {/* Left Column (Graph & Stats) */}
                  <div className="lg:col-span-2 space-y-6">
                    {/* Dynamic Confidence Graph */}
                    <div className="bg-obsidian-base/60 backdrop-blur-2xl border border-silver-accent/10 rounded-xl p-6 relative overflow-hidden h-[300px] flex flex-col">
                      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#00E5FF 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
                      <h3 className="font-label-caps text-xs text-silver-accent/80 uppercase tracking-wider mb-4 relative z-10 flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm text-neon-cyan">show_chart</span>
                        Confidence Progression Graph
                      </h3>
                      
                      <div className="flex-grow relative flex items-end">
                        {/* Y-axis lines */}
                        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                          <div className="w-full h-px bg-silver-accent"></div>
                          <div className="w-full h-px bg-silver-accent"></div>
                          <div className="w-full h-px bg-silver-accent"></div>
                          <div className="w-full h-px bg-silver-accent"></div>
                          <div className="w-full h-px bg-silver-accent"></div>
                        </div>
                        
                        {/* SVG Graph */}
                        {confidenceHistory.length > 0 ? (
                          <svg className="w-full h-full relative z-10" viewBox={`0 0 ${Math.max(10, confidenceHistory.length)} 100`} preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#7000FF" />
                                <stop offset="100%" stopColor="#00E5FF" />
                              </linearGradient>
                              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.3" />
                                <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            
                            {/* Area fill */}
                            <path 
                              d={`M 0,100 L 0,${100 - (confidenceHistory[0]?.confidence || 0)} ${confidenceHistory.map((h, i) => `L ${i},${100 - h.confidence}`).join(' ')} L ${confidenceHistory.length - 1},100 Z`}
                              fill="url(#areaGrad)"
                            />
                            
                            {/* Line path */}
                            <path 
                              d={`M 0,${100 - (confidenceHistory[0]?.confidence || 0)} ${confidenceHistory.map((h, i) => `L ${i},${100 - h.confidence}`).join(' ')}`}
                              fill="none"
                              stroke="url(#lineGrad)"
                              strokeWidth="0.5"
                              strokeLinejoin="round"
                            />
                            
                            {/* Points */}
                            {confidenceHistory.map((h, i) => (
                              <circle key={i} cx={i} cy={100 - h.confidence} r="0.8" fill="#fff" className="drop-shadow-[0_0_3px_#00E5FF]" />
                            ))}
                          </svg>
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center text-silver-accent/30 font-data-mono text-sm uppercase">Waiting for data...</div>
                        )}
                      </div>
                    </div>

                    {/* AI Reasoning Trace */}
                    <div className="bg-obsidian-base/60 backdrop-blur-2xl border border-silver-accent/10 rounded-xl p-6 relative overflow-hidden min-h-[150px]">
                      <h3 className="font-label-caps text-xs text-silver-accent/80 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm text-electric-purple">psychology</span>
                        AI Reasoning Output
                      </h3>
                      {reasoning ? (
                        <p className="font-body-md text-sm text-silver-accent/90 leading-relaxed italic border-l-2 border-electric-purple pl-4">
                          "{reasoning}"
                        </p>
                      ) : (
                        <div className="text-silver-accent/30 font-data-mono text-xs uppercase flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-silver-accent/30 rounded-full animate-pulse"></span>
                          Awaiting sufficient data to form conclusion...
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column (Top Candidates & Stats) */}
                  <div className="space-y-6">
                    {/* Top Probability Ranking List */}
                    <div className="bg-obsidian-base/60 backdrop-blur-2xl border border-silver-accent/10 rounded-xl p-6 h-full shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
                      <h3 className="font-label-caps text-xs text-silver-accent/80 uppercase tracking-wider mb-6 flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-sm text-neon-cyan">format_list_numbered</span>
                          Live Prediction Rank
                        </span>
                        <span className="text-[10px] text-neon-cyan/60">{topCandidates.length} Entities</span>
                      </h3>
                      
                      <div className="space-y-4">
                        {topCandidates.length > 0 ? topCandidates.map((c, idx) => (
                          <div key={idx} className="relative bg-surface/40 border border-silver-accent/10 rounded-lg p-3 overflow-hidden group hover:border-neon-cyan/50 transition-colors">
                            <div 
                              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-neon-cyan/20 to-transparent z-0 transition-all duration-500"
                              style={{ width: `${c.probability}%` }}
                            ></div>
                            <div className="relative z-10 flex justify-between items-center">
                              <div>
                                <div className="font-headline-md text-sm text-white font-bold">{c.name}</div>
                                <div className="font-data-mono text-[9px] text-silver-accent/60 mt-1 uppercase">
                                  {c.tags?.slice(0, 2).join(' • ')}
                                </div>
                              </div>
                              <div className="font-data-mono text-neon-cyan font-bold text-sm bg-obsidian-base/80 px-2 py-1 rounded">
                                {c.probability}%
                              </div>
                            </div>
                          </div>
                        )) : (
                          <div className="text-center py-8 text-silver-accent/30 font-data-mono text-xs uppercase border border-dashed border-silver-accent/10 rounded-lg">
                            No leading predictions yet
                          </div>
                        )}
                      </div>

                      {/* Candidate Reduction Timeline Info */}
                      <div className="mt-8 pt-6 border-t border-silver-accent/10">
                        <h4 className="font-label-caps text-[10px] text-silver-accent/50 uppercase tracking-wider mb-4">Entropy Reduction Timeline</h4>
                        <div className="space-y-3">
                          {confidenceHistory.slice(-4).reverse().map((h, i) => (
                            <div key={i} className="flex items-center justify-between font-data-mono text-[10px] text-silver-accent/70">
                              <span className="flex items-center gap-2">
                                <span className="w-1 h-1 rounded-full bg-electric-purple"></span>
                                After Q.{h.question}
                              </span>
                              <span>{h.candidates} candidates</span>
                              <span className="text-electric-purple">{Math.round(h.confidence)}%</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>

              </div>
            )}

          </main>
        </div>

        {/* Bottom NavBar (Mobile Only - active Arena vs Cockpit tabs) */}
        <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 pb-safe bg-obsidian-base/85 backdrop-blur-2xl border-t border-silver-accent/20 rounded-t-xl shadow-[0_-8px_32px_rgba(112,0,255,0.2)]">
          <button 
            onClick={() => setActiveTab('Arena')}
            className={`flex flex-col items-center justify-center py-2 transition-all w-16 ${
              activeTab === 'Arena' 
                ? 'text-neon-cyan drop-shadow-[0_0_8px_#00E5FF] scale-110 font-bold' 
                : 'text-on-surface-variant/60 hover:text-neon-cyan'
            }`}
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: activeTab === 'Arena' ? "'FILL' 1" : "'FILL' 0" }}>stadium</span>
            <span className="font-label-caps text-[9px] uppercase mt-1 tracking-wider">Arena</span>
          </button>

          <button 
            className="flex flex-col items-center justify-center py-2 text-on-surface-variant/30 pointer-events-none w-16"
          >
            <span className="material-symbols-outlined text-2xl">psychology</span>
            <span className="font-label-caps text-[9px] uppercase mt-1 tracking-wider">Engine</span>
          </button>

          <button 
            className="flex flex-col items-center justify-center py-2 text-on-surface-variant/30 pointer-events-none w-16"
          >
            <span className="material-symbols-outlined text-2xl">monitoring</span>
            <span className="font-label-caps text-[9px] uppercase mt-1 tracking-wider">Stats</span>
          </button>

          <button 
            onClick={() => setActiveTab('Cockpit')}
            className={`flex flex-col items-center justify-center py-2 transition-all w-16 ${
              activeTab === 'Cockpit' 
                ? 'text-neon-cyan drop-shadow-[0_0_8px_#00E5FF] scale-110 font-bold' 
                : 'text-on-surface-variant/60 hover:text-neon-cyan'
            }`}
          >
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: activeTab === 'Cockpit' ? "'FILL' 1" : "'FILL' 0" }}>account_circle</span>
            <span className="font-label-caps text-[9px] uppercase mt-1 tracking-wider">Cockpit</span>
          </button>
        </nav>

        {/* Umpire DRS Review Modal */}
        <DRSModal isOpen={isReviewing} />

        {/* Global Error Banner */}
        {error && gameState !== 'START' && !isLoading && (
          <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-error-container/90 border border-error text-error px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 backdrop-blur-md">
            <span className="material-symbols-outlined">warning</span>
            <span className="text-sm font-semibold">{error}</span>
            <button 
              onClick={() => fetchNextStep(history)} 
              className="text-xs bg-error hover:bg-error/80 text-obsidian-base font-bold uppercase px-3 py-1.5 rounded-lg active:scale-95 transition-all"
            >
              Retry Link
            </button>
          </div>
        )}

        {/* High-Fidelity Glassmorphism Correction Modal */}
        {showCorrectionModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center bg-obsidian-base/90 backdrop-blur-md">
            <div className="bg-obsidian-base/70 border border-electric-purple/40 shadow-[0_0_40px_rgba(112,0,255,0.3)] rounded-xl p-6 md:p-8 max-w-md w-[90%] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-electric-purple/10 to-transparent pointer-events-none"></div>
              
              <h3 className="font-display-hero-mobile text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-electric-purple drop-shadow-md text-center mb-2 uppercase">
                I Missed It! 😅
              </h3>
              <p className="font-body-md text-xs text-on-surface-variant text-center mb-6">
                Recalibrate my vectors. Who was the legend you were actually thinking of?
              </p>
              
              <input 
                type="text" 
                className="w-full p-4 bg-surface-variant/20 border border-silver-accent/15 rounded-lg text-white font-body-md text-sm outline-none focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all"
                placeholder="Enter Player Name..."
                value={actualPlayerName}
                onChange={(e) => setActualPlayerName(e.target.value)}
                autoFocus
              />
              
              <div className="flex gap-4 mt-6">
                <button 
                  disabled={!actualPlayerName || isLearning}
                  onClick={() => handleLearn(false, actualPlayerName)}
                  className="flex-1 bg-gradient-to-r from-electric-purple to-neon-cyan text-obsidian-base font-bold font-label-caps text-xs py-4 rounded-lg uppercase tracking-wider hover:shadow-[0_0_20px_rgba(0,229,255,0.3)] disabled:opacity-40 disabled:pointer-events-none transition-all active:scale-95"
                >
                  {isLearning ? 'Learning...' : 'Submit & Learn'}
                </button>
                <button 
                  onClick={() => {
                    setShowCorrectionModal(false);
                    resetToStart();
                  }}
                  className="flex-1 bg-transparent border border-error/40 text-error font-bold font-label-caps text-xs py-4 rounded-lg uppercase tracking-wider hover:bg-error/5 transition-all active:scale-95"
                >
                  Skip
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </ErrorBoundary>
  );
}
