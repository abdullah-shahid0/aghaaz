import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Check, ArrowUpRight, Plus, Minus, ArrowRight } from 'lucide-react'
import { PROBLEMS, STEPS, CATS, PACKAGES, JOURNEY, PREMIUM, COMPARE, TRUST, FAQ } from '../data'
import { Reveal, Stagger, Item, Tilt, Magnetic, ease } from '../components/fx'
import { useGo } from '../useGo'
import StoryPlayer from '../components/StoryPlayer'
import { fullSrc } from '../components/Logo'

export function Marquee() {
  const reduce = useReducedMotion()
  const words = ['Your idea', 'Our execution', 'Vendor sourcing', 'Branding', 'Online store', 'Meta ads', 'Order fulfilment', 'Customer support']
  const row = words.map(w => <span key={w}>{w}</span>)
  return (
    <div className="marq" aria-hidden="true">
      <motion.div className="t" animate={reduce ? {} : { x: ['0%', '-50%'] }} transition={{ duration: 28, ease: 'linear', repeat: Infinity }}>{row}{row}</motion.div>
    </div>
  )
}

export function Problem() {
  return (
    <section className="band" id="problem">
      <div className="wrap">
        <div className="two">
          <Reveal>
            <div className="kick">The problem</div>
            <h2>An idea and savings are not enough.</h2>
            <p className="lead">A first-time founder has to find, brief and manage a different provider for every job, without the experience or contacts to do it well. So good ideas get dropped, or savings get wasted.</p>
            <p className="big">6 jobs. 6 providers. <span className="lime">No one in charge.</span></p>
          </Reveal>
          <Stagger className="six" s={0.07}>
            {PROBLEMS.map(([I, t]) => (
              <Item key={t} whileHover={{ y: -6, borderColor: '#C8FF2E' }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                <motion.span className="ic" whileHover={{ rotate: 12, scale: 1.1 }}><I /></motion.span>{t}
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

export function Steps() {
  const go = useGo()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const s = useTransform(scrollYProgress, [0, 1], [0, 1])
  const [mob, setMob] = useState(false)
  useEffect(() => { const m = matchMedia('(max-width:920px)'); const f = () => setMob(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }, [])
  return (
    <section id="how">
      <div className="wrap">
        <Reveal><div className="kick">How Aghaaz works</div><h2>Six simple steps, from idea to a live brand.</h2></Reveal>
        <div className="steps" ref={ref}>
          <div className="ln"><motion.i style={mob ? { scaleY: s, height: '100%' } : { scaleX: s }} /></div>
          {STEPS.map((st, i) => (
            <Reveal key={st[0]} className="st" delay={i * 0.08}>
              <motion.span className="n" whileHover={{ scale: 1.15, rotate: -8 }} transition={{ type: 'spring', stiffness: 400 }}>{i + 1}</motion.span>
              <div><b>{st[0]}</b><p>{st[1]}</p></div>
            </Reveal>
          ))}
        </div>
        <Reveal className="own"><span>You stay the owner. Nothing moves forward without your approval.</span><Magnetic><button className="btn d" onClick={() => go('book')}>Start with step 1 <ArrowRight /></button></Magnetic></Reveal>
      </div>
    </section>
  )
}

export function Categories() {
  const go = useGo()
  return (
    <section className="band" id="launch">
      <div className="wrap">
        <Reveal><div className="kick">What you can launch</div><h2>Consumer product brands, sold online.</h2>
          <p className="lead">We start with one niche because product brands follow similar steps, so checklists, vendors and templates are reused. Pick your category to start booking.</p></Reveal>
        <Stagger className="cg" s={0.06}>
          {CATS.map(([I, n, d]) => (
            <Item as="button" key={n} className="cat" onClick={() => go('book', { cat: n })} whileHover={{ y: -8 }} whileTap={{ scale: 0.97 }}>
              <ArrowUpRight className="go" size={20} />
              <span className="ic dk"><I /></span>
              <div><b>{n}</b><br /><small>{d}</small></div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export function Packages() {
  const go = useGo()
  return (
    <section id="packages">
      <div className="wrap">
        <Reveal><div className="kick">Three service packages</div><h2>Start free. Pay to launch. Grow monthly.</h2></Reveal>
        <Stagger className="pk" s={0.12}>
          {PACKAGES.map(p => (
            <Item key={p.n} style={{ display: 'flex' }}>
              <Tilt className={`pc ${p.hl ? 'hl' : ''}`} style={{ width: '100%' }}>
                {p.hl && <span className="badge">Our core service</span>}
                <h3>{p.n}</h3><p className="who">{p.w}</p>
                <div className="pr">{p.p}</div><p className="per">{p.per}</p>
                <ul>{p.f.map(x => <li key={x}><Check /><span>{x}</span></li>)}</ul>
                <div className="ft">{p.ft}</div>
                {p.paid && <p className="paid">{p.paid}</p>}
                <button className={`btn ${p.hl ? 'd' : 'p'}`} onClick={() => go('book')}>{p.b}</button>
              </Tilt>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export function Story() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  return (
    <section id="example">
      <div className="wrap">
        <Reveal><div className="kick">Example journey</div><h2>A women's bags brand, step by step.</h2></Reveal>
        <Reveal y={40} style={{ marginTop: 40 }}><StoryPlayer /></Reveal>
        <div className="story-g">
          <Reveal className="client" y={40}>
            <h3>The client</h3>
            <ul><li>Wants to start an online women's bags brand</li><li>Has PKR 700,000 (7 lakh)</li><li>Pays 12% for launch: PKR 84,000</li><li>Signs one agreement with Aghaaz</li></ul>
            <p className="q">We suggest. She approves. She stays the owner of the brand.</p>
          </Reveal>
          <div>
            <p className="mute" style={{ fontSize: 13, marginBottom: 6 }}>Fictional example from our business plan</p>
            <div className="tl" ref={ref}>
              <div className="rail"><motion.i style={{ scaleY: scrollYProgress }} /></div>
              {JOURNEY.map((t, i) => (
                <Reveal key={t[0]} className="tr" delay={i * 0.04} y={16}><b>{t[0]}</b><span>{t[1]}</span></Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Premium() {
  const go = useGo()
  return (
    <section className="band" id="premium">
      <div className="wrap two">
        <Reveal>
          <div className="kick">Premium partnership plan · coming later</div>
          <h2>Brand running at a loss? Talk to us.</h2>
          <p className="lead" style={{ marginBottom: 28 }}>If we believe in your brand, Aghaaz puts its own money in and works to turn it around. At that point we stop being only a service provider and become your partner. The amount and profit share are agreed in a written partnership contract.</p>
          <Magnetic><button className="btn p" onClick={() => go('book', { cat: 'Existing brand (premium)' })}>Ask about Premium</button></Magnetic>
        </Reveal>
        <Stagger className="pr3" s={0.12}>
          {PREMIUM.map(([I, b, s]) => (
            <Item key={b} whileHover={{ x: 8 }}><span className="ic"><I /></span><div><b>{b}</b><small>{s}</small></div></Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export function Why() {
  const head = ['Option', 'What they do well', 'Gap for a first-time founder']
  return (
    <section id="why">
      <div className="wrap">
        <Reveal><div className="kick">Why Aghaaz</div><h2>Advice and execution, from one team.</h2></Reveal>
        <div className="why">
          <Reveal>
            <table className="stack">
              <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{COMPARE.map((r, i) => (
                <motion.tr key={r[0]} className={r[0] === 'Aghaaz' ? 'us' : ''} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5, ease }}>
                  {r.map((c, j) => <td key={j} data-l={head[j]}>{c}</td>)}
                </motion.tr>
              ))}</tbody>
            </table>
          </Reveal>
          <Stagger className="trust" s={0.1}>
            {TRUST.map(([I, b, s]) => <Item key={b} whileHover={{ scale: 1.02 }}><span className="ic dk"><I /></span><div><b>{b}</b><small>{s}</small></div></Item>)}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="band" id="faq">
      <div className="wrap">
        <Reveal><div className="kick">Questions</div><h2>Things people ask before they start.</h2></Reveal>
        <Stagger className="fq" s={0.05}>
          {FAQ.map(([q, a], i) => (
            <Item className="qa" key={q}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                {q}<motion.span className="pl" animate={{ rotate: open === i ? 180 : 0 }}>{open === i ? <Minus size={16} /> : <Plus size={16} />}</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && <motion.div className="ans" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}><p>{a}</p></motion.div>}
              </AnimatePresence>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export function Cta() {
  const go = useGo()
  return (
    <section id="contact" style={{ padding: '90px 0' }}>
      <div className="wrap">
        <Reveal y={50}>
          <div className="ctab">
            <motion.div className="ring" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
            <div><h2>Your idea deserves a real beginning.</h2><p style={{ margin: '16px 0 24px', fontWeight: 700 }}>Book a free 30‑minute video consultation. Honest advice, no obligation.</p>
              <Magnetic><button className="btn d" onClick={() => go('book')}>Book my free call <ArrowRight /></button></Magnetic></div>
            <div className="side"><span>hello@aghaaz.pk (sample address)</span><span>Video calls across Pakistan</span><span>Mon to Sat, 10 am to 6 pm</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const go = useGo()
  const cols = [['Services', [['packages', 'Aghaaz Insight'], ['packages', 'Aghaaz Launch'], ['packages', 'Aghaaz Grow'], ['premium', 'Premium plan']]],
    ['Company', [['how', 'How it works'], ['why', 'Why Aghaaz'], ['example', 'Example journey'], ['faq', 'FAQ']]],
    ['Get started', [['book', 'Book a free call'], ['calculator', 'Fee calculator'], ['portal', 'Client portal'], ['contact', 'Contact']]]]
  return (
    <footer>
      <div className="wrap">
        <div className="fgd">
          <div><img src={fullSrc} alt="aghaaz. Your idea. Our execution." className="flogo" /><p>Your idea. Our execution. A launch partner for first-time founders in Pakistan.</p></div>
          {cols.map(([h, ls]) => <div key={h}><h4>{h}</h4>{ls.map(([id, t]) => <button key={t} className="fl" onClick={() => go(id)}>{t}</button>)}</div>)}
        </div>
        <div className="copy"><span>© 2026 Aghaaz. All rights reserved.</span><span>Sales and profit are not guaranteed.</span></div>
      </div>
    </footer>
  )
}
