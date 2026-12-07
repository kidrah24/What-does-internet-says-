import { SearchCompletion } from '../data/searchPrompts';

function normalizeWord(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[n];
}

function wordsMatch(guessWord: string, target: string): number {
  if (guessWord === target) return 1.0;

  // Plural / simple suffix handling
  if (
    guessWord + 's' === target ||
    target + 's' === guessWord ||
    guessWord + 'es' === target ||
    target + 'es' === guessWord
  ) {
    return 0.96;
  }

  // Minor typo tolerance on longer words
  if (guessWord.length >= 5 && target.length >= 5) {
    const dist = levenshtein(guessWord, target);
    if (dist <= 1) return 0.9;
  }

  return 0;
}

export interface MatchOutcome {
  status: 'matched' | 'already_found' | 'miss' | 'empty';
  completion?: SearchCompletion;
}

export function matchPrediction(
  rawGuess: string,
  prefix: string,
  completions: SearchCompletion[],
  revealedRanks: Set<number>
): MatchOutcome {
  let cleaned = normalizeWord(rawGuess);
  if (!cleaned) return { status: 'empty' };

  const normPrefix = normalizeWord(prefix);
  if (cleaned.startsWith(normPrefix + ' ')) {
    cleaned = cleaned.slice(normPrefix.length).trim();
  } else if (cleaned === normPrefix) {
    return { status: 'empty' };
  }

  // Take single word if player accidentally added spaces
  const guessTokens = cleaned.split(' ').filter(Boolean);
  if (guessTokens.length === 0) return { status: 'empty' };
  const guessWord = guessTokens[guessTokens.length - 1];

  if (guessWord.length < 2) return { status: 'empty' };

  let bestMatch: { completion: SearchCompletion; score: number } | null = null;

  for (const comp of completions) {
    const candidates = [comp.text, ...(comp.aliases ?? [])];
    let maxScore = 0;

    for (const cand of candidates) {
      const s = wordsMatch(guessWord, cand.toLowerCase());
      if (s > maxScore) maxScore = s;
    }

    if (maxScore >= 0.88) {
      if (
        !bestMatch ||
        maxScore > bestMatch.score ||
        (maxScore === bestMatch.score &&
          !revealedRanks.has(comp.rank) &&
          revealedRanks.has(bestMatch.completion.rank))
      ) {
        bestMatch = { completion: comp, score: maxScore };
      }
    }
  }

  if (!bestMatch) {
    return { status: 'miss' };
  }

  if (revealedRanks.has(bestMatch.completion.rank)) {
    return { status: 'already_found', completion: bestMatch.completion };
  }

  return { status: 'matched', completion: bestMatch.completion };
}

/**
 * Initial letter counts shown at round start (matching ASKED):
 * Rank 1-3: 1 letter
 * Rank 4: 2 letters (if word >= 4 chars)
 * Rank 5: 3 letters (if word >= 6 chars, else 2)
 */
export function getInitialRevealCounts(completions: SearchCompletion[]): Record<number, number> {
  const counts: Record<number, number> = {};
  for (const c of completions) {
    const len = c.text.length;
    if (c.rank <= 3) {
      counts[c.rank] = 1;
    } else if (c.rank === 4) {
      counts[c.rank] = len >= 4 ? 2 : 1;
    } else {
      counts[c.rank] = len >= 6 ? 3 : len >= 4 ? 2 : 1;
    }
  }
  return counts;
}
