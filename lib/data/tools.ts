// Full profiles for every tool in the "What AI Can Do For You" directory —
// one page per tool at /tools/<slug>. The directory entries in uses.ts map
// to these profiles by display name (a tool can appear under several jobs:
// ChatGPT the assistant, ChatGPT Deep Research, and so on are one tool).
//
// Prices are the headline US prices as of November 2026 — they change
// often; re-check when refreshing uses.ts.

export interface ToolProfile {
  slug: string;
  name: string;
  url: string;
  tagline: string;
  about: string;
  pricing: string;
  freeTier: string;
  difficulty: "Easy" | "Moderate" | "Advanced";
  bestFor: string;
  skipIf: string;
  starter: string;
}

/** Directory display name -> canonical tool slug. */
export const TOOL_SLUGS: Record<string, string> = {
  ChatGPT: "chatgpt",
  "ChatGPT — Deep Research": "chatgpt",
  Claude: "claude",
  Gemini: "gemini",
  "Gemini — Deep Research": "gemini",
  "Gemini for Google Workspace": "gemini",
  "Microsoft Copilot": "microsoft-copilot",
  "Copilot for Microsoft 365": "microsoft-copilot",
  Perplexity: "perplexity",
  Grok: "grok",
  "Meta AI": "meta-ai",
  Muse: "muse",
  Grammarly: "grammarly",
  Midjourney: "midjourney",
  "Adobe Firefly": "adobe-firefly",
  Canva: "canva",
  Runway: "runway",
  "Veo, in Gemini": "gemini",
  CapCut: "capcut",
  ElevenLabs: "elevenlabs",
  Suno: "suno",
  Descript: "descript",
  NotebookLM: "notebooklm",
  Duolingo: "duolingo",
  Khanmigo: "khanmigo",
  Cursor: "cursor",
  "GitHub Copilot": "github-copilot",
  Replit: "replit",
  Otter: "otter",
  DeepL: "deepl",
  "Google Translate": "google-translate",
};

