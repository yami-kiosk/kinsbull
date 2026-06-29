import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CONTRACT_ADDRESS, LINKS } from '../config/site';
import { socialLinks } from '../data/nav.jsx';
import Header from '../components/Header';
import Footer from '../components/Footer';
import heroLogo from '../backgroundscreen.png';

export default function HomePage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="landing landing--home">
      <Header />

      <main className="home-main">
        <section className="landing-hero landing-hero--center">
          <img src={heroLogo} alt="KINSBULL" className="hero-logo animate-in" draggable={false} />
          <p className="hero-sub animate-in animate-in--d1">AFK idle game on Solana — generational wealth while you sleep.</p>

          <div className="hero-cta animate-in animate-in--d2">
            <Link to="/play" className="btn btn-primary">
              🎮 Play Now
            </Link>
            <a
              href={LINKS.pumpFun}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Buy $KINB
            </a>
          </div>

          <div className="ca-box animate-in animate-in--d3">
            <span className="ca-label">CA</span>
            <span className="ca-address">{CONTRACT_ADDRESS}</span>
            <button
              type="button"
              className={`copy-btn${copied ? ' copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? 'COPIED!' : 'COPY'}
            </button>
          </div>

          <div className="home-social animate-in animate-in--d4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                title={link.label}
              >
                <img src={link.image} alt={link.label} className="social-btn__icon" />
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
