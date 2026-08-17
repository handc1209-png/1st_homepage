import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/usePageMeta';
import './LegalPage.css';

export function PrivacyPage() {
  usePageMeta(
    '개인정보처리방침 - 주식 맞추기 게임',
    '주식 맞추기 게임의 개인정보 수집·이용, 쿠키 및 광고 서비스 이용에 대한 안내입니다.',
  );

  return (
    <div className="legal-page">
      <h1>개인정보처리방침</h1>
      <p className="legal-page__updated">최종 수정일: 2026년 8월 17일</p>

      <section>
        <h2>1. 수집하는 정보</h2>
        <p>
          본 서비스는 회원가입 없이 이용할 수 있으며, 게임 진행에 필요한 정보(라운드 진행 상황, 예측 결과)는 이용자의
          브라우저 내에서만 처리되고 별도의 서버로 전송되지 않습니다.
        </p>
      </section>

      <section>
        <h2>2. 쿠키 및 광고</h2>
        <p>
          본 사이트는 Google AdSense를 비롯한 제3자 광고 서비스를 이용할 수 있으며, 이러한 서비스는 이용자의 관심사에
          기반한 광고를 제공하기 위해 쿠키를 사용할 수 있습니다. Google을 포함한 제3자 공급업체는 쿠키를 사용하여
          이용자의 과거 방문 기록을 기반으로 광고를 게재합니다. 이용자는{' '}
          <a href="https://adssettings.google.com" target="_blank" rel="noreferrer">
            Google 광고 설정
          </a>
          에서 맞춤 광고를 비활성화할 수 있습니다.
        </p>
      </section>

      <section>
        <h2>3. 정보의 제3자 제공</h2>
        <p>본 서비스는 법령에 특별한 규정이 있는 경우를 제외하고 이용자의 정보를 제3자에게 제공하지 않습니다.</p>
      </section>

      <section>
        <h2>4. 이용자의 권리</h2>
        <p>이용자는 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있으며, 이 경우 서비스 이용에 일부 제한이 있을 수 있습니다.</p>
      </section>

      <section>
        <h2>5. 방침의 변경</h2>
        <p>본 개인정보처리방침은 법령 및 서비스 변경사항을 반영하기 위해 수정될 수 있으며, 변경 시 본 페이지를 통해 고지합니다.</p>
      </section>

      <section>
        <h2>6. 문의</h2>
        <p>
          개인정보 관련 문의사항은{' '}
          <a href="https://8comma3.com/" target="_blank" rel="noreferrer">
            https://8comma3.com/
          </a>
          으로 연락해 주시기 바랍니다.
        </p>
      </section>

      <p className="legal-page__back">
        <Link to="/">← 게임으로 돌아가기</Link>
      </p>
    </div>
  );
}
