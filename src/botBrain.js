// Offline answers for the help bot. Used when no AI key is set on the server, or if the AI call fails.
// Keywords cover English, Roman Urdu and Urdu script.
const I = [
  { k: ['hello', ' hi ', ' hey', 'salam', 'assalam', 'aoa', 'سلام', ' hy ', 'helo'], a: 'Wa alaikum assalam! I am the Aghaaz assistant. Ask me about our packages, the 12% launch fee, the 6-month setup or how to book a free call.', act: [['Book free call', 'book'], ['See packages', 'packages']] },
  { k: ['what is aghaaz', 'aghaaz kya', 'about', 'kya hai', 'kya karte', 'what do you do', 'service', 'kaam'], a: 'Aghaaz turns your business idea and investment into a working online brand. You bring the idea and the money; our in-house team finds the vendor, builds the brand and store, runs ads, handles orders and support. You approve every step and stay the owner.' },
  { k: ['package', 'plan', 'insight', 'launch', 'grow', 'pricing', 'price', 'fee', 'cost', 'kitna', 'kitni', 'qeemat', 'paisa', 'paise', 'charges', 'فیس'], a: 'We have three packages:\n• Aghaaz Insight: free consultation and honest advice.\n• Aghaaz Launch: 12% of your investment. We source a vendor, do branding, build your store and launch within 6 months.\n• Aghaaz Grow: from US$199 (about PKR 55,000) a month for orders, customer support and Meta ads. It rises with your revenue, only with your approval.', act: [['Try fee calculator', 'calculator']] },
  { k: ['12', 'percent', 'calculate', 'calculator', 'lakh', 'investment', 'invest kar', 'budget'], a: 'The launch fee is 12% of the investment you plan to put in. Example: PKR 7 lakh → fee PKR 84,000, and the rest stays for stock, ads and running costs. Try the calculator to see your own split.', act: [['Open calculator', 'calculator']] },
  { k: ['free', 'muft', 'consultation', 'call', 'meeting'], a: 'Yes, the first consultation (Aghaaz Insight) is always free: a 30-minute video call where we give honest advice, even if that means telling you not to proceed.', act: [['Book free call', 'book']] },
  { k: ['book', 'appointment', 'slot', 'schedule', 'register', 'start', 'shuru', 'join'], a: 'You can book a free consultation in three quick steps: tell us your idea, pick a day and time, and confirm. Your plan file arrives by email within 2 days of the call.', act: [['Book now', 'book']] },
  { k: ['how', 'process', 'steps', 'kaise', 'tareeka', 'tarika', 'work'], a: 'How it works: 1) Bring your idea 2) Book a free slot 3) Get your plan file in 2 days 4) Agree and pay 5) Receive your roadmap 6) Monitor and approve every step on your portal.', act: [['See the steps', 'how']] },
  { k: ['time', 'long', 'months', 'month', 'kitna waqt', 'waqt', 'deadline', 'mahine'], a: 'The complete setup is delivered within 6 months: plan and agreement, vendor sourcing, branding and packaging, website, Meta ads, then launch with orders and support.' },
  { k: ['own', 'owner', 'malik', 'brand kis', 'ownership'], a: 'You stay the owner. The agreement states that the business, brand, website and all deliverables belong to you.' },
  { k: ['guarantee', 'profit', 'sales', 'nuksan', 'loss', 'risk'], a: 'We cannot guarantee sales or profit, and we say this clearly in the agreement. We guarantee the agreed work, done to the agreed standard, with your approval at each step.' },
  { k: ['premium', 'partner', 'partnership', 'invest in', 'losing', 'ghata'], a: 'Premium partnership plan (coming later): if your brand is running at a loss and we believe in it, Aghaaz invests its own money. You keep paying the monthly fee and Aghaaz gets an agreed share of profit, set in a written contract.', act: [['Read about Premium', 'premium']] },
  { k: ['vendor', 'supplier', 'manufacturer', 'factory'], a: 'We find a reliable, low-cost vendor and test each one with a sample order before recommending it. You make the final choice on your portal.' },
  { k: ['portal', 'dashboard', 'login', 'track', 'approve'], a: 'The client portal shows your roadmap, items waiting for approval, documents, budget and messages with your project lead. Open the demo to try it.', act: [['Open portal', 'portal']] },
  { k: ['what can', 'category', 'product', 'bags', 'cosmetic', 'clothing', 'food', 'jewel', 'decor', 'kis cheez'], a: 'We start with consumer product brands sold online: bags, cosmetics, clothing, packaged food, jewellery and home décor. Restaurants and physical shops may come later.', act: [['Pick a category', 'launch']] },
  { k: ['separately', 'extra', 'ads spend', 'stock', 'courier', 'hidden'], a: 'You pay separately for product stock, packaging, ad spend, courier charges and government fees. That money goes to your business, not to Aghaaz, and it is shown clearly in your plan.' },
  { k: ['copy', 'confidential', 'private', 'secret', 'chori'], a: 'Your idea stays confidential. Clients and staff sign confidentiality terms and only the people working on your project can see your files.' },
  { k: ['contact', 'email', 'phone', 'number', 'rabta', 'whatsapp'], a: 'The quickest way to reach us is to book the free call. This is a university project at concept stage, so the email shown on the site (hello@aghaaz.pk) is a sample address.', act: [['Book free call', 'book']] },
  { k: ['competitor', 'agency', 'freelancer', 'different', 'why aghaaz', 'kyun'], a: 'Consultants give advice only, agencies start after the business exists, and with freelancers you manage many people. Aghaaz gives honest advice and full execution through one in-house team and one agreement.', act: [['Compare', 'why']] },
  { k: ['thank', 'shukriya', 'thanks', 'jazak'], a: 'You are welcome! Anything else I can help with?' },
]

export function localReply(text) {
  const t = ' ' + text.toLowerCase() + ' '
  let best = null, score = 0
  for (const it of I) {
    const s = it.k.reduce((a, k) => a + (t.includes(k) ? k.length : 0), 0)
    if (s > score) { score = s; best = it }
  }
  return best ? { text: best.a, act: best.act } : {
    text: 'I am not sure about that one. I can help with our packages, fees, the 6-month setup, ownership, the client portal or booking a free call. For anything else, the free consultation is the best place to ask.',
    act: [['Book free call', 'book'], ['See FAQ', 'faq']],
  }
}

export const SUGGEST = ['What is Aghaaz?', 'How much does it cost?', 'Is the first call free?', 'Who owns my brand?', 'How long does it take?']
