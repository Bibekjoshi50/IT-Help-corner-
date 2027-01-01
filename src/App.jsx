import { useEffect, useMemo, useState } from 'react';

const guides = [
  { id: 1, title: 'Fix Slow Wi-Fi on Windows 11', category: 'windows', readTime: '4 min read', summary: 'Quickly diagnose background downloads, update network drivers, and flush your DNS cache.', steps: ['Open Task Manager (Ctrl + Shift + Esc) and check whether an app is using all your bandwidth.', 'Open Command Prompt as Administrator and run: ipconfig /flushdns.', 'Restart your network adapter in Device Manager.', 'Switch to a 5 GHz Wi-Fi band if your router supports it.'] },
  { id: 2, title: 'Set Up Faster DNS (Cloudflare / Google)', category: 'networking', readTime: '3 min read', summary: 'Improve page load times and fix intermittent DNS server errors.', steps: ['Open Settings > Network & Internet > Wi-Fi > Hardware properties.', 'Click Edit next to DNS server assignment and choose Manual.', 'Enable IPv4 and set Preferred DNS to 1.1.1.1 and Alternate to 8.8.8.8.', 'Save your changes and reconnect to Wi-Fi.'] },
  { id: 3, title: 'Printer Offline? 5-Minute Fix', category: 'hardware', readTime: '5 min read', summary: 'Get your USB or wireless printer back online without reinstalling everything.', steps: ['Make sure the printer and PC are connected to the same Wi-Fi network.', 'Open Services, find Print Spooler, and click Restart.', 'In Printers & Scanners, uncheck Use Printer Offline if enabled.', 'Print a test page to confirm the connection.'] },
  { id: 4, title: 'Deploy a Static Site on GitHub Pages', category: 'coding', readTime: '4 min read', summary: 'Publish your HTML, CSS, and JavaScript project live in minutes for free.', steps: ['Push index.html, styles.css, and script.js to a GitHub repository.', 'Open repository Settings and go to Pages.', 'Select the main branch and root folder for deployment.', 'Save and wait for your live URL to appear.'] },
  { id: 5, title: 'Speed Up a Sluggish Laptop', category: 'windows', readTime: '6 min read', summary: 'Trim startup apps, clear temporary files, and free up drive space safely.', steps: ['Disable unnecessary startup apps in Task Manager > Startup apps.', 'Run Storage Sense or Disk Cleanup to remove temporary files.', 'Check for pending Windows Updates and restart.', 'Ensure at least 15–20% of your SSD remains free.'] },
  { id: 6, title: 'Share Files Between Two PCs on LAN', category: 'networking', readTime: '5 min read', summary: 'Transfer large files over your local Wi-Fi or Ethernet without USB drives.', steps: ['Turn on Network Discovery and File Sharing in Advanced sharing settings.', 'Right-click the folder > Properties > Sharing > Share.', 'On the second PC, open File Explorer and enter the shared PC name.', 'Copy your files over the local network.'] }
];
const categories = ['all', 'windows', 'networking', 'hardware', 'coding'];
const categoryNames = { all: 'All', windows: 'Windows', networking: 'Networking', hardware: 'Hardware', coding: 'Coding' };
const services = [
  ['💻', 'OS & Software', 'Windows updates, app crashes, driver installs, and performance tuning.'],
  ['🌐', 'Wi-Fi & Network', 'Slow internet fixes, DNS setup, router configuration, and LAN sharing.'],
  ['🛠️', 'Hardware & Setup', 'Printer errors, laptop upgrades, battery care, and peripheral troubleshooting.'],
  ['⌨️', 'Web & Coding', 'Git basics, GitHub Pages deployment, VS Code setup, and HTML/CSS tips.']
];
const faqs = [
  ['Is all the help on IT Help Corner free?', 'Yes! All tutorials, troubleshooting guides, and basic Q&A support are completely free to use and share.'],
  ['How quickly will I get a reply to my question?', 'Response times depend on availability. Including your device model and exact error message helps make troubleshooting easier.'],
  ['Can I request a new guide or tutorial?', 'Absolutely. Use the Ask a Question section below to suggest a topic. This form is a front-end demo and does not send messages to a server.']
];

