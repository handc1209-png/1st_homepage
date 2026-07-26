import type { PredictionDirection } from '../../types/game';
import { IconArrowDownRight, IconArrowUpRight } from '../ui/icons';
import './PredictionOverlay.css';

interface PredictionOverlayProps {
  onPredict: (direction: PredictionDirection) => void;
  widthPercent: number;
}

export function PredictionOverlay({ onPredict, widthPercent }: PredictionOverlayProps) {
  return (
    <div className="prediction-overlay" style={{ width: `${widthPercent}%` }}>
      <button
        type="button"
        className="prediction-overlay__zone prediction-overlay__zone--up"
        onClick={() => onPredict('up')}
        aria-label="다음 주 상승 예측 - 매수"
      >
        <IconArrowUpRight className="prediction-overlay__icon" />
        <span className="prediction-overlay__label">매수</span>
      </button>
      <button
        type="button"
        className="prediction-overlay__zone prediction-overlay__zone--down"
        onClick={() => onPredict('down')}
        aria-label="다음 주 하락 예측 - 매도"
      >
        <IconArrowDownRight className="prediction-overlay__icon" />
        <span className="prediction-overlay__label">매도</span>
      </button>
      <span className="prediction-overlay__caption">일주일 뒤 주가 맞추기</span>
    </div>
  );
}
