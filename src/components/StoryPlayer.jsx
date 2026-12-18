// Journey video: one continuous animated film of the example client, built in code.
// It plays by itself from start to end with one timeline (scrub, play/pause, replay).
// To use a real video file instead, put it in /public (e.g. public/journey.mp4) and set VIDEO_SRC.
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { Play, Pause, RotateCcw, Maximize2, CalendarCheck, Mail, FileText, PenLine, BadgeCheck, Globe, ShoppingBag, Bell, Check, Volume2, VolumeX } from 'lucide-react'
import { Mark, Word } from './Logo'
import Girl from './Girl'

export const VIDEO_SRC = '' // e.g. 'journey.mp4'
// Voiceover: one clip per segment (intro, 7 scenes, outro). Each segment lasts as long as its voice + a short pause.
const VO = Object.values(import.meta.glob('../assets/vo/vo*.mp3', { eager: true, import: 'default' }))
const VO_LEN = [5.18, 5.85, 4.16, 6.42, 4.71, 5.44, 4.65, 5.25, 4.48]
const LEAD = 0.35 // seconds of silence before the voice starts in each segment
const DUR = VO_LEN.map(d => Math.max(4.6, d + LEAD + 0.75))
const START = DUR.map((_, i) => DUR.slice(0, i).reduce((a, b) => a + b, 0))
const segAt = t => { let i = 0; while (i < DUR.length - 1 && t >= START[i + 1]) i++; return i }
const pop = (d = 0) => ({ initial: { opacity: 0, y: 24, scale: 0.9 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: 'spring', stiffness: 260, damping: 20, delay: d } })
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

const SCENES = [
  { say: 'I have 7 lakh and a bags idea!', t: 'Day 1', c: 'Hiba has PKR 7 lakh and an idea for a bags brand. She books a free call on Aghaaz.',
    v: () => (
      <div className="sc-cal">
        <motion.div className="sc-card" {...pop(0.1)}><b>December</b>
          <div className="cal">{Array.from({ length: 14 }, (_, i) => <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1, background: i === 9 ? '#C8FF2E' : '#262626', color: i === 9 ? '#0A0A0A' : '#ccc' }} transition={{ delay: 0.2 + i * 0.04 + (i === 9 ? 0.9 : 0) }}>{i + 8}</motion.span>)}</div>
        </motion.div>
        <motion.div className="sc-pill" {...pop(1.6)}><CalendarCheck size={18} /> Free call booked · 3:00 pm</motion.div>
      </div>) },
  { say: 'My plan file is here.', t: 'Day 3', c: 'Two days after the call, her full plan file and terms arrive by email.',
    v: () => (
      <div className="sc-mail">
        <motion.div className="sc-card wide" {...pop(0.1)}>
          <div className="row"><span className="sc-ic"><Mail size={18} /></span><div><b>Aghaaz · Your plan file is ready</b><small>Recommendation: proceed</small></div></div>
          <motion.div className="att" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 }}><FileText size={18} /> Noor_Bags_Plan.pdf · 10 sections</motion.div>
          {['Target customers', 'Vendor options', 'Use of investment', 'Six-month roadmap'].map((s, i) => <motion.div key={s} className="ln2" initial={{ width: 0 }} animate={{ width: `${88 - i * 12}%` }} transition={{ delay: 1.3 + i * 0.2, duration: 0.6 }}><span>{s}</span></motion.div>)}
        </motion.div>
      </div>) },
  { say: 'Signed. I stay the owner!', t: 'Week 1', c: 'She signs one agreement and pays 12% for launch: PKR 84,000. She stays the owner.',
    v: () => (
      <div className="sc-sign">
        <motion.div className="sc-card" {...pop(0.1)}><b>Service agreement</b><small>Client owns the business and brand</small>
          <svg viewBox="0 0 200 60" className="sig"><motion.path d="M10 40 C 30 5, 45 55, 60 30 S 90 10, 100 35 S 140 50, 150 25 S 180 20, 190 38" fill="none" stroke="#C8FF2E" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 1.4 }} /></svg>
          <span className="mute" style={{ fontSize: 12 }}><PenLine size={12} /> Hiba Khan</span>
        </motion.div>
        <motion.div className="sc-pay" {...pop(2)}><small>Launch fee paid</small><b>PKR 84,000</b></motion.div>
      </div>) },
  { say: 'This vendor looks perfect.', t: 'Months 1–2', c: 'Aghaaz tests vendors with sample orders. She approves the best one on her portal.',
    v: () => (
      <div className="sc-vend">
        {[['Workshop A', 'PKR 2,900 / bag'], ['Lahore bags workshop', 'PKR 2,400 / bag'], ['Workshop C', 'PKR 2,650 / bag']].map((x, i) => (
          <motion.div key={x[0]} className={`sc-card v ${i === 1 ? 'win' : ''}`} {...pop(0.15 + i * 0.15)}>
            <span className="sc-ic"><ShoppingBag size={18} /></span><b>{x[0]}</b><small>{x[1]}</small>
            {i === 1 && <motion.span className="stamp" initial={{ scale: 2.2, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: -8 }} transition={{ delay: 1.7, type: 'spring', stiffness: 300, damping: 14 }}><BadgeCheck size={16} /> Approved</motion.span>}
          </motion.div>))}
      </div>) },
  { say: 'I love the packaging!', t: 'Months 2–4', c: 'The brand comes to life: name, logo, colours and packaging, each one approved by her.',
    v: () => (
      <div className="sc-brand">
        <motion.div className="box3" initial={{ rotateY: -90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <motion.span className="nb" initial={{ letterSpacing: '0.6em', opacity: 0 }} animate={{ letterSpacing: '0.12em', opacity: 1 }} transition={{ delay: 0.9, duration: 1 }}>NOOR</motion.span><small>handbags</small>
        </motion.div>
        <div className="sw">{['#E9D8C4', '#2B2B2B', '#B4846C', '#C8FF2E'].map((c, i) => <motion.span key={c} style={{ background: c }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.4 + i * 0.12, type: 'spring' }} />)}</div>
      </div>) },
  { say: 'My store looks amazing.', t: 'Month 4', c: 'Her online store is built, with product pages, payments and courier set up.',
    v: () => (
      <div className="sc-web">
        <motion.div className="browser" {...pop(0.1)}>
          <div className="bar"><i /><i /><i /><span><Globe size={11} /> noorbags.pk</span></div>
          <motion.div className="hero2" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.6, duration: 0.6 }}><b>NOOR</b><small>New collection</small></motion.div>
          <div className="prods">{[0, 1, 2, 3].map(i => <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 + i * 0.15 }}><span /><i /><em>PKR 4,{5 + i}00</em></motion.div>)}</div>
        </motion.div>
      </div>) },
  { say: 'Orders are coming in!', t: 'Months 4–6', c: 'Meta ads go live, orders start coming in, and Aghaaz handles delivery and support.',
    v: () => (
      <div className="sc-orders">
        {[['New order #1001', 'Lahore · COD'], ['New order #1002', 'Karachi · card'], ['New order #1003', 'Islamabad · COD']].map((o, i) => (
          <motion.div key={o[0]} className="sc-card note2" initial={{ opacity: 0, x: 80 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.7, type: 'spring', stiffness: 220, damping: 20 }}>
            <span className="sc-ic"><Bell size={16} /></span><div><b>{o[0]}</b><small>{o[1]}</small></div><Check size={18} className="lime" />
          </motion.div>))}
        <motion.div className="sc-pill" {...pop(2.5)}>The brand is live · moving to Aghaaz Grow</motion.div>
      </div>) },
]

