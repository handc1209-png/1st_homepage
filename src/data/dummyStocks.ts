import type { NewsItem, RoundData, StockMeta } from '../types/game';
import { generateCandleSeries, randomPastDate, formatDateLabel } from '../lib/candleGenerator';
import { pickRandomNewsTemplates } from './dummyNews';

export const STOCK_POOL: (StockMeta & { basePrice: number; volatility: number })[] = [
  { id: 'samsung', code: '005930', name: '삼성전자', sector: '반도체·전자', basePrice: 60000, volatility: 0.015 },
  { id: 'skhynix', code: '000660', name: 'SK하이닉스', sector: '반도체', basePrice: 120000, volatility: 0.025 },
  { id: 'kakao', code: '035720', name: '카카오', sector: '플랫폼', basePrice: 55000, volatility: 0.03 },
  { id: 'naver', code: '035420', name: 'NAVER', sector: '플랫폼', basePrice: 200000, volatility: 0.02 },
  { id: 'lgensol', code: '373220', name: 'LG에너지솔루션', sector: '2차전지', basePrice: 400000, volatility: 0.03 },
  { id: 'hyundai', code: '005380', name: '현대차', sector: '자동차', basePrice: 180000, volatility: 0.02 },
  { id: 'celltrion', code: '068270', name: '셀트리온', sector: '바이오', basePrice: 170000, volatility: 0.025 },
  { id: 'posco', code: '005490', name: 'POSCO홀딩스', sector: '철강', basePrice: 400000, volatility: 0.025 },
];

const HISTORY_DAYS = 40; // 두 달치 일봉(영업일 기준)
const FUTURE_DAYS = 5; // 다음 한 주

function buildNews(stockName: string, historyLastDate: string): NewsItem[] {
  const templates = pickRandomNewsTemplates(3 + Math.floor(Math.random() * 2));
  return templates.map((template, index) => ({
    id: `${historyLastDate}-${index}`,
    headline: template.headline.replace('{name}', stockName),
    body: template.body.replace('{name}', stockName),
    daysAgo: 1 + Math.floor(Math.random() * 12),
  }));
}

export function buildRoundData(stock: (typeof STOCK_POOL)[number]): RoundData {
  const startDate = randomPastDate();
  const historyCandles = generateCandleSeries(startDate, stock.basePrice, HISTORY_DAYS, stock.volatility);
  const lastHistoryClose = historyCandles[historyCandles.length - 1].close;
  const lastHistoryDate = new Date(historyCandles[historyCandles.length - 1].date);
  const futureCandles = generateCandleSeries(lastHistoryDate, lastHistoryClose, FUTURE_DAYS, stock.volatility);

  return {
    stock,
    hiddenDateLabel: formatDateLabel(historyCandles[historyCandles.length - 1].date),
    historyCandles,
    futureCandles,
    news: buildNews(stock.name, historyCandles[historyCandles.length - 1].date),
  };
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

/** 10라운드용 종목 시퀀스를 만든다. 풀보다 라운드가 많으면 순환하며 재사용 */
export function buildGameRounds(count: number): RoundData[] {
  const rounds: RoundData[] = [];
  let pool = shuffle(STOCK_POOL);
  let cursor = 0;

  for (let i = 0; i < count; i++) {
    if (cursor >= pool.length) {
      pool = shuffle(STOCK_POOL);
      cursor = 0;
    }
    rounds.push(buildRoundData(pool[cursor]));
    cursor += 1;
  }

  return rounds;
}
