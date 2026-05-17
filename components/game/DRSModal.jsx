'use client';

export default function DRSModal({ isOpen }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian-base/90 backdrop-blur-md transition-opacity duration-300">
      <div className="flex flex-col items-center justify-center p-8 max-w-md text-center gap-6 relative">
        
        {/* Radar scanning circle for DRS */}
        <div className="relative w-36 h-36 flex items-center justify-center">
          {/* Radar rotating sweep */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-neon-cyan/20 animate-spin"></div>
          {/* Internal pulsing glow */}
          <div className="absolute w-24 h-24 rounded-full bg-neon-cyan/5 border border-neon-cyan/30 animate-pulse shadow-[0_0_30px_rgba(0,229,255,0.1)] flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl text-neon-cyan drop-shadow-[0_0_10px_#00E5FF]">radar</span>
          </div>
        </div>

        {/* DRS Title and Subtitles */}
        <h2 className="font-display-hero-mobile text-3xl font-black text-neon-cyan tracking-wider drop-shadow-[0_0_10px_#00E5FF] uppercase">
          DRS Active
        </h2>
        <p className="font-headline-md text-lg text-on-surface uppercase tracking-widest font-semibold">
          Consulting Third AI Umpire
        </p>

        {/* Dynamic Telemetry Meter (Linear progress loading animation) */}
        <div className="w-[300px] h-2 bg-surface-container-highest rounded-full overflow-hidden relative border border-silver-accent/15">
          <div className="h-full bg-gradient-to-r from-electric-purple to-neon-cyan rounded-full animate-progress" style={{ width: '0%', animation: 'fillProgress 2s linear forwards' }}></div>
        </div>

        {/* Style for filling progress bar */}
        <style jsx global>{`
          @keyframes fillProgress {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>

        {/* System Logs */}
        <div className="font-data-mono text-[10px] text-silver-accent/50 uppercase tracking-widest mt-2 animate-pulse">
          Recalculating trajectory vectors // eliminating candidate...
        </div>
      </div>
    </div>
  );
}
