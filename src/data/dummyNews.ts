import type { Rng } from '../lib/rng';

export interface NewsTemplate {
  headline: string;
  body: string;
}

/** 종목명을 {name}으로 치환해서 사용하는 범용 뉴스 템플릿 */
export const NEWS_TEMPLATES: NewsTemplate[] = [
  {
    headline: '{name}, 분기 실적 시장 예상치 상회',
    body: '{name}이(가) 발표한 이번 분기 실적이 증권가 컨센서스를 웃돌며 투자자들의 관심이 쏠리고 있다.',
  },
  {
    headline: '{name}, 신규 설비 투자 계획 발표',
    body: '{name}이(가) 대규모 설비 투자 계획을 공개하며 중장기 성장 전략에 대한 기대감이 커지고 있다.',
  },
  {
    headline: '업황 둔화 우려에 {name} 관련 업종 전반 약세',
    body: '글로벌 수요 둔화 우려가 확산되며 {name}이 속한 업종 전반에 매도세가 나타나고 있다.',
  },
  {
    headline: '{name}, 해외 대형 계약 체결 소식',
    body: '{name}이(가) 해외 주요 고객사와 대형 공급 계약을 체결했다고 밝혔다.',
  },
  {
    headline: '외국인 투자자, {name} 주식 순매수 전환',
    body: '최근 순매도세를 이어가던 외국인 투자자들이 {name} 주식을 순매수로 전환했다.',
  },
  {
    headline: '{name} 경영진, 컨퍼런스콜서 신중한 전망 제시',
    body: '{name} 경영진이 컨퍼런스콜에서 다음 분기 전망에 대해 신중한 입장을 밝혔다.',
  },
  {
    headline: '금리 동향에 {name} 등 시장 전반 변동성 확대',
    body: '중앙은행의 금리 결정을 앞두고 {name}을 포함한 시장 전반의 변동성이 커지고 있다.',
  },
  {
    headline: '{name}, 노사 협상 타결 소식에 안도감',
    body: '{name}의 노사 협상이 타결되며 생산 차질 우려가 해소됐다는 평가가 나온다.',
  },
  {
    headline: '증권가, {name} 목표주가 잇달아 상향',
    body: '주요 증권사들이 {name}에 대한 목표주가를 잇달아 상향 조정했다.',
  },
  {
    headline: '증권가, {name} 목표주가 하향 조정',
    body: '일부 증권사가 업황 둔화를 반영해 {name}의 목표주가를 하향 조정했다.',
  },
  {
    headline: '{name}, 신제품 공개 후 시장 반응 엇갈려',
    body: '{name}이(가) 공개한 신제품에 대해 시장의 평가가 엇갈리고 있다.',
  },
  {
    headline: '원자재 가격 변동에 {name} 원가 부담 주목',
    body: '주요 원자재 가격 변동으로 {name}의 원가 부담이 시장의 주목을 받고 있다.',
  },
];

export function pickRandomNewsTemplates(count: number, rng: Rng): NewsTemplate[] {
  const shuffled = [...NEWS_TEMPLATES].sort(() => rng() - 0.5);
  return shuffled.slice(0, count);
}
