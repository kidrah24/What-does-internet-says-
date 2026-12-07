import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Search,
  Lightbulb,
  Pause,
  Volume2,
  VolumeX,
  ArrowLeft,
  ArrowRight,
  SkipForward,
  CornerDownLeft,
  Check,
  X,
  Flame,
} from 'lucide-react';
import { CategoryMeta, SearchPrompt } from '../data/searchPrompts';
import { getInitialRevealCounts, matchPrediction } from '../utils/matching';
import { soundEngine } from '../utils/sound';

export interface RoundResultRecord {
  prompt: SearchPrompt;
  foundRanks: number[];
  roundScore: number;
  timeRemaining: number;
  maxStreak: number;
}

interface GameBoardProps {
  category: CategoryMeta;
  prompt: SearchPrompt;
  roundIndex: number;
  totalRounds: number;
  totalScore: number;
  isPaused: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenPause: () => void;
  onBack: () => void;
  onRoundFinished: (result: RoundResultRecord) => void;
}

interface FeedbackState {
  type: 'neutral' | 'match' | 'duplicate' | 'miss' | 'sweep';
  message: string;
}

const ROUND_DURATION = 45;
const AUTO_REVEAL_INTERVAL_MS = 2600;
const MAX_MANUAL_HINTS = 2;

