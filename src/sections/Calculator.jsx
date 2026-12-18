import { useState } from 'react'
import { motion } from 'framer-motion'
import { BUDGET_SPLIT, pkr, usd } from '../data'
import { Reveal, Tween, ease } from '../components/fx'

const PRESETS = [500000, 700000, 1500000, 3000000]

export default function Calculator() {
  const [v, setV] = useState(700000)
  const [text, setText] = useState('700,000')
  const set = n => { n = Math.min(10000000, Math.max(0, n || 0)); setV(n); setText(n.toLocaleString('en-PK')) }

  // Split follows the example client in the business plan (Appendix F)
  const fee = v * 0.12, grow = v >= 600000 ? 165000 : 0, rest = Math.max(0, v - fee - grow), T = BUDGET_SPLIT.reduce((a, b) => a + b[1], 0)
  const rows = [['Aghaaz Launch fee (12%)', fee, true], ...BUDGET_SPLIT.map(([n, w]) => [n, rest * w / T]), ...(grow ? [['Aghaaz Grow, first 3 months', grow]] : [])]

  return (
    <section className="band" id="calculator">
      <div className="wrap">
        <Reveal><div className="kick">Launch fee calculator</div><h2>See where your investment goes.</h2></Reveal>
        <div className="cl">
          <Reveal className="box">
            <label htmlFor="invIn">How much can you invest? (PKR)</label>
            <div className="inv"><span>PKR</span>
              <input id="invIn" inputMode="numeric" value={text} onChange={e => { setText(e.target.value); const n = +e.target.value.replace(/\D/g, ''); setV(Math.min(10000000, n)) }} onBlur={() => set(v)} />
            </div>
            <input type="range" min="500000" max="3000000" step="50000" value={Math.min(3000000, Math.max(500000, v))} onChange={e => set(+e.target.value)} aria-label="Investment slider" />
            <div className="rl"><span>5 lakh</span><span>30 lakh</span></div>
            <div className="presets">
              {PRESETS.map(p => <motion.button whileTap={{ scale: 0.92 }} key={p} className={`chip ${v === p ? 'on' : ''}`} onClick={() => set(p)}>{p / 1e5} lakh</motion.button>)}
            </div>
            <motion.div className="fee" layout>
              <small>Aghaaz Launch fee (12%)</small>
              <div className="v"><Tween value={fee} format={pkr} /></div>
              <p>About {usd(fee)} · <Tween value={v - fee} format={pkr} /> stays for your business</p>
            </motion.div>
          </Reveal>
          <Reveal className="box" delay={0.1}>
            <h3 style={{ marginBottom: 22 }}>One way to use it</h3>
            <div className="split">
              {rows.map(([n, a, acc]) => (
                <div key={n} className={`sr ${acc ? 'a' : ''}`}>
                  <div className="h"><span>{n}</span><b><Tween value={a} format={pkr} /></b></div>
                  <div className="t"><motion.i initial={{ width: 0 }} whileInView={{ width: `${v ? (a / v) * 100 : 0}%` }} animate={{ width: `${v ? (a / v) * 100 : 0}%` }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} /></div>
                </div>
              ))}
            </div>
            <p className="note">Illustrative split, based on the example client in our business plan (PKR 7 lakh, women's bags brand). Real amounts are set in your plan file. US$1 = PKR 276.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
