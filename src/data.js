// All Aghaaz content, taken from the business plan and the Aghaaz presentation.
import { Search, Factory, Paintbrush, ShoppingCart, Megaphone, Truck, ShoppingBag, Droplet, Shirt, Cookie, Gem, Home,
  Coins, CalendarDays, PieChart, ShieldCheck, Lock, Users, BadgeCheck } from 'lucide-react'

export const RATE = 276 // PKR per US$

export const ROAD = [
  ['Consultation, plan and agreement', 'Month 1'],
  ['Roadmap and vendor sourcing', 'Month 2'],
  ['Branding and packaging', 'Month 3'],
  ['Website and online store', 'Month 4'],
  ['Meta ads and marketing setup', 'Month 5'],
  ['Launch, orders and support', 'Month 6'],
]

export const PROBLEMS = [
  [Search, 'Market research'], [Factory, 'Suppliers'], [Paintbrush, 'Branding and packaging'],
  [ShoppingCart, 'Online store'], [Megaphone, 'Marketing'], [Truck, 'Orders and delivery'],
]

export const STEPS = [
  ['Bring your idea', 'Just the idea and your investment'],
  ['Book a time', 'Pick a free consultation slot on our platform'],
  ['Plan in 2 days', 'Full plan file emailed with terms and conditions'],
  ['Agree and pay', 'Accept the terms; work starts after payment'],
  ['Get your roadmap', 'A step-by-step roadmap at the start'],
  ['Monitor and approve', 'We suggest, you approve, all on your portal'],
]

export const CATS = [
  [ShoppingBag, 'Bags', 'Handbags, clutches, totes'],
  [Droplet, 'Cosmetics', 'Skincare, makeup, haircare'],
  [Shirt, 'Clothing', 'Lawn, pret, modest wear'],
  [Cookie, 'Packaged food', 'Snacks, spices, sweets'],
  [Gem, 'Jewellery', 'Artificial and silver'],
  [Home, 'Home décor', 'Candles, linen, décor'],
]

export const PACKAGES = [
  { n: 'Aghaaz Insight', w: 'Start here, free of charge', p: 'US$0', per: 'free, always',
    f: ['Free video consultation call', 'Honest advice on your idea', 'Go, change or stop recommendation'],
    ft: 'One call · no obligation', b: 'Book free call' },
  { n: 'Aghaaz Launch', w: 'We build and launch the business', p: '12%', per: 'of your investment, agreed before work starts',
    f: ['Low-cost vendor sourcing, tested with samples', 'Branding, logo and packaging', 'Website and online store', 'Launch of your brand'],
    ft: 'Full setup within 6 months', paid: 'You pay separately: stock, ad spend, courier and government fees', b: 'Start with a free call', hl: true },
  { n: 'Aghaaz Grow', w: 'We run it with you every month', p: 'US$199', per: 'per month to start (about PKR 55,000)',
    f: ['Order fulfilment and returns', 'Customer support by message and phone', 'Meta ads and marketing', 'Monthly results report'],
    ft: 'Fee rises with revenue, only on your approval', paid: 'You pay separately: ad spend, courier and stock', b: 'Ask about Grow' },
]

export const JOURNEY = [
  ['Day 1', 'Books a free consultation on the platform and gets honest advice.'],
  ['Day 3', 'Receives the full plan file and the terms by email.'],
  ['Week 1', 'Signs the agreement, pays PKR 84,000 and receives her roadmap.'],
  ['Months 1–2', 'Aghaaz finds a low-cost vendor and orders samples. She approves the vendor on her portal.'],
  ['Months 2–4', 'Brand, packaging and website are built. She approves each stage.'],
  ['Months 4–6', 'Meta ads go live, the store launches, orders and support are handled.'],
  ['After month 6', 'The brand is live. She moves to Aghaaz Grow and tracks everything on her portal.'],
]

export const PREMIUM = [
  [Coins, 'We invest', 'Aghaaz puts its own money into the brand'],
  [CalendarDays, 'Monthly fee', 'The monthly service fee continues as before'],
  [PieChart, 'Profit share', 'Aghaaz receives an agreed share of the profit'],
]

export const COMPARE = [
  ['Business consultants', 'Experience and analysis', 'Advice only; you must execute'],
  ['Marketing agencies', 'Creative and ad skills', 'Start after the business exists'],
  ['Freelancers', 'Low cost, flexible', 'You manage many people'],
  ['E-commerce platforms', 'Store, payment, delivery tools', 'Tools do not decide what to sell'],
  ['Aghaaz', 'Advice and execution together', 'New firm, building its track record'],
]

export const TRUST = [
  [ShieldCheck, 'You own everything', 'Business, brand, website and content belong to you, in writing.'],
  [Lock, 'Your idea stays private', 'Confidentiality terms for clients and staff; only your project team sees your files.'],
  [Users, 'One in-house team', 'A project lead manages vendor, store, marketing and orders. No chasing freelancers.'],
  [BadgeCheck, 'Vendors tested first', 'Every vendor is checked with a sample order before we recommend it.'],
]

export const FAQ = [
  ['Is the first consultation really free?', 'Yes. Aghaaz Insight is always free. You explain your idea and budget, and we give an honest opinion, even if that means telling you not to proceed.'],
  ['How is the 12% launch fee calculated?', 'It is 12% of the investment you tell us you will put into the business. For PKR 700,000 the fee is PKR 84,000. The rest stays available for stock, ads and running costs.'],
  ['What do I pay for separately?', 'Product stock, packaging, advertising spend, courier charges and government fees. These go to your business, not to Aghaaz, and are shown separately in your plan.'],
  ['Who owns the business and the brand?', 'You do. The agreement states that the business, brand, website and all deliverables belong to you.'],
  ['How long does the setup take?', 'The complete setup is delivered within six months, following a dated roadmap you receive at the start.'],
  ['Can you guarantee sales?', 'No. We deliver the agreed work to the agreed standard, but no honest partner can guarantee sales or profit. This is written in the agreement.'],
  ['When does the Grow fee go up?', 'It starts at US$199 per month. It can rise as your revenue grows, and only with your written approval.'],
  ['Will my idea be copied?', 'Confidentiality terms cover clients and employees, and only the people working on your project can see your files.'],
]

export const BUDGET_SPLIT = [['First stock of products', 300], ['Packaging and photography', 35], ['Meta advertising spend', 100], ['Domain, hosting and courier set-up', 16]]

export const pkr = n => 'PKR ' + Math.round(n).toLocaleString('en-PK')
export const usd = n => 'US$' + Math.round(n / RATE).toLocaleString('en-US')

export const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('aghaaz.' + k)) ?? d } catch { return d } },
  set(k, v) { try { localStorage.setItem('aghaaz.' + k, JSON.stringify(v)) } catch { /* storage off */ } },
}
