import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUp, BookOpen, CheckCircle2, ChevronDown, ChevronRight,
  Clock3, Code2, Cpu, FileCode2, Github, HardDrive, Headphones, LifeBuoy,
  LockKeyhole, Mail, MapPin, Menu, Monitor, MonitorCog, Moon, Router,
  Search, Send, ShieldCheck, Sun, Terminal, Wifi, Wrench, X, Zap
} from 'lucide-react';
import Footer from './Footer';

const guides = [
  { id: 1, category: 'Windows', title: '10 Fast Ways to Speed Up Windows 11', summary: 'Disable unnecessary startup apps, optimize power plans, and clear bloated temp files safely.', readTime: '5 min read', icon: Monitor, steps: ['Open Task Manager (Ctrl + Shift + Esc) and disable high-impact startup apps.', 'Enable Storage Sense in Settings > System > Storage to automatically remove temporary files.', 'Turn off unnecessary visual effects for a smoother experience.', 'Run Disk Cleanup and install pending Windows updates.'] },
  { id: 2, category: 'Networking', title: 'Fix “No Internet, Secured” Wi-Fi Errors', summary: 'Reset DNS, renew your IP address, and stabilize your wireless connection.', readTime: '4 min read', icon: Wifi, steps: ['Open Command Prompt as Administrator.', 'Run ipconfig /flushdns and netsh winsock reset.', 'Restart your PC and power-cycle your router for 30 seconds.', 'Try a trusted DNS server such as 1.1.1.1 or 8.8.8.8.'] },
  { id: 3, category: 'Web Dev', title: 'Deploy Your Portfolio Free on GitHub Pages', summary: 'Push your HTML, CSS, and JavaScript project to GitHub and publish it online.', readTime: '6 min read', icon: Code2, steps: ['Create a GitHub repository and push your website files.', 'Open repository Settings and select Pages.', 'Choose the main branch and the correct publishing folder.', 'Save and wait for the deployment URL to become available.'] },
  { id: 4, category: 'Security', title: 'Essential PC Security Checklist for 2027', summary: 'Protect your accounts from phishing, ransomware, and weak passwords.', readTime: '5 min read', icon: ShieldCheck, steps: ['Enable two-factor authentication on important accounts.', 'Use a reputable password manager and unique passwords.', 'Keep Windows Security and your browser up to date.', 'Keep backup copies of important documents and photos.'] },
  { id: 5, category: 'Windows', title: 'Fix Blue Screen Errors with SFC and DISM', summary: 'Use built-in Windows repair utilities to scan and restore system files.', readTime: '4 min read', icon: Terminal, steps: ['Right-click Start and open Terminal (Admin).', 'Run sfc /scannow and allow the scan to finish.', 'If needed, run DISM /Online /Cleanup-Image /RestoreHealth.', 'Restart your PC and monitor whether the issue returns.'] },
  { id: 6, category: 'Networking', title: 'Boost Home Wi-Fi Range Without New Gear', summary: 'Improve coverage with router placement, channel selection, and band tips.', readTime: '3 min read', icon: Router, steps: ['Place your router centrally and away from thick walls.', 'Use 5 GHz near the router and 2.4 GHz for longer range.', 'Choose a less crowded Wi-Fi channel in router settings.', 'Keep router firmware updated.'] }
];

const services = [
  { icon: HardDrive, title: 'Hardware Repair', text: 'Laptop and PC diagnostics, SSD and RAM upgrades, thermal care, and component troubleshooting.', tone: 'blue' },
  { icon: MonitorCog, title: 'Software & OS Setup', text: 'Windows and Linux installation, driver updates, dual boot, and performance tuning.', tone: 'cyan' },
  { icon: Wifi, title: 'Network & Wi-Fi', text: 'Router setup, DNS optimization, weak signal fixes, and connection troubleshooting.', tone: 'indigo' },
  { icon: Code2, title: 'Web Development Help', text: 'HTML, CSS, JavaScript debugging, responsive layouts, and GitHub deployment help.', tone: 'green' },
  { icon: ShieldCheck, title: 'Cybersecurity & Backup', text: 'Malware checks, safer browsing, password manager setup, and backup guidance.', tone: 'rose' },
  { icon: Headphones, title: 'Remote Tech Support', text: 'Guided remote assistance for software issues, setup problems, and everyday tech.', tone: 'amber' }
];

