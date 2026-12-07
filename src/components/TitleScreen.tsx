import React, { useState } from 'react';
import { Volume2, VolumeX, ArrowRight, HelpCircle, X } from 'lucide-react';
import { CATEGORIES, CategoryId, CategoryMeta } from '../data/searchPrompts';

interface TitleScreenProps {
  roundCount: 5 | 11;
  onChangeRoundCount: (count: 5 | 11) => void;
  onSelectCategory: (category: CategoryId) => void;
  highScores: Record<CategoryId, number>;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  roundCount,
  onChangeRoundCount,
  onSelectCategory,
  highScores,
  isMuted,
  onToggleMute,
}) => {
  const [showRules, setShowRules] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0B0F17] text-slate-100 flex flex-col justify-between overflow-x-hidden">
      {/* Subtle radial stadium ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[960px] h-[420px] rounded-full bg-amber-500/[0.06] blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[300px] rounded-full bg-emerald-500/[0.04] blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[300px] rounded-full bg-sky-500/[0.04] blur-[130px]" />
      </div>

      {/* Minimal Top Utility Cluster (no website navbar) */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 pt-6 flex items-center justify-between">
        <div className="text-xs font-mono text-slate-400 tracking-wide">
          Cricket · Football · Bollywood
        </div>

        <div className="flex items-center gap-3">
          {/* Match Length Segmented Control */}
          <div
            role="group"
            aria-label="Match length"
            className="flex items-center gap-1 p-1 rounded-lg bg-[#131A26] border border-white/10"
          >
            <button
              type="button"
              onClick={() => onChangeRoundCount(5)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                roundCount === 5
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              5 Rounds
            </button>
            <button
              type="button"
              onClick={() => onChangeRoundCount(11)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                roundCount === 11
                  ? 'bg-amber-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              11 Rounds (XI)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowRules((v) => !v)}
            aria-label="How to play"
            className="h-9 px-3 rounded-lg bg-[#131A26] border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:border-white/20 transition-colors duration-150 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Rules</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
            className="h-9 w-9 rounded-lg bg-[#131A26] border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-colors duration-150 flex items-center justify-center shrink-0 cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-slate-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-400" />
            )}
          </button>
        </div>
      </div>

      {/* Main Hero & Three Category Cards */}
      <main className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-8 flex-1 flex flex-col justify-center">
        {/* Bespoke Inline SVG Title Lockup */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="flex justify-center mb-4">
            <svg
              viewBox="0 0 420 76"
              className="w-[290px] sm:w-[370px] h-auto"
              role="img"
              aria-label="SEARCH XI"
            >
              {/* Search Bar Emblem */}
              <rect
                x="4"
                y="14"
                width="48"
                height="48"
                rx="12"
                fill="#131A26"
                stroke="#F59E0B"
                strokeWidth="2.5"
              />
              <circle
                cx="26"
                cy="36"
                r="10"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2.8"
              />
              <line
                x1="33.5"
                y1="43.5"
                x2="41"
                y2="51"
                stroke="#F59E0B"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Wordmark */}
              <text
                x="68"
                y="51"
                fill="#F8FAFC"
                fontFamily="'Bricolage Grotesque', sans-serif"
                fontWeight="800"
                fontSize="44"
                letterSpacing="-1.5"
              >
                SEARCH
              </text>
              <text
                x="260"
                y="51"
                fill="#F59E0B"
                fontFamily="'Bricolage Grotesque', sans-serif"
                fontWeight="800"
                fontSize="44"
                letterSpacing="-1"
              >
                XI
              </text>
              {/* Subtle underline cursor accent */}
              <rect x="314" y="45" width="16" height="4" rx="2" fill="#F59E0B" />
            </svg>
          </div>

          <h1
            className="text-xl sm:text-2xl font-medium text-slate-200 leading-snug tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            You know the game. But do you know what the internet is searching?
          </h1>
        </div>

        {/* Inline Rules Drawer (only shown when user clicks Rules) */}
        {showRules && (
          <div className="max-w-3xl mx-auto w-full mb-8 p-5 rounded-xl bg-[#131A26] border border-white/10 animate-tile-reveal">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h2 className="font-display text-base font-bold text-white">
                How Search XI Works
              </h2>
              <button
                type="button"
                onClick={() => setShowRules(false)}
                aria-label="Close rules"
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-300 leading-relaxed">
              <div>
                <p className="font-semibold text-amber-400 mb-1">01. Read the Stem</p>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Each round gives you an incomplete internet search prompt like{' '}
                  <span className="text-slate-200">“why did virat kohli…”</span>
                </p>
              </div>
              <div>
                <p className="font-semibold text-amber-400 mb-1">02. Predict One Word</p>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Type the missing single word. Rank #1 scores 300 pts down to 200 pts for #5.
                </p>
              </div>
              <div>
                <p className="font-semibold text-amber-400 mb-1">03. Watch Letters Reveal</p>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Opening letters show from the start and reveal one by one as the 45s clock ticks down.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Three Large Category Cards */}
        <section
          aria-label="Select a category to play"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {CATEGORIES.map((cat: CategoryMeta, idx: number) => {
            const best = highScores[cat.id] || 0;
            const imgFailed = failedImages[cat.id];

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="group relative text-left rounded-2xl bg-[#131A26] border border-white/10 overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-1.5 hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer flex flex-col"
              >
                {/* Artwork Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#182132]">
                  {!imgFailed ? (
                    <img
                      src={cat.imagePath}
                      alt={`${cat.name} editorial artwork`}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(cat.id)}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${cat.accentHex}33, #0B0F17 85%)`,
                      }}
                    >
                      <span
                        className="font-display text-4xl font-extrabold tracking-tight opacity-70"
                        style={{ color: cat.accentHex }}
                      >
                        {cat.name}
                      </span>
                    </div>
                  )}

                  {/* Measured Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#131A26] via-[#131A26]/35 to-transparent"
                  />

                  {/* Subtle keyboard index indicator */}
                  <span
                    className="absolute top-3.5 left-4 font-mono text-xs font-semibold text-white/80 drop-shadow"
                    aria-hidden="true"
                  >
                    0{idx + 1}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 pt-2 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {cat.name}
                      </h2>
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0 transition-transform duration-200 group-hover:scale-125"
                        style={{ backgroundColor: cat.accentHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {cat.subtitle}
                    </p>
                  </div>

                  {/* Clean Unboxed Footer Metadata + Action */}
                  <div className="pt-4 border-t border-white/8 flex items-center justify-between gap-3">
                    <div className="text-xs font-mono tabular-nums text-slate-400 flex items-center gap-2">
                      <span>{cat.promptCount} Prompts</span>
                      {best > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-200">
                            Best {best.toLocaleString()}
                          </span>
                        </>
                      )}
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 text-sm font-semibold transition-transform duration-200 group-hover:translate-x-0.5 whitespace-nowrap shrink-0"
                      style={{ color: cat.accentHex }}
                    >
                      <span>Play</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      </main>

      {/* Single Flat Control-Hint Line */}
      <footer className="relative z-10 w-full max-w-[1200px] mx-auto px-6 pb-5 pt-2 text-center">
        <p className="text-xs font-mono text-slate-500">
          1–3 Select Category · Type &amp; Enter to Predict · H Hint · Esc Pause
        </p>
      </footer>
    </div>
  );
};
