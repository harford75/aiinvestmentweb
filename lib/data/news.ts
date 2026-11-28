// Daily AI news briefings, newest first. One edition is added every day:
// the day's AI news ranked by importance, each item with a one-line note on
// how it maps to the companies, layers and resources in the web.
// Educational only — not financial advice.

export interface NewsItem {
  headline: string;
  web: string;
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
      },
      {
        headline:
          "Anthropic (ANT) swung around its $83 IPO price all week, then jumped 11% to $91.88 as AI stocks rallied.",
        web: "Foundation Models — the first public frontier lab; its roughly $1 trillion of data-center commitments are now a daily sentiment gauge for the whole web.",
      },
      {
        headline:
          "SpaceX priced $44B in notes to buy Nvidia Vera Rubin GPUs — the largest GPU financing of its kind.",
        web: "Chips + Cloud (xAI) — compute demand is still enormous; a rocket company is now a top-tier buyer.",
      },
      {
        headline:
          "Citi and JPMorgan are shopping AI data-center loan portfolios to investors to shed risk; default-insurance costs hit records for Oracle, Alphabet and CoreWeave.",
        web: "Cloud & Data Centers — bubble risk is concentrating in the financing layer, not the technology.",
      },
      {
        headline:
          "AWS's Trainium3 ran real video-generation workloads, and SemiAnalysis calls it a price-performance challenger to Nvidia's GB300.",
        web: "Chips — custom silicon (AMZN, AVGO, MRVL) keeps chipping at NVDA's moat.",
      },
      {
        headline:
          "SAP is weighing 10,000+ job cuts — 9% of its workforce — in an AI-first restructuring.",
        web: "Enterprise AI (SAP) — AI restructuring is now hitting the biggest enterprise software names.",
      },
      {
        headline:
          "Microsoft detailed ARTEX, an agentic cyberattack framework state hackers have run since July; Palo Alto Networks is buying Applied Compute for $4.5B.",
        web: "Cybersecurity AI (MSFT, PANW, CRWD) — AI offense is real, and defense spending follows.",
      },
      {
        headline:
          "The Pentagon is reviewing a $15B loan to AI manufacturing startup Hadrian.",
        web: "Frontier — government capital is becoming a funding layer of the stack.",
      },
      {
        headline:
          "Alphabet's Isomorphic Labs raised a $5B Series C for AI drug discovery.",
        web: "Healthcare AI — the layer's biggest raise yet.",
      },
      {
        headline:
          "XPeng starts mass-producing its IRON humanoid in January — one robot per 150 seconds at full capacity.",
        web: "Robotics — humanoids are moving from demos to production lines.",
      },
      {
        headline:
          "Congress's frontier-AI regulation push has stalled with no bill consensus.",
        web: "Policy — near-term regulatory risk for the Models layer stays low.",
      },
      {
        headline:
          "Korea's chip exports jumped ~294% year over year in early November.",
        web: "Memory (SK hynix, Samsung) — the physical supply chain underneath the web is still running hot.",
      },
    ],
  },
];
