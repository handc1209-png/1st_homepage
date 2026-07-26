import { create } from 'zustand';
import type { GamePhase, GameState, PredictionDirection, RoundData, RoundResult } from '../types/game';
import { buildGameRounds } from '../data/dummyStocks';

export const TOTAL_ROUNDS = 10;

interface GameStore extends GameState {
  startGame: () => void;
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

  startGame: () => {
    set({
      phase: 'playing',
      currentRoundIndex: 0,
      rounds: buildGameRounds(TOTAL_ROUNDS),
      results: [],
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
    set({ phase: 'idle', currentRoundIndex: 0, rounds: [], results: [] });
  },
}));
