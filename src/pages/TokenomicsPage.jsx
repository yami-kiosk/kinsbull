import { useState } from 'react';
import { Link } from 'react-router-dom';
import { tokenAllocations } from '../data/content';
import Header from '../components/Header';
import Footer from '../components/Footer';

function shortenWallet(address) {
  return `${address.slice(0, 6)}...${address.slice(-5)}`;
}

export default function TokenomicsPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyWallet = async (wallet) => {
    await navigator.clipboard.writeText(wallet);
    setCopied(wallet);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="landing landing--page">
      <Header />

      <main className="page-main">
        <div className="page-container">
          <Link to="/" className="page-back">
            ← Back to Home
          </Link>
          <p className="section-label">// TOKENOMICS</p>
          <h1 className="page-title">$KINB — The Bull Fuel</h1>
          <p className="page-lead">
            Fair launch on Pump.fun. Zero tax. Transparent allocation. Pure bull run energy.
          </p>

          <h2 className="utility-heading">Allocation</h2>
          <div className="allocation-list stagger-children">
            {tokenAllocations.map((item) => (
              <div key={item.label} className="allocation-item">
                <div className="allocation-percent">{item.percent}</div>
                <div className="allocation-body">
                  <strong>{item.label}</strong>
                  <p>{item.description}</p>
                  {item.wallet && (
                    <div className="allocation-wallet">
                      <span className="allocation-wallet__addr">{shortenWallet(item.wallet)}</span>
                      <button
                        type="button"
                        className={`copy-btn${copied === item.wallet ? ' copied' : ''}`}
                        onClick={() => handleCopyWallet(item.wallet)}
                      >
                        {copied === item.wallet ? 'COPIED!' : 'COPY'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