const TOTAL = START[DUR.length - 1] + DUR[DUR.length - 1]

function Frame({ k }) {
  if (k < 0) return (
    <motion.div key="intro" className="scene center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.6 }}>
      <motion.div className="bigmark" initial={{ scale: 0.3, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 12 }}><Mark animate /></motion.div>
      <motion.h3 className="ttl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>Meet Hiba.</motion.h3>
      <motion.p className="mute" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>From an idea to a live bags brand in six months</motion.p>
    </motion.div>
  )
  if (k >= SCENES.length) return (
    <motion.div key="outro" className="scene center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <motion.div className="bigmark" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}><Mark /></motion.div>
      <motion.h3 className="ttl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>Your idea. <span className="lime">Our execution.</span></motion.h3>
      <motion.p className="mute" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>Book your free consultation at Aghaaz</motion.p>
    </motion.div>
  )
  const S = SCENES[k]
  return (
    <motion.div key={k} className="scene" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      <motion.span className="when" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>{S.t}</motion.span>
      <div className="vis">{S.v()}</div>
      <motion.p className="cap" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>{S.c}</motion.p>
    </motion.div>
  )
}

export default function StoryPlayer() {
  const [t, setT] = useState(0), [playing, setPlaying] = useState(false)
  const ref = useRef(null), stage = useRef(null), tRef = useRef(0), userPaused = useRef(false)
  const inView = useInView(ref, { amount: 0.45 })
  const [muted, setMuted] = useState(true)
  const audios = useRef(null), timer = useRef(null)
  const stopAudio = () => { clearTimeout(timer.current); audios.current?.forEach(a => { a.pause() }) }
  // plays the voice clip that belongs to the current moment of the video
  const syncAudio = (time, isPlaying, isMuted) => {
    stopAudio()
    if (!isPlaying || isMuted) return
    if (!audios.current) audios.current = VO.map(src => { const a = new Audio(src); a.preload = 'auto'; return a })
    const i = segAt(Math.min(time, TOTAL - 0.001)), a = audios.current[i], off = time - START[i] - LEAD
    if (!a || off >= VO_LEN[i]) return
    const go = () => { try { a.currentTime = Math.max(0, off); a.play().catch(() => setMuted(true)) } catch { /* audio blocked */ } }
    if (off < 0) timer.current = setTimeout(() => { a.currentTime = 0; a.play().catch(() => setMuted(true)) }, -off * 1000); else go()
  }
  useEffect(() => () => stopAudio(), [])
  // starts by itself when it comes into view; pauses off screen and carries on when you come back
  useEffect(() => {
    if (inView && !userPaused.current && tRef.current < TOTAL) setPlaying(true)
    if (!inView) setPlaying(false)
  }, [inView])
  useEffect(() => {
    if (!playing) return
    let raf, last = performance.now()
    const tick = now => {
      const nt = Math.min(TOTAL, tRef.current + (now - last) / 1000); last = now
      tRef.current = nt; setT(nt)
      if (nt >= TOTAL) { setPlaying(false); return }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])
  const segNow = segAt(Math.min(t, TOTAL - 0.001))
  useEffect(() => { syncAudio(tRef.current, playing, muted) }, [segNow, playing, muted]) // eslint-disable-line react-hooks/exhaustive-deps
  const seek = v => { tRef.current = v; setT(v); syncAudio(v, playing, muted) }
  const ended = t >= TOTAL
  const toggle = () => { if (ended) { seek(0); userPaused.current = false; setPlaying(true); return } userPaused.current = playing; setPlaying(p => !p) }
  const seg = segAt(Math.min(t, TOTAL - 0.001)), k = seg - 1
  const S = SCENES[k]
  const showGirl = k >= 0 && k < SCENES.length
  const full = () => { const el = stage.current; try { (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el) } catch { /* not allowed */ } }

  if (VIDEO_SRC) return <video className="player" src={VIDEO_SRC} controls autoPlay muted playsInline style={{ width: '100%', borderRadius: 26 }} />

  return (
    <div className="player" ref={ref}>
      <div className="stage" ref={stage} onClick={toggle}>
        <motion.div className="kb" animate={{ scale: playing ? [1, 1.04] : 1 }} transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }} />
        <div className="brandtag"><Mark /><Word /></div>
        <AnimatePresence>
          {showGirl && (
            <motion.div className="girlbox" initial={{ x: -140, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -140, opacity: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
              <AnimatePresence mode="wait">
                <motion.div key={k} className="bubble" initial={{ opacity: 0, scale: 0.6, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', stiffness: 380, damping: 22, delay: 0.4 }}>{S?.say}</motion.div>
              </AnimatePresence>
              <Girl wave={k === 0 || k === SCENES.length - 1} />
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait"><Frame k={k} key={k} /></AnimatePresence>
        <AnimatePresence>{muted && <motion.button className="tapsound" onClick={e => { e.stopPropagation(); setMuted(false); if (!playing && !ended) { userPaused.current = false; setPlaying(true) } }}
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}><Volume2 size={16} /> Tap for voiceover</motion.button>}</AnimatePresence>
        <AnimatePresence>{!playing && <motion.span className={`bigplay ${ended ? 'end' : ''}`} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.3 }}>{ended ? <RotateCcw /> : <Play />}</motion.span>}</AnimatePresence>
      </div>
      <div className="ctrl">
        <button className="pp" onClick={toggle} aria-label={playing ? 'Pause' : ended ? 'Replay' : 'Play'}>{playing ? <Pause size={18} /> : ended ? <RotateCcw size={18} /> : <Play size={18} />}</button>
        <span className="time">{fmt(t)} / {fmt(TOTAL)}</span>
        <input className="seek" type="range" min="0" max={TOTAL} step="0.05" value={t} aria-label="Video timeline"
          style={{ background: `linear-gradient(90deg,#C8FF2E ${(t / TOTAL) * 100}%,#333 ${(t / TOTAL) * 100}%)` }}
          onChange={e => seek(+e.target.value)} />
        <button onClick={() => setMuted(m => !m)} aria-label={muted ? 'Turn voiceover on' : 'Mute voiceover'} className={muted ? '' : 'snd'}>{muted ? <VolumeX size={16} /> : <Volume2 size={16} />}</button>
        <button onClick={full} aria-label="Full screen"><Maximize2 size={16} /></button>
      </div>
    </div>
  )
}
