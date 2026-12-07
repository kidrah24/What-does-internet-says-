import React from 'react';
import { RotateCcw, Home, Trophy } from 'lucide-react';
import { CategoryMeta } from '../data/searchPrompts';
import { RoundResultRecord } from './GameBoard';

interface GameOverModalProps {
  category: CategoryMeta;
  results: RoundResultRecord[];
  totalScore: number;
  isNewHighScore: boolean;
  highScore: number;
  onPlayAgain: () => void;
  onChangeCategory: () => void;
}

function getPlayerVerdict(totalFound: number, totalPossible: number): {
  title: string;
  note: string;
} {
  const ratio = totalPossible > 0 ? totalFound / totalPossible : 0;
  if (ratio >= 0.7) {
    return {
      title: 'Algorithm Oracle',
      note: 'You read the collective mind of the internet with uncanny precision.',
    };
  }
  if (ratio >= 0.48) {
    return {
      title: 'Trending Insider',
      note: 'Sharp instincts across viral fan queries and everyday curiosity.',
    };
  }
  if (ratio >= 0.25) {
    return {
      title: 'Prime Time Pundit',
      note: 'Solid hits on the big headlines, with a few surprise detours.',
    };
  }
  return {
    title: 'Casual Browser',
    note: 'The internet works in mysterious ways—run another set to climb the ranks.',
  };
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  category,
  results,
  totalScore,
  isNewHighScore,
  highScore,
  onPlayAgain,
  onChangeCategory,
}) => {
  const totalFound = results.reduce((sum, r) => sum + r.foundRanks.length, 0);
  const totalPossible = results.length * 5;
  const topOnesHit = results.filter((r) => r.foundRanks.includes(1)).length;
  const bestStreak = results.reduce((max, r) => Math.max(max, r.maxStreak), 0);
  const verdict = getPlayerVerdict(totalFound, totalPossible);

  return (
    <div className="min-h-screen w-full bg-[#0B0F17] text-slate-100 flex items-center justify-center p-5 sm:p-8">
      <div className="w-full max-w-2xl rounded-2xl bg-[#131A26] border border-white/12 p-6 sm:p-8 animate-tile-reveal">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <span
                className="w-2 h-2 rounded-sm"
                style={{ backgroundColor: category.accentHex }}
                aria-hidden="true"
              />
              <span>{category.name}</span>
              <span aria-hidden="true">·</span>
              <span>{results.length} Rounds Complete</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {verdict.title}
            </h1>
            <p className="text-sm text-slate-400 mt-1.5">{verdict.note}</p>
          </div>

          {isNewHighScore && totalScore > 0 && (
            <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-amber-400">
              <Trophy className="w-4 h-4" />
              <span>New Category Best</span>
            </div>
          )}
        </div>

        {/* Four Metric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-white/8">
          <div>
            <p className="text-xs text-slate-400 mb-1">Final Score</p>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-amber-400">
              {totalScore.toLocaleString()}
            </p>
            <p className="text-[11px] font-mono tabular-nums text-slate-500 mt-1">
              Best {highScore.toLocaleString()}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400 mb-1">Queries Found</p>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-white">
              {totalFound}
              <span className="text-base font-normal text-slate-500">
                /{totalPossible}
              </span>
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400 mb-1">#1 Top Hits</p>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-emerald-400">
              {topOnesHit}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400 mb-1">Best Streak</p>
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-sky-400">
              {bestStreak}x
            </p>
          </div>
        </div>

        {/* Round-by-Round Breakdown */}
        <div className="py-5">
          <h2 className="text-xs font-mono text-slate-400 mb-3">
            Round Breakdown
          </h2>
          <div className="max-h-56 overflow-y-auto pr-1 flex flex-col gap-2">
            {results.map((item, idx) => (
              <div
                key={item.prompt.id}
                className="flex items-center justify-between gap-4 px-3.5 py-2.5 rounded-lg bg-[#0E141F] border border-white/6 text-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono tabular-nums text-xs text-slate-500 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-slate-200 truncate">
                    {item.prompt.prefix}…
                  </span>
                </div>
                <div className="flex items-center gap-4 shrink-0 font-mono tabular-nums text-xs">
                  <span className="text-slate-400">
                    {item.foundRanks.length}/5
                  </span>
                  <span className="text-amber-400 font-semibold w-16 text-right">
                    +{item.roundScore.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="w-full sm:flex-1 h-11 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Play {category.name} Again</span>
          </button>

          <button
            type="button"
            onClick={onChangeCategory}
            className="w-full sm:w-auto h-11 px-5 rounded-xl bg-[#192233] hover:bg-[#202B40] border border-white/10 text-slate-200 font-medium text-sm transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>All Categories</span>
          </button>
        </div>
      </div>
    </div>
  );
};
