import React from 'react';
import { Play, RotateCcw, Home } from 'lucide-react';

interface PauseModalProps {
  categoryName: string;
  roundNumber: number;
  totalRounds: number;
  onResume: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  categoryName,
  roundNumber,
  totalRounds,
  onResume,
  onRestart,
  onMainMenu,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
      className="fixed inset-0 z-50 bg-[#070A10]/85 flex items-center justify-center p-5"
    >
      <div className="w-full max-w-sm rounded-2xl bg-[#131A26] border border-white/15 p-6 animate-tile-reveal">
        <p className="text-xs font-mono text-slate-400 mb-1">
          {categoryName} · Round {roundNumber} of {totalRounds}
        </p>
        <h2 id="pause-title" className="font-display text-2xl font-bold text-white mb-6">
          Match Paused
        </h2>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={onResume}
            className="h-11 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Resume Match</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="h-11 px-4 rounded-xl bg-[#192233] hover:bg-[#202B40] border border-white/10 text-slate-100 font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart Category</span>
          </button>

          <button
            type="button"
            onClick={onMainMenu}
            className="h-11 px-4 rounded-xl bg-transparent hover:bg-white/5 border border-white/10 text-slate-300 font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Back to Main Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
};