const faqs = [
  ['My computer is running slowly. Where should I start?', 'Start by checking Task Manager for apps using high CPU, memory, or disk resources. Review startup apps, free up storage, and install pending system updates.'],
  ['Wi-Fi is connected but there is no internet. What can I do?', 'Restart your router, reconnect to the network, and try the Windows network troubleshooter. If needed, renew your IP address and check DNS settings.'],
  ['Are the tutorials free to use?', 'Yes. The guides and basic troubleshooting information on IT Help Corner are free to read and share.'],
  ['Can I request a new guide or ask for help?', 'Yes. Use the support form to describe the issue or suggest a topic. The current form creates a local demo confirmation; it does not send or store tickets on a server.']
];

const categories = ['All', 'Windows', 'Networking', 'Web Dev', 'Security'];

export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('it-help-theme') !== 'light'; } catch { return true; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', category: 'Software & OS Setup', priority: 'Medium', message: '' });
  const [ticket, setTicket] = useState(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    try { localStorage.setItem('it-help-theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setSelectedGuide(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredGuides = useMemo(() => guides.filter((guide) => {
    const matchesCategory = category === 'All' || guide.category === category;
    const haystack = [guide.title, guide.summary, guide.category, ...guide.steps].join(' ').toLowerCase();
    return matchesCategory && haystack.includes(query.trim().toLowerCase());
  }), [category, query]);

  const openSearch = (term = '') => {
    setQuery(term);
    setSearchOpen(true);
  };

  const submitTicket = (event) => {
    event.preventDefault();
    if (form.message.trim().length < 10) {
      setFormError('Please describe your issue in at least 10 characters.');
      return;
    }
    setFormError('');
    const id = 'ITHC-' + Math.floor(10000 + Math.random() * 90000);
    setTicket({ id, name: form.name });
  };

  const resetTicket = () => {
    setTicket(null);
    setForm({ name: '', email: '', category: 'Software & OS Setup', priority: 'Medium', message: '' });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="modern-header">
        <div className="modern-container nav-row">
          <a href="#home" className="brand" aria-label="IT Help Corner home">
            <img src="/IT-Help-corner-/assets/it-help-corner-logo.svg" alt="IT Help Corner logo" />
            <span><strong>IT Help Corner</strong><small>by Bibek Joshi</small></span>
          </a>
          <nav className={'main-nav' + (menuOpen ? ' is-open' : '')} aria-label="Main navigation">
            {['Home', 'Services', 'Guides', 'Troubleshooting', 'About', 'Contact'].map((item) => <a key={item} href={'#' + (item === 'Home' ? 'home' : item === 'Guides' ? 'guides' : item.toLowerCase())} onClick={closeMenu}>{item}</a>)}
          </nav>
          <div className="nav-tools">
            <button className="search-shortcut" onClick={() => openSearch()} aria-label="Open search"><Search size={16} /><span>Search...</span><kbd>Ctrl K</kbd></button>
            <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <a href="#contact" className="button button-primary nav-cta"><LifeBuoy size={16} /> Get Support</a>
            <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="modern-container hero-layout">
            <div className="hero-copy">
              <span className="eyebrow"><span className="status-dot" /> Fast IT Help Desk & Knowledge Base</span>
              <h1>Your Trusted Corner for <span>Fast IT Solutions & Tech Guides</span></h1>
              <p>From fixing stubborn Windows crashes and Wi-Fi drops to step-by-step web development tutorials and remote tech support — everything you need to keep your digital life running smoothly.</p>
              <div className="hero-search-wrap">
                <form className="hero-search" onSubmit={(event) => { event.preventDefault(); openSearch(query); }}>
                  <Search size={20} />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search issues (e.g., Slow PC, Wi-Fi, Blue Screen)..." aria-label="Search issues" />
                  {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={17} /></button>}
                  <button type="submit" className="button button-primary">Find Fix</button>
                </form>
                <div className="popular-searches"><span>Popular:</span>{['Wi-Fi', 'Windows', 'Slow PC', 'Security'].map((term) => <button key={term} onClick={() => openSearch(term)}>{term}</button>)}</div>
              </div>
              <div className="hero-actions">
                <a href="#contact" className="button button-primary"><LifeBuoy size={18} /> Submit Support Ticket</a>
                <a href="#guides" className="button button-secondary"><BookOpen size={18} /> Browse Tutorials</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-art-card">
                <div className="art-card-top"><div className="window-dots"><i /><i /><i /></div><span className="operational"><span /> System Operational</span></div>
                <img src="/IT-Help-corner-/assets/it-help-corner-hero.svg" alt="IT Help Corner technology workspace" />
                <div className="terminal-panel">
                  <p className="terminal-command">$ it-help --diagnose --quick</p>
                  <p>&gt; Checking network latency... <b>OK (14ms)</b></p>
                  <p>&gt; Scanning startup items... <em>3 optimized</em></p>
                  <p>&gt; Security shield active... <b>Protected</b></p>
                  <p className="terminal-ready">&gt; Ready to assist <span /></p>
                </div>
                <div className="hero-stats">
                  <div><Clock3 /><strong>24/7</strong><small>Learning</small></div>
                  <div><FileCode2 /><strong>Guides</strong><small>Practical</small></div>
                  <div><Zap /><strong>Fast</strong><small>Solutions</small></div>
                </div>
              </div>
              <div className="float-chip chip-one"><ShieldCheck size={17} /> Safer tech, smarter choices</div>
              <div className="float-chip chip-two"><CheckCircle2 size={17} /> Beginner friendly</div>
            </div>
          </div>
        </section>

        <section id="services" className="modern-section">
          <div className="modern-container">
            <div className="section-heading"><span>CORE CAPABILITIES</span><h2>Comprehensive IT Services</h2><p>Practical, reliable technical assistance tailored for students, professionals, and small businesses.</p></div>
            <div className="service-grid">
              {services.map(({ icon: Icon, title, text, tone }) => <article className="service-card" key={title}><div className={'service-icon ' + tone}><Icon size={24} /></div><h3>{title}</h3><p>{text}</p><a href="#contact">Request service <ArrowRight size={15} /></a></article>)}
            </div>
          </div>
        </section>

        <section id="guides" className="modern-section section-tinted">
          <div className="modern-container">
            <div className="guides-heading"><div className="section-heading align-left"><span>KNOWLEDGE BASE</span><h2>Featured Tutorials & Guides</h2><p>Clear, step-by-step walkthroughs to help you solve problems independently. Select any card to preview the guide.</p></div><div className="guide-count">{filteredGuides.length} guides available</div></div>
            <div className="filter-row">{categories.map((item) => <button key={item} className={category === item ? 'filter-chip active' : 'filter-chip'} onClick={() => setCategory(item)}>{item}</button>)}</div>
            <div className="guide-grid">
              {filteredGuides.map((guide) => { const Icon = guide.icon; return <button className="guide-card" key={guide.id} onClick={() => setSelectedGuide(guide)}><div className="guide-card-head"><span className="guide-icon"><Icon size={22} /></span><span className="guide-category">{guide.category}</span></div><h3>{guide.title}</h3><p>{guide.summary}</p><div className="guide-card-foot"><span><Clock3 size={14} /> {guide.readTime}</span><strong>Read Guide <ArrowRight size={15} /></strong></div></button>; })}
            </div>
            {filteredGuides.length === 0 && <div className="no-results">No guides found. Try another search term or category.</div>}
          </div>
        </section>

        <section id="troubleshooting" className="modern-section">
          <div className="modern-container">
            <div className="section-heading"><span>QUICK SOLUTIONS</span><h2>Common Troubleshooting</h2><p>Start with these practical checks for frequent computer and network problems.</p></div>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => <article className={'faq-item' + (openFaq === index ? ' active' : '')} key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span><i>{index + 1}</i>{question}</span>{openFaq === index ? <ChevronDown /> : <ChevronRight />}</button>{openFaq === index && <p>{answer}</p>}</article>)}
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="modern-container">
            <div className="about-card">
              <div className="about-avatar" aria-label="Bibek Joshi initials">BJ</div>
              <div><span className="section-kicker">ABOUT IT HELP CORNER</span><h2>Built by Bibek Joshi</h2><p>IT Help Corner is a dedicated tech support portal created to make troubleshooting simple, fast, and accessible for everyone. Whether you are dealing with a stubborn laptop error, setting up your home network, or learning web development, you will find clear, practical solutions right here.</p><a href="https://github.com/Bibekjoshi50/IT-Help-corner-" target="_blank" rel="noreferrer">Explore the project on GitHub <ArrowRight size={16} /></a></div>
            </div>
          </div>
        </section>

        <section id="contact" className="modern-section contact-section">
          <div className="modern-container contact-layout">
            <div className="contact-copy">
              <span className="section-kicker">NEED DIRECT HELP?</span><h2>Submit a Support Ticket</h2><p>Describe your issue and get pointed toward a practical fix. Include your device model and any error message to make troubleshooting easier.</p>
              <a className="contact-detail" href="mailto:contact@bibekjoshi50.com.np"><span><Mail /></span><div><small>Email Support</small><strong>contact@bibekjoshi50.com.np</strong></div></a>
              <a className="contact-detail" href="https://github.com/Bibekjoshi50" target="_blank" rel="noreferrer"><span><Github /></span><div><small>GitHub</small><strong>github.com/Bibekjoshi50</strong></div></a>
              <div className="contact-detail"><span><MapPin /></span><div><small>Location & Remote</small><strong>Sudurpashchim, Nepal • Worldwide Remote</strong></div></div>
              <div className="contact-note"><CheckCircle2 size={17} /> Friendly guidance for learners and everyday users</div>
            </div>
            <div className="ticket-card">
              {ticket ? <div className="ticket-success"><span><CheckCircle2 size={34} /></span><h3>Ticket Preview Created</h3><p>Thank you, <strong>{ticket.name}</strong>. Your demo ticket reference is <b>{ticket.id}</b>.</p><small>This is a front-end preview only. No ticket has been sent or saved.</small><button className="button button-secondary" onClick={resetTicket}>Submit Another Ticket</button></div> : <form onSubmit={submitTicket}>
                <div className="form-heading"><h3>Tell us what happened</h3><p>All fields are required for this demo preview.</p></div>
                <div className="form-grid"><label>Full Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" /></label><label>Email Address<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></label><label>Issue Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}><option>Hardware Repair</option><option>Software & OS Setup</option><option>Network & Wi-Fi</option><option>Web Development</option><option>Cybersecurity & Backup</option><option>Remote Tech Support</option></select></label><label>Urgency<select value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></label></div>
                <label className="message-label">Describe Your Issue<textarea rows="4" required value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Tell us what happened, any error codes shown, and your device or operating system..." /></label>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <button className="button button-primary submit-button" type="submit"><Send size={17} /> Preview Support Ticket</button>
                <p className="form-disclaimer">Demo only — your details are not transmitted or stored.</p>
              </form>}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={19} /></button>

      {searchOpen && <div className="overlay search-overlay" role="dialog" aria-modal="true" aria-label="Search guides"><div className="search-dialog"><div className="dialog-search"><Search /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tutorials, fixes, and topics..." /><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X /></button></div><div className="search-results">{filteredGuides.map((guide) => <button key={guide.id} onClick={() => { setSelectedGuide(guide); setSearchOpen(false); }}><span><strong>{guide.title}</strong><small>{guide.category} · {guide.readTime}</small></span><ChevronRight /></button>)}{filteredGuides.length === 0 && <p>No guides found. Try Windows, Wi-Fi, or Security.</p>}</div><div className="search-hint">Press Esc to close · Ctrl K to search</div></div><button className="overlay-dismiss" onClick={() => setSearchOpen(false)} aria-label="Close search overlay" /></div>}

      {selectedGuide && <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="guide-dialog-title"><button className="overlay-dismiss" onClick={() => setSelectedGuide(null)} aria-label="Close guide preview" /><article className="guide-dialog"><button className="dialog-close" onClick={() => setSelectedGuide(null)} aria-label="Close"><X /></button><span className="guide-category">{selectedGuide.category} · {selectedGuide.readTime}</span><h2 id="guide-dialog-title">{selectedGuide.title}</h2><p>{selectedGuide.summary}</p><h3>Step-by-step guide</h3><ol>{selectedGuide.steps.map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}</ol><a href="#contact" onClick={() => setSelectedGuide(null)} className="button button-primary">Still need help? Contact us <ArrowRight size={16} /></a></article></div>}
    </>
  );
}
