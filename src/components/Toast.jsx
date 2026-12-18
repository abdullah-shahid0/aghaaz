import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const Ctx = createContext(() => {})
export const useToast = () => useContext(Ctx)

export function ToastProvider({ children }) {
  const [msg, setMsg] = useState(null)
  const t = useRef()
  const show = useCallback(text => {
    setMsg({ text, id: Date.now() })
    clearTimeout(t.current); t.current = setTimeout(() => setMsg(null), 2600)
  }, [])
  return (
    <Ctx.Provider value={show}>
      {children}
      <div role="status" aria-live="polite">
        <AnimatePresence>
          {msg && <motion.div key={msg.id} className="toast" initial={{ opacity: 0, y: 40, x: '-50%', scale: 0.9 }}
            animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }} exit={{ opacity: 0, y: 20, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}>{msg.text}</motion.div>}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  )
}
