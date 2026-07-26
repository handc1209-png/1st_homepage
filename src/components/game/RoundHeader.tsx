import type { StockMeta } from '../../types/game';
import './RoundHeader.css';

interface RoundHeaderProps {
  roundIndex: number;
  totalRounds: number;
  stock: StockMeta;
  correctCount: number;
}

export function RoundHeader({ roundIndex, totalRounds, stock, correctCount }: RoundHeaderProps) {
  return (
    <div className="round-header">
      <div className="round-header__stock">
        <span className="round-header__code">{stock.code}</span>
        <h2 className="round-header__name">{stock.name}</h2>
        <span className="round-header__sector">{stock.sector}</span>
      </div>
      <div className="round-header__progress">
        <span className="round-header__count">
          {roundIndex + 1} / {totalRounds}
        </span>
        <span className="round-header__score">맞춘 횟수 {correctCount}</span>
      </div>
    </div>
  );
}
