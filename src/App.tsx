/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  CATEGORIES,
  CategoryId,
  CategoryMeta,
  SEARCH_PROMPTS,
  SearchPrompt,
} from './data/searchPrompts';
import { TitleScreen } from './components/TitleScreen';
import { GameBoard, RoundResultRecord } from './components/GameBoard';
import { PauseModal } from './components/PauseModal';
import { GameOverModal } from './components/GameOverModal';
import { soundEngine } from './utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

const HIGH_SCORE_KEY = 'searchxi_highscores_v1';

function loadHighScores(): Record<CategoryId, number> {
  const defaults: Record<CategoryId, number> = {
    cricket: 0,
    football: 0,
    bollywood: 0,
  };
  try {
    const raw = localStorage.getItem(HIGH_SCORE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<Record<CategoryId, number>>;
    return {
      cricket: typeof parsed.cricket === 'number' ? parsed.cricket : 0,
      football: typeof parsed.football === 'number' ? parsed.football : 0,
      bollywood: typeof parsed.bollywood === 'number' ? parsed.bollywood : 0,
    };
  } catch {
    return defaults;
  }
}

function shufflePrompts(
  category: CategoryId,
  count: number,
  seenIds: Set<string>
): { selected: SearchPrompt[]; resetSeen: boolean } {
  const pool = SEARCH_PROMPTS.filter((p) => p.category === category);
  const unseen = pool.filter((p) => !seenIds.has(p.id));

  const shuffleList = (list: SearchPrompt[]) => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  if (unseen.length >= count) {
    return {
      selected: shuffleList(unseen).slice(0, count),
      resetSeen: false,
    };
  }

  // Top up with shuffled seen prompts while prioritizing all remaining unseen ones first
  const seenPool = shuffleList(pool.filter((p) => seenIds.has(p.id)));
  const combined = [...shuffleList(unseen), ...seenPool].slice(
    0,
    Math.min(count, pool.length)
  );
  return { selected: combined, resetSeen: true };
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [roundCount, setRoundCount] = useState<5 | 11>(5);
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId>('cricket');
  const [matchPrompts, setMatchPrompts] = useState<SearchPrompt[]>([]);
  const [seenPromptIds, setSeenPromptIds] = useState<Record<CategoryId, string[]>>({
    cricket: [],
    football: [],
    bollywood: [],
  });
  const [roundIndex, setRoundIndex] = useState(0);
  const [results, setResults] = useState<RoundResultRecord[]>([]);
  const [totalScore, setTotalScore] = useState(0);
  const [highScores, setHighScores] = useState<Record<CategoryId, number>>(loadHighScores);
  const [isNewHighScore, setIsNewHighScore] = useState(false);
  const [isMuted, setIsMuted] = useState(() => soundEngine.isMuted());

  const activeCategory: CategoryMeta =
    CATEGORIES.find((c) => c.id === activeCategoryId) ?? CATEGORIES[0];

  const startMatch = useCallback(
    (category: CategoryId) => {
      soundEngine.playClick();
      const currentSeen = new Set(seenPromptIds[category]);
      const { selected, resetSeen } = shufflePrompts(category, roundCount, currentSeen);
      const nextSeenIds = resetSeen
        ? selected.map((p) => p.id)
        : [...seenPromptIds[category], ...selected.map((p) => p.id)];

      setSeenPromptIds((prev) => ({ ...prev, [category]: nextSeenIds }));
      setActiveCategoryId(category);
      setMatchPrompts(selected);
      setRoundIndex(0);
      setResults([]);
      setTotalScore(0);
      setIsNewHighScore(false);
      setGameState('PLAYING');
    },
    [roundCount, seenPromptIds]
  );

  const handleToggleMute = useCallback(() => {
    const nextMuted = soundEngine.toggleMute();
    setIsMuted(nextMuted);
  }, []);

  const handleRoundFinished = useCallback(
    (roundResult: RoundResultRecord) => {
      const nextResults = [...results, roundResult];
      const nextTotalScore = totalScore + roundResult.roundScore;
      setResults(nextResults);
      setTotalScore(nextTotalScore);

      if (roundIndex + 1 >= matchPrompts.length) {
        // Match complete
        const prevBest = highScores[activeCategoryId] || 0;
        if (nextTotalScore > prevBest) {
          const updated = { ...highScores, [activeCategoryId]: nextTotalScore };
          setHighScores(updated);
          setIsNewHighScore(true);
          try {
            localStorage.setItem(HIGH_SCORE_KEY, JSON.stringify(updated));
          } catch {
            // Ignore storage errors
          }
        }
        setGameState('GAME_OVER');
      } else {
        setRoundIndex((i) => i + 1);
      }
    },
    [results, totalScore, roundIndex, matchPrompts.length, highScores, activeCategoryId]
  );

  // Global keyboard shortcuts (1-3 on Title Screen, Esc for Pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (gameState === 'TITLE_MENU') {
        if (e.key === '1') {
          e.preventDefault();
          startMatch('cricket');
        } else if (e.key === '2') {
          e.preventDefault();
          startMatch('football');
        } else if (e.key === '3') {
          e.preventDefault();
          startMatch('bollywood');
        }
      } else if (gameState === 'PLAYING' && e.key === 'Escape') {
        e.preventDefault();
        soundEngine.playClick();
        setGameState('PAUSED');
      } else if (gameState === 'PAUSED' && e.key === 'Escape') {
        e.preventDefault();
        soundEngine.playClick();
        setGameState('PLAYING');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, startMatch]);

  if (gameState === 'TITLE_MENU') {
    return (
      <TitleScreen
        roundCount={roundCount}
        onChangeRoundCount={(count) => {
          soundEngine.playClick();
          setRoundCount(count);
        }}
        onSelectCategory={startMatch}
        highScores={highScores}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />
    );
  }

  if (gameState === 'GAME_OVER') {
    return (
      <GameOverModal
        category={activeCategory}
        results={results}
        totalScore={totalScore}
        isNewHighScore={isNewHighScore}
        highScore={highScores[activeCategoryId] || totalScore}
        onPlayAgain={() => startMatch(activeCategoryId)}
        onChangeCategory={() => {
          soundEngine.playClick();
          setGameState('TITLE_MENU');
        }}
      />
    );
  }

  const currentPrompt = matchPrompts[roundIndex];

  if (!currentPrompt) {
    return null;
  }

  return (
    <>
      <GameBoard
        category={activeCategory}
        prompt={currentPrompt}
        roundIndex={roundIndex}
        totalRounds={matchPrompts.length}
        totalScore={totalScore}
        isPaused={gameState === 'PAUSED'}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onOpenPause={() => {
          soundEngine.playClick();
          setGameState('PAUSED');
        }}
        onBack={() => {
          soundEngine.playClick();
          setGameState('TITLE_MENU');
        }}
        onRoundFinished={handleRoundFinished}
      />

      {gameState === 'PAUSED' && (
        <PauseModal
          categoryName={activeCategory.name}
          roundNumber={roundIndex + 1}
          totalRounds={matchPrompts.length}
          onResume={() => {
            soundEngine.playClick();
            setGameState('PLAYING');
          }}
          onRestart={() => startMatch(activeCategoryId)}
          onMainMenu={() => {
            soundEngine.playClick();
            setGameState('TITLE_MENU');
          }}
        />
      )}
    </>
  );
}
