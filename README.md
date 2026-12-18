# Aghaaz website (React + Vite + Framer Motion)

Your idea. Our execution.

## Run on your laptop
1. Install Node.js 18 or newer (nodejs.org).
2. Open this folder in VS Code, then in the terminal:
   ```
   npm install
   npm run dev
   ```
3. Open the link it shows (usually http://localhost:5173).

## Pages
- Home: hero, problem, 6 steps, categories, packages, fee calculator, example journey, premium plan, comparison, FAQ
- `#/book`: 3-step free consultation booking (idea form, day and time, confirm)
- `#/portal`: demo client portal (overview, approvals, documents, budget, messages, Grow)
- Help chatbot (bottom right) on every page

## Chatbot (AI + voice)
- The Groq API key is already set in `api/_key.js` (server side, not sent to visitors' browsers).
- AI answers work with `npm run dev`, `npm run preview` and on Vercel, with no extra settings.
  (A `GROQ_API_KEY` environment variable on Vercel, if you add one, is used instead.)
- If the AI cannot be reached, the bot answers from built-in FAQ (`src/botBrain.js`).
- Voice: tap the mic to speak (EN / اردو button switches the language), and the speaker button in the bot header reads replies aloud. Voice works best in Google Chrome or Edge, on localhost or an https site, after allowing the microphone.
- Keep the GitHub repo private, because `api/_key.js` contains the key.

## Where to change things
- Text, prices, FAQ: `src/data.js`
- Bot answers (offline): `src/botBrain.js`; bot knowledge (AI): the SYSTEM text in `api/chat.js`
- Colours: top of `src/styles.css` (`--lime`, `--bg`, `--card`)
- Animations helpers: `src/components/fx.jsx`

## Example journey video
The player in "Example journey" is a 56-second animated video with voiceover made in code (`src/components/StoryPlayer.jsx`, with Hiba drawn in `src/components/Girl.jsx`). It plays by itself to the end, with a timeline, play/pause, replay and full screen.
To show a real video instead (for example one made in Canva or CapCut): put the file in the `public` folder as `journey.mp4` and set `VIDEO_SRC = 'journey.mp4'` at the top of `StoryPlayer.jsx`.

### Voiceover
Each part of the journey video has a voiceover clip in `src/assets/vo/` (vo0 = intro, vo1–vo7 = scenes, vo8 = ending), made with the open-source Kokoro text-to-speech voice.
Visitors tap "Tap for voiceover" (browsers block sound until the user taps). To replace a clip, keep the same file name and update its length in seconds in `VO_LEN` at the top of `StoryPlayer.jsx`.
