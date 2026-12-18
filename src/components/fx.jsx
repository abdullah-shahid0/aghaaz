// Reusable animation helpers built on Framer Motion.
import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, animate, useReducedMotion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

// Fade + rise when scrolled into view
export function Reveal({ children, delay = 0, y = 28, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease, delay }} {...rest}>{children}</M>
  )
}

// Parent that staggers its <Item> children
export const stagger = (s = 0.08, d = 0) => ({ hidden: {}, show: { transition: { staggerChildren: s, delayChildren: d } } })
export const item = { hidden: { opacity: 0, y: 24, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } } }
export function Stagger({ children, s, d, className, as = 'div', ...rest }) {
  const M = motion[as]
  return <M className={className} variants={stagger(s, d)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} {...rest}>{children}</M>
}
export function Item({ children, as = 'div', ...rest }) {
  const M = motion[as]
  return <M variants={item} {...rest}>{children}</M>
}

// Headline split into words that slide up from a mask
export function SplitWords({ text, className, delay = 0 }) {
  const words = text.split(' ')
  return words.map((w, i) => (
    <span className="w" key={i}>
      <motion.span className={className} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease, delay: delay + i * 0.06 }}>
        {w}
      </motion.span>{i < words.length - 1 ? '\u00A0' : ''}
    </span>
  ))
}

// Button/element that is pulled toward the cursor
export function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 220, damping: 15 }), y = useSpring(0, { stiffness: 220, damping: 15 })
  const reduce = useReducedMotion()
  const move = e => {
    if (reduce) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  return <motion.span ref={ref} style={{ x, y, display: 'inline-flex' }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.span>
}

// 3D tilt that follows the cursor
export function Tilt({ children, className, max = 8, ...rest }) {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 200, damping: 20 })
  const reduce = useReducedMotion()
  return (
    <motion.div className={className} style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
      onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height) }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5) }} {...rest}>{children}</motion.div>
  )
}

// Number that counts up when visible
export function CountUp({ to, decimals = 0, prefix = '', suffix = '' }) {
  const ref = useRef(null), inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.8, ease, onUpdate: setV })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{prefix}{v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</span>
}

// Smoothly tweened number (for live calculators)
export function Tween({ value, format }) {
  const [v, setV] = useState(value)
  const prev = useRef(value)
  useEffect(() => {
    const c = animate(prev.current, value, { duration: 0.6, ease, onUpdate: setV })
    prev.current = value
    return () => c.stop()
  }, [value])
  return <>{format(v)}</>
}
