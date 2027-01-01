import { useState } from 'react';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
];

const SOCIAL_LINKS = [
  { name: 'GitHub', href: 'https://github.com/Bibekjoshi50', glyph: 'GH', external: true },
  { name: 'LinkedIn', href: '#linkedin', glyph: 'in' },
  { name: 'Twitter', href: '#twitter', glyph: 'X' },
  { name: 'Email', href: 'mailto:contact@bibekjoshi50.com.np', glyph: '@' },
  { name: 'Instagram', href: '#instagram', glyph: 'IG' }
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
              <svg width="42" height="42" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs><linearGradient id="ihcHex" x1="0" y1="0" x2="48" y2="48"><stop offset="0%" stopColor="#22d3ee" /><stop offset="100%" stopColor="#6366f1" /></linearGradient></defs>
                <polygon points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5" fill="#111a29" stroke="url(#ihcHex)" strokeWidth="2.5" />
                <text x="24" y="28" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700" fontFamily="system-ui, sans-serif">IHC</text>
              </svg>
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
            <span className="availability"><span aria-hidden="true" />Available for Freelance &amp; Full-time</span>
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
            <a href="#privacy">Privacy Policy</a><span aria-hidden="true">•</span>
            <a href="#terms">Terms of Service</a><span aria-hidden="true">•</span>
            <button type="button" onClick={scrollToTop}>Back to Top ↑</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
