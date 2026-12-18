import { motion } from 'framer-motion'
import markSrc from '../assets/logo-mark.png'
import wordSrc from '../assets/logo-word.png'
import fullSrc from '../assets/logo-full.png'

export { markSrc, wordSrc, fullSrc }

// Aghaaz mark (the brand's own logo artwork). With animate, it drops in with a spring.
export function Mark({ animate = false, className = 'mark' }) {
  return (
    <motion.img src={markSrc} alt="" aria-hidden="true" className={className} draggable="false"
      initial={animate ? { scale: 0.4, rotate: -25, opacity: 0 } : false}
      animate={{ scale: 1, rotate: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.1 }} />
  )
}

export function Word({ className = 'word' }) {
  return <img src={wordSrc} alt="aghaaz." className={className} draggable="false" />
}

export default function Logo({ onClick, animate }) {
  return <button className="logo" onClick={onClick} aria-label="Aghaaz home"><Mark animate={animate} /><Word /></button>
}
