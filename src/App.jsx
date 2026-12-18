import { useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import ChatBot from './components/ChatBot'
import { ToastProvider } from './components/Toast'
import { Footer } from './sections/Sections'
import Home from './pages/Home'
import Book from './pages/Book'
import Portal from './pages/Portal'
import { ease } from './components/fx'

function Page({ children }) {
  return (
    <motion.main initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease }}>
      {children}
    </motion.main>
  )
}

function Shell() {
  const loc = useLocation()
  useEffect(() => { if (!loc.state?.scrollTo) window.scrollTo(0, 0) }, [loc.pathname])
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={loc} key={loc.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/book" element={<Page><Book /></Page>} />
          <Route path="/portal" element={<Page><Portal /></Page>} />
          <Route path="*" element={<Page><Home /></Page>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <ChatBot />
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <HashRouter><Shell /></HashRouter>
      </ToastProvider>
    </MotionConfig>
  )
}
