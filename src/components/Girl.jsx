// Original flat illustration of "Hiba", the example founder, holding her NOOR handbag.
import { motion, useReducedMotion } from 'framer-motion'

export default function Girl({ wave = false }) {
  const reduce = useReducedMotion()
  const loop = (a, d = 3) => (reduce ? {} : { animate: a, transition: { duration: d, repeat: Infinity, ease: 'easeInOut' } })
  return (
    <motion.svg viewBox="0 0 220 340" className="girl" role="img" aria-label="Illustration of Hiba holding her handbag" {...loop({ rotate: [0, 1.2, 0, -1.2, 0] }, 5)} style={{ transformOrigin: '50% 100%' }}>
      {/* shadow */}
      <ellipse cx="110" cy="330" rx="62" ry="8" fill="#000" opacity=".35" />
      {/* hair back */}
      <path d="M62 78 C58 30 160 26 158 80 C162 130 168 170 150 190 L70 190 C52 165 58 125 62 78Z" fill="#24150F" />
      {/* legs (shalwar) and shoes */}
      <path d="M82 255 L78 318 L102 318 L108 255Z M112 255 L118 318 L142 318 L138 255Z" fill="#2B2B2B" />
      <path d="M74 316 h30 a6 6 0 0 1 0 10 h-30Z M116 316 h30 a6 6 0 0 1 0 10 h-30Z" fill="#B4846C" />
      {/* kurta */}
      <path d="M78 128 C88 120 132 120 142 128 L162 272 C130 282 90 282 58 272Z" fill="#F1E6D6" />
      <path d="M58 262 C90 272 130 272 162 262 L162 272 C130 282 90 282 58 272Z" fill="#C8FF2E" />
      {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={84 + i * 13} cy={250} r="2.4" fill="#B4846C" />)}
      <path d="M102 128 L110 160 L118 128" fill="none" stroke="#B4846C" strokeWidth="3" strokeLinecap="round" />
      {/* dupatta across the shoulder */}
      <path d="M140 126 C120 150 96 168 70 176 L66 196 C100 186 128 166 152 136Z" fill="#C8FF2E" />
      <path d="M78 130 C70 160 62 200 60 236 L74 238 C76 200 82 166 92 134Z" fill="#B5EC1A" />
      {/* neck and head */}
      <rect x="99" y="104" width="22" height="24" rx="8" fill="#C98E6B" />
      <ellipse cx="110" cy="78" rx="34" ry="38" fill="#D79E78" />
      {/* hair front */}
      <path d="M76 74 C74 40 100 30 118 36 C138 40 148 56 146 78 C136 60 120 52 104 54 C92 56 82 64 76 74Z" fill="#24150F" />
      {/* earring */}
      <circle cx="77" cy="92" r="4" fill="#C8FF2E" />
      {/* eyes with blink */}
      <motion.g style={{ transformOrigin: '110px 80px' }} {...(reduce ? {} : { animate: { scaleY: [1, 1, 0.1, 1, 1] }, transition: { duration: 4, repeat: Infinity, times: [0, 0.9, 0.93, 0.96, 1] } })}>
        <ellipse cx="97" cy="80" rx="4" ry="5" fill="#1A0F0A" /><ellipse cx="123" cy="80" rx="4" ry="5" fill="#1A0F0A" />
      </motion.g>
      <path d="M90 70 q7 -5 14 0 M116 70 q7 -5 14 0" fill="none" stroke="#24150F" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="89" cy="94" r="6" fill="#E9806E" opacity=".45" /><circle cx="131" cy="94" r="6" fill="#E9806E" opacity=".45" />
      <path d="M100 99 q10 9 20 0" fill="none" stroke="#7A3B2A" strokeWidth="3" strokeLinecap="round" />
      {/* left arm, waving or relaxed */}
      <motion.g style={{ transformOrigin: '80px 134px' }} {...(wave && !reduce ? { animate: { rotate: [0, -16, 6, -16, 0] }, transition: { duration: 1.6, repeat: Infinity } } : {})}>
        <path d={wave ? 'M80 134 C64 120 54 100 52 80' : 'M80 134 C66 170 62 196 64 214'} fill="none" stroke="#F1E6D6" strokeWidth="16" strokeLinecap="round" />
        <circle cx={wave ? 52 : 64} cy={wave ? 74 : 220} r="9" fill="#D79E78" />
      </motion.g>
      {/* right arm holding the bag */}
      <path d="M140 134 C154 168 160 190 160 206" fill="none" stroke="#F1E6D6" strokeWidth="16" strokeLinecap="round" />
      <motion.g style={{ transformOrigin: '162px 210px' }} {...loop({ rotate: [0, 4, 0, -3, 0] }, 2.6)}>
        <path d="M146 226 C146 200 178 200 178 226" fill="none" stroke="#6B4A36" strokeWidth="5" />
        <path d="M136 226 L188 226 L196 286 C180 292 144 292 128 286Z" fill="#B4846C" />
        <path d="M136 226 L188 226 L190 240 L134 240Z" fill="#8F6450" />
        <rect x="146" y="252" width="32" height="14" rx="3" fill="#F1E6D6" />
        <text x="162" y="262.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#2B2B2B" fontFamily="Unbounded, sans-serif" letterSpacing="1">NOOR</text>
        <circle cx="162" cy="210" r="9" fill="#D79E78" />
      </motion.g>
    </motion.svg>
  )
}
