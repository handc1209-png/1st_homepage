export interface Candle {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface StockMeta {
  id: string;
  code: string;
  name: string;
  sector: string;
}

export interface NewsItem {
  id: string;
  headline: string;
  body: string;
  /** historyCandles 마지막 날 기준 며칠 전 뉴스인지 */
  daysAgo: number;
}

export type PredictionDirection = 'up' | 'down';

export interface RoundData {
  stock: StockMeta;
  /** 실제 시점은 플레이 중 노출하지 않고, 결과 공개 시에만 보여줌 */
  hiddenDateLabel: string;
  /** 플레이어에게 보이는 두 달치 일봉 */
  historyCandles: Candle[];
  /** 다음 한 주(정답) 일봉 — 예측 전에는 숨김 */
  futureCandles: Candle[];
  news: NewsItem[];
}

export interface RoundResult {
  roundIndex: number;
  stockName: string;
  hiddenDateLabel: string;
  prediction: PredictionDirection;
  actualDirection: PredictionDirection;
  isCorrect: boolean;
  changePercent: number;
}

export type GamePhase = 'idle' | 'playing' | 'revealing' | 'finished';

export interface GameState {
  phase: GamePhase;
  currentRoundIndex: number;
  rounds: RoundData[];
  results: RoundResult[];
  /** 이번 판을 만든 시드. 같은 시드로 시작하면 동일한 문제를 재현할 수 있다 */
  seed: string;
  /** 도전 링크로 시작한 경우, 도전장을 보낸 상대방의 점수 */
  opponentScore: number | null;
  opponentTotal: number | null;
}

export interface GameSummary {
  correctCount: number;
  totalCount: number;
  successRate: number;
}
