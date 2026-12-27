/**
 * Seed dataset for AI Investment Web.
 *
 * Everything here is factual, educational reference data: what each company
 * does, where it sits in the AI stack, and why investors tend to watch it.
 * There are NO buy/sell recommendations, price targets, or financial advice
 * anywhere in this file.
 *
 * To extend the web, add an entry to COMPANIES (and, if needed, a CATEGORIES
 * entry) and reference other companies by `id` in `links` to cross-web them.
 */

export interface Category {
  id: string;
  name: string;
  /** One-line description shown in the legend and detail panel. */
  tagline: string;
  /** Longer description of this layer of the AI stack. */
  description: string;
  /** Why investors watch this layer (educational, not advice). */
  investmentAngle: string;
  /** Hex color used for the hub node and its companies. */
  color: string;
  /** Unique two-letter code drawn inside the hub node on the map. */
  icon: string;
}

export interface Company {
  id: string;
  name: string;
  /** Exchange ticker, or "Private" for non-public companies. */
  ticker: string;
  /**
   * Optional ownership status for companies that no longer trade on their
   * own (e.g. "Acquired by IBM — Mar 2026"). Shown instead of a ticker.
   */
  status?: string;
  /** Category id from CATEGORIES. */
  category: string;
  /** What the company does (1–2 sentences). */
  description: string;
  /** Its role in the AI stack. */
  role: string;
  /** Why investors watch it (educational, not advice). */
  investmentAngle: string;
  /** Ids of related companies: suppliers, customers, partners, competitors. */
  links: string[];
}

