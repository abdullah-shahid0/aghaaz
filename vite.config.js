import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

// Runs api/chat.js during `npm run dev` and `npm run preview`, so the AI chatbot works locally too.
// On Vercel the same file runs as a serverless function automatically.
function localApi() {
  const mw = async (req, res, next) => {
    if (req.url.split('?')[0] !== '/api/chat') return next()
    if (req.method !== 'POST') { res.statusCode = 405; return res.end() }
    let raw = ''
    for await (const c of req) raw += c
    res.setHeader('Content-Type', 'application/json')
    try {
      const { askAI } = await import(/* @vite-ignore */ pathToFileURL(resolve('api/chat.js')).href + '?t=' + Date.now())
      const reply = await askAI(JSON.parse(raw || '{}').messages)
      res.end(JSON.stringify({ reply }))
    } catch (e) {
      res.statusCode = e.code || 500; res.end(JSON.stringify({ error: e.message }))
    }
  }
  return { name: 'local-api', configureServer: s => { s.middlewares.use(mw) }, configurePreviewServer: s => { s.middlewares.use(mw) } }
}

export default defineConfig({ plugins: [react(), localApi()], base: './' })
