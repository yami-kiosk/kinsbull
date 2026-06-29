import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/nav.jsx';

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className="landing-header">
      <Link to="/" className="logo">
        KINSBULL
      </Link>

      <nav className="nav-tabs">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`nav-tab${pathname === link.to ? ' nav-tab--active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Link to="/play" className="btn btn-primary btn-sm">
        Play Now
      </Link>
    </header>
  );
}
