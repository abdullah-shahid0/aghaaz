import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Check, ArrowRight, BadgeCheck, Bell } from 'lucide-react'
import { ROAD } from '../data'
import { SplitWords, Magnetic, ease } from '../components/fx'
import { useGo } from '../useGo'

export default function Hero() {
  const go = useGo()
  const reduce = useReducedMotion()
  const [cur, setCur] = useState(2)
  // the demo roadmap advances by itself to show the approve-and-move-forward idea
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setCur(c => (c >= 5 ? 1 : c + 1)), 2600)
    return () => clearInterval(t)
  }, [reduce])
  const bx = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 }), by = useSpring(useMotionValue(0), { stiffness: 40, damping: 20 })
  const { scrollY } = useScroll()
  const cardY = useTransform(scrollY, [0, 600], [0, -60])
  const onMove = e => { const r = e.currentTarget.getBoundingClientRect(); bx.set(e.clientX - r.left - 310); by.set(e.clientY - r.top - 310) }

  return (
    <section className="hero" id="home" onMouseMove={onMove}>
      <div className="gridbg" />
      <motion.div className="blob" style={{ x: bx, y: by }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }} />
      <div className="wrap hero-g">
        <div>
          <motion.div className="kick" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>آغاز · a beginning</motion.div>
          <h1><SplitWords text="You bring the idea and the investment." delay={0.25} /> <SplitWords text="We build the business." className="lime" delay={0.7} /></h1>
          <motion.p className="sub" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 1.05 }}>
            Aghaaz is one partner for first-time founders in Pakistan. We find your vendor, build your brand and online store, run your ads and handle orders, while you approve every step and stay the owner.
          </motion.p>
          <motion.div className="ctas" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 1.2 }}>
            <Magnetic><button className="btn p" onClick={() => go('book')}>Book a free consultation <ArrowRight /></button></Magnetic>
            <button className="btn g" onClick={() => go('how')}>See how it works</button>
          </motion.div>
          <motion.div className="chips" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.45, duration: 0.8 }}>
            <span><i />First call is free</span><span><i />Plan file in 2 days</span><span><i />Full setup in 6 months</span>
          </motion.div>
        </div>

        <motion.div style={{ y: cardY, position: 'relative' }} initial={{ opacity: 0, y: 60, rotateX: 12 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ duration: 1.1, ease, delay: 0.4 }}>
          <div className="journey" aria-label="Example project roadmap">
            <div className="top"><b>Your 6‑month roadmap</b><span className="tag">Example project</span></div>
            <div className="jl">
              {ROAD.slice(0, 5).map((r, i) => {
                const st = i < cur ? 'd' : i === cur ? 'c' : ''
                return (
                  <motion.div layout key={r[0]} className={`jr ${st}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.08, duration: 0.6, ease }}>
                    <span className="n">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span key={st === 'd' ? 'ok' : 'n'} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 20 }}>
                          {st === 'd' ? <Check size={18} strokeWidth={3} /> : i + 1}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                    <div><b>{r[0]}</b><small>{r[1]}</small></div>
                    <span className={`tag ${st === 'd' ? 'l' : ''}`}>{st === 'd' ? 'Approved' : st === 'c' ? 'Awaiting you' : 'Next'}</span>
                  </motion.div>
                )
              })}
            </div>
            <div className="tbar"><motion.i animate={{ width: `${((cur) / 6) * 100}%` }} transition={{ duration: 0.8, ease }} /></div>
            <small className="mute">Month {cur + 1} of 6 · nothing moves forward without your approval</small>
          </div>
          <motion.div className="float" style={{ left: -34, top: 70 }} animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}><BadgeCheck />Vendor approved</motion.div>
          <motion.div className="float" style={{ right: -20, bottom: 40, background: '#fff' }} animate={reduce ? {} : { y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}><Bell />Plan file sent</motion.div>
        </motion.div>
      </div>
    </section>
  )
}
