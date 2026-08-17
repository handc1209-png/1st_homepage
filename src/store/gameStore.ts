import { create } from 'zustand';
import type { GamePhase, GameState, PredictionDirection, RoundData, RoundResult } from '../types/game';
import { buildGameRounds } from '../data/dummyStocks';
import { generateSeed } from '../lib/rng';

export const TOTAL_ROUNDS = 10;

interface ChallengeOpponent {
  score: number;
  total: number;
}

interface GameStore extends GameState {
  /** seed를 넘기면 그 시드로 동일한 문제를 재현하고, 없으면 새 시드로 랜덤 게임을 시작한다.
   * opponent는 도전 링크로 시작할 때 상대방 점수를 결과 화면에 표시하기 위해 저장한다. */
  startGame: (seed?: string, opponent?: ChallengeOpponent) => void;
  submitPrediction: (direction: PredictionDirection) => void;
  nextRound: () => void;
  resetGame: () => void;
}

function computeResult(round: RoundData, roundIndex: number, prediction: PredictionDirection): RoundResult {
  const lastHistoryClose = round.historyCandles[round.historyCandles.length - 1].close;
  const lastFutureClose = round.futureCandles[round.futureCandles.length - 1].close;
  const changePercent = ((lastFutureClose - lastHistoryClose) / lastHistoryClose) * 100;
  const actualDirection: PredictionDirection = lastFutureClose >= lastHistoryClose ? 'up' : 'down';

  return {
    roundIndex,
    stockName: round.stock.name,
    hiddenDateLabel: round.hiddenDateLabel,
    prediction,
    actualDirection,
    isCorrect: prediction === actualDirection,
    changePercent,
  };
}

export const useGameStore = create<GameStore>((set, get) => ({
  phase: 'idle' as GamePhase,
  currentRoundIndex: 0,
  rounds: [],
  results: [],
  seed: '',
  opponentScore: null,
  opponentTotal: null,

  startGame: (seed, opponent) => {
    const gameSeed = seed ?? generateSeed();
    set({
      phase: 'playing',
      currentRoundIndex: 0,
      rounds: buildGameRounds(TOTAL_ROUNDS, gameSeed),
      results: [],
      seed: gameSeed,
      opponentScore: opponent?.score ?? null,
      opponentTotal: opponent?.total ?? null,
    });
  },

  submitPrediction: (direction) => {
    const { rounds, currentRoundIndex, results, phase } = get();
    if (phase !== 'playing') return;
    const round = rounds[currentRoundIndex];
    if (!round) return;
    const result = computeResult(round, currentRoundIndex, direction);
    set({ phase: 'revealing', results: [...results, result] });
  },

  nextRound: () => {
    const { currentRoundIndex, rounds } = get();
    const next = currentRoundIndex + 1;
    if (next >= rounds.length) {
      set({ phase: 'finished' });
    } else {
      set({ phase: 'playing', currentRoundIndex: next });
    }
  },

  resetGame: () => {
    set({
      phase: 'idle',
      currentRoundIndex: 0,
      rounds: [],
      results: [],
      seed: '',
      opponentScore: null,
      opponentTotal: null,
    });
  },
}));
