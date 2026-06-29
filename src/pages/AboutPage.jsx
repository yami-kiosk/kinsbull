import { Link } from 'react-router-dom';
import { aboutCards } from '../data/content';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="landing landing--page">
      <Header />

      <main className="page-main">
        <div className="page-container">
          <Link to="/" className="page-back">
            ← Back to Home
          </Link>
          <p className="section-label">// ABOUT THE GAME</p>
          <h1 className="page-title">AFK Like a Boss. Bull Run While You Sleep.</h1>
          <p className="page-lead">
            KINSBULL is a Web3 idle game where you build your bull empire, stack $KINB passively,
            and compete on the leaderboard — all without lifting a finger. Connect wallet, deploy bulls,
            upgrade your farm, and watch your bags grow 24/7. No skill required. Pure degen energy.
          </p>

          <div className="feature-grid feature-grid--page stagger-children">
            {aboutCards.map((card) => (
              <div key={card.title} className="about-card">
                <div className="icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