export function slugForTool(displayName: string): string {
  return (
    TOOL_SLUGS[displayName] ??
    displayName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

export const TOOL_PROFILES: ToolProfile[] = [
  {
    slug: "chatgpt",
    name: "ChatGPT",
    url: "https://chatgpt.com",
    tagline: "The default AI assistant — good at almost everything.",
    about:
      "OpenAI's flagship chatbot, and the one most people mean when they say “AI.” One conversation handles questions, writing, images, voice, files, web search, and long Deep Research reports. It is rarely the single best tool at any one job — and it is in the top three at nearly all of them, which is exactly why it's the default.",
    pricing: "Free; Plus $20/month; higher tiers for teams and heavy research use.",
    freeTier: "Generous — the full chatbot, with limits on messages, uploads, and access to the newest models.",
    difficulty: "Easy",
    bestFor: "Anyone starting out, and anyone who wants one tool that does a bit of everything.",
    skipIf: "You want the finest long-form writing (look at Claude) or your whole life runs on Google apps (look at Gemini).",
    starter: "“Explain a topic I know nothing about like I'm smart but new to it — then quiz me on it.”",
  },
  {
    slug: "claude",
    name: "Claude",
    url: "https://claude.ai",
    tagline: "The writer's AI — the most natural prose of the group.",
    about:
      "Anthropic's assistant, known for careful, human-sounding writing, a very large context window for long documents, and strong coding. Where ChatGPT feels like a brilliant generalist, Claude feels like a thoughtful editor who has actually read your whole draft.",
    pricing: "Free; Pro $20/month; Max tiers for heavy users.",
    freeTier: "Real but capped — free accounts hit daily message limits, especially at busy times.",
    difficulty: "Easy",
    bestFor: "Writers, students, lawyers, and anyone drafting or revising long documents.",
    skipIf: "Image generation or live web search is the main event — Claude's strengths are words and code.",
    starter: "Paste in a draft and ask: “Tighten this to half the length, keep my voice, and flag any claim that sounds shaky.”",
  },
  {
    slug: "gemini",
    name: "Gemini",
    url: "https://gemini.google.com",
    tagline: "Google's AI — woven through Gmail, Docs, and Android.",
    about:
      "Google's assistant family. On its own it's a strong all-rounder with excellent Deep Research; inside Google Workspace and Android it can work directly with your email, documents, and photos, which no rival can match. Its video generator, Veo, is also the current one to beat.",
    pricing: "Free; Gemini Advanced about $19.99/month as part of Google One AI Premium.",
    freeTier: "Strong — and the paid plan's best models, Veo video, and Workspace features are the upgrade.",
    difficulty: "Easy",
    bestFor: "Anyone whose email, documents, and phone already live in Google's world.",
    skipIf: "You don't use Google services — the integration is the superpower, and without it Gemini is one good assistant among several.",
    starter: "In Gmail, open a long thread and ask Gemini to summarize it and draft a reply that accepts the meeting but moves it to Thursday.",
  },
  {
    slug: "microsoft-copilot",
    name: "Microsoft Copilot",
    url: "https://copilot.microsoft.com",
    tagline: "AI inside Windows and Office.",
    about:
      "Microsoft's assistant comes in two flavors: the free Copilot chat built into Windows and the web, and Copilot for Microsoft 365, which works inside Word, Excel, Outlook, and Teams — summarizing meetings, drafting documents from your files, and wrestling spreadsheets.",
    pricing: "Chat is free; Copilot for Microsoft 365 is a paid business add-on (about $30 per user/month on top of a Microsoft 365 plan).",
    freeTier: "The standalone chat and Windows features are free; the in-Office abilities need the paid add-on.",
    difficulty: "Easy",
    bestFor: "PC users and workplaces that run on Word, Excel, Outlook, and Teams.",
    skipIf: "You're on a Mac-and-Google stack — there's little for Copilot to plug into.",
    starter: "In Word: “Turn these meeting notes into a one-page brief with the decisions and who owns each one.”",
  },
  {
    slug: "grok",
    name: "Grok",
    url: "https://grok.com",
    tagline: "xAI's assistant — plugged into X, with a looser leash.",
    about:
      "Built by Elon Musk's xAI, Grok lives on X, on grok.com, and in its own app. Its edge is immediacy: it can read the live stream of posts on X, so it knows what the world is reacting to right now — and it answers with a deliberately less filtered, sometimes irreverent personality that the other assistants avoid. Its reasoning models are genuinely strong, which is why it belongs in the first rank despite the jokes.",
    pricing: "Free with limits on X and grok.com; SuperGrok about $30/month; also bundled into X Premium tiers.",
    freeTier: "A usable free allowance — enough for daily questions; heavy use pushes you to a paid tier.",
    difficulty: "Easy",
    bestFor: "Following live events and public reaction as they happen, and anyone who already lives on X.",
    skipIf: "You want the most formal, citation-first research style — Perplexity and Claude are more buttoned-up.",
    starter: "“What's the reaction on X right now to today's biggest story — and what are the strongest takes on each side?”",
  },
  {
    slug: "meta-ai",
    name: "Meta AI",
    url: "https://www.meta.ai",
    tagline: "The assistant already inside your Facebook, Instagram, and WhatsApp.",
    about:
      "Meta's assistant, built on its Llama models, is the one hundreds of millions of people already have without installing anything: it sits inside Facebook, Instagram, WhatsApp, and Messenger, and on the web at meta.ai. It handles quick questions, drafts, and image generation, and it works in group chats, where it can settle arguments and plan things for the whole thread.",
    pricing: "Free.",
    freeTier: "Entirely free — no paid tier to upsell you into.",
    difficulty: "Easy",
    bestFor: "Casual questions, quick images, and anyone who lives in Meta's apps and wants zero setup.",
    skipIf: "Deep document work, long research, or professional writing — the specialists do those better.",
    starter: "In WhatsApp, open Meta AI and ask: “Plan a three-day weekend in Baltimore with one museum, one hike, and one great dinner.”",
  },
  {
    slug: "muse",
    name: "Muse",
    url: "https://muse.ai",
    tagline: "Meta's personal agent — it doesn't just answer, it does the errand.",
    about:
      "Meta's personal AI agent (muse.ai). Where a chatbot waits for your next message, Muse has its own computer and browser, a memory of you and your projects, and — with your permission — connections to your email, calendar, and accounts. It researches, compares and shops (asking your approval before it spends or sends anything), schedules and reminds, watches for things while you're away, and builds websites, apps, and documents. It is Lesson 5's agent, aimed at one person's life rather than a company's workflow. Not to be confused with Meta AI, the free chatbot inside Facebook, Instagram, and WhatsApp.",
    pricing: "Free plan available; paid plans for more use — check muse.ai for current plans.",
    freeTier: "A real free plan — enough to hand it everyday tasks and see how it works; heavier use is what the paid plans are for.",
    difficulty: "Easy",
    bestFor: "Anyone who wants an agent that remembers their life and finishes multi-step jobs — research, shopping, scheduling, reminders, building things — not just answers questions.",
    skipIf: "You only want quick answers in a chat window (Meta AI or ChatGPT is simpler), or you're not comfortable connecting accounts — Muse's power comes from the access you grant it.",
    starter: "“Watch for roundtrip flights from my airport under $100 and tell me when one appears — and check my calendar before you suggest dates.”",
  },
  {
    slug: "perplexity",
    name: "Perplexity",
    url: "https://www.perplexity.ai",
    tagline: "A search engine that answers — and shows its work.",
    about:
      "An answer engine: ask a question and it searches the live web, reads the results, and writes an answer with numbered citations you can open. It is the fastest route from a question to a checkable answer, which makes it the everyday antidote to AI hallucination.",
    pricing: "Free; Pro $20/month for deeper searches and your choice of top models.",
    freeTier: "Free covers everyday questions well; the unlimited Pro searches are the paid draw.",
    difficulty: "Easy",
    bestFor: "Fact-checking, quick research, and comparing products, prices, and options.",
    skipIf: "You need long creative writing or document drafting — this is a research tool, not an author.",
    starter: "“What are the best-reviewed noise-cancelling headphones under $150 right now? Cite your sources.”",
  },
  {
    slug: "grammarly",
    name: "Grammarly",
    url: "https://www.grammarly.com",
    tagline: "A writing editor that lives inside your other apps.",
    about:
      "Grammarly checks grammar, spelling, clarity, and tone wherever you write — email, Word, the web — and its newer AI features help you rewrite sentences and draft short pieces. It doesn't chat; it quietly makes everything you already write a little better.",
    pricing: "Free; Pro about $12/month billed yearly.",
    freeTier: "Free covers the grammar and spelling essentials everywhere it runs.",
    difficulty: "Easy",
    bestFor: "Anyone who writes email or documents in English for work or school.",
    skipIf: "You want a conversational AI to brainstorm with — this is an editor, not a chatbot.",
    starter: "Install the browser extension, then write an ordinary email and accept or reject its suggestions as they appear.",
  },
  {
    slug: "midjourney",
    name: "Midjourney",
    url: "https://www.midjourney.com",
    tagline: "The best-looking AI images, full stop.",
    about:
      "The image generator artists and designers reach for first, famous for a distinctive, polished style that makes even a plain prompt look like art direction. It runs through its website (and Discord), generates four variations at a time, and rewards people who learn its style controls.",
    pricing: "Paid only, from $10/month.",
    freeTier: "None to speak of — apart from occasional trials, it's subscription-only.",
    difficulty: "Moderate",
    bestFor: "Artists, marketers, and anyone who needs striking, original visuals.",
    skipIf: "You need images a big brand can publish with total licensing safety (that's Firefly), or a free tool.",
    starter: "“A lighthouse at dawn, woodcut print style, muted colors” — then upscale the best of the four it gives you.",
  },
  {
    slug: "adobe-firefly",
    name: "Adobe Firefly",
    url: "https://firefly.adobe.com",
    tagline: "AI images a business can safely publish.",
    about:
      "Adobe's generator is trained on licensed stock and public-domain material, so its output is designed to be commercially safe — and it's built directly into Photoshop, Illustrator, and Express, where Generative Fill can extend or repair real photos, not just invent new ones.",
    pricing: "Free monthly credits; Firefly Premium about $9.99/month; also included in Creative Cloud plans.",
    freeTier: "A monthly allotment of free generations — enough to evaluate it properly.",
    difficulty: "Easy",
    bestFor: "Designers and businesses that care about licensing and already use Adobe tools.",
    skipIf: "You want the wildest artistic styles — Midjourney is bolder and stranger.",
    starter: "In Photoshop, select an empty sky in a photo, choose Generative Fill, and type “sunset clouds.”",
  },
  {
    slug: "canva",
    name: "Canva",
    url: "https://www.canva.com",
    tagline: "Design for people who aren't designers.",
    about:
      "A drag-and-drop design editor — social posts, posters, presentations, documents — with AI woven through it: image generation, background removal, and Magic Write for text. Most small businesses can run their entire visual identity out of Canva.",
    pricing: "Free; Pro about $12.99/month.",
    freeTier: "Very usable — the best templates, brand tools, and AI features sit in Pro.",
    difficulty: "Easy",
    bestFor: "Small businesses, teachers, and anyone who posts on social media.",
    skipIf: "You need print-shop precision and total control — that remains Adobe's world.",
    starter: "Start from an Instagram post template, then use Magic Edit to swap the background of your photo.",
  },
  {
    slug: "runway",
    name: "Runway",
    url: "https://runwayml.com",
    tagline: "Text-to-video for serious creators.",
    about:
      "Runway's Gen models turn a text description — or a still image — into short, cinematic video clips, and its editor adds professional AI tools: background removal, motion tracking, inpainting. It's the generator filmmakers and advertisers reach for first.",
    pricing: "A small free credit pack; Standard about $12/month.",
    freeTier: "Enough free credits to make a few clips and judge the quality honestly.",
    difficulty: "Moderate",
    bestFor: "Filmmakers, advertisers, and content creators who need original footage.",
    skipIf: "You just need captions on phone videos — CapCut is faster and mostly free.",
    starter: "“A drone shot over a coastal town at golden hour” — generate five seconds, then use Extend to keep it flying.",
  },
  {
    slug: "capcut",
    name: "CapCut",
    url: "https://www.capcut.com",
    tagline: "The social-video editor everyone actually uses.",
    about:
      "ByteDance's editor for phone, desktop, and web — the standard tool behind TikTok and Reels. Its AI does the tedious parts: accurate auto-captions, background removal, noise cleanup, and one-tap effects.",
    pricing: "Free, with a Pro tier (about $7.99/month) for premium effects and cloud features.",
    freeTier: "Most core editing — including captions — is free.",
    difficulty: "Easy",
    bestFor: "Short-form creators and anyone posting video to social platforms.",
    skipIf: "Long-form, professional film editing — this is built for speed and phones.",
    starter: "Import a talking-head clip and tap Auto Captions — it's post-ready in about a minute.",
  },
  {
    slug: "elevenlabs",
    name: "ElevenLabs",
    url: "https://elevenlabs.io",
    tagline: "Voices that sound human — because they nearly are.",
    about:
      "The leader in synthetic speech: text-to-speech in dozens of languages, and voice cloning from a short sample. Audiobook publishers, video creators, and call centers use it to narrate at scale. Lesson 4 of the course names it the voice specialist to know — and flags why cloning is also the technology behind voice scams.",
    pricing: "Free tier with a monthly character allowance; Starter about $5/month; cloning is a paid feature.",
    freeTier: "Enough free characters each month to test voices and narrate short pieces.",
    difficulty: "Easy",
    bestFor: "Narration, audiobooks, video voiceovers, and accessibility.",
    skipIf: "You need music — this is speech only. For songs, look at Suno.",
    starter: "Paste one paragraph, pick a voice, and listen — then run the same text through a second voice to hear the range.",
  },
  {
    slug: "suno",
    name: "Suno",
    url: "https://suno.com",
    tagline: "Finished songs from a single sentence.",
    about:
      "Describe a song and Suno writes the lyrics, composes the music, and performs it — vocals included — in about a minute. The quality jump in the last two years is the story: what was a novelty is now good enough for gifts, demos, and content soundtracks.",
    pricing: "Free daily credits; Pro about $8/month.",
    freeTier: "Free songs every day, for non-commercial use.",
    difficulty: "Easy",
    bestFor: "Fun, personalized gifts, song demos, and background music for content.",
    skipIf: "You need studio stems, exact arrangements, and full commercial control.",
    starter: "“An upbeat folk song about a dog who runs a bakery” — it returns two versions; pick one and extend it.",
  },
  {
    slug: "descript",
    name: "Descript",
    url: "https://www.descript.com",
    tagline: "Edit audio and video by editing the words.",
    about:
      "Descript transcribes your recording, then lets you edit the media by editing the transcript: delete a sentence from the text and it's cut from the video. One click removes every “um,” another cleans the sound to studio quality. For anyone who records themselves talking, it changes the economics of editing.",
    pricing: "A limited free plan; Creator about $12/month.",
    freeTier: "The free plan covers a small amount of transcription to try the workflow.",
    difficulty: "Easy",
    bestFor: "Podcasters, YouTubers, and anyone who records talks, lessons, or interviews.",
    skipIf: "You don't record audio or video — there's nothing for it to edit.",
    starter: "Record a two-minute voice memo, then delete every filler word with the one-click cleanup.",
  },
  {
    slug: "notebooklm",
    name: "NotebookLM",
    url: "https://notebooklm.google.com",
    tagline: "A tutor built entirely from your own documents.",
    about:
      "Google's research notebook: upload sources — PDFs, documents, web pages, even video transcripts — and it answers questions strictly from that material, with citations to the exact passages. Its Audio Overviews turn your sources into a podcast-style conversation you can listen to, which is a genuinely new way to study.",
    pricing: "Free; a Plus tier (via Google One) raises the limits.",
    freeTier: "Free is genuinely generous — full notebooks and audio overviews included.",
    difficulty: "Easy",
    bestFor: "Students, researchers, and professionals facing a pile of documents they must actually understand.",
    skipIf: "You need answers from the whole live web — that's Perplexity. NotebookLM only knows what you feed it.",
    starter: "Upload a lease, a contract, or a textbook chapter and ask: “What are the five things I most need to know?”",
  },
  {
    slug: "duolingo",
    name: "Duolingo",
    url: "https://www.duolingo.com",
    tagline: "Language lessons built like a game you'd hate to lose.",
    about:
      "The world's most-used language app: bite-size lessons, streaks, and leagues that turn practice into a habit. Its AI tiers add conversation practice with characters and explanations of your mistakes. It will not make you fluent by itself — it will make you practice daily, which is the part everyone else fails at.",
    pricing: "Free; Super about $6.99/month; Max (with the AI features) costs more.",
    freeTier: "The core course is free, supported by ads and a lives system.",
    difficulty: "Easy",
    bestFor: "Beginners and travelers building a daily language habit.",
    skipIf: "You need working fluency fast — pair it with real conversation practice or a tutor.",
    starter: "Pick a language, take the short placement quiz, and finish one five-minute lesson. The streak does the rest.",
  },
  {
    slug: "khanmigo",
    name: "Khanmigo",
    url: "https://khanmigo.ai",
    tagline: "The tutor that won't just hand over the answer.",
    about:
      "Khan Academy's AI tutor is deliberately Socratic: instead of solving the problem, it asks the next question and nudges the student forward — built for learning rather than homework completion. It sits on top of Khan's full curriculum and includes tools for teachers and parents to see progress.",
    pricing: "About $4/month or $44/year for families; free for teachers.",
    freeTier: "No free tier for families — teachers get access free.",
    difficulty: "Easy",
    bestFor: "Parents and students who want actual learning, not finished worksheets.",
    skipIf: "You're an adult self-studying advanced material — NotebookLM and the general assistants fit better.",
    starter: "Start a math problem and notice what it does: it asks you the first question instead of answering.",
  },
  {
    slug: "cursor",
    name: "Cursor",
    url: "https://cursor.com",
    tagline: "The code editor that writes with you.",
    about:
      "Cursor rebuilds the programmer's editor around AI: it indexes your whole project, edits multiple files from one instruction, and chats with your codebase as context. Among working developers it has become the tool to beat — Lesson 5's coding agents, as a daily driver.",
    pricing: "A limited free plan; Pro $20/month.",
    freeTier: "Free includes a trial of the Pro features and a small monthly allowance.",
    difficulty: "Moderate",
    bestFor: "Developers who want AI woven through real, multi-file projects.",
    skipIf: "You've never written code — start with Replit, which needs no setup at all.",
    starter: "Open an existing project and ask in chat: “Explain this codebase like I just joined the team.”",
  },
  {
    slug: "github-copilot",
    name: "GitHub Copilot",
    url: "https://github.com/features/copilot",
    tagline: "Autocomplete that grew into a colleague.",
    about:
      "GitHub and Microsoft's assistant lives inside the editors developers already use: it completes code as you type, answers questions in chat, and its agent mode can carry out multi-step changes. Its advantage is zero disruption — nothing about your setup has to change.",
    pricing: "A free tier with limits; Pro $10/month.",
    freeTier: "Real and useful — capped completions and chat each month.",
    difficulty: "Easy",
    bestFor: "Developers who like their current editor and want AI help inside it.",
    skipIf: "You want the entire editor rethought around AI — that's Cursor's bet.",
    starter: "Write a comment describing a function you need, press Enter, and watch it draft the body.",
  },
  {
    slug: "replit",
    name: "Replit",
    url: "https://replit.com",
    tagline: "Describe an app in plain words; it builds and hosts it.",
    about:
      "Replit runs entirely in the browser, and its Agent turns a plain-language description into a working, hosted application — database, pages, and all. It's the lowest-friction way for a non-programmer to go from an idea to a link they can send someone.",
    pricing: "Free to start; Core about $20/month with monthly build credits.",
    freeTier: "Free covers starting projects and publishing simple apps.",
    difficulty: "Easy",
    bestFor: "Non-coders, founders, and anyone prototyping an idea this week.",
    skipIf: "Large, complex, production codebases — graduate to Cursor and a real stack.",
    starter: "“Build me a page that tracks my plant-watering schedule” — then ask it to add reminders.",
  },
  {
    slug: "otter",
    name: "Otter",
    url: "https://otter.ai",
    tagline: "Meetings that write themselves down.",
    about:
      "Otter joins or records your meetings, transcribes them in real time, and produces a summary with action items and owners. Its chat can answer questions across all your past meetings — “what did we decide about pricing in March?” — which turns a calendar of calls into a searchable memory.",
    pricing: "Free plan with monthly transcription minutes; Pro about $8.33/month billed yearly.",
    freeTier: "Free covers a few hundred minutes a month — enough for a light meeting load.",
    difficulty: "Easy",
    bestFor: "Anyone whose workday is back-to-back calls.",
    skipIf: "Your workplace restricts recording tools — check the policy before it joins a call.",
    starter: "Let it transcribe one meeting and compare its summary against your own notes.",
  },
  {
    slug: "deepl",
    name: "DeepL",
    url: "https://www.deepl.com",
    tagline: "Translations that read as if a native wrote them.",
    about:
      "The translator professionals quietly prefer: fewer languages than Google, but noticeably more natural phrasing — especially for European languages — plus a Write mode that polishes your own prose. For documents where tone and correctness both matter, it's the first stop.",
    pricing: "Free with limits; Pro from about $8.74/month.",
    freeTier: "Free covers short texts and small documents.",
    difficulty: "Easy",
    bestFor: "Business documents, careful correspondence, and publication-quality translation.",
    skipIf: "You need hundreds of languages or camera translation of signs and menus — that's Google Translate.",
    starter: "Paste a stiff machine translation into DeepL and compare its version side by side.",
  },
  {
    slug: "google-translate",
    name: "Google Translate",
    url: "https://translate.google.com",
    tagline: "The universal pocket translator.",
    about:
      "The default translator for the planet: 240+ languages, instant camera translation for signs and menus, handwriting, websites, and a conversation mode that lets two people talk across a language barrier through one phone. Breadth is its superpower.",
    pricing: "Free.",
    freeTier: "Entirely free.",
    difficulty: "Easy",
    bestFor: "Travel and quick understanding of anything, anywhere.",
    skipIf: "A legal contract where a nuance is worth money — use DeepL, then a human.",
    starter: "Open the app, point the camera at a menu, and watch it translate in place on the screen.",
  },
];

export const TOOL_BY_SLUG: Record<string, ToolProfile> = Object.fromEntries(
  TOOL_PROFILES.map((t) => [t.slug, t]),
);
