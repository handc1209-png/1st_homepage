import { useMemo } from 'react';
import type { PredictionDirection, RoundData } from '../../types/game';
import { PredictionOverlay } from './PredictionOverlay';
import './CandleChart.css';

interface CandleChartProps {
  round: RoundData;
  revealed: boolean;
  onPredict: (direction: PredictionDirection) => void;
}

const VIEW_W = 800;
const VIEW_H = 320;
const HISTORY_W = 600;
const FUTURE_W = VIEW_W - HISTORY_W;
const PADDING_Y = 20;

/** 예측 영역(FUTURE_W)이 차트 너비에서 차지하는 비율. 결과 팝업이 이 영역을 가리지 않도록 GamePage에서 사용 */
export const FUTURE_WIDTH_PERCENT = (FUTURE_W / VIEW_W) * 100;

export function CandleChart({ round, revealed, onPredict }: CandleChartProps) {
  const { historyCandles, futureCandles } = round;

  const { currentPrice, changePercent } = useMemo(() => {
    const firstOpen = historyCandles[0].open;
    const lastClose = historyCandles[historyCandles.length - 1].close;
    return {
      currentPrice: lastClose,
      changePercent: ((lastClose - firstOpen) / firstOpen) * 100,
    };
  }, [historyCandles]);
  const isPositive = changePercent >= 0;

  const futureChangePercent = useMemo(() => {
    const lastHistoryClose = historyCandles[historyCandles.length - 1].close;
    const lastFutureClose = futureCandles[futureCandles.length - 1].close;
    return ((lastFutureClose - lastHistoryClose) / lastHistoryClose) * 100;
  }, [historyCandles, futureCandles]);
  const isFuturePositive = futureChangePercent >= 0;

  const { minPrice, maxPrice } = useMemo(() => {
    const all = [...historyCandles, ...futureCandles];
    const lows = all.map((c) => c.low);
    const highs = all.map((c) => c.high);
    return { minPrice: Math.min(...lows), maxPrice: Math.max(...highs) };
  }, [historyCandles, futureCandles]);

  const priceToY = (price: number) => {
    const usableH = VIEW_H - PADDING_Y * 2;
    const ratio = (price - minPrice) / (maxPrice - minPrice || 1);
    return VIEW_H - PADDING_Y - ratio * usableH;
  };

  const historySlot = HISTORY_W / historyCandles.length;
  const futureCandlesWidth = futureCandles.length * historySlot;
  const badgeLeft = HISTORY_W + futureCandlesWidth;
  const badgeWidth = FUTURE_W - futureCandlesWidth;

  return (
    <div className="candle-chart">
      <div className="candle-chart__stats">
        <span className="candle-chart__price">{currentPrice.toLocaleString()}원</span>
        <span
          className={`candle-chart__change ${isPositive ? 'candle-chart__change--up' : 'candle-chart__change--down'}`}
        >
          {isPositive ? '▲' : '▼'} {isPositive ? '+' : ''}
          {changePercent.toFixed(1)}%
        </span>
      </div>
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="candle-chart__svg" preserveAspectRatio="none">
        {historyCandles.map((c, i) => {
          const x = i * historySlot + historySlot / 2;
          const isUp = c.close >= c.open;
          const color = isUp ? 'var(--color-up)' : 'var(--color-down)';
          const bodyTop = priceToY(Math.max(c.open, c.close));
          const bodyBottom = priceToY(Math.min(c.open, c.close));
          return (
            <g key={c.date}>
              <line x1={x} x2={x} y1={priceToY(c.high)} y2={priceToY(c.low)} stroke={color} strokeWidth={1} />
              <rect
                x={x - historySlot * 0.3}
                y={bodyTop}
                width={historySlot * 0.6}
                height={Math.max(bodyBottom - bodyTop, 1)}
                fill={color}
              />
            </g>
          );
        })}

        <line
          x1={HISTORY_W}
          x2={HISTORY_W}
          y1={0}
          y2={VIEW_H}
          stroke="var(--color-border)"
          strokeWidth={1}
          strokeDasharray="4 4"
        />

        {revealed &&
          futureCandles.map((c, i) => {
            const x = HISTORY_W + i * historySlot + historySlot / 2;
            const isUp = c.close >= c.open;
            const color = isUp ? 'var(--color-up)' : 'var(--color-down)';
            const bodyTop = priceToY(Math.max(c.open, c.close));
            const bodyBottom = priceToY(Math.min(c.open, c.close));
            return (
              <g key={c.date}>
                <line x1={x} x2={x} y1={priceToY(c.high)} y2={priceToY(c.low)} stroke={color} strokeWidth={1} />
                <rect
                  x={x - historySlot * 0.3}
                  y={bodyTop}
                  width={historySlot * 0.6}
                  height={Math.max(bodyBottom - bodyTop, 1)}
                  fill={color}
                />
              </g>
            );
          })}
      </svg>

      {!revealed && <PredictionOverlay onPredict={onPredict} widthPercent={(FUTURE_W / VIEW_W) * 100} />}

      {revealed && (
        <div
          className="candle-chart__future-badge"
          style={{ left: `${(badgeLeft / VIEW_W) * 100}%`, width: `${(badgeWidth / VIEW_W) * 100}%` }}
        >
          <span
            className={`candle-chart__change-badge ${
              isFuturePositive ? 'candle-chart__change-badge--up' : 'candle-chart__change-badge--down'
            }`}
          >
            {isFuturePositive ? '▲' : '▼'} {isFuturePositive ? '+' : ''}
            {futureChangePercent.toFixed(1)}%
          </span>
        </div>
      )}
    </div>
  );
}
