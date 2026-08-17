import { Link } from 'react-router-dom';
import './Header.css';

export function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__brand">
        주식 맞추기 게임
      </Link>
      <nav className="site-header__nav">
        <Link to="/about">소개</Link>
        <Link to="/contact">문의하기</Link>
      </nav>
    </header>
  );
}
