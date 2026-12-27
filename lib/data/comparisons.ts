// Head-to-head comparisons for the "What AI Can Do For You" directory.
// Each one answers the question people actually search — "X vs Y" — with
// a straight verdict. Prices as of November 2026; re-check on refresh.

export interface Comparison {
  slug: string;
  title: string;
  question: string;
  intro: string;
  contenders: string[]; // tool slugs, in column order
  rows: { label: string; values: string[] }[];
  picks: { slug: string; when: string }[];
  bottomLine: string;
}

export const COMPARISONS: Comparison[] = [
  {
    slug: "chatgpt-vs-claude-vs-gemini",
    title: "ChatGPT vs Claude vs Gemini vs Muse",
    question: "Which AI assistant should you actually use?",
    intro:
      "Three of these are chatbots and one is something else. ChatGPT, Claude, and Gemini are excellent general assistants at about the same price, differing in personality and what they plug into. Muse, Meta's personal agent, answers too — but its real job is carrying out errands with memory, connected accounts, and its own computer. The choice isn't quality, it's fit.",
    contenders: ["chatgpt", "claude", "gemini", "muse"],
    rows: [
      {
        label: "Full version",
        values: ["Plus, $20/month", "Pro, $20/month", "Advanced, ~$19.99/month (Google One)", "Free plan; paid plans for more use"],
      },
      {
        label: "Free tier",
        values: ["Generous, with limits", "Real, but capped daily", "Strong", "Real — everyday tasks included"],
      },
      {
        label: "Writing",
        values: ["Very good at everything", "The best prose of the group", "Very good, improving fast", "Good — and it remembers your voice and projects"],
      },
      {
        label: "Lives inside",
        values: ["Its own apps, everywhere", "Its own apps", "Gmail, Docs, Drive, Android", "Your email, calendar, and accounts — with your permission"],
      },
      {
        label: "Signature trick",
        values: ["Does a bit of everything — text, images, voice, research", "Very long documents, handled gracefully", "Deep Research plus your Google life", "Does the errand: shops, schedules, watches, builds — asking before it spends or sends"],
      },
    ],
    picks: [
      { slug: "chatgpt", when: "you want one assistant for everything and don't live in Google's apps." },
      { slug: "claude", when: "writing quality matters most — drafts, documents, anything long." },
      { slug: "gemini", when: "your email, files, and phone are already Google's." },
      { slug: "muse", when: "you want tasks finished, not just answered — with memory of your life and approvals before anything is spent or sent." },
    ],
    bottomLine:
      "Only picking one chatbot, with no other context? ChatGPT is the safest default. Writers should pick Claude. Google households get the most from Gemini. And if what you actually want is an agent that remembers you and finishes jobs — research, shopping, scheduling, building — that is Muse's category, and none of the three chatbots is really in it. Plenty of people keep a free account on a second one for its signature trick.",
  },
  {
    slug: "midjourney-vs-adobe-firefly",
    title: "Midjourney vs Adobe Firefly",
    question: "Which AI image maker should you use?",
    intro:
      "Two image generators, two opposite bets. Midjourney bets on beauty — the most striking images in the business. Firefly bets on safety — images a company can publish without a lawyer in the loop.",
    contenders: ["midjourney", "adobe-firefly"],
    rows: [
      {
        label: "Price",
        values: ["From $10/month — no free tier", "Free credits monthly; Premium ~$9.99/month"],
      },
      {
        label: "The look",
        values: ["Bold, artistic, distinctive — a house style", "Clean, safe, commercial"],
      },
      {
        label: "Commercial safety",
        values: ["Licensed for subscribers' use; trained on broad web imagery", "Trained on licensed stock — the safest choice for brands"],
      },
      {
        label: "Where you use it",
        values: ["Its own website", "Inside Photoshop, Express, and Illustrator"],
      },
      {
        label: "Learning curve",
        values: ["Moderate — prompt craft is rewarded", "Easy, especially if you know Adobe"],
      },
    ],
    picks: [
      { slug: "midjourney", when: "the image itself is the product — art, covers, campaign visuals." },
      { slug: "adobe-firefly", when: "the image goes in an ad, a product, or a client's hands." },
    ],
    bottomLine:
      "Art and impact: Midjourney. Business-safe and already inside your Adobe apps: Firefly. They aren't really rivals — many designers generate in Midjourney and finish in Photoshop.",
  },
  {
    slug: "perplexity-vs-chatgpt",
    title: "Perplexity vs ChatGPT for Research",
    question: "Which one should you trust with a factual question?",
    intro:
      "Both can answer questions with sources, but they're built opposite ways: Perplexity is a search engine that writes, ChatGPT is a writer that can search. That difference decides which one wins your question.",
    contenders: ["perplexity", "chatgpt"],
    rows: [
      {
        label: "Built as",
        values: ["An answer engine on top of live search", "A general assistant with search and Deep Research modes"],
      },
      {
        label: "Citations",
        values: ["Every answer, inline, by default", "Deep Research reports cite sources; quick answers are inconsistent"],
      },
      {
        label: "Speed",
        values: ["Seconds", "Seconds for chat; minutes for Deep Research"],
      },
      {
        label: "Full version",
        values: ["Pro, $20/month", "Plus, $20/month"],
      },
      {
        label: "Best at",
        values: ["“Is this true, and what's the latest?”", "“Write me a five-page brief on a hard question.”"],
      },
    ],
    picks: [
      { slug: "perplexity", when: "you need a checkable fact, a price, a date, a current status." },
      { slug: "chatgpt", when: "you need the research synthesized into a document, not just answered." },
    ],
    bottomLine:
      "For facts right now, Perplexity. For a researched report, ChatGPT's Deep Research. Either way, open at least one citation — Lesson 6's rule applies to both.",
  },
  {
    slug: "cursor-vs-github-copilot",
    title: "Cursor vs GitHub Copilot",
    question: "Which AI coding tool should a developer pick?",
    intro:
      "The two leading ways to code with AI differ in one decision: how much of your workflow you're willing to move. Copilot adds AI to the editor you have. Cursor replaces the editor with one built around AI.",
    contenders: ["cursor", "github-copilot"],
    rows: [
      {
        label: "What changes",
        values: ["Your whole editor — a new home, built for AI", "Almost nothing — AI inside your current editor"],
      },
      {
        label: "Price",
        values: ["Pro, $20/month", "Pro, $10/month; a real free tier"],
      },
      {
        label: "Codebase awareness",
        values: ["Deep — indexes and reasons over the whole project", "Strong, and improving with agent mode"],
      },
      {
        label: "Learning curve",
        values: ["A new editor to adopt (it imports your VS Code setup)", "Nearly zero"],
      },
      {
        label: "Best for",
        values: ["Developers who want maximum AI leverage", "Developers who want help without disruption"],
      },
    ],
    picks: [
      { slug: "cursor", when: "coding is your job and you want the AI woven through everything." },
      { slug: "github-copilot", when: "you like your setup and just want it smarter." },
    ],
    bottomLine:
      "Maximum leverage: Cursor. Zero disruption at half the price: Copilot. Many developers start with Copilot's free tier and graduate to Cursor when the habit sticks.",
  },
];

export const COMPARISON_BY_SLUG: Record<string, Comparison> =
  Object.fromEntries(COMPARISONS.map((c) => [c.slug, c]));
