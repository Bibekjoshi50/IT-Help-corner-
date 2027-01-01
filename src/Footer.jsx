import { useState } from 'react';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Guides', href: '#guides' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Ask a Question', href: '#contact' }
];

const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/Bibekjoshi50', glyph: 'GH', external: true },
  { name: 'Email', href: 'mailto:contact@bibekjoshi50.com.np', glyph: '@' }
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('Please enter a valid email address.');
      return;
    }
    setStatus('Thanks for subscribing! Newsletter delivery is not connected yet.');
    setEmail('');
  };

  const scrollToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-glow-line" aria-hidden="true" />
      <div className="container site-footer-inner">
        <div className="footer-grid">
          <section className="footer-brand">
            <a className="footer-logo" href="#home" aria-label="IT Help Corner home">
              <img className="footer-brand-logo" src="/IT-Help-corner-/assets/it-help-corner-logo.svg" alt="" />
              <span>IT Help Corner</span>
            </a>
            <p className="footer-description">Your trusted corner for IT support, troubleshooting, and modern tech solutions.</p>
            <div className="footer-socials">
              {SOCIAL_LINKS.map((item) => (
                <a key={item.name} href={item.href} aria-label={item.name} title={item.name} target={item.external ? '_blank' : undefined} rel={item.external ? 'noreferrer' : undefined}>{item.glyph}</a>
              ))}
            </div>
          </section>

          <nav className="footer-column" aria-label="Quick links">
            <h3>Quick Links</h3>
            <ul>{QUICK_LINKS.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
          </nav>

          <section className="footer-column footer-contact">
            <h3>Contact &amp; Location</h3>
            <p>📍 Dhangadhi, Nepal</p>
            <p><a href="mailto:contact@bibekjoshi50.com.np">✉️ contact@bibekjoshi50.com.np</a></p>
            <p><a href="#contact">📞 Phone / Message</a></p>
            <span className="availability"><span aria-hidden="true" />Beginner-friendly IT guides &amp; support</span>
          </section>

          <section className="footer-column footer-newsletter">
            <h3>Newsletter</h3>
            <form className="newsletter-form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="footer-email">Enter your email</label>
              <input id="footer-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email" required />
              <button type="submit">Send</button>
            </form>
            {status && <p className="newsletter-status" role="status">{status}</p>}
            <div className="footer-web-links">
              <a href="https://github.com/Bibekjoshi50" target="_blank" rel="noreferrer">github.com/Bibekjoshi50</a>
              <a href="https://www.bibekjoshi50.com.np" target="_blank" rel="noreferrer">www.bibekjoshi50.com.np</a>
            </div>
          </section>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} IT Help Corner. All rights reserved. Crafted with React &amp; CSS.</p>
          <div className="footer-legal">
            <button type="button" onClick={scrollToTop}>Back to Top ↑</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
