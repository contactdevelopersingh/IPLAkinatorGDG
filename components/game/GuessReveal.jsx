'use client';

import { useState, useEffect } from 'react';
import ConfidenceBoard from './ConfidenceBoard';
import { TEAM_COLORS } from '../../lib/constants';

export default function GuessReveal({ 
  guess, 
  playerData, 
  confidence, 
  topCandidates, 
  hostReaction,
  onPlayAgain,
  onDRS,
  onWrong,
  isReviewing,
  hasUsedDRS,
  reasoning,
  confidenceHistory,
  questionsUsed = 0,
}) {
  const [playerPhoto, setPlayerPhoto] = useState(null);
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    // Reset states for a fresh guess reveal
    setPlayerPhoto(null);
    setShowPhoto(false);

    let isMounted = true;

    // Curated high-resolution fallback map for major overseas & Indian players
    const FALLBACK_IMAGES = {
      "AB de Villiers": "https://upload.wikimedia.org/wikipedia/commons/4/4c/AB_de_villiers_%28cropped%29.jpg",
      "Chris Gayle": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Two_views_of_Chris_Gayle_%2848020785077%29.jpg",
      "David Warner": "https://upload.wikimedia.org/wikipedia/commons/2/2c/DAVID_WARNER_%2811704782453%29.jpg",
      "Glenn Maxwell": "https://upload.wikimedia.org/wikipedia/commons/3/3d/Glen_Maxwell_2026_%28cropped%29.jpg",
      "Sunil Narine": "https://upload.wikimedia.org/wikipedia/commons/e/ee/Sunil_Narine.jpg",
      "Rashid Khan": "https://upload.wikimedia.org/wikipedia/commons/7/71/Rashid_Khan.jpg",
      "Jos Buttler": "https://upload.wikimedia.org/wikipedia/commons/0/01/Jos_Buttler_in_2023.jpg",
      "Lasith Malinga": "https://upload.wikimedia.org/wikipedia/commons/2/26/Lasith_Malinga_tossing_a_cricket_ball_at_practice.jpg",
      "Kieron Pollard": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Kieron_Pollard.jpg",
      "Faf du Plessis": "https://upload.wikimedia.org/wikipedia/commons/8/87/Faf_du_Plessis_2019_Boxing_Day.jpg",
      "Shane Watson": "https://upload.wikimedia.org/wikipedia/commons/f/f3/SHANE_WATSON_%2811705862116%29.jpg",
      "Andre Russell": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Andre_Russell_%281%29.jpg",
      "Trent Boult": "https://upload.wikimedia.org/wikipedia/commons/2/23/2018.02.03.22.23.14-AUSvNZL_T20_AUS_innings%2C_SCG_%2839533156665%29.jpg",
      "Kagiso Rabada": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Kingdom_Kome_co-founders_Kagiso_Rabada_and_Cameron_Scott_at_the_first_private_screening_of_The_Ring_of_Beasts_%28cropped%29.jpg",
      "Quinton de Kock": "https://upload.wikimedia.org/wikipedia/commons/6/67/QUINTON_DE_KOCK_%2815681398316%29.jpg",
      "Kane Williamson": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Kane_Williamson_in_2019.jpg",
      "Jonny Bairstow": "https://upload.wikimedia.org/wikipedia/commons/4/49/2_05_Bairstow_out.jpg",
      "Sam Curran": "https://upload.wikimedia.org/wikipedia/commons/1/1b/The_Prime_Minister_welcomes_the_World_Cup_winning_cricketers_%2852764650104%29_-_Sam_Curran_%28cropped%29.jpg",
      "Cameron Green": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Cameron_Green_fielding_Boxing_Day_2022_%28cropped%29.jpg",
      "Mitchell Starc": "https://upload.wikimedia.org/wikipedia/commons/3/38/Mitchell_Starc_2023.jpg",
      "Pat Cummins": "https://upload.wikimedia.org/wikipedia/commons/6/69/Pat_Cummins_fielding_Ashes_2021_%28cropped%29.jpg",
      "Travis Head": "https://upload.wikimedia.org/wikipedia/commons/0/05/Travis_Head_bowling_at_Perth_Stadium%2C_First_Test_Australia_versus_West_Indies%2C_2_December_2022_03_%28cropped%29.jpg",
      "Marcus Stoinis": "https://upload.wikimedia.org/wikipedia/commons/2/2b/2018.01.21.15.22.25-Stoinis_%2839081521620%29.jpg",
      "Moeen Ali": "https://upload.wikimedia.org/wikipedia/commons/d/d1/2018.01.06.17.47.32-Moeen_Ali_%2838876905344%29_%28cropped%29.jpg",
      "Mitchell Marsh": "https://upload.wikimedia.org/wikipedia/commons/7/73/Mitchell_Marsh.jpg",
      "Lockie Ferguson": "https://upload.wikimedia.org/wikipedia/commons/1/1d/Lockie_Ferguson.jpg",
      "Jason Holder": "https://upload.wikimedia.org/wikipedia/commons/d/de/Jason_Holder.jpg",
      "Shimron Hetmyer": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Shimron_Hetmyer.jpg",
      "Virat Kohli": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Virat_Kohli_in_PMO_New_Delhi.jpg",
      "MS Dhoni": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Mahendra_Singh_Dhoni_2011.jpg",
      "Rohit Sharma": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Prime_Minister_Of_Bharat_Shri_Narendra_Damodardas_Modi_with_Shri_Rohit_Gurunath_Sharma_%28Cropped%29.jpg",
      "Jasprit Bumrah": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Jasprit_Bumrah_in_PMO_New_Delhi.jpg",
      "Hardik Pandya": "https://upload.wikimedia.org/wikipedia/commons/3/30/Hardik_Pandya_in_PMO_New_Delhi.jpg",
      "Ravindra Jadeja": "https://upload.wikimedia.org/wikipedia/commons/7/73/Ravindra_Jadeja_in_PMO_New_Delhi.jpg",
      "Suryakumar Yadav": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Suryakumar_Yadav_in_PMO_New_Delhi.jpg",
      "Shubman Gill": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Shubman_Gill_2023.jpg",
      "Rishabh Pant": "https://upload.wikimedia.org/wikipedia/commons/0/05/Rishabh_Pant_in_PMO_New_Delhi.jpg",
      "KL Rahul": "https://upload.wikimedia.org/wikipedia/commons/8/87/KL_Rahul_in_2023.jpg",
      "Sachin Tendulkar": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Sachin-Tendulkar_%28cropped%29.jpg"
    };

    // Fetch the correct dynamic photo via our backend API (which handles UA rotation, caching, and 429 retries)
    const fetchImage = async () => {
      // 1. Instant fallback check on client side for immediate rendering
      if (FALLBACK_IMAGES[guess]) {
        if (isMounted) setPlayerPhoto(FALLBACK_IMAGES[guess]);
        return;
      }

      try {
        const res = await fetch(`/api/wiki-image?guess=${encodeURIComponent(guess)}`);
        if (res.ok) {
          const data = await res.json();
          if (data?.image && isMounted) {
            setPlayerPhoto(data.image);
            return;
          }
        }
      } catch (e) {
        console.error("Backend image fetch failed:", e);
      }

      // 2. Ultimate fallback if backend failed
      if (isMounted) {
        const genericOverseas = "https://lh3.googleusercontent.com/aida-public/AB6AXuB_DU9capfudk7WQo_S_QkivNVqiz44WKT_wTCcDZ33fG-GlYN9kckdgGGlf8RwgL9cZ9tWcJdAFVm-HPyw8D-hICeCSSgZJA7Vl2gzGPN--4pBFDTIYNnJyGBZdewCpAbCCJv2jMCgI1XJnG1Q1DsNPEa0RReA-ewVdFcXI5FAJTMrK9Q5vlMmSNJ0f9etIc5BSTLU-o71pnZ8UANMSpN4RnEnkPiIvPR559h5gEh9rYPDP2w8j3ypoC9Z7FyD49NoulLvWDPtm0ZZ";
        setPlayerPhoto(genericOverseas);
      }
    };

    fetchImage();

    // 2-second decryption delay to build absolute futuristic suspense!
    const timer = setTimeout(() => {
      if (isMounted) {
        setShowPhoto(true);
      }
    }, 2000);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [guess]);

  // Determine primary colors based on team tag
  let primaryColor = '#00E5FF'; // Default neon-cyan
  let glowColor = 'rgba(0, 229, 255, 0.4)';
  
  if (playerData?.tags) {
    for (const tag of playerData.tags) {
      const lowerTag = tag.toLowerCase();
      if (TEAM_COLORS[lowerTag]) {
        primaryColor = TEAM_COLORS[lowerTag];
        glowColor = `rgba(${parseInt(primaryColor.slice(1,3), 16)}, ${parseInt(primaryColor.slice(3,5), 16)}, ${parseInt(primaryColor.slice(5,7), 16)}, 0.4)`;
        break;
      }
    }
  }

  // Hologram image matches the futuristic batsman render
  const hologramImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuB_DU9capfudk7WQo_S_QkivNVqiz44WKT_wTCcDZ33fG-GlYN9kckdgGGlf8RwgL9cZ9tWcJdAFVm-HPyw8D-hICeCSSgZJA7Vl2gzGPN--4pBFDTIYNnJyGBZdewCpAbCCJv2jMCgI1XJnG1Q1DsNPEa0RReA-ewVdFcXI5FAJTMrK9Q5vlMmSNJ0f9etIc5BSTLU-o71pnZ8UANMSpN4RnEnkPiIvPR559h5gEh9rYPDP2w8j3ypoC9Z7FyD49NoulLvWDPtm0ZZ";

  return (
    <div className="w-full flex flex-col items-center gap-8 relative z-10 py-4">
      {/* Header Section */}
      <header className="text-center mb-8 relative z-10">
        <h1 className="font-label-caps text-label-caps text-electric-purple tracking-[0.2em] mb-2 uppercase">Neural Link Established</h1>
        <h2 className="font-headline-lg text-headline-lg md:font-display-hero md:text-display-hero text-on-surface">Target Identified</h2>
      </header>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
        {/* Left Column: Interactive Hologram Player Card */}
        <div className="col-span-1 lg:col-span-5 relative group w-full max-w-sm mx-auto">
          <div 
            className="relative w-full aspect-[3/4] rounded-xl border bg-obsidian-base/80 backdrop-blur-2xl shadow-2xl overflow-hidden flex flex-col justify-end p-6 transition-all duration-500"
            style={{ 
              borderColor: `${primaryColor}30`, 
              boxShadow: `0 0 40px ${glowColor}`
            }}
          >
            {/* Tech Double Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 rounded-tl-xl" style={{ borderColor: primaryColor }}></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 rounded-tr-xl" style={{ borderColor: primaryColor }}></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 rounded-bl-xl" style={{ borderColor: primaryColor }}></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 rounded-br-xl" style={{ borderColor: primaryColor }}></div>

            {/* Hologram Player Graphic */}
            <div className="absolute inset-0 z-0 opacity-70 mix-blend-screen overflow-hidden transition-opacity duration-1000 ease-in-out animate-hologram" style={{ opacity: showPhoto && playerPhoto ? 0.1 : 0.7 }}>
              <img 
                src={hologramImage} 
                alt="Player Hologram" 
                className="w-full h-full object-cover object-top filter contrast-125 saturate-150 animate-pulse-soft"
              />
            </div>

            {/* Decrypted Player Photo Fading In After 2 Seconds */}
            {playerPhoto && (
              <div 
                className="absolute inset-0 z-10 overflow-hidden transition-all duration-1000 ease-in-out rounded-xl"
                style={{ 
                  opacity: showPhoto ? 0.95 : 0,
                  transform: showPhoto ? 'scale(1) translateY(0)' : 'scale(1.1) translateY(10px)',
                  filter: showPhoto ? 'none' : 'blur(10px)'
                }}
              >
                <img 
                  src={playerPhoto} 
                  alt={guess} 
                  className="w-full h-full object-cover object-top filter contrast-105 brightness-95 border border-silver-accent/10"
                />
                {/* Glowing border overlay matching the team primary color */}
                <div 
                  className="absolute inset-0 border border-t-0 border-l-0 border-r-0 border-b-4 rounded-b-xl"
                  style={{ borderColor: primaryColor }}
                ></div>
                {/* Cyber Scanner Line Complete Tag */}
                <div className="absolute top-4 left-4 bg-obsidian-base/80 backdrop-blur-md border border-neon-cyan/30 text-neon-cyan font-data-mono text-[9px] px-2 py-0.5 rounded shadow-[0_0_15px_#00E5FF] animate-pulse">
                  DECRYPTION_SUCCESS // ONLINE
                </div>
              </div>
            )}

            {/* Dynamic scanned message tag for immersive feel during delay */}
            {!showPhoto && (
              <div className="absolute top-4 left-4 bg-obsidian-base/80 backdrop-blur-md border border-electric-purple/30 text-electric-purple font-data-mono text-[9px] px-3 py-1 rounded shadow-[0_0_15px_#7000FF] animate-ai-think z-20 flex items-center gap-2">
                <span className="material-symbols-outlined text-[12px] animate-spin">sync</span>
                DECRYPTING_NEURAL_SIGNAL...
              </div>
            )}

            {/* Scrolling Hologram Scanning Line (hidden once fully decrypted to keep UI clean) */}
            {!showPhoto && (
              <div className="absolute top-0 left-0 w-full h-1 hologram-scan drop-shadow-[0_0_10px_#00E5FF] animate-scan z-10" style={{ animation: 'scan 4s linear infinite' }}></div>
            )}
            
            {/* Style for the scanning line animation */}
            <style jsx global>{`
              @keyframes scan {
                0% { top: 0%; }
                50% { top: 100%; }
                100% { top: 0%; }
              }
            `}</style>

            {/* Card Information Overlay */}
            <div className="relative z-20 bg-gradient-to-t from-obsidian-base via-obsidian-base/80 to-transparent pt-20 -mx-6 -mb-6 px-6 pb-6">
              <p className="font-data-mono text-data-mono text-electric-purple mb-1">
                ID: {playerData?.id?.toUpperCase() || "VK-18"} // ELITE
              </p>
              <h3 
                className="font-display-hero-mobile text-display-hero-mobile text-neon-cyan uppercase tracking-tight"
                style={{ textShadow: `0 0 10px ${primaryColor}`, color: primaryColor }}
              >
                {guess}
              </h3>
            </div>
          </div>
        </div>

        {/* Right Column: Telemetry Stats & Explanation */}
        <div className="col-span-1 lg:col-span-7 flex flex-col gap-6 w-full max-w-2xl mx-auto lg:mx-0">
          {/* Bento Grid Telemetry */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {/* Matches Stat */}
            {playerData?.matches > 0 && (
              <div className="bg-obsidian-base/60 backdrop-blur-xl border border-silver-accent/10 rounded-xl p-4 flex flex-col hover:border-neon-cyan/50 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-electric-purple text-base" style={{ fontVariationSettings: "'FILL' 1" }}>sports_cricket</span>
                  <span className="font-label-caps text-[10px] text-silver-accent/70 uppercase tracking-wider">Matches</span>
                </div>
                <span className="font-data-mono text-3xl font-bold text-on-surface">{playerData.matches}</span>
              </div>
            )}

            {/* Wickets or Runs Stat */}
            {playerData?.runs > 0 && (
              <div className="bg-obsidian-base/60 backdrop-blur-xl border border-silver-accent/10 rounded-xl p-4 flex flex-col hover:border-neon-cyan/50 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-electric-purple text-base" style={{ fontVariationSettings: "'FILL' 1" }}>speed</span>
                  <span className="font-label-caps text-[10px] text-silver-accent/70 uppercase tracking-wider">Runs</span>
                </div>
                <span className="font-data-mono text-3xl font-bold text-on-surface">{playerData.runs?.toLocaleString()}</span>
              </div>
            )}

            {playerData?.wickets > 0 && (
              <div className="bg-obsidian-base/60 backdrop-blur-xl border border-silver-accent/10 rounded-xl p-4 flex flex-col hover:border-neon-cyan/50 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-electric-purple text-base" style={{ fontVariationSettings: "'FILL' 1" }}>sports_cricket</span>
                  <span className="font-label-caps text-[10px] text-silver-accent/70 uppercase tracking-wider">Wickets</span>
                </div>
                <span className="font-data-mono text-3xl font-bold text-on-surface">{playerData.wickets}</span>
              </div>
            )}

            {/* Franchise / Legend Score */}
            <div 
              className="col-span-2 md:col-span-1 bg-obsidian-base/80 backdrop-blur-2xl border rounded-xl p-4 flex flex-col relative overflow-hidden shadow-lg"
              style={{ borderColor: `${primaryColor}50` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent pointer-events-none"></div>
              <div className="flex items-center gap-2 mb-1 z-10">
                <span className="material-symbols-outlined text-sm" style={{ color: primaryColor, fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                <span className="font-label-caps text-[10px] uppercase tracking-wider" style={{ color: primaryColor }}>Legend Score</span>
              </div>
              <div className="flex items-end gap-1 z-10 mt-1">
                <span className="font-display-hero-mobile text-3xl font-black" style={{ color: primaryColor }}>
                  {confidence.toFixed(1)}
                </span>
                <span className="font-data-mono text-xs pb-1" style={{ color: `${primaryColor}aa` }}>%</span>
              </div>
            </div>
          </div>

          {/* AI Host Voice Reaction (immersion check) */}
          {hostReaction && (
            <div 
              className="w-full font-body-md italic text-sm border-l-2 bg-obsidian-base/40 backdrop-blur-xl px-5 py-4 rounded-r-lg relative overflow-hidden"
              style={{ borderColor: primaryColor, backgroundImage: 'linear-gradient(to right, rgba(0,229,255,0.02), transparent)' }}
            >
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-lg mt-[2px] animate-pulse" style={{ color: primaryColor }}>voice_chat</span>
                <span className="text-on-surface-variant leading-relaxed">"{hostReaction}"</span>
              </div>
            </div>
          )}

          {/* AI Explainability Rationale Glass Box */}
          {reasoning && (
            <div className="bg-surface-variant/20 backdrop-blur-2xl border border-silver-accent/10 rounded-xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-electric-purple drop-shadow-[0_0_8px_#7000FF]"></div>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-electric-purple text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                <h4 className="font-label-caps text-xs text-silver-accent uppercase tracking-widest font-bold">Mind Read Logic</h4>
              </div>
              
              <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                {reasoning}
              </p>
              
              <div className="mt-4 pt-4 border-t border-silver-accent/10 flex items-center justify-between font-data-mono text-[10px] text-silver-accent/40 uppercase tracking-wider">
                <span>Data_Points: 4,096</span>
                <span>Signal: High</span>
                <span>Latency: 12ms</span>
              </div>
            </div>
          )}

          {/* Player Attributes & Teams */}
          <div className="flex flex-col gap-3 pt-2">
            {/* Role & Nationality Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {playerData?.role && (
                <div className="bg-electric-purple/20 border border-electric-purple/40 text-electric-purple text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(112,0,255,0.2)]">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
                  <span>{playerData.role}</span>
                </div>
              )}
              {playerData?.nationality && (
                <div className="bg-neon-cyan/20 border border-neon-cyan/40 text-neon-cyan text-xs font-bold tracking-wider uppercase px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,229,255,0.2)]">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>public</span>
                  <span>{playerData.nationality}</span>
                </div>
              )}
            </div>

            {/* IPL Teams List */}
            {playerData?.teams && playerData.teams.length > 0 ? (
              <div className="bg-obsidian-base/40 backdrop-blur-md border border-silver-accent/10 rounded-xl p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-silver-accent/70 font-label-caps text-[10px] uppercase tracking-wider">
                  <span className="material-symbols-outlined text-xs">groups</span>
                  <span>IPL Franchises</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {playerData.teams.map(team => (
                    <span 
                      key={team} 
                      className="bg-surface-variant/40 text-on-surface-variant text-[11px] font-bold tracking-wide px-3 py-1 border border-silver-accent/10 rounded-md"
                    >
                      {team}
                    </span>
                  ))}
                </div>
              </div>
            ) : playerData?.tags ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {playerData.tags.map(tag => (
                  <span 
                    key={tag} 
                    className="bg-surface-variant/30 text-on-surface-variant/80 text-[10px] font-bold tracking-wider uppercase px-3 py-1 border border-silver-accent/5 rounded-full"
                  >
                    {tag.replace('-', ' ')}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          {/* Action CTAs Bento Panel */}
          <div className="flex flex-col gap-3 mt-4">
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
              {/* YES! Accurate Button */}
              <button 
                onClick={onPlayAgain}
                className="w-full sm:w-auto flex-1 bg-gradient-to-r from-electric-purple to-neon-cyan text-obsidian-base font-label-caps text-sm uppercase px-8 py-4 rounded-lg hover:shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group font-bold"
              >
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>sports_cricket</span>
                YES! Accurate Guess
              </button>

              {/* DRS REVIEW */}
              {!hasUsedDRS && (
                <button 
                  onClick={onDRS}
                  className="w-full sm:w-auto flex-1 bg-transparent border-2 border-neon-cyan text-neon-cyan font-label-caps text-sm uppercase px-8 py-4 rounded-lg hover:bg-neon-cyan/5 hover:shadow-[0_0_15px_rgba(0,229,255,0.2)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group font-bold"
                >
                  <span className="material-symbols-outlined text-lg">radar</span>
                  DRS Review (Umpire)
                </button>
              )}
            </div>

            {/* WRONG GUESS BUTTON */}
            <button 
              onClick={onWrong}
              className="w-full bg-surface-variant/10 border border-error/20 text-error/80 font-label-caps text-xs uppercase py-3.5 rounded-lg hover:bg-error/5 hover:border-error transition-all flex items-center justify-center gap-2 tracking-widest active:scale-98"
            >
              <span className="material-symbols-outlined text-sm">cancel</span>
              Incorrect / Ruled Out? Teach Neural Engine
            </button>
          </div>

          {/* Candidates distribution board */}
          <ConfidenceBoard topCandidates={topCandidates} />
        </div>
      </div>
    </div>
  );
}
