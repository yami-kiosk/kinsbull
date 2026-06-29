import { Link } from 'react-router-dom';
import { faqItems } from '../data/content';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function FaqPage() {
  return (
    <div className="landing landing--page">
      <Header />

      <main className="page-main">
        <div className="page-container">
          <Link to="/" className="page-back">
            ← Back to Home
          </Link>
          <p className="section-label">// FAQ</p>
          <h1 className="page-title">Got Questions? We Got Answers.</h1>
          <p className="page-lead">
            Everything you need to know about KINSBULL, $KINB, and the bull run ahead.
          </p>

          <div className="faq-list stagger-children">
            {faqItems.map((item) => (
              <details key={item.question} className="faq-item">
                <summary className="faq-question">{item.question}</summary>
                <p className="faq-answer">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
