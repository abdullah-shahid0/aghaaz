import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { LayoutGrid, CheckCircle2, FileText, Wallet, MessageSquare, BarChart3, LogOut, Send } from 'lucide-react'
import { ROAD, pkr, store } from '../data'
import { CountUp, ease } from '../components/fx'
import { useToast } from '../components/Toast'
import { useGo } from '../useGo'

// Sample project shown in the demo portal
const APS = [
  ['logo', 'Logo and brand colours', 'Three logo directions prepared by our designer. Pick one or ask for changes.', 'Month 3'],
  ['pack', 'Packaging design', 'Box and tissue design for your bags, with a printer quote of PKR 85 per box.', 'Month 3'],
  ['photo', 'Product photo shoot plan', '12 products, white background and 4 lifestyle shots.', 'Month 3'],
  ['vendor', 'Main vendor: Lahore bags workshop', 'Sample order passed check. Minimum order 50 pieces, PKR 2,400 per bag.', 'Month 2'],
]
const DOCS = [['Plan file (honest recommendation: proceed)', 'PDF · sent by email on day 3'], ['Service agreement and confidentiality terms', 'Signed · week 1'], ['Six-month roadmap', 'Updated this week'], ['Vendor comparison sheet', '3 vendors, 1 approved'], ['Brand guidelines draft', 'Waiting for logo approval']]
const BUD = [['Aghaaz Launch fee', 84000, 84000], ['First stock of bags', 300000, 120000], ['Packaging and photography', 35000, 12000], ['Meta advertising', 100000, 0], ['Domain, hosting, courier', 16000, 9500]]
const MS0 = [['them', 'Assalam o Alaikum! Three logo directions are ready in Approvals. Take your time.', 'Sara, project lead · 10:12'], ['me', 'Thanks! I like option 2, will check with my sister tonight.', 'You · 10:40'], ['them', 'Perfect. Packaging design depends on the logo, so we will start that once you approve.', 'Sara · 10:42']]
const TABS = [['overview', LayoutGrid, 'Overview'], ['approvals', CheckCircle2, 'Approvals'], ['documents', FileText, 'Documents'], ['budget', Wallet, 'Budget'], ['messages', MessageSquare, 'Messages'], ['grow', BarChart3, 'Grow']]
const list = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }, row = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } }

