import { Routes, Route, useLocation } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import TokenomicsPage from '../pages/TokenomicsPage';
import FaqPage from '../pages/FaqPage';
import GamePage from '../pages/GamePage';

export default function AnimatedRoutes() {
  const location = useLocation();

  return (
    <div className="page-transition">
      <div key={location.pathname} className="page-transition__inner">
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/play" element={<GamePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/token" element={<TokenomicsPage />} />
          <Route path="/tokenomics" element={<TokenomicsPage />} />
          <Route path="/faq" element={<FaqPage />} />
        </Routes>
      </div>
    </div>
  );
}
