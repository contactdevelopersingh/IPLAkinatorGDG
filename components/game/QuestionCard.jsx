'use client';

import StadiumLoader from '../ui/StadiumLoader';

const CATEGORY_LABELS = {
  nat: '🌍 Nationality',
  team: '🏟️ Franchise',
  role: '🏏 Playing Role',
  era: '📅 Era & Debuts',
  pos: '📍 Batting Position',
  bat: '🏏 Batting Hand',
  bowl: '🎳 Bowling Style',
  exp: '⭐ Stats & Exp',
  award: '🏆 Accolades',
  style: '💫 Style & Play',
  trait: '🔍 Personality',
  milestone: '🎯 Major Milestone',
  specialty: '⚡ Clutch Factor',
};

export default function QuestionCard({ 
  question, 
  reaction, 
  onAnswer, 
  onUndo,
  isLoading, 
  questionNumber,
  candidatesLeft,
  confidence,
  questionMeta,
  historyLength = 0,
}) {
  return (
    <div className="w-full flex flex-col gap-6">
      {/* Question Card (Active Control Pane) */}
      <div className="bg-obsidian-base/60 backdrop-blur-2xl border border-electric-purple/40 shadow-[0_0_40px_rgba(112,0,255,0.25)] rounded-xl p-6 md:p-8 relative overflow-hidden group">
        {/* Inner glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-electric-purple/10 to-transparent pointer-events-none"></div>
        
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center gap-2 text-neon-cyan drop-shadow-[0_0_8px_#00E5FF]">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse shadow-[0_0_8px_#00E5FF]"></span>
            <span className="font-data-mono text-xs tracking-widest uppercase">Signal Lock Active</span>
          </div>
          <span className="font-data-mono text-silver-accent/50 text-xs">Q.{questionNumber.toString().padStart(2, '0')}</span>
        </div>

        {isLoading ? (
          <StadiumLoader text="RECALIBRATING VECTORS..." subtext="AI is analyzing answer entropy" />
        ) : (
          <div className="relative z-10 flex flex-col items-center">
            {/* Host Reaction (Voice Transmission style) */}
            {reaction && (
              <div className="w-full font-body-md italic text-sm text-neon-cyan/90 bg-neon-cyan/5 border-l-2 border-neon-cyan px-4 py-3 rounded-r-lg mb-6 flex items-start gap-2 shadow-[inset_0_0_10px_rgba(0,229,255,0.05)]">
                <span className="material-symbols-outlined text-[18px] mt-[2px] animate-pulse">settings_voice</span>
                <span>"{reaction}"</span>
              </div>
            )}

            {/* Category Badge */}
            {questionMeta?.category && (
              <div className="inline-block bg-electric-purple/15 border border-electric-purple/35 text-primary-fixed-dim px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 animate-pulse">
                {CATEGORY_LABELS[questionMeta.category] || questionMeta.category}
              </div>
            )}
            
            {/* Dynamic Question Text */}
            <h2 className="font-headline-lg text-2xl md:text-3xl text-on-surface font-extrabold tracking-tight leading-snug text-center mb-8 min-h-[100px] flex items-center justify-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              {question}
            </h2>

            {/* Option Buttons Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
              {/* YES */}
              <button 
                onClick={() => onAnswer('Yes')}
                className="bg-surface/50 border border-silver-accent/20 backdrop-blur-md rounded-lg py-4 px-2 flex flex-col items-center justify-center gap-2 hover:bg-gradient-to-b hover:from-obsidian-base hover:to-electric-purple/40 hover:border-neon-cyan hover:shadow-[0_0_15px_#00E5FF] transition-all duration-300 hover:scale-105 group"
              >
                <span className="material-symbols-outlined text-silver-accent group-hover:text-neon-cyan transition-colors" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <span className="font-label-caps text-xs text-on-surface-variant group-hover:text-on-surface uppercase">Yes</span>
              </button>

              {/* NO */}
              <button 
                onClick={() => onAnswer('No')}
                className="bg-surface/50 border border-silver-accent/20 backdrop-blur-md rounded-lg py-4 px-2 flex flex-col items-center justify-center gap-2 hover:bg-gradient-to-b hover:from-obsidian-base hover:to-error-container/40 hover:border-error hover:shadow-[0_0_15px_#ffb4ab] transition-all duration-300 hover:scale-105 group"
              >
                <span className="material-symbols-outlined text-silver-accent group-hover:text-error transition-colors" style={{ fontVariationSettings: "'FILL' 1" }}>cancel</span>
                <span className="font-label-caps text-xs text-on-surface-variant group-hover:text-on-surface uppercase">No</span>
              </button>

              {/* MAYBE */}
              <button 
                onClick={() => onAnswer('Maybe')}
                className="bg-surface/50 border border-silver-accent/20 backdrop-blur-md rounded-lg py-4 px-2 flex flex-col items-center justify-center gap-2 hover:bg-gradient-to-b hover:from-obsidian-base hover:to-electric-purple/40 hover:border-neon-cyan hover:shadow-[0_0_15px_#00E5FF] transition-all duration-300 hover:scale-105 group"
              >
                <span className="material-symbols-outlined text-silver-accent group-hover:text-neon-cyan transition-colors">trending_up</span>
                <span className="font-label-caps text-[11px] md:text-[12px] tracking-wider text-on-surface-variant group-hover:text-on-surface uppercase">Maybe</span>
              </button>

              {/* DONT KNOW */}
              <button 
                onClick={() => onAnswer('Dont Know')}
                className="bg-surface/50 border border-silver-accent/20 backdrop-blur-md rounded-lg py-4 px-2 flex flex-col items-center justify-center gap-2 hover:bg-gradient-to-b hover:from-obsidian-base hover:to-surface-bright hover:border-silver-accent hover:shadow-[0_0_15px_rgba(224,224,224,0.3)] transition-all duration-300 hover:scale-105 group"
              >
                <span className="material-symbols-outlined text-silver-accent group-hover:text-white transition-colors">help</span>
                <span className="font-label-caps text-[11px] md:text-[12px] tracking-wider text-on-surface-variant group-hover:text-on-surface uppercase text-center leading-tight">Don't<br/>Know</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Action Ribbon beneath card */}
      <div className="flex justify-between items-center px-4 relative z-10">
        <button 
          onClick={onUndo}
          disabled={historyLength === 0 || isLoading}
          className="flex items-center gap-2 text-silver-accent/50 hover:text-neon-cyan transition-colors font-data-mono text-xs uppercase tracking-widest disabled:opacity-30 disabled:pointer-events-none active:scale-95"
        >
          <span className="material-symbols-outlined text-[16px]">undo</span> Undo Last
        </button>
        <div className="font-data-mono text-[10px] text-electric-purple/80 tracking-widest uppercase">
          Neural Link: ONLINE // S-ID: X-8994-T
        </div>
      </div>
    </div>
  );
}
