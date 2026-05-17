'use client';

export default function StadiumLoader({ text = "AI IS ANALYZING...", subtext = "" }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 gap-6 relative">
      {/* 3D Animated Cricket Ball Container */}
      <div className="relative w-28 h-28 flex items-center justify-center rounded-full bg-surface-variant/10 border border-silver-accent/10 shadow-[0_0_30px_rgba(0,229,255,0.15)] group animate-ai-think">
        {/* Glow Element */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-electric-purple/20 to-neon-cyan/20 blur-lg opacity-80"></div>
        {/* Spinner ring */}
        <div className="absolute w-[110%] h-[110%] rounded-full border-2 border-dashed border-neon-cyan/40 animate-spin"></div>
        
        {/* Futuristic Mini Cricket Ball */}
        <img 
          className="w-16 h-16 object-cover rounded-full drop-shadow-[0_0_15px_#00E5FF] relative z-10 animate-[spin_4s_linear_infinite]" 
          alt="Cricket Ball" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7NHUZ85cnkCDiwda9Ws0MDD5bWY7WtOKWWQy7zQqxjRrXpteXLQjEmjcWaEiknrykYzUF1apU1lAS0FTt3z4TTCr8oFn68ydboBAa7hV0pzDIdp-11JFu9yHn_jIvOfHRfuQYJbVv30bt1heDNrJ-Yzl5V4UhYeMt1Il24G-k9QvRdEpi4YvRLm_fPmlmGrPjNvn3SoTzfaCA_SvWXhI0-4SFrBUZJ9iKQmR5h5UtUzMZu6KkjDf-7fizm3iLfSWot88BCDiLY9Yh"
        />
      </div>
      
      {/* Telemetry Text */}
      <div className="flex flex-col items-center gap-1 mt-2 text-center">
        <h3 className="font-data-mono text-data-mono text-neon-cyan text-sm tracking-widest uppercase animate-pulse">{text}</h3>
        {subtext ? (
          <p className="font-body-md text-xs text-on-surface-variant/60">{subtext}</p>
        ) : (
          <p className="font-data-mono text-[10px] text-electric-purple tracking-wider uppercase">Neural Link Vector Calibrating</p>
        )}
      </div>
    </div>
  );
}