export const GameBoard: React.FC<GameBoardProps> = ({
  category,
  prompt,
  roundIndex,
  totalRounds,
  totalScore,
  isPaused,
  isMuted,
  onToggleMute,
  onOpenPause,
  onBack,
  onRoundFinished,
}) => {
  const [guess, setGuess] = useState('');
  const [revealedRanks, setRevealedRanks] = useState<number[]>([]);
  const [letterCounts, setLetterCounts] = useState<Record<number, number>>(() =>
    getInitialRevealCounts(prompt.completions)
  );
  const [justRevealedLetter, setJustRevealedLetter] = useState<{
    rank: number;
    index: number;
  } | null>(null);
  const [timeLeft, setTimeLeft] = useState(ROUND_DURATION);
  const [manualHintsLeft, setManualHintsLeft] = useState(MAX_MANUAL_HINTS);
  const [roundScore, setRoundScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [triedMisses, setTriedMisses] = useState<string[]>([]);
  const [roundEnded, setRoundEnded] = useState(false);
  const [shakeTrigger, setShakeTrigger] = useState(false);
  const [lastMatchedRank, setLastMatchedRank] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState>({
    type: 'neutral',
    message: 'Type one word to complete the search query.',
  });

  const inputRef = useRef<HTMLInputElement>(null);
  const cycleIdxRef = useRef<number>(0);

  // Reset round state when prompt changes
  useEffect(() => {
    setGuess('');
    setRevealedRanks([]);
    setLetterCounts(getInitialRevealCounts(prompt.completions));
    setJustRevealedLetter(null);
    setTimeLeft(ROUND_DURATION);
    setManualHintsLeft(MAX_MANUAL_HINTS);
    setRoundScore(0);
    setStreak(0);
    setMaxStreak(0);
    setTriedMisses([]);
    setRoundEnded(false);
    setLastMatchedRank(null);
    cycleIdxRef.current = 0;
    setFeedback({
      type: 'neutral',
      message: 'Type one word to complete the search query.',
    });
    const timer = setTimeout(() => {
      if (!isPaused) inputRef.current?.focus();
    }, 60);
    return () => clearTimeout(timer);
  }, [prompt.id]);

  // Refocus input when unpaused
  useEffect(() => {
    if (!isPaused && !roundEnded) {
      inputRef.current?.focus();
    }
  }, [isPaused, roundEnded]);

  // Clear temporary letter flash highlight
  useEffect(() => {
    if (!justRevealedLetter) return;
    const t = setTimeout(() => setJustRevealedLetter(null), 700);
    return () => clearTimeout(t);
  }, [justRevealedLetter]);

  // Countdown timer
  useEffect(() => {
    if (isPaused || roundEnded) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRoundEnded(true);
          setFeedback({
            type: 'neutral',
            message: "Time's up — All Top 5 searches revealed.",
          });
          soundEngine.playClick();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused, roundEnded]);

  // Progressive one-by-one letter reveal across unguessed words
  useEffect(() => {
    if (isPaused || roundEnded) return;

    const interval = setInterval(() => {
      setLetterCounts((prev) => {
        const revealedSetNow = new Set(revealedRanks);
        const eligible = prompt.completions.filter((c) => {
          if (revealedSetNow.has(c.rank)) return false;
          const shown = prev[c.rank] ?? 1;
          return shown < c.text.length - 1;
        });

        if (eligible.length === 0) return prev;

        const target = eligible[cycleIdxRef.current % eligible.length];
        cycleIdxRef.current += 1;
        const currentShown = prev[target.rank] ?? 1;
        const nextShown = currentShown + 1;

        setJustRevealedLetter({ rank: target.rank, index: nextShown - 1 });

        return {
          ...prev,
          [target.rank]: nextShown,
        };
      });
    }, AUTO_REVEAL_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isPaused, roundEnded, revealedRanks, prompt.completions]);

  const revealedSet = new Set(revealedRanks);

  const triggerNextAction = useCallback(() => {
    if (!roundEnded) return;
    soundEngine.playClick();
    onRoundFinished({
      prompt,
      foundRanks: revealedRanks,
      roundScore,
      timeRemaining: timeLeft,
      maxStreak,
    });
  }, [roundEnded, onRoundFinished, prompt, revealedRanks, roundScore, timeLeft, maxStreak]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isPaused) return;
      if (roundEnded && e.key === 'Enter') {
        e.preventDefault();
        triggerNextAction();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPaused, roundEnded, triggerNextAction]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (roundEnded || isPaused) return;

    const cleanUpper = guess.trim().toUpperCase();
    if (!cleanUpper) {
      inputRef.current?.focus();
      return;
    }

    if (triedMisses.includes(cleanUpper)) {
      soundEngine.playClick();
      setFeedback({
        type: 'duplicate',
        message: `Already tried “${cleanUpper}” — try another word.`,
      });
      setGuess('');
      return;
    }

    const outcome = matchPrediction(guess, prompt.prefix, prompt.completions, revealedSet);

    if (outcome.status === 'empty') {
      inputRef.current?.focus();
      return;
    }

    if (outcome.status === 'matched' && outcome.completion) {
      const comp = outcome.completion;
      const nextRevealed = [...revealedRanks, comp.rank];
      const nextStreak = streak + 1;
      const nextMaxStreak = Math.max(maxStreak, nextStreak);

      const shownCount = letterCounts[comp.rank] ?? 1;
      const earlyBonus = shownCount <= 2 ? 50 : 0;
      const streakBonus = nextStreak >= 2 ? (nextStreak - 1) * 25 : 0;
      const earned = comp.points + earlyBonus + streakBonus;

      const nextScore = roundScore + earned;
      setRevealedRanks(nextRevealed);
      setRoundScore(nextScore);
      setStreak(nextStreak);
      setMaxStreak(nextMaxStreak);
      setLastMatchedRank(comp.rank);
      setGuess('');

      const bonusParts: string[] = [];
      if (earlyBonus > 0) bonusParts.push(`+${earlyBonus} Early`);
      if (streakBonus > 0) bonusParts.push(`+${streakBonus} Streak`);
      const bonusLabel = bonusParts.length > 0 ? ` (${bonusParts.join(' · ')})` : '';

      if (nextRevealed.length === prompt.completions.length) {
        soundEngine.playCleanSweep();
        setRoundEnded(true);
        setFeedback({
          type: 'sweep',
          message: `Clean Sweep! All 5 found · +${earned} pts${bonusLabel}`,
        });
      } else {
        soundEngine.playMatch(comp.rank);
        setFeedback({
          type: 'match',
          message: `Matched #${comp.rank} “${comp.text.toUpperCase()}” · +${earned} pts${bonusLabel}`,
        });
      }
      return;
    }

    if (outcome.status === 'already_found' && outcome.completion) {
      soundEngine.playClick();
      setFeedback({
        type: 'duplicate',
        message: `Already found #${outcome.completion.rank} (${outcome.completion.text.toUpperCase()}).`,
      });
      setGuess('');
      return;
    }

    // Miss: shake feedback, record tried word, reset streak
    setStreak(0);
    setTriedMisses((prev) =>
      prev.includes(cleanUpper) ? prev : [...prev, cleanUpper].slice(-8)
    );
    setGuess('');
    setShakeTrigger(true);
    setTimeout(() => setShakeTrigger(false), 300);
    soundEngine.playStrike();
    setFeedback({
      type: 'miss',
      message: `“${cleanUpper}” is not in the Top 5 — keep watching letters reveal.`,
    });
  };

  const handleManualHint = () => {
    if (roundEnded || isPaused || manualHintsLeft <= 0) return;

    const target = prompt.completions.find((c) => {
      if (revealedSet.has(c.rank)) return false;
      const shown = letterCounts[c.rank] ?? 1;
      return shown < c.text.length - 1;
    });

    if (!target) return;

    const currentShown = letterCounts[target.rank] ?? 1;
    const nextShown = currentShown + 1;

    soundEngine.playHint();
    setLetterCounts((prev) => ({
      ...prev,
      [target.rank]: nextShown,
    }));
    setJustRevealedLetter({ rank: target.rank, index: nextShown - 1 });
    setManualHintsLeft((h) => h - 1);
    setFeedback({
      type: 'neutral',
      message: `Revealed a letter in #${target.rank}.`,
    });
    inputRef.current?.focus();
  };

  const handleRevealBoard = () => {
    if (roundEnded || isPaused) return;
    soundEngine.playClick();
    setRoundEnded(true);
    setFeedback({
      type: 'neutral',
      message: 'Round skipped — Full Top 5 searches revealed.',
    });
  };

  // Circular countdown ring geometry
  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringProgress = timeLeft / ROUND_DURATION;
  const ringOffset = ringCircumference * (1 - ringProgress);

  return (
    <div className="relative min-h-screen w-full bg-[#0B0F17] text-slate-100 flex flex-col">
      {/* Subtle category-matched top ambient glow */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-56 left-1/2 -translate-x-1/2 w-[820px] h-[360px] rounded-full blur-[130px] opacity-[0.09]"
          style={{ backgroundColor: category.accentHex }}
        />
      </div>

      {/* Perimeter Game HUD */}
      <header className="pointer-events-none relative z-20 w-full max-w-[980px] mx-auto px-5 sm:px-8 pt-5 pb-2 flex items-center justify-between gap-4">
        <div className="pointer-events-auto flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to main menu"
            className="h-9 px-3 rounded-lg bg-[#131A26] border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:border-white/25 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <span
            className="w-2.5 h-2.5 rounded-sm shrink-0"
            style={{ backgroundColor: category.accentHex }}
            aria-hidden="true"
          />

          <div className="flex items-center gap-2 text-sm whitespace-nowrap truncate">
            <span className="font-display font-bold text-white tracking-tight">
              {category.name}
            </span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums text-xs text-slate-400">
              {roundIndex + 1} / {totalRounds}
            </span>
          </div>
        </div>

        {/* Center Compact Round Progress Ticks (desktop) */}
        <div
          className="hidden md:flex items-center gap-1.5"
          aria-hidden="true"
        >
          {Array.from({ length: totalRounds }).map((_, idx) => {
            const isPast = idx < roundIndex;
            const isCurrent = idx === roundIndex;
            return (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  isCurrent
                    ? 'w-5'
                    : isPast
                    ? 'w-2 opacity-80'
                    : 'w-2 bg-white/10'
                }`}
                style={
                  isCurrent || isPast
                    ? { backgroundColor: category.accentHex }
                    : undefined
                }
              />
            );
          })}
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5 shrink-0">
          {streak >= 2 && (
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#131A26] border border-amber-500/30 text-xs font-mono font-semibold text-amber-300 animate-tile-reveal">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span className="tabular-nums">{streak}x</span>
            </div>
          )}

          <div className="px-3 py-1.5 rounded-lg bg-[#131A26] border border-white/10 flex items-center gap-2">
            <span className="text-xs text-slate-400 hidden sm:inline">Score</span>
            <span className="font-mono tabular-nums text-sm font-bold text-amber-400">
              {(totalScore + roundScore).toLocaleString()}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="h-9 w-9 rounded-lg bg-[#131A26] border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition-colors flex items-center justify-center cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-slate-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-400" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPause}
            aria-label="Pause game"
            className="h-9 px-3 rounded-lg bg-[#131A26] border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:border-white/25 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Pause className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Pause</span>
          </button>
        </div>
      </header>

      {/* Center Playfield */}
      <main className="relative z-10 w-full max-w-[840px] mx-auto px-5 sm:px-8 py-4 flex-1 flex flex-col justify-center">
        {/* Circular Timer Ring */}
        <div className="flex flex-col items-center mb-5">
          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
              <circle
                cx="28"
                cy="28"
                r={ringRadius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="4"
              />
              <circle
                cx="28"
                cy="28"
                r={ringRadius}
                fill="none"
                stroke={timeLeft <= 10 ? '#F43F5E' : category.accentHex}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-all duration-300 ease-linear"
              />
            </svg>
            <span
              className={`absolute font-mono tabular-nums text-sm font-bold ${
                timeLeft <= 10 ? 'text-rose-400' : 'text-slate-100'
              }`}
            >
              {timeLeft}
            </span>
          </div>
        </div>

        {/* Search Input Bar */}
        <form
          onSubmit={handleSubmit}
          className={`relative flex items-center justify-between gap-3 p-2.5 pl-4 sm:pl-5 rounded-2xl bg-[#131A26] border transition-colors duration-150 ${
            shakeTrigger
              ? 'animate-strike-shake border-rose-500/70'
              : roundEnded
              ? 'border-white/10'
              : 'border-white/15 focus-within:border-amber-400/70'
          }`}
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Search className="w-5 h-5 shrink-0" style={{ color: category.accentHex }} />
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2 flex-1 min-w-0">
              <span className="font-display font-bold text-base sm:text-xl text-white">
                {prompt.prefix}
              </span>
              <input
                ref={inputRef}
                type="text"
                value={guess}
                onChange={(e) => setGuess(e.target.value.replace(/\s+/g, ''))}
                disabled={roundEnded || isPaused}
                placeholder={roundEnded ? '' : 'word'}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                aria-label="Single word search prediction"
                className="flex-1 min-w-[130px] max-w-[260px] px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-amber-300 placeholder:text-slate-600 focus:outline-none focus:border-amber-400/60 font-mono text-base sm:text-lg lowercase"
              />
            </div>
          </div>

          {!roundEnded ? (
            <button
              type="submit"
              disabled={!guess.trim()}
              aria-label="Submit prediction"
              className="h-11 w-11 rounded-xl bg-[#192233] hover:bg-amber-500 hover:text-slate-950 disabled:opacity-40 border border-white/15 text-slate-200 transition-colors duration-150 flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={triggerNextAction}
              className="h-11 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors duration-150 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{roundIndex + 1 >= totalRounds ? 'Scorecard' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </form>

        {/* Feedback & Hint Row */}
        <div className="mt-3 mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2 text-xs sm:text-sm min-h-[22px]">
            {feedback.type === 'match' || feedback.type === 'sweep' ? (
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : feedback.type === 'miss' ? (
              <X className="w-4 h-4 text-rose-400 shrink-0" />
            ) : null}
            <span
              className={
                feedback.type === 'match' || feedback.type === 'sweep'
                  ? 'text-emerald-300 font-medium'
                  : feedback.type === 'miss'
                  ? 'text-rose-300 font-medium'
                  : feedback.type === 'duplicate'
                  ? 'text-amber-300'
                  : 'text-slate-400'
              }
            >
              {feedback.message}
            </span>
          </div>

          {!roundEnded && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleManualHint}
                disabled={manualHintsLeft <= 0}
                className="h-8 px-3 rounded-lg bg-[#131A26] border border-white/10 hover:border-amber-400/50 disabled:opacity-40 text-xs font-medium text-amber-300 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Reveal Letter ({manualHintsLeft})</span>
              </button>
              <button
                type="button"
                onClick={handleRevealBoard}
                className="h-8 px-3 rounded-lg bg-[#131A26] border border-white/10 hover:border-white/25 text-xs font-medium text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>Skip</span>
              </button>
            </div>
          )}
        </div>

        {/* Top 5 Autocomplete Board */}
        <section
          aria-label="Top 5 search predictions"
          className="rounded-2xl bg-[#131A26] border border-white/10 p-3 sm:p-4 flex flex-col gap-2"
        >
          {prompt.completions.map((comp) => {
            const isFound = revealedSet.has(comp.rank);
            const isMissedReveal = roundEnded && !isFound;
            const isJustMatched = lastMatchedRank === comp.rank;
            const visibleCount = letterCounts[comp.rank] ?? 1;
            const upperWord = comp.text.toUpperCase();

            return (
              <div
                key={comp.rank}
                className={`flex items-center justify-between gap-4 px-3.5 py-3 rounded-xl transition-colors duration-200 ${
                  isFound
                    ? 'bg-emerald-500/10 border border-emerald-500/35 animate-tile-reveal'
                    : isMissedReveal
                    ? 'bg-[#0E141F] border border-white/6 animate-tile-reveal'
                    : 'bg-[#0E141F]/60 border border-transparent'
                } ${isJustMatched ? 'ring-1 ring-emerald-400/50' : ''}`}
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  {/* Rank Badge */}
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center font-mono tabular-nums text-xs font-bold shrink-0 ${
                      isFound
                        ? 'bg-emerald-500 text-slate-950'
                        : isMissedReveal
                        ? 'bg-slate-800 text-slate-400'
                        : 'text-slate-950'
                    }`}
                    style={
                      !isFound && !isMissedReveal
                        ? { backgroundColor: category.accentHex }
                        : undefined
                    }
                  >
                    {comp.rank}
                  </span>

                  <Search className="w-4 h-4 text-slate-500 shrink-0" />

                  {/* Word / Letter-by-Letter Hint */}
                  {isFound ? (
                    <span className="font-mono text-sm sm:text-base font-bold tracking-[0.14em] text-emerald-300 uppercase">
                      {upperWord}
                    </span>
                  ) : isMissedReveal ? (
                    <span className="font-mono text-sm sm:text-base font-semibold tracking-[0.14em] text-slate-400 uppercase">
                      {upperWord}
                    </span>
                  ) : (
                    <span
                      className="font-mono text-sm sm:text-base font-bold tracking-[0.2em] select-none"
                      aria-label={`Rank ${comp.rank} word hint, ${upperWord.length} letters`}
                    >
                      {upperWord.split('').map((ch, idx) => {
                        const revealed = idx < visibleCount;
                        const isFresh =
                          justRevealedLetter?.rank === comp.rank &&
                          justRevealedLetter?.index === idx;
                        return (
                          <span
                            key={idx}
                            className={`transition-colors duration-200 ${
                              isFresh
                                ? 'text-amber-300'
                                : revealed
                                ? 'text-slate-100'
                                : 'text-slate-600'
                            }`}
                          >
                            {revealed ? ch : '-'}
                          </span>
                        );
                      })}
                    </span>
                  )}
                </div>

                {/* Points */}
                <div className="flex items-center gap-2 shrink-0">
                  {!isFound && !roundEnded && visibleCount <= 2 && (
                    <span className="hidden sm:inline text-[11px] font-mono text-amber-400/70">
                      +50 Early
                    </span>
                  )}
                  <span
                    className={`font-mono tabular-nums text-xs sm:text-sm font-semibold ${
                      isFound
                        ? 'text-emerald-400'
                        : isMissedReveal
                        ? 'text-slate-600'
                        : 'text-slate-400'
                    }`}
                  >
                    +{comp.points}
                  </span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Tried Misses History */}
        {triedMisses.length > 0 && !roundEnded && (
          <div className="mt-3 px-1 flex items-center gap-2 text-xs font-mono text-slate-500 overflow-x-auto">
            <span className="shrink-0">Tried:</span>
            <span className="text-slate-400 truncate">
              {triedMisses.join(' · ')}
            </span>
          </div>
        )}

        {/* Inline Round Summary Bar */}
        {roundEnded && (
          <div className="mt-4 p-4 rounded-xl bg-[#131A26] border border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-tile-reveal">
            <div className="text-sm text-slate-300">
              <span className="font-display font-bold text-white mr-2">
                Round {roundIndex + 1} Complete
              </span>
              <span className="font-mono tabular-nums text-xs text-slate-400">
                Found {revealedRanks.length} of 5 · +{roundScore.toLocaleString()} pts
              </span>
            </div>

            <button
              type="button"
              onClick={triggerNextAction}
              className="w-full sm:w-auto h-10 px-5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>
                {roundIndex + 1 >= totalRounds ? 'View Final Scorecard' : 'Next Prompt'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>

      {/* Bottom Hint Line */}
      <div className="relative z-10 w-full max-w-[980px] mx-auto px-6 pb-4 pt-2 text-center">
        <p className="text-xs font-mono text-slate-500">
          {roundEnded
            ? 'Press Enter to Continue · Esc Pause'
            : 'One-word predictions · Guess at 1–2 letters for +50 Early Bonus · Esc Pause'}
        </p>
      </div>
    </div>
  );
};
