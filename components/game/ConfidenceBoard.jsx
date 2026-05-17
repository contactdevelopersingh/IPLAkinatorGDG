'use client';

export default function ConfidenceBoard({ topCandidates }) {
  if (!topCandidates || topCandidates.length === 0) return null;

  return (
    <div className="bg-obsidian-base/40 backdrop-blur-xl border border-silver-accent/10 rounded-xl p-5 mt-6 w-full relative overflow-hidden">
      {/* Decorative backing grid */}
      <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(#00E5FF 1px, transparent 1px)', backgroundImage: '12px 12px' }}></div>
      
      <h3 className="font-label-caps text-xs text-silver-accent/80 mb-4 tracking-widest uppercase flex items-center gap-2 relative z-10 border-b border-silver-accent/10 pb-2">
        <span className="material-symbols-outlined text-[16px] text-neon-cyan animate-pulse">analytics</span>
        AI Candidates Probabilities
      </h3>
      
      <div className="flex flex-col gap-3 relative z-10">
        {topCandidates.map((c, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <span className="font-data-mono text-silver-accent/40">#{i + 1}</span>
                <span className={`font-semibold ${i === 0 ? 'text-neon-cyan' : 'text-on-surface'}`}>{c.name}</span>
              </div>
              <span className="font-data-mono text-neon-cyan">{c.probability}%</span>
            </div>
            
            {/* Probability visual meter */}
            <div className="w-full h-1.5 bg-surface-variant/30 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ${
                  i === 0 
                    ? 'bg-gradient-to-r from-electric-purple to-neon-cyan' 
                    : 'bg-gradient-to-r from-silver-accent/20 to-silver-accent/50'
                }`}
                style={{ width: `${c.probability}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
