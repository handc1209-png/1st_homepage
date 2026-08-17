import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';
import './LegalPage.css';

export function TermsPage() {
  usePageMeta('이용약관 - 주식 맞추기 게임', '주식 맞추기 게임 이용 시 적용되는 약관 및 면책 조항 안내입니다.');

  return (
    <div className="legal-page">
      <h1>이용약관</h1>
      <p className="legal-page__updated">최종 수정일: 2026년 8월 17일</p>

      <section>
        <h2>1. 서비스의 목적</h2>
        <p>
          본 서비스(주식 맞추기 게임)는 오락 목적의 시뮬레이션 게임으로, 실제 금융 거래나 투자와는 무관합니다.
          서비스 내 모든 가격·차트 데이터는 임의로 생성된 더미 데이터입니다.
        </p>
      </section>

      <section>
        <h2>2. 면책 조항</h2>
        <p>
          본 서비스에서 제공하는 어떠한 정보도 투자 조언, 권유 또는 추천에 해당하지 않으며, 이용자가 서비스 이용 결과를
          실제 투자 판단에 활용하여 발생하는 손실에 대해 운영자는 어떠한 책임도 지지 않습니다.
        </p>
      </section>

      <section>
        <h2>3. 지적재산권</h2>
        <p>서비스 내 디자인, 코드, 텍스트 등 콘텐츠에 대한 권리는 운영자에게 있으며, 사전 동의 없이 무단으로 복제·배포할 수 없습니다.</p>
      </section>

      <section>
        <h2>4. 약관의 변경</h2>
        <p>본 약관은 서비스 운영상 필요에 따라 변경될 수 있으며, 변경 시 본 페이지를 통해 고지합니다.</p>
      </section>

      <section>
        <h2>5. 준거법</h2>
        <p>본 약관은 대한민국 법령에 따라 해석됩니다.</p>
      </section>

      <p className="legal-page__back">
        <Link to="/">← 게임으로 돌아가기</Link>
      </p>
    </div>
  );
}
