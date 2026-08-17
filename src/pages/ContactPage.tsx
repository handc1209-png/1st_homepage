import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';
import './LegalPage.css';

export function ContactPage() {
  usePageMeta(
    '문의하기 - 주식 맞추기 게임',
    '주식 맞추기 게임 관련 문의, 버그 제보, 광고·제휴 문의는 아래 연락처로 연락해 주세요.',
  );

  return (
    <div className="legal-page">
      <h1>문의하기</h1>

      <section>
        <h2>연락 방법</h2>
        <p>
          서비스 이용 중 궁금한 점, 버그 제보, 콘텐츠 관련 문의, 광고·제휴 문의 등은 아래 연락처로 편하게 보내주세요.
        </p>
        <p>
          <a href="https://8comma3.com/" target="_blank" rel="noreferrer">
            https://8comma3.com/
          </a>
        </p>
      </section>

      <section>
        <h2>답변 안내</h2>
        <p>
          문의 내용을 확인 후 순차적으로 답변드리고 있습니다. 버그 제보 시에는 어떤 화면에서 어떤 문제가 발생했는지
          함께 적어주시면 빠르게 확인하는 데 도움이 됩니다.
        </p>
      </section>

      <p className="legal-page__back">
        <Link to="/">← 게임으로 돌아가기</Link>
      </p>
    </div>
  );
}
