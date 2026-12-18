import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { Magnetic, ease } from './fx'
import { useGo } from '../useGo'

const LINKS = [['how', 'How it works'], ['packages', 'Packages'], ['calculator', 'Fee calculator'], ['premium', 'Premium'], ['faq', 'FAQ'], ['portal', 'Client portal']]

export default function Navbar() {
  const go = useGo()
  const [hover, setHover] = useState(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useMotionValueEvent(scrollY, 'change', v => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 20); setHidden(v > 400 && v > prev && !open)
  })
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  const pick = id => { setOpen(false); go(id) }

  return (
    <>
      <motion.div className="prog-bar" style={{ scaleX: prog }} />
      <motion.header className={scrolled ? 'sc' : ''} animate={{ y: hidden ? -80 : 0 }} transition={{ duration: 0.35, ease }}>
        <div className="wrap nav">
          <Logo onClick={() => pick('home')} animate />
          <nav className="links" onMouseLeave={() => setHover(null)} aria-label="Main">
            {LINKS.map(([id, t]) => (
              <button key={id} onClick={() => pick(id)} onMouseEnter={() => setHover(id)}>
                {hover === id && <motion.span layoutId="navpill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                {t}
              </button>
            ))}
          </nav>
          <span className="hide-m"><Magnetic><button className="btn p" onClick={() => pick('book')}>Book free call</button></Magnetic></span>
          <button className="menu-b" onClick={() => setOpen(o => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div className="mob" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.5, ease }}>
            {[...LINKS, ['book', 'Book a free call']].map(([id, t], i) => (
              <motion.button key={id} onClick={() => pick(id)} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>{t}</motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
