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
    date: "2026-11-28",
    label: "Saturday, November 28, 2026",
    items: [
      {
        headline:
          "South Korea broke ground on GS Group's 2.4-gigawatt AI data center in Donghae, with total costs estimated up to $89.8 billion including chips.",
        web: "Cloud & Data Centers + Chips (NVDA) + Memory — demand up; a new gigawatt-scale buyer for GPUs, memory and power in Asia.",
        source: { name: "Seoul Economic Daily", url: "https://en.sedaily.com/business/2026/11/28/gs-breaks-ground-on-ai-data-center-in-donghae-up-to-120" },
        date: "Nov 28",
      },
      {
        headline:
          "AI stocks rallied Friday to close Wall Street's best week since spring, with the S&P 500 up 5.6% for the week and Micron and Marvell up over 7%.",
        web: "Whole web — sentiment up after a steep selloff; Chips (MU, MRVL, NVDA) and Anthropic (ANT) led the rebound, volatility risk stays high.",
        source: { name: "Investopedia", url: "https://www.investopedia.com/stock-market-today-dow-jones-s-and-p-500-nasdaq-11272026-12283022" },
        date: "Nov 27",
      },
      {
        headline:
          "The FCC conditionally authorized SpaceX's Starmind network of up to 1 million orbital AI data-center satellites, with first deployment by 2033.",
        web: "SpaceX (SPCX) + Chips (NVDA Rubin) + Frontier — a new orbital compute layer; long-dated demand up, execution risk very high.",
        source: { name: "TechCrunch", url: "https://techcrunch.com/2026/11/25/fcc-approves-spacex-plan-to-put-ai-data-centers-in-space/" },
        date: "Nov 25",
      },
      {
        headline:
          "Bloomberg found Nvidia's banned Blackwell GB300 rack installed in a Shanghai data center, identified by serial number in loan filings.",
        web: "Chips (NVDA) — export-control enforcement risk up; diversion via intermediaries is now documented, not just suspected.",
        source: { name: "Parallax Nexus", url: "https://parallaxnexus.com/ai/nvidia-top-ai-rack-turns-up-in-shanghai-loan-filings" },
        date: "Nov 27",
      },
      {
        headline:
          "OpenAI countersued Apple in California, alleging trade-secret theft and coercion of shared suppliers for its AI device.",
        web: "Foundation Models (OpenAI) + Apple (AAPL) — the former partners are now rivals in AI hardware; legal and supplier risk up for both.",
        source: { name: "DailyAI", url: "https://dailyai.com/2026/11/dailyai-briefing-openai-countersues-apple-plus-4-more/" },
        date: "Nov 27",
      },
      {
        headline:
          "Staff at Anthropic and OpenAI reportedly doubt whether their most capable unreleased models can be released safely, per Axios.",
        web: "Foundation Models (Anthropic, OpenAI) — release-delay risk up; frontier capability may stay internal longer than markets expect.",
        source: { name: "CASRAI", url: "https://casrai.org/news/ai-staff-doubt-unreleased-models-safe-release-openai-anthropic" },
        date: "Nov 24",
      },
      {
        headline:
          "OpenAI began alpha testing Private Inference, keeping prompts encrypted during processing for selected enterprise customers.",
        web: "Foundation Models (OpenAI) + Enterprise AI — privacy unlocks finance, healthcare and legal demand; confidential-compute capacity becomes a bottleneck.",
        source: { name: "Dataconomy", url: "https://dataconomy.com/2026/11/26/openai-tests-encrypted-private-inference-with-select/" },
        date: "Nov 26",
      },
      {
        headline:
          "A Critical Minerals Institute review ranked copper first among five minerals under pressure from AI, ahead of silicon, indium, gallium and germanium.",
        web: "Resources (Copper, Gallium, Germanium) + Rio Tinto (RIO) — bottleneck tighter; AWS is already tracing copper to a specific Arizona mine.",
        source: { name: "InvestorNews", url: "https://investornews.com/critical-minerals-rare-earths/the-five-critical-minerals-under-pressure-from-ai/" },
        date: "Nov 27",
      },
      {
        headline:
          "SAP is considering cutting at least 10,000 jobs, about 9% of its workforce, in an AI-first restructuring, Bloomberg reported.",
        web: "Enterprise AI (SAP) — AI restructuring deepens at the largest enterprise software firms; execution and labour-negotiation risk up.",
        source: { name: "Calcalist Tech", url: "https://www.calcalistech.com/ctechnews/article/al8iwkfjx" },
        date: "Nov 26",
      },
      {
        headline:
          "The MCP project patched eight security vulnerabilities in Anthropic's reference servers, six of them in mcp-server-git.",
        web: "Agents + Cybersecurity AI (Anthropic) — the agent layer is now an attack surface; security spending and patching urgency up.",
        source: { name: "Claude Digest", url: "https://www.claudedigest.com/posts/f9ae09e1-f14d-41d0-9565-04bf67547af1" },
        date: "Nov 27",
      },
      {
        headline:
          "Apple removed MiniMax's Talkie companion app, with about 11 million monthly users, from the App Store worldwide over child-safety reports.",
        web: "Consumer AI + Apple (AAPL) — platform gatekeeping and child-safety regulation risk up for companion apps.",
        source: { name: "9to5Mac", url: "https://9to5mac.com/2026/11/25/apple-pulls-popular-chinese-ai-chatbot-from-the-app-store-amid-child-safety-concerns/" },
        date: "Nov 25",
      },
    ],
  },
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
