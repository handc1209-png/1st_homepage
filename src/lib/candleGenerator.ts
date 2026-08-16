import type { Candle } from '../types/game';
import type { Rng } from './rng';

function addBusinessDays(date: Date, days: number): Date {
  const result = new Date(date);
  let added = 0;
  while (added < days) {
    result.setDate(result.getDate() + 1);
    const day = result.getDay();
    if (day !== 0 && day !== 6) added += 1;
  }
  return result;
}

function randomInRange(rng: Rng, min: number, max: number): number {
  return min + rng() * (max - min);
}

/** startDate 다음 영업일부터 count개의 일봉을 랜덤워크로 생성 */
export function generateCandleSeries(
  startDate: Date,
  startPrice: number,
  count: number,
  volatility: number,
  rng: Rng,
): Candle[] {
  const candles: Candle[] = [];
  let prevClose = startPrice;
  let cursor = new Date(startDate);

  for (let i = 0; i < count; i++) {
    cursor = addBusinessDays(cursor, 1);
    const open = prevClose * (1 + randomInRange(rng, -0.004, 0.004));
    const change = randomInRange(rng, -volatility, volatility);
    const close = Math.max(open * (1 + change), 1);
    const high = Math.max(open, close) * (1 + randomInRange(rng, 0, volatility / 2));
    const low = Math.min(open, close) * (1 - randomInRange(rng, 0, volatility / 2));

    candles.push({
      date: cursor.toISOString().slice(0, 10),
      open: Math.round(open),
      high: Math.round(high),
      low: Math.round(low),
      close: Math.round(close),
    });
    prevClose = close;
  }

  return candles;
}

/** 최근 1~8년 사이의 임의 시점을 반환 (플레이어에게는 노출되지 않는 숨겨진 라운드 시작일) */
export function randomPastDate(rng: Rng, yearsBack = 8): Date {
  const now = new Date();
  const past = new Date(now);
  past.setFullYear(now.getFullYear() - (1 + Math.floor(rng() * yearsBack)));
  past.setMonth(Math.floor(rng() * 12));
  past.setDate(1 + Math.floor(rng() * 25));
  return past;
}

export function formatDateLabel(dateStr: string): string {
  const [year, month] = dateStr.split('-');
  return `${year}년 ${Number(month)}월`;
}
