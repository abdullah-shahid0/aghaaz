import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, CalendarCheck, Check } from 'lucide-react'
import { CATS, store } from '../data'
import { ease } from '../components/fx'
import { useToast } from '../components/Toast'
import { useGo } from '../useGo'

const CL = [...CATS.map(c => c[1]), 'Something else', 'Existing brand (premium)']
const SLOTS = ['10:00 am', '11:00 am', '12:00 pm', '2:00 pm', '3:00 pm', '4:00 pm', '5:00 pm', '6:00 pm']
const dk = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
const dl = d => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
const LABELS = ['Your idea', 'Pick a time', 'Confirm']

export default function Book() {
  const go = useGo(), toast = useToast()
  const loc = useLocation()
  const [step, setStep] = useState(1), [dir, setDir] = useState(1)
  const [f, setF] = useState({ cat: loc.state?.cat || '', name: '', city: 'Lahore', phone: '', email: '', inv: 'PKR 5 to 10 lakh', when: 'In 3 to 6 months', idea: '', worry: '', day: '', slot: '', agree: false })
  const [err, setErr] = useState({})
  const [done, setDone] = useState(null)
  const up = (k, v) => setF(s => ({ ...s, [k]: v }))
  const days = useMemo(() => { const out = [], d = new Date(); d.setDate(d.getDate() + 1); while (out.length < 12) { if (d.getDay() !== 0) out.push(new Date(d)); d.setDate(d.getDate() + 1) } return out }, [])
  const dayObj = days.find(d => dk(d) === f.day)
  const booked = i => { if (!f.day) return false; const seed = f.day.split('-').reduce((a, b) => a + +b, 0); return (i * 7 + seed) % 5 === 0 }

  const validate = () => {
    const e = {}
    if (step === 1) {
      if (!f.cat) e.cat = 'Choose what you want to launch.'
      if (f.name.trim().length < 2) e.name = 'Please enter your name.'
      if (f.phone.replace(/\D/g, '').length < 10) e.phone = 'Please enter a valid phone number.'
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email.'
      if (f.idea.trim().length < 15) e.idea = 'Tell us a little about your idea (at least 15 characters).'
    }
    if (step === 2 && !(f.day && f.slot)) e.slot = 'Please pick a day and a time.'
    if (step === 3 && !f.agree) e.agree = 'Please tick the box to continue.'
    setErr(e); return !Object.keys(e).length
  }
  const move = n => { setDir(n > step ? 1 : -1); setStep(n); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const submit = e => {
    e.preventDefault()
    if (!validate()) return
    if (step < 3) return move(step + 1)
    const bk = { cat: f.cat, name: f.name.trim(), email: f.email.trim(), when: `${dl(dayObj)}, ${f.slot}`, inv: f.inv }
    store.set('booking', bk); setDone(bk); toast('Consultation booked')
  }
  const field = (k, label, props = {}, full) => (
    <div className={full ? 'full' : ''}>
      <label htmlFor={'b-' + k}>{label}</label>
      {props.as === 'textarea' ? <textarea id={'b-' + k} className={`f ${err[k] ? 'err' : ''}`} value={f[k]} onChange={e => up(k, e.target.value)} placeholder={props.placeholder} />
        : props.options ? <select id={'b-' + k} className="f" value={f[k]} onChange={e => up(k, e.target.value)}>{props.options.map(o => <option key={o}>{o}</option>)}</select>
          : <input id={'b-' + k} className={`f ${err[k] ? 'err' : ''}`} value={f[k]} onChange={e => up(k, e.target.value)} {...props} />}
      <AnimatePresence>{err[k] && <motion.div className="em" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{err[k]}</motion.div>}</AnimatePresence>
    </div>
  )
  const slide = { enter: d => ({ x: d * 60, opacity: 0 }), center: { x: 0, opacity: 1 }, exit: d => ({ x: d * -60, opacity: 0 }) }

  return (
    <div className="page"><div className="wrap">
      <button className="back" onClick={() => go('home')}><ArrowLeft size={18} /> Back to home</button>
      <motion.h2 style={{ marginTop: 16 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>Book your free consultation</motion.h2>
      <p className="mute" style={{ marginTop: 10 }}>Aghaaz Insight · 30‑minute video call · honest advice, no obligation</p>
      <div className="bk">
        <motion.div className="box" layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.1 }}>
          {done ? (
            <motion.div className="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}>
              <motion.div className="ic" style={{ width: 84, height: 84, margin: '0 auto 22px' }} initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.15 }}><CalendarCheck size={38} /></motion.div>
              <h2 style={{ fontSize: 28 }}>You're booked, {done.name.split(' ')[0]}.</h2>
              <p className="mute" style={{ margin: '14px auto 24px', maxWidth: 460 }}>Your free consultation is on <b style={{ color: '#fff' }}>{done.when}</b>. A video link will be sent to {done.email}. Your plan file follows within 2 days of the call.</p>
              <div className="ctas" style={{ justifyContent: 'center' }}><button className="btn p" onClick={() => go('portal')}>Open my client portal</button><button className="btn g" onClick={() => go('home')}>Back to home</button></div>
              <p className="mute" style={{ fontSize: 13, marginTop: 20 }}>Demo site: no booking is actually sent.</p>
            </motion.div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="prog">{LABELS.map((l, i) => (
                <div key={l} className={i < step ? 'on' : ''}><div className="tk"><motion.i animate={{ width: i < step ? '100%' : '0%' }} transition={{ duration: 0.6, ease }} /></div><small>{i + 1} · {l}</small></div>
              ))}</div>
              <AnimatePresence mode="wait" custom={dir}>
                <motion.div key={step} custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.4, ease }}>
                  {step === 1 && <>
                    <label>What do you want to launch?</label>
                    <div className="pills" style={{ marginBottom: 8 }}>{CL.map(c => <motion.button type="button" whileTap={{ scale: 0.94 }} key={c} className={`chip ${f.cat === c ? 'on' : ''}`} onClick={() => up('cat', c)}>{c}</motion.button>)}</div>
                    {err.cat && <div className="em">{err.cat}</div>}
                    <div className="fg" style={{ marginTop: 18 }}>
                      {field('name', 'Full name', { autoComplete: 'name', placeholder: 'e.g. Hiba Khan' })}
                      {field('city', 'City', { options: ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Other / overseas'] })}
                      {field('phone', 'Phone / WhatsApp', { type: 'tel', autoComplete: 'tel', placeholder: '03xx xxxxxxx' })}
                      {field('email', 'Email (your plan file is sent here)', { type: 'email', autoComplete: 'email', placeholder: 'you@email.com' })}
                      {field('inv', 'How much can you invest?', { options: ['Under PKR 5 lakh', 'PKR 5 to 10 lakh', 'PKR 10 to 20 lakh', 'PKR 20 to 30 lakh', 'Above PKR 30 lakh'] })}
                      {field('when', 'When would you like to launch?', { options: ['As soon as possible', 'In 3 to 6 months', 'Later this year', 'Just exploring'] })}
                      {field('idea', 'Describe your idea in a few sentences', { as: 'textarea', placeholder: 'What will you sell, and to whom?' }, true)}
                      {field('worry', 'What worries you most about starting? (optional)', { placeholder: 'e.g. finding a reliable vendor' }, true)}
                    </div>
                  </>}
                  {step === 2 && <>
                    <label>Pick a day</label>
                    <div className="days">{days.map(d => (
                      <motion.button type="button" whileTap={{ scale: 0.93 }} key={dk(d)} className={`day ${f.day === dk(d) ? 'on' : ''}`} onClick={() => setF(s => ({ ...s, day: dk(d), slot: '' }))}>
                        <small>{d.toLocaleDateString('en-GB', { weekday: 'short' })}</small><b>{d.getDate()}</b><small>{d.toLocaleDateString('en-GB', { month: 'short' })}</small>
                      </motion.button>))}</div>
                    <label style={{ marginTop: 22 }}>Pick a time (Pakistan time)</label>
                    <motion.div className="slots" key={f.day} initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.03 } } }}>
                      {SLOTS.map((s, i) => <motion.button variants={{ h: { opacity: 0, y: 8 }, s: { opacity: 1, y: 0 } }} type="button" key={s} disabled={booked(i)} className={`slot ${f.slot === s ? 'on' : ''}`} onClick={() => up('slot', s)}>{s}</motion.button>)}
                    </motion.div>
                    {err.slot && <div className="em">{err.slot}</div>}
                  </>}
                  {step === 3 && <>
                    <h3 style={{ marginBottom: 12 }}>Check your details</h3>
                    <p className="mute" style={{ marginBottom: 18 }}>Your idea stays confidential. We share it only with the team members working on your project.</p>
                    <label className="chk"><input type="checkbox" checked={f.agree} onChange={e => up('agree', e.target.checked)} /> I understand the consultation is free and Aghaaz does not guarantee sales or profit.</label>
                    {err.agree && <div className="em">{err.agree}</div>}
                  </>}
                </motion.div>
              </AnimatePresence>
              <div className="act">
                {step > 1 ? <button type="button" className="btn g" onClick={() => move(step - 1)}>Back</button> : <span />}
                <motion.button whileTap={{ scale: 0.96 }} type="submit" className="btn p">{step === 3 ? <><Check /> Confirm booking</> : 'Continue'}</motion.button>
              </div>
            </form>
          )}
        </motion.div>
        <motion.aside className="box sum" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease, delay: 0.2 }}>
          <h3>Your booking</h3>
          <dl>{[['Launching', f.cat || 'Not chosen yet'], ['Name', f.name || '–'], ['Investment', f.inv], ['City', f.city], ['Call time', dayObj && f.slot ? `${dl(dayObj)}, ${f.slot}` : 'Not chosen yet']].map(([a, b]) => (
            <div key={a}><dt>{a}</dt><AnimatePresence mode="wait"><motion.dd key={b} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>{b}</motion.dd></AnimatePresence></div>
          ))}</dl>
          <div className="next"><b>What happens next</b><div>1. Free video call with our team</div><div>2. Full plan file by email within 2 days</div><div>3. You decide. Work starts only after you agree and pay</div></div>
        </motion.aside>
      </div>
    </div></div>
  )
}
