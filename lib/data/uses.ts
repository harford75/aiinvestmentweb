// "What AI Can Do For You" — the practical directory: everyday jobs AI can
// do today, and the actual websites that do each one. Organized by job, not
// by technology. `node` is the maker's company id on the web when it has one,
// so a tool can link straight to its place on the map.
//
// MAINTENANCE: tool lineups, prices, and features rot fast. Re-check this
// list every few months (Tristan approved the page Nov 29, 2026 with that
// upkeep understood) and bump USES_UPDATED when you do.

export interface AiTool {
  name: string;
  url: string;
  best: string;
  cost: string;
  node?: string;
  nodeLabel?: string;
}

export interface AiUseCategory {
  id: string;
  title: string;
  blurb: string;
  tools: AiTool[];
}

export const USES_UPDATED = "December 2026";

export const AI_USES: AiUseCategory[] = [
  {
    id: "ask",
    title: "Ask anything",
    blurb:
      "The general assistants. One conversation can draft, explain, plan, summarize, and brainstorm — start here if you're new to all of this.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Meta's personal agent — it remembers you, connects to your email and calendar, and carries tasks through instead of just answering.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "ChatGPT",
        url: "https://chatgpt.com",
        best: "The all-rounder — the widest range of abilities in one place, including voice and images.",
        cost: "Free · paid plans",
        node: "openai",
        nodeLabel: "OpenAI",
      },
      {
        name: "Claude",
        url: "https://claude.ai",
        best: "The best writer of the group — natural tone, and it handles very long documents without losing the thread.",
        cost: "Free · paid plans",
        node: "anthropic",
        nodeLabel: "Anthropic",
      },
      {
        name: "Gemini",
        url: "https://gemini.google.com",
        best: "Best if your life is in Google — it works across Gmail, Docs, Drive, and Android.",
        cost: "Free · paid plans",
        node: "alphabet",
        nodeLabel: "Google (Alphabet)",
      },
      {
        name: "Microsoft Copilot",
        url: "https://copilot.microsoft.com",
        best: "Built into Windows and Office — the natural pick at work on a PC.",
        cost: "Free · paid plans",
        node: "microsoft",
        nodeLabel: "Microsoft",
      },
      {
        name: "Grok",
        url: "https://grok.com",
        best: "xAI's assistant — plugged into X for real-time reaction, with strong reasoning and a deliberately looser, less filtered tone.",
        cost: "Free · paid plans",
        node: "xai",
        nodeLabel: "xAI",
      },
      {
        name: "Meta AI",
        url: "https://www.meta.ai",
        best: "Meta's free assistant, already inside Facebook, Instagram, and WhatsApp — and at meta.ai. No new app or account needed.",
        cost: "Free",
        node: "meta",
        nodeLabel: "Meta",
      },
    ],
  },
  {
    id: "agent",
    title: "Have an agent do it for you",
    blurb:
      "Lesson 5, in real life. A personal agent has its own computer, memory, and — with your permission — your accounts. You state the goal; it does the steps and asks before it spends or sends.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Meta's personal agent — research, shopping with your approval, scheduling, reminders and watches, and building websites and apps, all with memory of your life.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "Replit",
        url: "https://replit.com",
        best: "An agent for one job: describe an app and it builds and hosts it.",
        cost: "Free · paid plans",
      },
      {
        name: "Cursor",
        url: "https://cursor.com",
        best: "An agent inside a code editor — multi-file changes from one instruction, for developers.",
        cost: "Free · paid plans",
      },
    ],
  },
  {
    id: "research",
    title: "Research, with sources",
    blurb:
      "Answers you can check. These search the live web for you and show where their claims came from — the antidote to Lesson 6's hallucination problem.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Hand it the question and it does the digging itself — searching, comparing, and reporting back with sources, and it can keep watching and update you later.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "Perplexity",
        url: "https://www.perplexity.ai",
        best: "Ask a question, get an answer with citations — a search engine that reads for you.",
        cost: "Free · paid plans",
        node: "perplexity",
        nodeLabel: "Perplexity",
      },
      {
        name: "ChatGPT — Deep Research",
        url: "https://chatgpt.com",
        best: "Give it a hard question and several minutes; it comes back with a full, sourced report.",
        cost: "Paid plans",
        node: "openai",
        nodeLabel: "OpenAI",
      },
      {
        name: "Gemini — Deep Research",
        url: "https://gemini.google.com",
        best: "The same long-form reporting, inside the Google ecosystem.",
        cost: "Free · paid plans",
        node: "alphabet",
        nodeLabel: "Google (Alphabet)",
      },
    ],
  },
  {
    id: "write",
    title: "Write, edit, and polish",
    blurb: "First drafts, rewrites, and the email you've been avoiding.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Drafts in your voice because it remembers your projects and past writing — and it can send the email for you once you approve it.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "Claude",
        url: "https://claude.ai",
        best: "Drafts that sound like a person — letters, essays, applications, speeches.",
        cost: "Free · paid plans",
        node: "anthropic",
        nodeLabel: "Anthropic",
      },
      {
        name: "ChatGPT",
        url: "https://chatgpt.com",
        best: "Brainstorming, outlines, and rewriting the same paragraph five different ways until one sings.",
        cost: "Free · paid plans",
        node: "openai",
        nodeLabel: "OpenAI",
      },
      {
        name: "Grammarly",
        url: "https://www.grammarly.com",
        best: "Grammar, spelling, and tone — checked quietly inside every app you already write in.",
        cost: "Free · paid plans",
      },
    ],
  },
  {
    id: "images",
    title: "Make images and designs",
    blurb: "Lesson 4's diffusion engines, ready to use — no artistic training required.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Generates and edits images inside the same conversation where it knows your project — ask for the picture, then have it build the page around it.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "Midjourney",
        url: "https://www.midjourney.com",
        best: "The best-looking AI images — the artists' favorite for style and polish.",
        cost: "Paid",
        node: "midjourney",
        nodeLabel: "Midjourney",
      },
      {
        name: "Adobe Firefly",
        url: "https://firefly.adobe.com",
        best: "Trained on licensed images, so businesses can use the output in ads — and it lives inside Photoshop.",
        cost: "Free · paid plans",
        node: "adobe",
        nodeLabel: "Adobe",
      },
      {
        name: "Canva",
        url: "https://www.canva.com",
        best: "Posters, social posts, and presentations — a real design editor with AI built in.",
        cost: "Free · paid plans",
      },
    ],
  },
  {
    id: "video",
    title: "Make and edit video",
    blurb: "Type a scene and get a clip, or let AI do the tedious half of editing.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Makes short video clips with sound, and can assemble them into a finished piece rather than handing you raw footage.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "Runway",
        url: "https://runwayml.com",
        best: "Text-to-video plus a serious editor — the tool filmmakers reach for first.",
        cost: "Free · paid plans",
        node: "runway",
        nodeLabel: "Runway",
      },
      {
        name: "Veo, in Gemini",
        url: "https://gemini.google.com",
        best: "Google's video generator — short cinematic clips, now with sound and dialogue.",
        cost: "Paid plans",
        node: "alphabet",
        nodeLabel: "Google (Alphabet)",
      },
      {
        name: "CapCut",
        url: "https://www.capcut.com",
        best: "The social-video editor — captions, effects, and cleanup that used to take an afternoon.",
        cost: "Free · paid plans",
      },
    ],
  },
  {
    id: "voice",
    title: "Voice, audio, and music",
    blurb: "Narration without a studio, songs without a band.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Sends voice notes, narrates documents, and turns recordings into transcripts and summaries you can act on.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "ElevenLabs",
        url: "https://elevenlabs.io",
        best: "Clone a voice or narrate a book — the most realistic synthetic speech there is. (Lesson 4's name to know.)",
        cost: "Free · paid plans",
      },
      {
        name: "Suno",
        url: "https://suno.com",
        best: "Describe a song, hear a finished track — lyrics, vocals, and instruments included.",
        cost: "Free · paid plans",
      },
      {
        name: "Descript",
        url: "https://www.descript.com",
        best: "Edit audio and video by editing the transcript — delete a word, and it's gone from the recording.",
        cost: "Paid plans",
      },
    ],
  },
  {
    id: "learn",
    title: "Learn anything",
    blurb: "Patient tutors that meet you where you are — including on this site's own course.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "A tutor with memory — it remembers what you're studying, quizzes you over time, and builds lessons and practice material around your level.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "NotebookLM",
        url: "https://notebooklm.google.com",
        best: "Feed it your PDFs and notes; it becomes a tutor on exactly that material — and can turn it into a podcast-style lesson.",
        cost: "Free · paid plans",
        node: "alphabet",
        nodeLabel: "Google (Alphabet)",
      },
      {
        name: "Duolingo",
        url: "https://www.duolingo.com",
        best: "Language practice with AI conversation partners — short daily lessons that stick.",
        cost: "Free · paid plans",
        node: "duolingo",
        nodeLabel: "Duolingo",
      },
      {
        name: "Khanmigo",
        url: "https://khanmigo.ai",
        best: "Khan Academy's tutor — it guides students to the answer instead of handing it over.",
        cost: "Paid (low cost)",
      },
    ],
  },
  {
    id: "code",
    title: "Build software and websites",
    blurb: "Lesson 5's coding agents, at work — for professionals and for people who just have an idea.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Builds and deploys whole websites and apps from a description, then keeps maintaining them — this site's kind of job, done by an agent.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "Cursor",
        url: "https://cursor.com",
        best: "The AI code editor — describe what you want changed and it rewrites the code with you.",
        cost: "Free · paid plans",
      },
      {
        name: "GitHub Copilot",
        url: "https://github.com/features/copilot",
        best: "AI pair-programming inside the editor most developers already use.",
        cost: "Paid plans",
        node: "microsoft",
        nodeLabel: "Microsoft",
      },
      {
        name: "Replit",
        url: "https://replit.com",
        best: "Describe an app in plain words and it builds and hosts it — the beginner's on-ramp.",
        cost: "Free · paid plans",
      },
    ],
  },
  {
    id: "work",
    title: "Get through the workday",
    blurb: "The office-suite assistants and the meeting scribe.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Runs the workday itself: email triage, calendar scheduling, reminders, and follow-ups, with approval before anything is sent.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "Copilot for Microsoft 365",
        url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
        best: "Drafts in Word, summaries of Teams meetings, formulas in Excel.",
        cost: "Paid (business plans)",
        node: "microsoft",
        nodeLabel: "Microsoft",
      },
      {
        name: "Gemini for Google Workspace",
        url: "https://workspace.google.com",
        best: "The same idea inside Gmail, Docs, and Sheets.",
        cost: "Paid (business plans)",
        node: "alphabet",
        nodeLabel: "Google (Alphabet)",
      },
      {
        name: "Otter",
        url: "https://otter.ai",
        best: "Records and transcribes meetings, then hands you the summary and the action items.",
        cost: "Free · paid plans",
      },
    ],
  },
  {
    id: "translate",
    title: "Translate and be understood",
    blurb: "Across languages — for travel, work, and family.",
    tools: [
      {
        name: "Muse",
        url: "https://muse.ai",
        best: "Translates with your context in mind — tone, audience, and the thread it belongs to — and can draft the reply in the other language.",
        cost: "Free · paid plans",
        node: "meta",
        nodeLabel: "Meta",
      },
      {
        name: "DeepL",
        url: "https://www.deepl.com",
        best: "The most natural-sounding translations, especially for European languages.",
        cost: "Free · paid plans",
      },
      {
        name: "Google Translate",
        url: "https://translate.google.com",
        best: "130+ languages, camera translation for signs and menus, and a live conversation mode.",
        cost: "Free",
        node: "alphabet",
        nodeLabel: "Google (Alphabet)",
      },
      {
        name: "ChatGPT",
        url: "https://chatgpt.com",
        best: "Best when tone matters — it translates the meaning, not just the words, and explains the nuance.",
        cost: "Free · paid plans",
        node: "openai",
        nodeLabel: "OpenAI",
      },
    ],
  },
];