export interface Theme {
  id: string;
  name: string;
  /** Educational explanation of the theme. */
  description: string;
  /** Category ids whose companies belong to this theme. */
  categoryIds: string[];
  /** Extra individual company ids that belong regardless of category. */
  companyIds: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: "chips",
    name: "Chips & Accelerators",
    tagline: "The GPUs, CPUs and custom silicon that train and run AI models.",
    description:
      "AI runs on specialized processors. This layer designs the accelerators (GPUs, TPUs, inference chips) and the CPUs that feed them data — the most concentrated, highest-margin part of the hardware stack.",
    investmentAngle:
      "Investors watch this layer because accelerator demand sets the pace for the whole industry, and a small number of designers capture most of the value. Design wins and software ecosystems (like CUDA) create durable moats.",
    color: "#fbbf24",
    icon: "CH",
  },
  {
    id: "manufacturing",
    name: "Chip Manufacturing & Equipment",
    tagline: "The foundries and toolmakers that physically build AI chips.",
    description:
      "Designs are only half the story — someone has to fabricate billions of transistors. This layer covers the foundries that manufacture leading-edge chips and the equipment makers whose lithography, etch, deposition and test tools every fab depends on.",
    investmentAngle:
      "Investors watch this layer because leading-edge capacity is scarce and concentrated: one foundry makes most advanced AI chips, and one company makes the EUV machines every advanced fab needs. That scarcity is a classic bottleneck.",
    color: "#94a3b8",
    icon: "MF",
  },
  {
    id: "memory",
    name: "Memory & Storage",
    tagline: "HBM, DRAM, NAND and the storage that feeds hungry accelerators.",
    description:
      "AI models are limited as much by memory bandwidth as by raw compute. This layer makes the high-bandwidth memory (HBM) stacked beside GPUs, plus the DRAM, NAND flash and enterprise storage that hold training data and model weights.",
    investmentAngle:
      "Investors watch this layer because HBM supply has repeatedly gated how many accelerators can ship. Memory is historically cyclical, so the shift toward contracted, AI-driven HBM demand is a structural story investors track closely.",
    color: "#a78bfa",
    icon: "HM",
  },
  {
    id: "networking",
    name: "Networking & Connectivity",
    tagline: "The switches, cables and optics that wire thousands of chips into one computer.",
    description:
      "A modern AI cluster is tens of thousands of accelerators acting as a single machine. This layer provides the Ethernet and InfiniBand switches, optical transceivers, lasers and active cables that move data between them fast enough to keep the chips busy.",
    investmentAngle:
      "Investors watch this layer because as clusters grow, spending shifts from chips alone to the fabric connecting them — networking content per cluster keeps rising, benefiting switch, optics and connectivity specialists.",
    color: "#22d3ee",
    icon: "NW",
  },
  {
    id: "cloud",
    name: "Cloud & Data Centers",
    tagline: "Hyperscalers, AI clouds and the buildings that house the clusters.",
    description:
      "Models are trained and served from vast data centers. This layer covers the hyperscale cloud providers, the GPU-specialist 'neoclouds' that rent accelerator capacity, and the real-estate owners who lease powered data-center space.",
    investmentAngle:
      "Investors watch this layer because cloud providers commit the enormous capital budgets that fund the entire stack below them. Their capex guidance is one of the most closely followed numbers in the AI trade.",
    color: "#60a5fa",
    icon: "CL",
  },
  {
    id: "energy",
    name: "Energy & Power",
    tagline: "Generation, grid gear and cooling — electricity is the new bottleneck.",
    description:
      "AI data centers consume city-scale amounts of electricity. This layer spans power generation (gas, nuclear, renewables), grid equipment, backup power, electrical distribution and the liquid-cooling systems that keep dense racks from overheating.",
    investmentAngle:
      "Investors watch this layer because power availability — not chips — increasingly decides where and how fast AI capacity can be built. Utilities, equipment makers and cooling specialists have become core AI infrastructure names.",
    color: "#fb923c",
    icon: "EN",
  },
  {
    id: "models",
    name: "Foundation Models",
    tagline: "The labs building the large models everything else builds on.",
    description:
      "Frontier labs train the large language and multimodal models that power chatbots, coding assistants and agents. This layer includes the big independent labs and the model efforts inside tech giants, plus the open-weights ecosystem.",
    investmentAngle:
      "Investors watch this layer because model capability drives demand for everything underneath it — and because the labs' fundraising, partnerships and compute commitments move the stocks of their cloud and chip suppliers.",
    color: "#f472b6",
    icon: "FM",
  },
  {
    id: "data",
    name: "Data & Labeling",
    tagline: "Training data, labeling, and the platforms that organize enterprise data.",
    description:
      "Models are only as good as their data. This layer covers the companies that collect, label and evaluate training data, and the data platforms where enterprises store and prepare the information their AI applications draw on.",
    investmentAngle:
      "Investors watch this layer because proprietary, well-organized data is one of the few durable advantages in AI — the 'data moat' idea. Labeling and evaluation also grow more valuable as models shift from training to real-world deployment.",
    color: "#34d399",
    icon: "DA",
  },
  {
    id: "devtools",
    name: "Developer Tools & Infrastructure",
    tagline: "The software plumbing: MLOps, vector databases, inference and observability.",
    description:
      "Between the model and the product sits a thick layer of tooling: experiment tracking, vector databases, inference APIs, orchestration frameworks, code platforms and monitoring. This layer sells the picks and shovels of AI application development.",
    investmentAngle:
      "Investors watch this layer because whichever tools become standard in AI development can grow with every application built on top of them — though they also track how much value the big platforms absorb into their own offerings.",
    color: "#818cf8",
    icon: "DV",
  },
  {
    id: "enterprise",
    name: "Enterprise AI Applications",
    tagline: "AI copilots and agents inside the software businesses already use.",
    description:
      "This layer puts AI into the workflows of companies: CRM, IT service, finance, HR, design and office software with embedded copilots and agents, plus platforms that help large organizations deploy AI on their own data.",
    investmentAngle:
      "Investors watch this layer because these vendors already own the customer relationship and the workflow — if AI features raise prices or seat counts, the revenue shows up here first. Palantir-style platforms are watched as a gauge of real enterprise AI spending.",
    color: "#2dd4bf",
    icon: "EA",
  },
  {
    id: "consumer",
    name: "Consumer AI",
    tagline: "Chatbots, personal agents, AI search, image and video generation, and on-device AI.",
    description:
      "The consumer layer is where hundreds of millions of people meet AI directly: assistants, personal agents like Meta's Muse that carry out tasks with memory and connected accounts, AI search engines, creative tools for images and video, education apps and AI features in phones and social platforms.",
    investmentAngle:
      "Investors watch this layer because consumer attention is the top of the funnel for the whole industry — and because distribution (phones, search, social feeds) may matter as much as model quality in deciding who captures consumer AI revenue.",
    color: "#fb7185",
    icon: "CA",
  },
  {
    id: "robotics",
    name: "Robotics & Autonomous Systems",
    tagline: "Humanoids, self-driving vehicles and warehouse automation — AI in the physical world.",
    description:
      "'Physical AI' applies foundation-model techniques to machines that move: humanoid robots, autonomous vehicles and drones, warehouse automation and delivery robots. Progress here depends on simulation, sensors and the same accelerator stack as digital AI.",
    investmentAngle:
      "Investors watch this layer because the addressable market — labor — is enormous, and because advances in models have visibly accelerated robot capability. Timelines are the key debate: the technology works in demos years before it works at scale.",
    color: "#e879f9",
    icon: "RB",
  },
  {
    id: "healthcare",
    name: "AI in Healthcare",
    tagline: "Drug discovery, surgical robotics and AI-driven diagnostics.",
    description:
      "Healthcare is one of the deepest data problems in any industry. This layer covers AI drug-discovery platforms that design molecules in software, robotic surgery systems, and companies using AI to interpret medical data and accelerate clinical research.",
    investmentAngle:
      "Investors watch this layer because AI can compress decade-long, billion-dollar drug development timelines, and because healthcare data is heavily regulated — creating moats for whoever proves their platform works in the clinic.",
    color: "#4ade80",
    icon: "HC",
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity AI",
    tagline: "AI defending networks — against attackers who also use AI.",
    description:
      "Security platforms now use AI to detect intrusions, triage alerts and respond in seconds, while attackers use the same technology to scale phishing and find vulnerabilities. This layer covers the platform vendors building AI into endpoint, network and identity defense.",
    investmentAngle:
      "Investors watch this layer because security budgets are among the most durable in enterprise IT, and AI both expands the threat surface (more to defend) and consolidates spending toward the largest platforms.",
    color: "#f87171",
    icon: "CY",
  },
  {
    id: "mining",
    name: "Mining & Raw Materials",
    tagline: "Digging the lithium, copper, rare earths and uranium AI is built from.",
    description:
      "Every chip, battery and data center starts as rock. This layer extracts the physical inputs of the AI age: lithium and graphite for batteries, copper for wiring, rare earths for magnets, uranium for nuclear power, and the ultra-pure quartz that becomes silicon. Mines take a decade to permit and build, so supply cannot respond quickly to AI demand.",
    investmentAngle:
      "Investors watch this layer because it is the slowest-moving link in the chain: AI demand can double in a year, but a new mine takes 7–15 years. That mismatch creates price spikes, government stockpiling and strategic deals between miners and tech companies.",
    color: "#d4a017",
    icon: "MN",
  },
  {
    id: "materials",
    name: "Materials & Refining",
    tagline: "Refining raw rock into the ultra-pure materials fabs and batteries need.",
    description:
      "Ore is useless until it is refined to extreme purity. This layer turns quartz into polysilicon and wafers, brine into battery-grade lithium chemicals, and bauxite residue into gallium — plus the industrial gases and chemicals every fab breathes. Refining capacity, much of it concentrated in China, is one of the chain's tightest chokepoints.",
    investmentAngle:
      "Investors watch this layer because purity is a moat: a handful of suppliers worldwide can hit semiconductor-grade specifications, and export controls on refined materials (gallium, germanium, graphite) have already shown how quickly this layer can become geopolitical leverage.",
    color: "#7dd3fc",
    icon: "MT",
  },
  {
    id: "construction",
    name: "Data Center Construction",
    tagline: "The contractors who physically build the AI factories.",
    description:
      "Before a single GPU is installed, someone has to pour the concrete, raise the steel and wire a building that draws as much power as a small city. This layer is the general contractors, electrical and mechanical specialists who build data centers — a trade where experienced crews and electrical gear, not land, are the scarce inputs.",
    investmentAngle:
      "Investors watch this layer because construction backlogs are a real-time gauge of the AI build-out, and because skilled electrical labor is a genuine bottleneck: the public contractors here report multi-year backlogs tied directly to data-center demand.",
    color: "#a3e635",
    icon: "CT",
  },
  {
    id: "frontier",
    name: "Frontier — What's Next",
    tagline: "Photonics, new chip architectures, fusion and quantum — the next S-curves.",
    description:
      "The cutting edge beyond today's stack: chips that compute with light instead of electrons, optical links that replace copper inside the data center, transformer-only silicon, fusion power, and quantum computers. Most of these companies are private and pre-revenue at scale — this is the layer that decides what the web looks like in five years.",
    investmentAngle:
      "Investors watch this layer because today's bottlenecks (copper interconnects, power, memory bandwidth) are exactly what these companies attack. Exposure is mostly indirect — through the public partners, backers and acquirers connected to them on the web.",
    color: "#c084fc",
    icon: "FR",
  },
  {
    id: "training",
    name: "Training & Workforce",
    tagline: "The people who train the models — and the companies training people on AI.",
    description:
      "AI runs on human expertise twice over: experts (doctors, lawyers, coders, PhDs) are hired to teach and grade frontier models, and millions of workers need training to use AI in their jobs. This layer covers the expert-training marketplaces, the data-workforce firms, and the platforms upskilling the workforce.",
    investmentAngle:
      "Investors watch this layer because as models absorb textbook knowledge, the scarce input becomes expert human judgment — the price of an hour of a specialist's time to train AI has become a closely watched signal — while enterprise AI adoption creates a vast, durable market for workforce training.",
    color: "#fda4af",
    icon: "TR",
  },
];
