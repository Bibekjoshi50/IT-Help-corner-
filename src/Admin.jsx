import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import { ArrowLeft, BookOpen, CheckCircle2, Clock3, LayoutDashboard, LogOut, Mail, MessageSquare, Plus, RefreshCw, ShieldCheck, Trash2, Users, X } from 'lucide-react';

const statusLabels = { new: 'New', in_progress: 'In progress', resolved: 'Resolved', closed: 'Closed' };

export default function Admin() {
  const [session,setSession] = useState(null);
  const [profile,setProfile] = useState(null);
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [tab,setTab] = useState('overview');
  const [requests,setRequests] = useState([]);
  const [guides,setGuides] = useState([]);
  const [messages,setMessages] = useState([]);
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const [guideForm,setGuideForm] = useState({title:'',category:'Windows',level:'Beginner',read_time:'5 min',description:'',steps:'',published:false});

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({data}) => setSession(data.session));
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,next) => setSession(next));
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) verifyAdmin();
  }, [session]);

  async function verifyAdmin() {
    setLoading(true); setError('');
    const {data,error:profileError} = await supabase.from('profiles').select('full_name,role').eq('id',session.user.id).single();
    if (profileError || data?.role !== 'admin') {
      setProfile(null);
      setError('This account does not have administrator access. Ask the database owner to grant the admin role.');
      await supabase.auth.signOut();
    } else {
      setProfile(data);
      await loadDashboard();
    }
    setLoading(false);
  }

  async function loadDashboard() {
    setLoading(true); setError('');
    const [r,g,m] = await Promise.all([
      supabase.from('support_requests').select('*').order('created_at',{ascending:false}),
      supabase.from('guides').select('*').order('created_at',{ascending:false}),
      supabase.from('contact_messages').select('*').order('created_at',{ascending:false})
    ]);
    const failure = r.error || g.error || m.error;
    if (failure) setError(failure.message);
    setRequests(r.data || []); setGuides(g.data || []); setMessages(m.data || []);
    setLoading(false);
  }

  async function signIn(e) {
    e.preventDefault(); setLoading(true); setError('');
    const {error} = await supabase.auth.signInWithPassword({email,password});
    if (error) setError(error.message);
    setLoading(false);
  }

  async function updateRequest(id,patch) {
    const {error} = await supabase.from('support_requests').update({...patch,updated_at:new Date().toISOString()}).eq('id',id);
    if (error) setError(error.message); else { setNotice('Support request updated.'); await loadDashboard(); }
  }

  async function saveGuide(e) {
    e.preventDefault(); setError('');
    const steps = guideForm.steps.split('\n').map(s=>s.trim()).filter(Boolean);
    const {error} = await supabase.from('guides').insert({...guideForm,steps});
    if (error) setError(error.message);
    else { setGuideForm({title:'',category:'Windows',level:'Beginner',read_time:'5 min',description:'',steps:'',published:false}); setNotice('Guide created.'); await loadDashboard(); }
  }

  async function deleteGuide(id) {
    if (!window.confirm('Delete this guide permanently?')) return;
    const {error} = await supabase.from('guides').delete().eq('id',id);
    if (error) setError(error.message); else await loadDashboard();
  }

  if (!isSupabaseConfigured) return <div className="admin-shell"><div className="admin-login"><ShieldCheck size={34}/><h1>Admin setup required</h1><p>Add your Supabase project URL and public anon/publishable key to the <code>.env</code> file, then run the SQL in <code>supabase/schema.sql</code>.</p><a className="button button-primary" href="/">Back to website <ArrowLeft size={16}/></a></div></div>;

  if (!session || !profile) return <div className="admin-shell"><form className="admin-login" onSubmit={signIn}><a className="admin-back" href="/"><ArrowLeft size={16}/> Back to website</a><span className="admin-mark"><ShieldCheck/></span><div className="eyebrow">IT HELP CORNER</div><h1>Admin sign in</h1><p>Sign in with an administrator account to manage support operations.</p><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@example.com"/></label><label>Password<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></label>{error&&<div className="admin-error">{error}</div>}<button className="button button-primary" disabled={loading}>{loading?'Please wait…':'Sign in securely'}</button></form></div>;

  const newCount = requests.filter(r=>r.status==='new').length;
  return <div className="admin-layout">
    <aside className="admin-sidebar"><a className="brand" href="/"><span className="brand-mark">IH</span><span>IT Help<span className="brand-accent">Corner.</span></span></a><div className="admin-side-label">WORKSPACE</div>{[['overview',LayoutDashboard,'Overview'],['requests',MessageSquare,'Support requests'],['guides',BookOpen,'Knowledge guides'],['messages',Mail,'Messages']].map(([key,Icon,label])=><button key={key} className={tab===key?'admin-nav active':'admin-nav'} onClick={()=>setTab(key)}><Icon size={17}/>{label}{key==='requests'&&newCount>0&&<i>{newCount}</i>}</button>)}<div className="admin-side-bottom"><span>{profile.full_name || session.user.email}</span><button className="admin-nav" onClick={()=>supabase.auth.signOut()}><LogOut size={17}/> Sign out</button></div></aside>
    <main className="admin-main"><header className="admin-topbar"><div><span className="eyebrow">ADMINISTRATION</span><h1>{tab==='overview'?'Overview':tab==='requests'?'Support requests':tab==='guides'?'Knowledge guides':'Contact messages'}</h1></div><div className="admin-actions"><button className="icon-button" onClick={loadDashboard} title="Refresh"><RefreshCw size={17}/></button><a className="button button-small button-primary" href="/">View website <ArrowLeft size={15}/></a></div></header>
    {error&&<div className="admin-error">{error}</div>}{notice&&<div className="admin-notice" onClick={()=>setNotice('')}>{notice} <X size={14}/></div>}
    {loading&&<p className="admin-muted">Loading dashboard…</p>}
    {tab==='overview'&&<><div className="admin-stat-grid"><div className="admin-stat"><span><MessageSquare/> Total requests</span><strong>{requests.length}</strong><small>All submitted support tickets</small></div><div className="admin-stat"><span><Clock3/> New requests</span><strong>{newCount}</strong><small>Waiting for review</small></div><div className="admin-stat"><span><BookOpen/> Guides</span><strong>{guides.length}</strong><small>{guides.filter(g=>g.published).length} published</small></div><div className="admin-stat"><span><Mail/> Messages</span><strong>{messages.length}</strong><small>Contact form submissions</small></div></div><section className="admin-panel"><div className="admin-panel-head"><div><h2>Latest support requests</h2><p>Review incoming requests and update their progress.</p></div><button className="text-link" onClick={()=>setTab('requests')}>View all →</button></div><RequestTable rows={requests.slice(0,6)} onUpdate={updateRequest}/></section></>}
    {tab==='requests'&&<section className="admin-panel"><div className="admin-panel-head"><div><h2>All support requests</h2><p>Update priority and track each customer's issue.</p></div></div><RequestTable rows={requests} onUpdate={updateRequest}/></section>}
    {tab==='guides'&&<div className="admin-columns"><section className="admin-panel"><div className="admin-panel-head"><div><h2>Knowledge guides</h2><p>Create and publish public troubleshooting guides.</p></div></div>{guides.map(g=><div className="admin-guide-row" key={g.id}><div><b>{g.title}</b><small>{g.category} · {g.published?'Published':'Draft'}</small></div><button className="icon-button danger" onClick={()=>deleteGuide(g.id)} aria-label="Delete guide"><Trash2 size={16}/></button></div>)}</section><form className="admin-panel admin-guide-form" onSubmit={saveGuide}><h2><Plus size={18}/> Add a guide</h2><label>Title<input required value={guideForm.title} onChange={e=>setGuideForm({...guideForm,title:e.target.value})}/></label><label>Category<input required value={guideForm.category} onChange={e=>setGuideForm({...guideForm,category:e.target.value})}/></label><label>Description<textarea required rows="2" value={guideForm.description} onChange={e=>setGuideForm({...guideForm,description:e.target.value})}/></label><label>Steps (one per line)<textarea required rows="5" value={guideForm.steps} onChange={e=>setGuideForm({...guideForm,steps:e.target.value})}/></label><label className="admin-check"><input type="checkbox" checked={guideForm.published} onChange={e=>setGuideForm({...guideForm,published:e.target.checked})}/> Publish immediately</label><button className="button button-primary">Save guide</button></form></div>}
    {tab==='messages'&&<section className="admin-panel"><h2>Contact messages</h2>{messages.map(m=><article className="admin-message" key={m.id}><b>{m.subject || 'General enquiry'}</b><small>{m.name} · {m.email} · {new Date(m.created_at).toLocaleString()}</small><p>{m.message}</p></article>)}{messages.length===0&&<p className="admin-muted">No messages yet.</p>}</section>}
    </main></div>;
}

function RequestTable({rows,onUpdate}) {
  if (!rows.length) return <p className="admin-muted">No support requests yet.</p>;
  return <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Ticket / Customer</th><th>Issue</th><th>Received</th><th>Priority</th><th>Status</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td><b>{r.ticket_code}</b><small>{r.name}<br/>{r.email}</small></td><td>{r.topic}<small className="request-message">{r.message}</small></td><td>{new Date(r.created_at).toLocaleDateString()}</td><td><select value={r.priority} onChange={e=>onUpdate(r.id,{priority:e.target.value})}><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option><option value="urgent">Urgent</option></select></td><td><select value={r.status} onChange={e=>onUpdate(r.id,{status:e.target.value})}>{Object.entries(statusLabels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></td></tr>)}</tbody></table></div>;
}