export default function Portal() {
  const go = useGo(), toast = useToast()
  const [ps, setPs] = useState(() => store.get('portal', { in: false, name: '', ap: {}, msgs: MS0 }))
  const [tab, setTab] = useState('overview')
  const [login, setLogin] = useState(() => { const b = store.get('booking', null); return { email: b?.email || '', name: b?.name || '' } })
  const [lerr, setLerr] = useState('')
  const [msg, setMsg] = useState('')
  const chatRef = useRef(null)
  const booking = store.get('booking', null)
  useEffect(() => { store.set('portal', ps) }, [ps])
  useEffect(() => { chatRef.current?.scrollTo({ top: 99999, behavior: 'smooth' }) }, [ps.msgs, tab])
  const pend = APS.filter(a => !ps.ap[a[0]]).length
  const setAp = (k, v) => setPs(s => { const ap = { ...s.ap }; if (v) ap[k] = v; else delete ap[k]; return { ...s, ap } })
  const now = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  const send = text => {
    setPs(s => ({ ...s, msgs: [...s.msgs, ['me', text, 'You · ' + now()]] }))
    setTimeout(() => setPs(s => ({ ...s, msgs: [...s.msgs, ['them', 'Thanks, noted. I will get back to you shortly.', 'Sara · ' + now()]] })), 1100)
  }

  if (!ps.in) return (
    <div className="page"><div className="wrap">
      <motion.form className="login box" initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, ease }} noValidate
        onSubmit={e => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(login.email)) return setLerr('Please enter a valid email.'); setPs(s => ({ ...s, in: true, name: login.name.trim() || 'Founder' })) }}>
        <h2 style={{ fontSize: 28 }}>Client portal</h2>
        <p className="mute" style={{ margin: '10px 0 22px' }}>See progress, approve each step and message your project lead.</p>
        <label htmlFor="lEmail">Email</label>
        <input className={`f ${lerr ? 'err' : ''}`} id="lEmail" type="email" value={login.email} onChange={e => setLogin(l => ({ ...l, email: e.target.value }))} placeholder="you@email.com" />
        {lerr && <div className="em">{lerr}</div>}
        <label htmlFor="lName" style={{ marginTop: 16 }}>Your name</label>
        <input className="f" id="lName" value={login.name} onChange={e => setLogin(l => ({ ...l, name: e.target.value }))} placeholder="e.g. Hiba Khan" />
        <motion.button whileTap={{ scale: 0.97 }} className="btn p" style={{ width: '100%', marginTop: 22 }}>Open portal</motion.button>
        <p className="mute" style={{ fontSize: 13, marginTop: 16 }}>Demo: any email works and shows a sample project.</p>
      </motion.form>
    </div></div>
  )

  const tag = k => ps.ap[k] === 'ok' ? <span className="st2 ok">Approved</span> : ps.ap[k] === 'ch' ? <span className="st2 ch">Changes requested</span> : <span className="st2 wt">Waiting for you</span>
  const ap = (a, short) => (
    <motion.div layout key={a[0]} variants={row} exit={{ opacity: 0, height: 0 }} className="ap">
      <div><b>{a[1]}</b> {!short && <small className="mute">· {a[3]}</small>}<p className="mute" style={{ fontSize: 14 }}>{a[2]}</p>{!short && tag(a[0])}</div>
      <div className="bt">
        {ps.ap[a[0]] ? <button className="btn g" onClick={() => setAp(a[0])}>Undo</button> : <>
          {!short && <button className="btn g" onClick={() => { setAp(a[0], 'ch'); send('I would like some changes on: ' + a[1]); setTab('messages'); toast('Change request sent to your project lead') }}>Request changes</button>}
          <motion.button whileTap={{ scale: 0.92 }} className="btn p" onClick={() => { setAp(a[0], 'ok'); toast('Approved. Our team will move forward.') }}>Approve</motion.button></>}
      </div>
    </motion.div>
  )
  const used = BUD.reduce((a, b) => a + b[2], 0), planned = BUD.reduce((a, b) => a + b[1], 0)

  const views = {
    overview: <>
      <motion.div className="kp" variants={list} initial="hidden" animate="show">
        <motion.div variants={row} className="lm"><small>Setup progress</small><b>Month 3 / 6</b></motion.div>
        <motion.div variants={row}><small>Waiting for approval</small><b>{pend}</b></motion.div>
        <motion.div variants={row}><small>Approved items</small><b><CountUp to={APS.length - pend + 6} /></b></motion.div>
        <motion.div variants={row}><small>Budget used</small><b><CountUp to={Math.round(used / 700000 * 100)} suffix="%" /></b></motion.div>
      </motion.div>
      <motion.div className="card" variants={row} initial="hidden" animate="show"><h3>Your roadmap</h3>
        <motion.div className="mo" variants={list} initial="hidden" animate="show">{ROAD.map((r, i) => <motion.div variants={row} key={r[0]} className={i < 2 ? 'd' : i === 2 ? 'c' : ''}><b>{r[1]}</b>{r[0]}</motion.div>)}</motion.div>
      </motion.div>
      <div className="card"><div className="ph"><h3>Needs your decision</h3><button className="btn g" style={{ minHeight: 44 }} onClick={() => setTab('approvals')}>See all</button></div>
        <motion.div variants={list} initial="hidden" animate="show"><AnimatePresence>{APS.filter(a => !ps.ap[a[0]]).slice(0, 2).map(a => ap(a, true))}</AnimatePresence></motion.div>
        {!pend && <p className="mute" style={{ marginTop: 12 }}>All caught up. Nothing is waiting for you.</p>}
      </div>
    </>,
    approvals: <div className="card"><h3>Approvals</h3><p className="mute" style={{ fontSize: 14, marginTop: 6 }}>We suggest, you approve. Work moves forward only after your decision.</p>
      <motion.div variants={list} initial="hidden" animate="show"><LayoutGroup>{APS.map(a => ap(a))}</LayoutGroup></motion.div></div>,
    documents: <div className="card"><h3>Documents</h3><motion.div variants={list} initial="hidden" animate="show">{DOCS.map(d => (
      <motion.div variants={row} className="doc" key={d[0]}><span className="ic dk"><FileText /></span><div><b>{d[0]}</b><small>{d[1]}</small></div><button className="btn g" style={{ minHeight: 44 }} onClick={() => toast('Document preview is not part of this demo')}>View</button></motion.div>))}</motion.div></div>,
    budget: <>
      <motion.div className="kp" variants={list} initial="hidden" animate="show">
        <motion.div variants={row} className="lm"><small>Total investment</small><b>7 lakh</b></motion.div>
        <motion.div variants={row}><small>Planned</small><b>{(planned / 1e5).toFixed(2)}L</b></motion.div>
        <motion.div variants={row}><small>Spent so far</small><b>{(used / 1e5).toFixed(2)}L</b></motion.div>
        <motion.div variants={row}><small>Grow reserve</small><b>1.65L</b></motion.div>
      </motion.div>
      <div className="card"><h3 style={{ marginBottom: 18 }}>Spent vs planned</h3><div className="split">{BUD.map((b, i) => (
        <div className="sr a" key={b[0]}><div className="h"><span>{b[0]}</span><b>{pkr(b[2])} / {pkr(b[1])}</b></div><div className="t"><motion.i initial={{ width: 0 }} animate={{ width: `${b[2] / b[1] * 100}%` }} transition={{ duration: 1, ease, delay: i * 0.08 }} /></div></div>))}</div>
        <p className="note">Stock, ads and courier charges are paid by you and go to your business, not to Aghaaz.</p></div>
    </>,
    messages: <div className="card"><h3>Messages with your project lead</h3>
      <div className="chat" ref={chatRef} style={{ marginTop: 16 }}>
        <AnimatePresence initial={false}>{ps.msgs.map((m, i) => (
          <motion.div key={i} className={`msg ${m[0] === 'me' ? 'me' : 'them'}`} initial={{ opacity: 0, y: 12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 28 }}>{m[1]}<small>{m[2]}</small></motion.div>))}</AnimatePresence>
      </div>
      <form className="cin" onSubmit={e => { e.preventDefault(); if (msg.trim()) { send(msg.trim()); setMsg('') } }}>
        <input className="f" value={msg} onChange={e => setMsg(e.target.value)} placeholder="Write a message…" aria-label="Message" />
        <motion.button whileTap={{ scale: 0.9 }} className="btn p" aria-label="Send"><Send /></motion.button>
      </form></div>,
    grow: <div className="card lock"><motion.span className="ic dk" style={{ margin: '0 auto', width: 64, height: 64 }} animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity }}><BarChart3 /></motion.span>
      <h3 style={{ color: '#fff', margin: '16px 0 8px' }}>Grow dashboard unlocks after launch</h3>
      <p>Once your store is live (month 6), you will see orders, sales, ad results and support tickets here, with your monthly Grow report.</p>
      <button className="btn p" style={{ marginTop: 20 }} onClick={() => go('packages')}>About Aghaaz Grow</button></div>,
  }

  return (
    <div className="page"><div className="wrap">
      <motion.div className="ph" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
        <div><p className="mute" style={{ fontSize: 14 }}>Assalam o Alaikum, {ps.name.split(' ')[0]}</p>
          <h2 style={{ fontSize: 'clamp(24px,3vw,36px)', marginTop: 6 }}>Noor Bags · launch project</h2>
          <p className="mute" style={{ fontSize: 13, marginTop: 6 }}>Sample project for the demo{booking ? ` · your consultation: ${booking.when}` : ''}</p></div>
        <button className="btn g" style={{ minHeight: 44 }} onClick={() => setPs(s => ({ ...s, in: false }))}><LogOut /> Sign out</button>
      </motion.div>
      <div className="pgrid">
        <nav className="side2" aria-label="Portal sections">
          {TABS.map(([id, I, t]) => (
            <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
              {tab === id && <motion.span layoutId="ptab" className="act-bg" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <I />{t}{id === 'approvals' && pend > 0 && <motion.span key={pend} className="cnt" initial={{ scale: 1.6 }} animate={{ scale: 1 }}>{pend}</motion.span>}
            </button>
          ))}
        </nav>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease }}>{views[tab]}</motion.div>
        </AnimatePresence>
      </div>
    </div></div>
  )
}
