import { useEffect, useMemo, useState } from 'react';

const guides = [
  { id: 1, title: 'Fix Slow Wi-Fi on Windows 11', category: 'windows', readTime: '4 min read', summary: 'Quickly diagnose background downloads, update network drivers, and flush your DNS cache.', steps: ['Open Task Manager (Ctrl + Shift + Esc) and check if an app is using all bandwidth.', 'Open Command Prompt as Administrator and run: ipconfig /flushdns.', 'Restart your network adapter in Device Manager.', 'Switch to a 5 GHz Wi-Fi band if your router supports it.'] },
  { id: 2, title: 'Set Up Faster DNS (Cloudflare / Google)', category: 'networking', readTime: '3 min read', summary: "Improve page load times and fix intermittent 'DNS server not responding' errors.", steps: ['Open Settings > Network & Internet > Wi-Fi > Hardware properties.', 'Click Edit next to DNS server assignment and choose Manual.', 'Enable IPv4 and set Preferred DNS to 1.1.1.1 and Alternate to 8.8.8.8.', 'Save your changes and reconnect to Wi-Fi.'] },
  { id: 3, title: 'Printer Offline? 5-Minute Fix', category: 'hardware', readTime: '5 min read', summary: 'Get your USB or wireless printer back online without reinstalling everything.', steps: ['Make sure the printer and PC are connected to the same Wi-Fi network.', "Open Services, find 'Print Spooler', and click Restart.", "In Printers & Scanners, uncheck 'Use Printer Offline' if enabled.", 'Print a test page to confirm the connection.'] },
  { id: 4, title: 'Deploy a Static Site on GitHub Pages', category: 'coding', readTime: '4 min read', summary: 'Publish your HTML, CSS, and JavaScript project live in minutes for free.', steps: ['Push your index.html, styles.css, and script.js files to a GitHub repository.', 'Open your repository Settings and go to Pages in the left sidebar.', "Under Build and deployment, select the 'main' branch and '/ (root)' folder.", 'Save and wait a minute for your live URL to appear.'] },
  { id: 5, title: 'Speed Up a Sluggish Laptop', category: 'windows', readTime: '6 min read', summary: 'Trim startup apps, clear temporary files, and free up drive space safely.', steps: ['Disable unnecessary startup apps in Task Manager > Startup apps.', 'Run Storage Sense or Disk Cleanup to remove temporary files.', 'Check for pending Windows Updates and restart.', 'Ensure at least 15–20% of your SSD remains free.'] },
  { id: 6, title: 'Share Files Between Two PCs on LAN', category: 'networking', readTime: '5 min read', summary: 'Transfer large files over your local Wi-Fi or Ethernet without USB drives.', steps: ['Turn on Network Discovery and File Sharing in Advanced sharing settings.', 'Right-click the folder you want to share > Properties > Sharing > Share.', 'On the second PC, open File Explorer and type \\\\PC-NAME in the address bar.', 'Copy your files directly over the local network.'] }
];
const categories = [{ id: 'all', label: 'All' }, { id: 'windows', label: 'Windows' }, { id: 'networking', label: 'Networking' }, { id: 'hardware', label: 'Hardware' }, { id: 'coding', label: 'Coding' }];
const services = [
  ['💻', 'OS & Software', 'Windows updates, app crashes, driver installs, and performance tuning.'],
  ['🌐', 'Wi-Fi & Network', 'Slow internet fixes, DNS setup, router configuration, and LAN sharing.'],
  ['🛠️', 'Hardware & Setup', 'Printer errors, laptop upgrades, battery care, and peripheral troubleshooting.'],
  ['⌨️', 'Web & Coding', 'Git basics, GitHub Pages deployment, VS Code setup, and HTML/CSS tips.']
];
const faqs = [
  ['Is all the help on IT Help Corner free?', 'Yes! All tutorials, troubleshooting guides, and basic Q&A support are completely free to use and share.'],
  ['How quickly will I get a reply to my question?', 'Most questions receive a response within 24 hours. Including your device model and exact error message helps speed things up.'],
  ['Can I request a new guide or tutorial?', 'Absolutely. Use the "Ask a Question" form below and select the topic you would like covered.']
];

