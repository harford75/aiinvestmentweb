// Daily AI news briefings, newest first. One edition is added every day:
// the day's AI news ranked by importance, each item with a one-line note on
// how it maps to the companies, layers and resources in the web.
// Educational only — not financial advice.

export interface NewsItem {
  headline: string;
  web: string;
  /** Original reporting the item is based on. */
  source: { name: string; url: string };
  /** The story's publication date, short form, e.g. "Nov 27". */
  date: string;
}

export interface NewsEdition {
  /** ISO date, e.g. "2026-11-27" */
  date: string;
  /** Display label, e.g. "Friday, November 27, 2026" */
  label: string;
  items: NewsItem[];
}

export const NEWS_EDITIONS: NewsEdition[] = [
  {
    date: "2026-11-27",
    label: "Friday, November 27, 2026",
    items: [
      {
        headline:
          "Nvidia halted AI server shipments to Malaysia, Singapore, Thailand and Indonesia under the new US license rule; banned Blackwell racks were also found installed in a Shanghai data center.",
        web: "Chips (NVDA) + Cloud & Data Centers — export controls are now the chip layer's central risk, not demand.",
        source: { name: "TechTimes", url: "https://www.techtimes.com/articles/331670/20261127/nvidia-reportedly-tells-dell-super-micro-stop-server-shipments-southeast-asia.htm" },
        date: "Nov 27",
      },
      {
        headline:
          "Anthropic (ANT) swung around its $83 IPO price all week, then jumped 11% to $91.88 as AI stocks rallied.",
        web: "Foundation Models — the first public frontier lab; its roughly $1 trillion of data-center commitments are now a daily sentiment gauge for the whole web.",
        source: { name: "Motley Fool", url: "https://www.fool.com/coverage/stock-market-today/2026/11/27/stock-market-today-nov-27-anthropic-jumps-11-reclaiming-its-usd83-ipo-price-as-wall-street-rallies/" },
        date: "Nov 27",
      },
      {
        headline:
          "SpaceX priced $44B in notes to buy Nvidia Vera Rubin GPUs — the largest GPU financing of its kind.",
        web: "Chips + Cloud (xAI) — compute demand is still enormous; a rocket company is now a top-tier buyer.",
        source: { name: "Asia Daily", url: "https://asiadaily.org/news/20763/" },
        date: "Nov 20",
      },
      {
        headline:
          "Citi and JPMorgan are shopping AI data-center loan portfolios to investors to shed risk; default-insurance costs hit records for Oracle, Alphabet and CoreWeave.",
        web: "Cloud & Data Centers — bubble risk is concentrating in the financing layer, not the technology.",
        source: { name: "Semafor via AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-27" },
        date: "Nov 27",
      },
      {
        headline:
          "AWS's Trainium3 ran real video-generation workloads, and SemiAnalysis calls it a price-performance challenger to Nvidia's GB300.",
        web: "Chips — custom silicon (AMZN, AVGO, MRVL) keeps chipping at NVDA's moat.",
        source: { name: "SemiAnalysis via Tickline", url: "https://tickline.news/digest/2026-11-27-ai.html" },
        date: "Nov 26",
      },
      {
        headline:
          "SAP is weighing 10,000+ job cuts — 9% of its workforce — in an AI-first restructuring.",
        web: "Enterprise AI (SAP) — AI restructuring is now hitting the biggest enterprise software names.",
        source: { name: "Bloomberg via AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-27" },
        date: "Nov 26",
      },
      {
        headline:
          "Microsoft detailed ARTEX, an agentic cyberattack framework state hackers have run since July; Palo Alto Networks is buying Applied Compute for $4.5B.",
        web: "Cybersecurity AI (MSFT, PANW, CRWD) — AI offense is real, and defense spending follows.",
        source: { name: "AATF News", url: "https://news.aatf.ai/" },
        date: "Nov 26",
      },
      {
        headline:
          "The Pentagon is reviewing a $15B loan to AI manufacturing startup Hadrian.",
        web: "Frontier — government capital is becoming a funding layer of the stack.",
        source: { name: "KimKJ Daily Briefing", url: "https://kimkj.com/en/daily-briefing-en/?mod=document&uid=23211" },
        date: "Nov 27",
      },
      {
        headline:
          "Alphabet's Isomorphic Labs raised a $5B Series C for AI drug discovery.",
        web: "Healthcare AI — the layer's biggest raise yet.",
        source: { name: "AI Map — Hot Topics", url: "https://aimap.page/en/news/hot/" },
        date: "Nov 2026",
      },
      {
        headline:
          "XPeng starts mass-producing its IRON humanoid in January — one robot per 150 seconds at full capacity.",
        web: "Robotics — humanoids are moving from demos to production lines.",
        source: { name: "Medium — AI News of the Week", url: "https://medium.com/@davidakpovi/ai-news-week-of-november-23-29-2026-a8e6b25610f4" },
        date: "Nov 25",
      },
      {
        headline:
          "Congress's frontier-AI regulation push has stalled with no bill consensus.",
        web: "Policy — near-term regulatory risk for the Models layer stays low.",
        source: { name: "New York Times via AI Weekly", url: "https://aiweekly.co/ai-news-today/edition/2026-11-27" },
        date: "Nov 27",
      },
      {
        headline:
          "Korea's chip exports jumped ~294% year over year in early November.",
        web: "Memory (SK hynix, Samsung) — the physical supply chain underneath the web is still running hot.",
        source: { name: "AT Pulse", url: "https://www.at-pulse.com/ai/" },
        date: "Nov 27",
      },
    ],
  },
];
