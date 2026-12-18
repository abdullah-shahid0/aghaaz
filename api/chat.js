import { GROQ_KEY } from './_key.js'

// Vercel serverless function: POST /api/chat  { messages: [{role, content}] }  ->  { reply }
// The API key lives ONLY here, as an environment variable. It is never sent to the browser.
// Set GROQ_API_KEY (free at console.groq.com) or XAI_API_KEY (Grok, paid) in Vercel > Settings > Environment Variables.

const SYSTEM = `You are the friendly help assistant on the website of Aghaaz, a proposed Pakistani startup (slogan: "Your idea. Our execution."). Aghaaz means "beginning" in Urdu.
Reply in the same language and script the user writes in (English, Urdu script, or Roman Urdu). Answers may be read aloud, so use plain sentences without markdown, symbols or bullet characters. Keep answers short (2 to 5 sentences), warm and honest. Never invent facts, prices, clients or results. If unsure, suggest booking the free consultation.

Facts:
- Aghaaz helps first-time founders who have an idea and savings turn them into a working online consumer product brand. The client brings the idea and investment; Aghaaz's in-house team plans, builds and runs the business with the client's approval at every step. The client always owns the business and brand.
- Process: 1) bring your idea 2) book a free consultation slot on the website 3) full plan file emailed within 2 days with terms 4) agree and pay, work starts after payment 5) receive a step-by-step roadmap 6) monitor and approve each step on the client portal.
- Packages: Aghaaz Insight = free consultation and honest advice. Aghaaz Launch = 12% of the client's investment; vendor sourcing (tested with sample orders), branding and packaging, website and online store, launch; full setup within 6 months. Aghaaz Grow = from US$199 per month (about PKR 55,000): order fulfilment, customer support, Meta ads and marketing; fee rises with revenue only with client approval.
- Client pays separately: product stock, packaging, ad spend, courier charges, government fees.
- Example: PKR 700,000 investment -> launch fee PKR 84,000.
- Premium partnership plan (later): for brands running at a loss, Aghaaz may invest its own money, the monthly fee continues and Aghaaz takes an agreed profit share under a written contract.
- First niche: first-time founders in major Pakistani cities with PKR 0.5 to 3 million, launching consumer product brands online (bags, cosmetics, clothing, packaged food, jewellery, home decor).
- 6-month schedule: month 1 consultation, plan, agreement; month 2 roadmap and vendor sourcing; month 3 branding and packaging; month 4 website and store; month 5 Meta ads setup; month 6 launch, orders and support.
- Sales and profit are NOT guaranteed. Client ideas are kept confidential.
- Aghaaz is a university entrepreneurship project at concept stage: no clients, company registration or staff yet. Do not claim otherwise.
- Pages on the site: Book (free call), Client portal (demo), Fee calculator, Packages, FAQ.`

export async function askAI(rawMessages) {
  const groq = process.env.GROQ_API_KEY || GROQ_KEY, xai = process.env.XAI_API_KEY
  if (!groq && !xai) { const e = new Error('No AI key configured'); e.code = 503; throw e }
  const cfg = groq
    ? { url: 'https://api.groq.com/openai/v1/chat/completions', key: groq, model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile' }
    : { url: 'https://api.x.ai/v1/chat/completions', key: xai, model: process.env.XAI_MODEL || 'grok-4.3' }
  const messages = (Array.isArray(rawMessages) ? rawMessages : [])
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-10).map(m => ({ role: m.role, content: m.content.slice(0, 1500) }))
  if (!messages.length) { const e = new Error('No messages'); e.code = 400; throw e }
  const r = await fetch(cfg.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.key}` },
    body: JSON.stringify({ model: cfg.model, temperature: 0.4, max_tokens: 400, messages: [{ role: 'system', content: SYSTEM }, ...messages] }),
  })
  if (!r.ok) { const e = new Error('AI provider error ' + r.status); e.code = 502; throw e }
  const j = await r.json()
  return j.choices?.[0]?.message?.content?.trim() || ''
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {})
    return res.status(200).json({ reply: await askAI(body.messages) })
  } catch (e) {
    return res.status(e.code || 500).json({ error: e.message })
  }
}