export default function App() {
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('it-help-theme') === 'dark'; } catch { return false; } });
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [openFaq, setOpenFaq] = useState(-1);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({ name: '', email: '', topic: 'Windows / OS', message: '' });

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    try { localStorage.setItem('it-help-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);

  useEffect(() => {
    if (!selectedGuide && !toast) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') setSelectedGuide(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedGuide, toast]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredGuides = useMemo(() => guides.filter((guide) => {
    const matchesCategory = activeCategory === 'all' || guide.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery = !q || [guide.title, guide.summary, guide.category].some((value) => value.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  }), [activeCategory, searchQuery]);

  const resetFilters = () => { setActiveCategory('all'); setSearchQuery(''); };
  const closeMenu = () => setMenuOpen(false);
  const submitRequest = (event) => {
    event.preventDefault();
    const name = form.name.trim() || 'there';
    setToast(`Thanks, ${name}! This demo form is not connected to support yet.`);
    setForm({ name: '', email: '', topic: 'Windows / OS', message: '' });
  };

  return <>
    <header className="header">
      <div className="container nav-container">
        <a href="#home" className="logo"><span className="logo-badge">IT</span><span>IT Help Corner</span></a>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} id="navLinks" aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>Services</a><a href="#guides" onClick={closeMenu}>Guides</a><a href="#faq" onClick={closeMenu}>FAQ</a><a href="#contact" onClick={closeMenu}>Ask a Question</a>
        </nav>
        <div className="nav-actions">
          <button id="themeToggle" className="icon-btn" type="button" onClick={() => setDark((value) => !value)} aria-label="Toggle dark mode" title="Toggle theme">{dark ? '☀️' : '🌙'}</button>
          <a href="#contact" className="btn btn-primary btn-sm">Get Help</a>
          <button id="mobileMenuBtn" className="icon-btn mobile-only" type="button" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={menuOpen}>{menuOpen ? '✕' : '☰'}</button>
        </div>
      </div>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="container hero-content">
          <span className="pill-badge">Fast • Clear • Beginner-Friendly</span>
          <h1>Practical IT Help, Without the Jargon</h1>
          <p className="hero-subtitle">Step-by-step guides, troubleshooting fixes, and direct support for Windows, networking, coding, and everyday tech problems.</p>
          <div className="search-box">
            <input type="text" id="searchInput" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search guides (e.g., Wi-Fi, Windows, Git, Printer)..." aria-label="Search guides" />
            <button id="clearSearch" className={`clear-btn ${searchQuery ? '' : 'hidden'}`} type="button" onClick={() => setSearchQuery('')} aria-label="Clear search">✕</button>
          </div>
          <div className="filter-pills" id="filterPills" aria-label="Filter guides by category">
            {categories.map((item) => <button key={item.id} type="button" className={`filter-pill ${activeCategory === item.id ? 'active' : ''}`} data-category={item.id} aria-pressed={activeCategory === item.id} onClick={() => setActiveCategory(item.id)}>{item.label}</button>)}
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="container">
          <div className="section-header"><h2>How Can We Help?</h2><p>Quick access to the most common IT support areas.</p></div>
          <div className="grid grid-4">{services.map(([icon, title, description]) => <article className="card service-card" key={title}><div className="service-icon" aria-hidden="true">{icon}</div><h3>{title}</h3><p>{description}</p></article>)}</div>
        </div>
      </section>

      <section id="guides" className="section section-alt">
        <div className="container">
          <div className="section-header"><h2>Featured Guides &amp; Tutorials</h2><p id="resultsCount" aria-live="polite">{filteredGuides.length === guides.length ? `Showing all ${guides.length} guides` : `Showing ${filteredGuides.length} of ${guides.length} guides`}</p></div>
          <div className="grid grid-3" id="guidesGrid">
            {filteredGuides.map((guide) => <article key={guide.id} className="card guide-card" role="button" tabIndex={0} onClick={() => setSelectedGuide(guide)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelectedGuide(guide); } }}>
              <div><span className="tag">{guide.category}</span><h3>{guide.title}</h3><p>{guide.summary}</p></div>
              <div className="guide-meta"><span>{guide.readTime}</span><span>View steps →</span></div>
            </article>)}
          </div>
          {filteredGuides.length === 0 && <div id="emptyState" className="empty-state"><p>No guides matched your search. Try a different keyword or category.</p><button id="resetFiltersBtn" type="button" className="btn btn-outline" onClick={resetFilters}>Reset Filters</button></div>}
        </div>
      </section>

      <section id="faq" className="section">
        <div className="container container-sm">
          <div className="section-header"><h2>Frequently Asked Questions</h2><p>Quick answers to common questions before you send a request.</p></div>
          <div className="accordion" id="faqAccordion">
            {faqs.map(([question, answer], index) => <div className={`accordion-item ${openFaq === index ? 'open' : ''}`} key={question}>
              <button className="accordion-trigger" type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}</span><span className="accordion-icon" aria-hidden="true">{openFaq === index ? '−' : '+'}</span></button>
              <div className="accordion-content"><p>{answer}</p></div>
            </div>)}
          </div>
        </div>
      </section>

      <section id="contact" className="section section-alt">
        <div className="container container-sm">
          <div className="section-header"><h2>Ask a Question</h2><p>Still stuck? Describe your issue and we'll point you to the right fix.</p></div>
          <form id="supportForm" className="card form-card" onSubmit={submitRequest}>
            <div className="form-row">
              <div className="form-group"><label htmlFor="name">Your Name</label><input type="text" id="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g., Your name" autoComplete="name" required /></div>
              <div className="form-group"><label htmlFor="email">Email Address</label><input type="email" id="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" autoComplete="email" required /></div>
            </div>
            <div className="form-group"><label htmlFor="topic">Category</label><select id="topic" value={form.topic} onChange={(event) => setForm({ ...form, topic: event.target.value })}><option value="Windows / OS">Windows / OS</option><option value="Networking / Wi-Fi">Networking / Wi-Fi</option><option value="Hardware / Printers">Hardware / Printers</option><option value="Coding / GitHub">Coding / GitHub</option><option value="Other">Other</option></select></div>
            <div className="form-group"><label htmlFor="message">Describe the Issue</label><textarea id="message" rows="4" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Include any error messages or steps you already tried..." required /></div>
            <button type="submit" className="btn btn-primary btn-full">Submit Request</button>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-content"><p>© <span>{new Date().getFullYear()}</span> IT Help Corner. Built with React.</p><div className="footer-links"><a href="#home">Back to top</a><a href="#guides">Guides</a><a href="#contact">Support</a></div></div>
    </footer>

    {selectedGuide && <div id="guideModal" className="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <button className="modal-backdrop" type="button" aria-label="Close modal" onClick={() => setSelectedGuide(null)} />
      <div className="modal-card"><button id="closeModal" className="icon-btn modal-close" type="button" onClick={() => setSelectedGuide(null)} aria-label="Close modal">✕</button><span className="tag">{selectedGuide.category}</span><h3 id="modalTitle">{selectedGuide.title}</h3><p className="modal-summary">{selectedGuide.summary}</p><h4>Quick Steps</h4><ol className="modal-steps">{selectedGuide.steps.map((step) => <li key={step}>{step}</li>)}</ol></div>
    </div>}
    {toast && <div id="toast" className="toast" role="status" aria-live="polite">{toast}</div>}
  </>;
}
