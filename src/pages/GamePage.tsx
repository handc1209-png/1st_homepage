import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { TOTAL_ROUNDS, useGameStore } from '../store/gameStore';
import { RoundHeader } from '../components/game/RoundHeader';
import { CandleChart, FUTURE_WIDTH_PERCENT } from '../components/game/CandleChart';
import { NewsPanel } from '../components/game/NewsPanel';
import { RevealFeedback } from '../components/game/RevealFeedback';
import './GamePage.css';

export function GamePage() {
  const phase = useGameStore((s) => s.phase);
  const rounds = useGameStore((s) => s.rounds);
  const currentRoundIndex = useGameStore((s) => s.currentRoundIndex);
  const results = useGameStore((s) => s.results);
  const submitPrediction = useGameStore((s) => s.submitPrediction);
  const nextRound = useGameStore((s) => s.nextRound);
  const navigate = useNavigate();

  useEffect(() => {
    if (phase === 'idle') navigate('/', { replace: true });
    if (phase === 'finished') navigate('/result', { replace: true });
  }, [phase, navigate]);

  if (phase !== 'playing' && phase !== 'revealing') return null;

  const round = rounds[currentRoundIndex];
  if (!round) return null;

  const latestResult = results[results.length - 1];
  const correctCount = results.filter((r) => r.isCorrect).length;
  const isRevealing = phase === 'revealing' && latestResult?.roundIndex === currentRoundIndex;

  return (
    <div className="game-page">
      <RoundHeader
        roundIndex={currentRoundIndex}
        totalRounds={TOTAL_ROUNDS}
        stock={round.stock}
        correctCount={correctCount}
      />
      <div
        className="game-page__chart-area"
        style={{ '--future-pane-width': `${FUTURE_WIDTH_PERCENT}%` } as CSSProperties}
      >
        <CandleChart round={round} revealed={isRevealing} onPredict={submitPrediction} />
        {isRevealing && latestResult && (
          <RevealFeedback
            result={latestResult}
            isLastRound={currentRoundIndex === TOTAL_ROUNDS - 1}
            onNext={nextRound}
          />
        )}
      </div>
      {!isRevealing && <NewsPanel news={round.news} />}
    </div>
  );
}
