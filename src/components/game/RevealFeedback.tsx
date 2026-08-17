import { useMemo, useState } from 'react';
import type { RoundResult } from '../../types/game';
import { Button } from '../ui/Button';
import { IconCheck, IconX } from '../ui/icons';
import './RevealFeedback.css';

const CORRECT_REACTIONS = ['🎉', '🥳', '💰', '🚀', '😎'];
const WRONG_REACTIONS = ['😭', '💸', '😩', '📉', '🙈'];

interface RevealFeedbackProps {
  result: RoundResult;
  isLastRound: boolean;
  onNext: () => void;
}

export function RevealFeedback({ result, isLastRound, onNext }: RevealFeedbackProps) {
  const [isPeeking, setIsPeeking] = useState(false);
  const reaction = useMemo(() => {
    const pool = result.isCorrect ? CORRECT_REACTIONS : WRONG_REACTIONS;
    return pool[Math.floor(Math.random() * pool.length)];
  }, [result]);

  if (isPeeking) {
    return (
      <Button variant="ghost" className="reveal-feedback__reopen" onClick={() => setIsPeeking(false)}>
        결과 다시 보기
      </Button>
    );
  }

  return (
    <div className="reveal-feedback-backdrop">
      <div className={`reveal-feedback ${result.isCorrect ? 'reveal-feedback--correct' : 'reveal-feedback--wrong'}`}>
        <div className="reveal-feedback__emoji">{reaction}</div>
        <div className="reveal-feedback__status">
          {result.isCorrect ? <IconCheck /> : <IconX />}
          <span>{result.isCorrect ? '정답입니다!' : '틀렸습니다'}</span>
        </div>
        <p className="reveal-feedback__detail">
          {result.stockName}는 다음 한 주간{' '}
          <strong>{result.actualDirection === 'up' ? '상승' : '하락'}</strong>했습니다 (
          {result.changePercent >= 0 ? '+' : ''}
          {result.changePercent.toFixed(1)}%). 시점: {result.hiddenDateLabel}
        </p>
        <div className="reveal-feedback__actions">
          <Button variant="ghost" onClick={() => setIsPeeking(true)}>
            차트 다시 보기
          </Button>
          <Button variant="primary" onClick={onNext}>
            {isLastRound ? '결과 보기' : '다음 라운드'}
          </Button>
        </div>
      </div>
    </div>
  );
}
