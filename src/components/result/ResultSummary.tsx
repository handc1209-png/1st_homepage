import { useState } from 'react';
import type { RoundResult } from '../../types/game';
import { Card } from '../ui/Card';
import { IconCheck, IconChevronDown, IconX } from '../ui/icons';
import './ResultSummary.css';

interface Grade {
  emoji: string;
  title: string;
  message: string;
}

function getGrade(correctCount: number): Grade {
  if (correctCount >= 9) return { emoji: '🏆', title: '전설의 오라클', message: '워런 버핏도 놀랄 적중률이에요!' };
  if (correctCount >= 7) return { emoji: '😎', title: '고수 투자자', message: '흐름을 제법 잘 읽으시네요.' };
  if (correctCount >= 5) return { emoji: '🤔', title: '반반 투자자', message: '동전 던지기보단 낫습니다, 아마도.' };
  if (correctCount >= 3) return { emoji: '😅', title: '몰빵은 위험해', message: '분산 투자를 추천드립니다.' };
  return { emoji: '😭', title: '존버는 무슨...', message: '이번 생은 트레이더가 아닌가봐요.' };
}

function getCompareLabel(mine: number, theirs: number): string {
  if (mine > theirs) return '승리 🎉';
  if (mine < theirs) return '패배 😢';
  return '무승부';
}

interface ResultSummaryProps {
  results: RoundResult[];
  opponentScore?: number | null;
  opponentTotal?: number | null;
}

export function ResultSummary({ results, opponentScore, opponentTotal }: ResultSummaryProps) {
  const [isListOpen, setIsListOpen] = useState(false);
  const correctCount = results.filter((r) => r.isCorrect).length;
  const totalCount = results.length;
  const successRate = totalCount === 0 ? 0 : Math.round((correctCount / totalCount) * 100);
  const grade = getGrade(correctCount);

  const hasOpponent = opponentScore != null && opponentTotal != null;
  const opponentCompare = hasOpponent ? getCompareLabel(correctCount, opponentScore) : null;

  return (
    <div className="result-summary">
      <div className="result-summary__grade">
        <div className="result-summary__emoji">{grade.emoji}</div>
        <h2 className="result-summary__title">{grade.title}</h2>
        <p className="result-summary__message">{grade.message}</p>
      </div>

      <div className="result-summary__stats">
        <Card className="result-summary__stat">
          <span className="result-summary__stat-label">성공률</span>
          <span className="result-summary__stat-value">{successRate}%</span>
        </Card>
        <Card className="result-summary__stat">
          <span className="result-summary__stat-label">맞춘 횟수</span>
          <span className="result-summary__stat-value">
            {correctCount} / {totalCount}
          </span>
        </Card>
      </div>

      {hasOpponent && (
        <p className="result-summary__opponent">
          상대방 결과 {opponentScore} / {opponentTotal}
          {opponentCompare ? ` · ${opponentCompare}` : ''}
        </p>
      )}

      <button
        type="button"
        className="result-summary__list-toggle"
        onClick={() => setIsListOpen((prev) => !prev)}
        aria-expanded={isListOpen}
      >
        라운드별 결과 보기 ({totalCount}개)
        <IconChevronDown
          className={`result-summary__list-toggle-icon${isListOpen ? ' result-summary__list-toggle-icon--open' : ''}`}
        />
      </button>

      {isListOpen && (
        <div className="result-summary__list">
          {results.map((r) => (
            <div key={r.roundIndex} className="result-summary__row">
              <span className="result-summary__row-index">{r.roundIndex + 1}</span>
              <span className="result-summary__row-stock">{r.stockName}</span>
              <span className="result-summary__row-change">
                {r.changePercent >= 0 ? '+' : ''}
                {r.changePercent.toFixed(1)}%
              </span>
              {r.isCorrect ? (
                <IconCheck className="result-summary__row-icon result-summary__row-icon--correct" />
              ) : (
                <IconX className="result-summary__row-icon result-summary__row-icon--wrong" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function getResultShareText(results: RoundResult[]): string {
  const correctCount = results.filter((r) => r.isCorrect).length;
  const grade = getGrade(correctCount);
  return `주식 맞추기 게임 결과: ${correctCount}/${results.length} 적중 (${grade.title} ${grade.emoji})\n똑같은 문제로 너도 도전해볼래?`;
}