export default function App() {
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('it-help-theme') === 'dark'; } catch { return false; } });
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [openFaq, setOpenFaq] = useState(-1);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({ name: '', email: '', topic: 'Windows / OS', message: '' });

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0b1120' : '#f8fafc');
    try { localStorage.setItem('it-help-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);
  useEffect(() => {
    if (!selectedGuide) return;
    const onKey = (event) => { if (event.key === 'Escape') setSelectedGuide(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedGuide]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredGuides = useMemo(() => guides.filter((guide) =>
    (category === 'all' || guide.category === category) &&
    [guide.title, guide.summary, guide.category, ...guide.steps].join(' ').toLowerCase().includes(query.trim().toLowerCase())
  ), [category, query]);

  const submitRequest = (event) => {
    event.preventDefault();
    setToast(`Demo preview ready, ${form.name.trim()}. Your ${form.topic} request has not been sent.`);
    setForm({ name: '', email: '', topic: 'Windows / OS', message: '' });
  };

  const closeMenu = () => setMenuOpen(false);

  return <>
    <header className="header"><div className="container nav-container">
      <a href="#home" className="logo" aria-label="IT Help Corner home"><span className="logo-badge">IT</span><span>IT Help Corner</span></a>
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
        <a href="#services" onClick={closeMenu}>Services</a><a href="#guides" onClick={closeMenu}>Guides</a><a href="#faq" onClick={closeMenu}>FAQ</a><a href="#contact" onClick={closeMenu}>Ask a Question</a>
      </nav>
      <div className="nav-actions">
        <button className="icon-btn" type="button" onClick={() => setDark(!dark)} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title="Toggle theme">{dark ? '☀️' : '🌙'}</button>
        <a href="#contact" className="btn btn-primary btn-sm">Get Help</a>
        <button className="icon-btn mobile-only" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>{menuOpen ? '✕' : '☰'}</button>
      </div>
    </div></header>

    <main>
      <section id="home" className="hero"><div className="container hero-layout">
        <div className="hero-content">
          <span className="pill-badge">Fast • Clear • Beginner-Friendly</span>
          <h1>Practical IT Help, Without the Jargon</h1>
          <p className="hero-subtitle">Step-by-step guides, troubleshooting fixes, and direct support for Windows, networking, coding, and everyday tech problems.</p>
          <div className="search-box"><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search guides (e.g., Wi-Fi, Windows, Git, Printer)..." aria-label="Search guides" /><button className={query ? 'clear-btn' : 'clear-btn hidden'} type="button" onClick={() => setQuery('')} aria-label="Clear search">✕</button></div>
          <div className="filter-pills" aria-label="Filter guides by category">{categories.map((item) => <button key={item} className={`filter-pill ${category === item ? 'active' : ''}`} type="button" onClick={() => setCategory(item)} aria-pressed={category === item}>{categoryNames[item]}</button>)}</div>
        </div>
        <div className="hero-visual"><img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=85" alt="Technology professional working on a laptop in a modern workspace" width="1100" height="760" fetchPriority="high" /></div>
      </div></section>

      <section id="services" className="section"><div className="container">
        <div className="section-header"><h2>How Can We Help?</h2><p>Quick access to the most common IT support areas.</p></div>
        <div className="grid grid-4">{services.map(([icon, title, description]) => <article className="card service-card" key={title}><div className="service-icon" aria-hidden="true">{icon}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
      </div></section>

      <section id="guides" className="section section-alt"><div className="container">
        <div className="section-header"><h2>Featured Guides &amp; Tutorials</h2><p aria-live="polite">Showing {filteredGuides.length === guides.length && !query && category === 'all' ? 'all' : filteredGuides.length + ' of'} {guides.length} guides</p></div>
        <div className="grid grid-3">{filteredGuides.map((guide) => <button type="button" className="card guide-card" key={guide.id} onClick={() => setSelectedGuide(guide)}><div><span className="tag">{guide.category}</span><h3>{guide.title}</h3><p>{guide.summary}</p></div><div className="guide-meta"><span>{guide.readTime}</span><span>View steps →</span></div></button>)}</div>
        {filteredGuides.length === 0 && <div className="empty-state"><p>No guides matched your search. Try a different keyword or category.</p><button className="btn btn-outline" type="button" onClick={() => { setQuery(''); setCategory('all'); }}>Reset Filters</button></div>}
      </div></section>

      <section id="faq" className="section"><div className="container container-sm">
        <div className="section-header"><h2>Frequently Asked Questions</h2><p>Quick answers to common questions before you send a request.</p></div>
        <div className="accordion">{faqs.map(([question, answer], index) => <div className={`accordion-item ${openFaq === index ? 'open' : ''}`} key={question}><button className="accordion-trigger" type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><span className="accordion-icon" aria-hidden="true">{openFaq === index ? '−' : '+'}</span></button><div className="accordion-content"><p>{answer}</p></div></div>)}</div>
      </div></section>

      <section id="contact" className="section section-alt"><div className="container container-sm">
        <div className="section-header"><h2>Ask a Question</h2><p>Still stuck? Describe your issue and we'll point you to the right fix.</p></div>
        <form className="card form-card" onSubmit={submitRequest}>
          <div className="form-row"><div className="form-group"><label htmlFor="name">Your Name</label><input id="name" name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Your name" autoComplete="name" required /></div><div className="form-group"><label htmlFor="email">Email Address</label><input id="email" name="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" autoComplete="email" required /></div></div>
          <div className="form-group"><label htmlFor="topic">Category</label><select id="topic" name="topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}><option>Windows / OS</option><option>Networking / Wi-Fi</option><option>Hardware / Printers</option><option>Coding / GitHub</option><option>Other</option></select></div>
          <div className="form-group"><label htmlFor="message">Describe the Issue</label><textarea id="message" name="message" rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Include any error messages or steps you already tried..." required /></div>
          <button type="submit" className="btn btn-primary btn-full">Preview Request</button><p className="form-note">Demo form only: your request is not transmitted or stored.</p>
        </form>
      </div></section>
    </main>

    <footer className="footer"><div className="container footer-content"><p>© {new Date().getFullYear()} IT Help Corner. Built with React.</p><div className="footer-links"><a href="#home">Back to top</a><a href="#guides">Guides</a><a href="#contact">Support</a></div></div></footer>

    {selectedGuide && <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button className="modal-backdrop" type="button" aria-label="Close guide preview" onClick={() => setSelectedGuide(null)} /><div className="modal-card"><button className="icon-btn modal-close" type="button" onClick={() => setSelectedGuide(null)} aria-label="Close guide">✕</button><span className="tag">{selectedGuide.category}</span><h3 id="modalTitle">{selectedGuide.title}</h3><p className="modal-summary">{selectedGuide.summary}</p><h4>Quick Steps</h4><ol className="modal-steps">{selectedGuide.steps.map((step) => <li key={step}>{step}</li>)}</ol></div></div>}
    {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
  </>;
}
