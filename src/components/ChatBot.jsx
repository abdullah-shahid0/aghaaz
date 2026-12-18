import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MessageCircle, X, Send, Mic, Square, Volume2, VolumeX } from 'lucide-react'
import { Mark } from './Logo'
import { localReply, SUGGEST } from '../botBrain'
import { useGo } from '../useGo'

// Help bot. Tries the AI endpoint (/api/chat, a Vercel function that holds the API key).
// If it is missing or fails, answers from the built-in FAQ brain so the bot always works.
export default function ChatBot() {
  const go = useGo(), reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ who: 'bot', text: 'Assalam o Alaikum! I am the Aghaaz assistant. Ask me anything about starting your business with us, in English or Urdu.' }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [mode, setMode] = useState('unknown') // 'ai' | 'local' | 'unknown'
  const fails = useRef(0)
  const body = useRef(null), inp = useRef(null), rec = useRef(null)
  // voice: speak replies aloud, and listen through the microphone (Web Speech API, works best in Chrome / Edge)
  const [speak, setSpeak] = useState(false), [listening, setListening] = useState(false), [lang, setLang] = useState('en-US')
  const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window
  const say = (text, force) => {
    if (!canSpeak || (!speak && !force)) return
    try {
      speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text.replace(/[•*#]/g, ''))
      const urdu = /[\u0600-\u06FF]/.test(text)
      const vs = speechSynthesis.getVoices()
      const v = urdu ? (vs.find(x => /^ur/i.test(x.lang)) || vs.find(x => /^hi/i.test(x.lang))) : (vs.find(x => /en-(IN|GB)/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang)))
      if (v) { u.voice = v; u.lang = v.lang } else u.lang = urdu ? 'ur-PK' : 'en-US'
      u.rate = 1; speechSynthesis.speak(u)
    } catch { /* speech not available */ }
  }
  useEffect(() => { if (!open || !speak) try { speechSynthesis.cancel() } catch { /* none */ } }, [open, speak])
  const listen = () => {
    if (listening) { rec.current?.stop(); return }
    if (!SR) { setMsgs(m => [...m, { who: 'bot', text: 'Voice input is not supported in this browser. Please try Google Chrome or Microsoft Edge.' }]); return }
    try {
      const r = new SR(); rec.current = r
      r.lang = lang; r.interimResults = true; r.maxAlternatives = 1
      let finalText = ''
      r.onresult = e => { const tx = [...e.results].map(x => x[0].transcript).join(' '); setInput(tx); if (e.results[e.results.length - 1].isFinal) finalText = tx }
      r.onerror = e => { setListening(false); if (e.error === 'not-allowed' || e.error === 'service-not-allowed') setMsgs(m => [...m, { who: 'bot', text: 'Microphone access is blocked. Please allow the microphone for this site (open the website itself in Chrome, not inside a preview).' }]) }
      r.onend = () => { setListening(false); if (finalText.trim()) { setSpeak(true); ask(finalText, true) } }
      r.start(); setListening(true)
    } catch { setListening(false) }
  }
  useEffect(() => { body.current?.scrollTo({ top: 99999, behavior: 'smooth' }) }, [msgs, typing])
  useEffect(() => { if (open) setTimeout(() => inp.current?.focus(), 300) }, [open])

  const askAI = async history => {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000)
    try {
      const r = await fetch('api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl.signal,
        body: JSON.stringify({ messages: history.filter(m => !m.act || m.text).slice(-10).map(m => ({ role: m.who === 'me' ? 'user' : 'assistant', content: m.text })) }) })
      if (!r.ok) throw new Error('no ai')
      const j = await r.json()
      if (!j.reply) throw new Error('empty')
      return j.reply
    } finally { clearTimeout(t) }
  }

  const ask = async (text, voice) => {
    text = text.trim(); if (!text || typing) return
    const history = [...msgs, { who: 'me', text }]
    setMsgs(history); setInput(''); setTyping(true)
    let reply
    if (mode !== 'local') {
      try { reply = { text: await askAI(history) }; setMode('ai'); fails.current = 0 } catch { if (++fails.current >= 2) setMode('local') }
    }
    if (!reply) { await new Promise(r => setTimeout(r, 650 + Math.random() * 500)); reply = localReply(text) }
    setTyping(false)
    setMsgs(m => [...m, { who: 'bot', ...reply }])
    say(reply.text, voice)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div className="bot" role="dialog" aria-label="Aghaaz help assistant"
            initial={{ opacity: 0, scale: 0.6, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.6, y: 40 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}>
            <div className="hd">
              <span className="av"><Mark dark /></span>
              <div><b>Aghaaz assistant</b><small><i />Online · replies instantly</small></div>
              {canSpeak && <button className="x" style={{ marginLeft: 'auto' }} onClick={() => setSpeak(v => !v)} aria-label={speak ? 'Turn voice replies off' : 'Turn voice replies on'} title={speak ? 'Voice replies on' : 'Voice replies off'}>{speak ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>}
              <button className="x" style={canSpeak ? { marginLeft: 6 } : undefined} onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
            </div>
            <div className="body" ref={body}>
              {msgs.map((m, i) => (
                <motion.div key={i} className={`msg ${m.who === 'me' ? 'me' : 'them'}`} style={{ alignSelf: m.who === 'me' ? 'flex-end' : 'flex-start' }}
                  initial={{ opacity: 0, y: 14, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 30 }}>
                  {m.text}
                  {m.who === 'bot' && canSpeak && i > 0 && <button className="lk" style={{ display: 'flex', gap: 4, alignItems: 'center', marginTop: 6, fontSize: 12, textDecoration: 'none' }} onClick={() => say(m.text, true)}><Volume2 size={13} /> Listen</button>}
                  {m.act && <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
                    {m.act.map(([l, id]) => <button key={l} className="chip" style={{ minHeight: 34, fontSize: 13 }} onClick={() => { go(id); if (window.innerWidth < 700) setOpen(false) }}>{l} →</button>)}
                  </div>}
                </motion.div>
              ))}
              <AnimatePresence>
                {typing && <motion.div className="typing" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {[0, 1, 2].map(i => <motion.i key={i} animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />)}
                </motion.div>}
              </AnimatePresence>
            </div>
            {msgs.length < 3 && <div className="qr">{SUGGEST.map(s => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div>}
            <form onSubmit={e => { e.preventDefault(); ask(input) }}>
              <button type="button" className="lang" onClick={() => setLang(l => (l === 'en-US' ? 'ur-PK' : 'en-US'))} aria-label="Voice input language" title="Voice input language">{lang === 'en-US' ? 'EN' : 'اردو'}</button>
              <input ref={inp} value={input} onChange={e => setInput(e.target.value)} placeholder={listening ? 'Listening… speak now' : 'Type or tap the mic…'} aria-label="Your question" />
              <motion.button type="button" className={`mic ${listening ? 'on' : ''}`} onClick={listen} whileTap={{ scale: 0.88 }} aria-label={listening ? 'Stop listening' : 'Speak your question'}>
                {listening && <motion.span className="ring" animate={{ scale: [1, 1.7], opacity: [0.6, 0] }} transition={{ duration: 1.1, repeat: Infinity }} />}
                {listening ? <Square size={15} /> : <Mic size={18} />}
              </motion.button>
              <motion.button whileTap={{ scale: 0.88 }} aria-label="Send"><Send size={18} /></motion.button>
            </form>
            <div className="mode">{listening ? `Listening in ${lang === 'en-US' ? 'English' : 'Urdu'}…` : mode === 'ai' ? 'AI answers · may contain mistakes' : mode === 'local' ? 'Quick answers from Aghaaz FAQ' : 'Type, or tap the mic to speak'}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button className="fab" onClick={() => setOpen(o => !o)} aria-label={open ? 'Close help chat' : 'Open help chat'}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.6, type: 'spring', stiffness: 260, damping: 16 }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
        {!open && !reduce && <motion.span className="ping" animate={{ scale: [1, 1.6], opacity: [0.7, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? 'x' : 'c'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }} style={{ display: 'grid' }}>
            {open ? <X /> : <MessageCircle />}
          </motion.span>
        </AnimatePresence>
        {!open && msgs.length === 1 && <span className="dot" />}
      </motion.button>
    </>
  )
}
