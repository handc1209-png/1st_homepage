import { Link } from 'react-router-dom';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <nav className="footer__links">
        <Link to="/about">소개</Link>
        <Link to="/contact">문의하기</Link>
        <Link to="/privacy">개인정보처리방침</Link>
        <Link to="/terms">이용약관</Link>
      </nav>
      <p className="footer__notice">
        본 게임의 주가 데이터는 실제 시세가 아닌 임의로 생성된 더미 데이터이며, 투자 조언이 아닙니다.
      </p>
      <p className="footer__copyright">© {new Date().getFullYear()} 주식 맞추기 게임</p>
    </footer>
  );
}
