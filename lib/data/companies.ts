import type { Company, Theme } from "./categories";

/**
 * Built-in company dataset. See categories.ts for the data model.
 * Factual and educational only — no recommendations or price targets.
 */
export const COMPANIES: Company[] = [
  // ---------------------------------------------------------- Chips & Accelerators
  {
    id: "nvidia",
    name: "NVIDIA",
    ticker: "NVDA",
    category: "chips",
    description:
      "Designs the GPUs (Hopper, Blackwell and successors) that train and run most of the world's AI models, plus the CUDA software platform and networking gear that tie clusters together.",
    role: "The dominant accelerator designer — the center of gravity of the AI hardware stack.",
    investmentAngle:
      "Watched as the single best proxy for AI compute demand: its data-center revenue, product roadmap cadence and customer concentration are followed by the entire market.",
    links: ["tsmc", "micron", "sk-hynix", "microsoft", "coreweave", "arista"],
  },
  {
    id: "amd",
    name: "AMD",
    ticker: "AMD",
    category: "chips",
    description:
      "Makes CPUs and the Instinct line of AI accelerators, positioning itself as the main merchant alternative to NVIDIA for data-center training and inference.",
    role: "The principal challenger in AI accelerators and a leading server CPU supplier.",
    investmentAngle:
      "Watched for whether a credible second source for AI accelerators can take share — its MI-series roadmap and hyperscaler design wins are the key signals.",
    links: ["tsmc", "microsoft", "meta", "oracle"],
  },
  {
    id: "broadcom",
    name: "Broadcom",
    ticker: "AVGO",
    category: "chips",
    description:
      "Designs custom AI accelerators (ASICs) for hyperscalers — including Google's TPUs — and supplies much of the networking silicon inside AI data centers; also owns VMware.",
    role: "The custom-silicon partner behind several hyperscalers' in-house AI chips.",
    investmentAngle:
      "Watched because custom ASICs are the main alternative path to NVIDIA GPUs; each new hyperscaler ASIC program Broadcom wins expands its AI revenue base.",
    links: ["alphabet", "meta", "tsmc", "arista"],
  },
  {
    id: "marvell",
    name: "Marvell Technology",
    ticker: "MRVL",
    category: "chips",
    description:
      "Builds custom AI silicon, optical DSPs and interconnect chips used in hyperscaler data centers, including custom accelerators for AWS.",
    role: "Custom silicon and optical interconnect supplier to the hyperscalers.",
    investmentAngle:
      "Watched as a second beneficiary of the custom-ASIC trend alongside Broadcom, with exposure to the optical links between AI racks.",
    links: ["amazon", "microsoft", "tsmc", "coherent"],
  },
  {
    id: "qualcomm",
    name: "Qualcomm",
    ticker: "QCOM",
    category: "chips",
    description:
      "The leading maker of smartphone processors, now pushing AI inference onto phones, PCs, cars and edge devices with its Snapdragon and AI accelerator lines.",
    role: "The on-device AI chip leader for phones and edge hardware.",
    investmentAngle:
      "Watched for the on-device AI cycle: if AI features drive phone and PC upgrades, Qualcomm's silicon sits in most of them.",
    links: ["tsmc", "samsung", "apple", "arm"],
  },
  {
    id: "intel",
    name: "Intel",
    ticker: "INTC",
    category: "chips",
    description:
      "Historic CPU leader working to regain relevance in AI with Xeon servers, Gaudi accelerators and its Intel Foundry chip-manufacturing business.",
    role: "Incumbent CPU maker and would-be Western foundry alternative.",
    investmentAngle:
      "Watched as a turnaround and industrial-policy story: its foundry ambitions are backed by government subsidies, and its progress affects the whole supply chain's geography.",
    links: ["tsmc", "microsoft", "nvidia", "asml"],
  },
  {
    id: "arm",
    name: "Arm Holdings",
    ticker: "ARM",
    category: "chips",
    description:
      "Licenses the CPU architecture used in nearly all smartphones and a growing share of data-center chips, including NVIDIA's Grace CPUs and hyperscalers' custom processors.",
    role: "The licensing layer underneath much of the industry's CPU design.",
    investmentAngle:
      "Watched because Arm collects royalties on an expanding range of AI-era chips, from phones to data-center CPUs, without bearing manufacturing costs.",
    links: ["nvidia", "apple", "qualcomm", "amazon"],
  },
  {
    id: "cerebras",
    name: "Cerebras Systems",
    ticker: "Private",
    category: "chips",
    description:
      "Builds wafer-scale engines — the largest chips ever made — and sells AI compute systems and inference services aimed at very large models.",
    role: "Alternative accelerator architecture betting on wafer-scale integration.",
    investmentAngle:
      "Watched as a test of whether novel architectures can carve out share from the GPU standard, especially in high-speed inference.",
    links: ["groq", "tenstorrent", "coreweave"],
  },
  {
    id: "groq",
    name: "Groq",
    ticker: "Private",
    category: "chips",
    description:
      "Makes LPU inference chips and runs a fast inference cloud popular for serving open-weight models like Llama at very low latency.",
    role: "Inference-specialist chip startup focused on speed.",
    investmentAngle:
      "Watched because inference — not training — is becoming the larger long-term market, and Groq is a pure-play bet on that shift.",
    links: ["cerebras", "tenstorrent", "meta"],
  },
  {
    id: "tenstorrent",
    name: "Tenstorrent",
    ticker: "Private",
    category: "chips",
    description:
      "AI chip startup led by legendary architect Jim Keller, building RISC-V-based accelerators and licensing its designs.",
    role: "Open-architecture challenger in AI accelerators.",
    investmentAngle:
      "Watched for its open approach and Keller's track record; a signal of how much room exists for independent accelerator designs.",
    links: ["groq", "cerebras", "amd"],
  },
  {
    id: "d-matrix",
    name: "d-Matrix",
    ticker: "Private",
    category: "chips",
    description:
      "Develops in-memory-compute inference chips designed to serve generative AI models more efficiently than GPUs in data centers.",
    role: "Inference efficiency specialist using digital in-memory computing.",
    investmentAngle:
      "Watched as part of the wave of startups attacking the cost of inference, the expense that dominates AI at scale.",
    links: ["groq", "cerebras"],
  },
  {
    id: "astera-labs",
    name: "Astera Labs",
    ticker: "ALAB",
    category: "chips",
    description:
      "Makes connectivity chips — PCIe/CXL retimers and smart cable modules — that keep AI accelerators connected to CPUs and memory inside servers.",
    role: "Connectivity silicon for AI server racks.",
    investmentAngle:
      "Watched because every AI server needs more interconnect content as accelerator counts per rack rise; Astera is a focused way investors track that trend.",
    links: ["nvidia", "amazon", "microsoft", "credo"],
  },
  {
    id: "mediatek",
    name: "MediaTek",
    ticker: "2454.TW",
    category: "chips",
    description:
      "Taiwanese chip designer for phones and edge devices, and a partner in Google's TPU ecosystem and custom ASIC design services.",
    role: "Edge AI silicon plus a growing data-center ASIC design business.",
    investmentAngle:
      "Watched for its role in hyperscaler custom silicon and for on-device AI in mid-range phones, where it ships enormous volumes.",
    links: ["tsmc", "qualcomm", "alphabet"],
  },

  // ---------------------------------------------------------- Chip Manufacturing & Equipment
  {
    id: "tsmc",
    name: "TSMC",
    ticker: "TSM",
    category: "manufacturing",
    description:
      "The world's largest contract chipmaker. Fabricates nearly all leading-edge AI accelerators — for NVIDIA, AMD, Apple, Broadcom and others — using the most advanced process nodes.",
    role: "The foundry the entire AI chip industry is built on.",
    investmentAngle:
      "Watched as the stack's most important bottleneck: its capacity, pricing and geographic expansion plans shape what every chip designer can ship.",
    links: ["nvidia", "asml", "apple", "amd", "broadcom"],
  },
  {
    id: "asml",
    name: "ASML",
    ticker: "ASML",
    category: "manufacturing",
    description:
      "Dutch maker of EUV lithography machines — the only tools capable of printing the smallest features of advanced chips. Every leading-edge fab in the world depends on them.",
    role: "Sole supplier of EUV lithography, the most critical tool in chipmaking.",
    investmentAngle:
      "Watched as a near-monopoly on an irreplaceable step: ASML's order book is a leading indicator for the whole semiconductor industry.",
    links: ["tsmc", "intel", "samsung", "applied-materials"],
  },
  {
    id: "applied-materials",
    name: "Applied Materials",
    ticker: "AMAT",
    category: "manufacturing",
    description:
      "The largest maker of semiconductor manufacturing equipment, supplying deposition, etch and inspection tools to every major fab.",
    role: "Broadest equipment supplier to the world's chip factories.",
    investmentAngle:
      "Watched as a diversified gauge of fab spending — when foundries and memory makers expand for AI, Applied's orders follow.",
    links: ["tsmc", "lam-research", "kla", "asml"],
  },
  {
    id: "lam-research",
    name: "Lam Research",
    ticker: "LRCX",
    category: "manufacturing",
    description:
      "Specializes in etch and deposition equipment, with particular strength in the tools used to build 3D NAND and advanced memory like HBM.",
    role: "Key equipment supplier for memory and logic fabs.",
    investmentAngle:
      "Watched for its exposure to memory capex — HBM expansion for AI drives demand for exactly the tools Lam sells.",
    links: ["tsmc", "applied-materials", "micron", "sk-hynix"],
  },
  {
    id: "kla",
    name: "KLA Corporation",
    ticker: "KLAC",
    category: "manufacturing",
    description:
      "Makes the inspection and metrology systems fabs use to find defects and keep yields high on advanced process nodes.",
    role: "The yield guardian: process control for advanced manufacturing.",
    investmentAngle:
      "Watched because as chips get more complex, inspection intensity rises — KLA grows even when overall equipment spending is flat.",
    links: ["tsmc", "applied-materials", "intel"],
  },
  {
    id: "tokyo-electron",
    name: "Tokyo Electron",
    ticker: "8035.T",
    category: "manufacturing",
    description:
      "Japanese equipment giant strong in coater/developers, etch and deposition tools used across leading-edge fabs.",
    role: "One of the five global majors in wafer-fab equipment.",
    investmentAngle:
      "Watched alongside ASML and Applied Materials as a core beneficiary of global fab construction, including new plants in the US and Japan.",
    links: ["tsmc", "asml", "lam-research"],
  },
  {
    id: "globalfoundries",
    name: "GlobalFoundries",
    ticker: "GFS",
    category: "manufacturing",
    description:
      "US-headquartered foundry focused on mature and specialty process nodes rather than the leading edge, serving automotive, communications and defense customers.",
    role: "The Western foundry for specialty and mature-node chips.",
    investmentAngle:
      "Watched as a supply-chain-security play: it is one of the few large foundries with major capacity outside Asia.",
    links: ["amd", "qualcomm", "applied-materials"],
  },
  {
    id: "samsung",
    name: "Samsung Electronics",
    ticker: "005930.KS",
    category: "manufacturing",
    description:
      "Korean giant spanning memory (DRAM, HBM, NAND), a leading-edge foundry business, and consumer devices from phones to displays.",
    role: "Memory leader and the only company besides TSMC with advanced foundry capacity.",
    investmentAngle:
      "Watched for two AI battlegrounds at once: qualifying its HBM for NVIDIA's accelerators and winning foundry share from TSMC.",
    links: ["asml", "qualcomm", "sk-hynix", "nvidia"],
  },
  {
    id: "teradyne",
    name: "Teradyne",
    ticker: "TER",
    category: "manufacturing",
    description:
      "Makes the automated test equipment that verifies chips work before they ship — increasingly important as AI accelerators grow more complex.",
    role: "Semiconductor test leader for advanced processors and memory.",
    investmentAngle:
      "Watched because test intensity rises with chip complexity; every HBM stack and accelerator needs more testing than the generation before.",
    links: ["tsmc", "nvidia", "micron"],
  },

  // ---------------------------------------------------------- Memory & Storage
  {
    id: "micron",
    name: "Micron Technology",
    ticker: "MU",
    category: "memory",
    description:
      "The main US maker of DRAM and NAND memory, and one of three suppliers of the HBM stacks that sit beside AI accelerators.",
    role: "America's champion in the three-way HBM race.",
    investmentAngle:
      "Watched because HBM has become a gating item for AI accelerator shipments, and Micron's sold-out HBM capacity made it a direct read on AI demand.",
    links: ["nvidia", "sk-hynix", "tsmc", "lam-research"],
  },
  {
    id: "sk-hynix",
    name: "SK hynix",
    ticker: "000660.KS",
    category: "memory",
    description:
      "Korean memory maker that pioneered HBM and remains the leading supplier of the high-bandwidth memory used in NVIDIA's AI accelerators.",
    role: "The HBM market leader.",
    investmentAngle:
      "Watched as the purest large-cap expression of the HBM story — its share of NVIDIA's memory orders is a closely tracked number.",
    links: ["nvidia", "micron", "tsmc", "samsung"],
  },
  {
    id: "western-digital",
    name: "Western Digital",
    ticker: "WDC",
    category: "memory",
    description:
      "Major maker of hard drives and flash storage; its high-capacity HDDs store the enormous datasets AI clusters train on.",
    role: "Bulk data storage for cloud and AI data centers.",
    investmentAngle:
      "Watched because AI data growth revived demand for high-capacity hard drives after years of decline — a reminder that AI spending reaches 'old' technologies too.",
    links: ["seagate", "micron", "sandisk"],
  },
  {
    id: "seagate",
    name: "Seagate Technology",
    ticker: "STX",
    category: "memory",
    description:
      "The other half of the hard-drive duopoly, focused on high-capacity nearline drives for hyperscale data centers.",
    role: "Mass-capacity storage supplier to the cloud giants.",
    investmentAngle:
      "Watched alongside Western Digital for the AI-driven storage cycle and its HAMR technology roadmap for ever-denser drives.",
    links: ["western-digital", "microsoft", "micron"],
  },
  {
    id: "pure-storage",
    name: "Pure Storage",
    ticker: "PSTG",
    category: "memory",
    description:
      "Sells all-flash storage systems for enterprises and AI workloads, including a landmark design win to supply Meta's data centers.",
    role: "Flash storage specialist for AI-era data infrastructure.",
    investmentAngle:
      "Watched for whether flash displaces disk in AI data centers, and for its hyperscaler wins, which validate its technology at the largest scale.",
    links: ["meta", "coreweave", "nvidia"],
  },
  {
    id: "sandisk",
    name: "SanDisk",
    ticker: "SNDK",
    category: "memory",
    description:
      "NAND flash pure-play spun out of Western Digital, supplying SSDs and flash memory for devices, PCs and data centers.",
    role: "Focused NAND flash manufacturer.",
    investmentAngle:
      "Watched as a direct read on NAND pricing and demand, which AI PCs, phones and data centers all influence.",
    links: ["western-digital", "micron", "samsung"],
  },

  // ---------------------------------------------------------- Networking & Connectivity
  {
    id: "arista",
    name: "Arista Networks",
    ticker: "ANET",
    category: "networking",
    description:
      "Builds the high-speed Ethernet switches that connect AI clusters at Microsoft, Meta and other hyperscalers, riding the shift from InfiniBand toward Ethernet for AI back-end networks.",
    role: "The leading Ethernet switch vendor for AI data centers.",
    investmentAngle:
      "Watched as the key beneficiary of Ethernet's rise inside AI clusters — its hyperscaler customer wins are a direct signal of that transition.",
    links: ["microsoft", "meta", "nvidia", "broadcom"],
  },
  {
    id: "cisco",
    name: "Cisco",
    ticker: "CSCO",
    category: "networking",
    description:
      "The incumbent networking giant, pushing its Silicon One chips and Nexus switches into AI clusters and bundling AI infrastructure for enterprises.",
    role: "Incumbent enterprise networking vendor moving into AI fabrics.",
    investmentAngle:
      "Watched for whether its scale and enterprise relationships win it a durable slice of AI networking against Arista and NVIDIA.",
    links: ["nvidia", "arista", "microsoft"],
  },
  {
    id: "coherent",
    name: "Coherent",
    ticker: "COHR",
    category: "networking",
    description:
      "Makes lasers and optical transceivers that move data between racks and buildings in AI data centers; a key NVIDIA supply-chain partner.",
    role: "Optical components at the heart of AI data-center interconnects.",
    investmentAngle:
      "Watched because optical content per cluster keeps climbing as copper hits its limits — Coherent's datacom business is a direct gauge.",
    links: ["nvidia", "lumentum", "microsoft", "marvell"],
  },
  {
    id: "lumentum",
    name: "Lumentum",
    ticker: "LITE",
    category: "networking",
    description:
      "Produces lasers and photonic components for optical transceivers and for consumer 3D sensing, with growing exposure to cloud AI interconnects.",
    role: "Laser and photonics supplier for data-center optics.",
    investmentAngle:
      "Watched alongside Coherent for the optical-interconnect buildout that faster AI clusters require.",
    links: ["coherent", "nvidia", "apple"],
  },
  {
    id: "fabrinet",
    name: "Fabrinet",
    ticker: "FN",
    category: "networking",
    description:
      "Contract manufacturer that assembles optical transceivers and components for many of the biggest names in data-center networking.",
    role: "The behind-the-scenes manufacturer of optical modules.",
    investmentAngle:
      "Watched as a leveraged way to track optical module volumes without picking which brand wins the sale.",
    links: ["nvidia", "lumentum", "cisco"],
  },
  {
    id: "credo",
    name: "Credo Technology",
    ticker: "CRDO",
    category: "networking",
    description:
      "Makes Active Electrical Cables and connectivity chips that link servers and racks inside hyperscaler AI clusters, with major wins at Amazon and Microsoft.",
    role: "High-speed cable and connectivity-chip specialist.",
    investmentAngle:
      "Watched because its AEC cables became a standard way to wire AI racks cheaply and reliably — a niche that scaled with cluster sizes.",
    links: ["amazon", "microsoft", "astera-labs"],
  },
  {
    id: "ciena",
    name: "Ciena",
    ticker: "CIEN",
    category: "networking",
    description:
      "Builds optical transport systems that connect data centers to each other — increasingly important as AI campuses spread across multiple sites.",
    role: "Leader in data-center interconnect (DCI) optical transport.",
    investmentAngle:
      "Watched for the 'scale-across' trend: when one cluster no longer fits in one building, Ciena's gear links the buildings.",
    links: ["coherent", "arista", "microsoft"],
  },
];

COMPANIES.push(
  // ---------------------------------------------------------- Cloud & Data Centers
  {
    id: "microsoft",
    name: "Microsoft",
    ticker: "MSFT",
    category: "cloud",
    description:
      "Runs Azure, one of the two largest cloud platforms, and is OpenAI's principal cloud partner and largest investor. Its capital spending on AI data centers is among the largest in history.",
    role: "Hyperscaler and OpenAI's anchor partner — a top buyer of AI chips.",
    investmentAngle:
      "Watched because its capex guidance effectively sets the budget for the entire AI supply chain, and Azure's AI revenue shows whether that spending pays off.",
    links: ["openai", "nvidia", "coreweave", "amd", "arista"],
  },
  {
    id: "alphabet",
    name: "Alphabet (Google)",
    ticker: "GOOGL",
    category: "cloud",
    description:
      "Parent of Google: runs Google Cloud, designs its own TPU accelerators, builds the Gemini models, and owns DeepMind and Waymo. AI touches nearly every part of the business.",
    role: "The most vertically integrated AI company: chips, cloud, models and distribution.",
    investmentAngle:
      "Watched for the tension between its AI opportunity (Gemini, Cloud, TPUs) and the risk AI poses to its core search business.",
    links: ["anthropic", "broadcom", "nvidia", "tsmc", "mediatek"],
  },
  {
    id: "amazon",
    name: "Amazon (AWS)",
    ticker: "AMZN",
    category: "cloud",
    description:
      "AWS is the largest cloud provider. Amazon designs its own Trainium AI chips, is Anthropic's primary cloud partner, and sells AI services to enterprises of every size.",
    role: "Largest cloud platform and a top-two buyer and builder of AI infrastructure.",
    investmentAngle:
      "Watched for AWS growth re-acceleration from AI workloads and for whether its custom Trainium chips reduce its dependence on NVIDIA.",
    links: ["anthropic", "nvidia", "marvell", "credo", "coreweave"],
  },
  {
    id: "oracle",
    name: "Oracle",
    ticker: "ORCL",
    category: "cloud",
    description:
      "Legacy database giant reinvented as an AI cloud provider, winning enormous contracts — including a role in the Stargate project — to host training clusters for OpenAI and others.",
    role: "The surprise fourth hyperscaler for AI training capacity.",
    investmentAngle:
      "Watched because its backlog of cloud contracts became one of the most dramatic AI stories among older tech companies.",
    links: ["nvidia", "openai", "amd", "bloom-energy"],
  },
  {
    id: "coreweave",
    name: "CoreWeave",
    ticker: "CRWV",
    category: "cloud",
    description:
      "GPU-specialist 'neocloud' that rents NVIDIA-powered compute to AI labs and enterprises; a close NVIDIA partner with multi-billion-dollar contracts from Microsoft and OpenAI.",
    role: "The leading independent GPU cloud.",
    investmentAngle:
      "Watched as the purest public play on renting AI compute — and as a case study in the debt-fueled economics of the GPU buildout.",
    links: ["nvidia", "microsoft", "openai", "pure-storage"],
  },
  {
    id: "nebius",
    name: "Nebius Group",
    ticker: "NBIS",
    category: "cloud",
    description:
      "European AI cloud provider building NVIDIA GPU data centers across Europe and the US, with a major multi-billion-dollar deal to supply Microsoft.",
    role: "Fast-growing international GPU neocloud.",
    investmentAngle:
      "Watched as a second pure-play GPU cloud and a beneficiary of demand for non-US AI capacity.",
    links: ["nvidia", "microsoft"],
  },
  {
    id: "digital-realty",
    name: "Digital Realty",
    ticker: "DLR",
    category: "cloud",
    description:
      "One of the largest data-center landlords in the world, leasing powered space and interconnection to clouds, enterprises and AI companies.",
    role: "Data-center real estate for the AI buildout.",
    investmentAngle:
      "Watched because AI tenants sign long leases for scarce powered space, making data-center REITs a real-asset way to track the buildout.",
    links: ["equinix", "nvidia", "oracle", "vertiv"],
  },
  {
    id: "equinix",
    name: "Equinix",
    ticker: "EQIX",
    category: "cloud",
    description:
      "The largest data-center REIT, known for interconnection-dense facilities where networks and clouds exchange traffic, now expanding into AI capacity.",
    role: "Global interconnection and colocation landlord.",
    investmentAngle:
      "Watched for its pricing power in constrained metro markets and its exposure to enterprise AI deployments that need connectivity.",
    links: ["digital-realty", "microsoft", "vertiv", "bloom-energy"],
  },
  {
    id: "lambda",
    name: "Lambda",
    ticker: "Private",
    category: "cloud",
    description:
      "GPU cloud company renting NVIDIA clusters to researchers and AI startups, known for simple on-demand pricing.",
    role: "Independent GPU cloud for developers and labs.",
    investmentAngle:
      "Watched as a bellwether of the neocloud model and a frequent name in discussions of GPU rental pricing.",
    links: ["nvidia", "coreweave"],
  },
  {
    id: "crusoe",
    name: "Crusoe",
    ticker: "Private",
    category: "cloud",
    description:
      "Builds and operates AI data centers powered by stranded and renewable energy, including major capacity for the Stargate project in Texas.",
    role: "Energy-first AI data-center developer.",
    investmentAngle:
      "Watched because its model — start with cheap power, then add compute — captures the industry's shift toward power-led site selection.",
    links: ["oracle", "openai", "nvidia"],
  },

  // ---------------------------------------------------------- Energy & Power
  {
    id: "vertiv",
    name: "Vertiv",
    ticker: "VRT",
    category: "energy",
    description:
      "Supplies the power distribution and liquid-cooling systems inside AI data centers; works closely with NVIDIA on reference designs for dense GPU racks.",
    role: "The thermal and power backbone of the AI data center.",
    investmentAngle:
      "Watched because every new GPU generation runs hotter, pulling cooling and power content per rack higher — Vertiv is the most direct public expression of that.",
    links: ["nvidia", "digital-realty", "equinix", "eaton"],
  },
  {
    id: "eaton",
    name: "Eaton",
    ticker: "ETN",
    category: "energy",
    description:
      "Electrical equipment giant making the switchgear, UPS systems and power distribution that data centers and utilities rely on.",
    role: "Core supplier of electrical infrastructure to data centers and the grid.",
    investmentAngle:
      "Watched as a diversified way to own the electrification of everything — data centers, factories and EVs all draw on the same equipment backlogs.",
    links: ["vertiv", "microsoft", "schneider-electric"],
  },
  {
    id: "ge-vernova",
    name: "GE Vernova",
    ticker: "GEV",
    category: "energy",
    description:
      "Spun out of GE, it makes gas turbines, grid equipment and wind turbines — its gas turbines are a go-to source of quick power for data-center campuses.",
    role: "Power generation and grid equipment heavyweight.",
    investmentAngle:
      "Watched because turbine order books and grid-equipment backlogs became AI indicators: data centers are now among the largest buyers.",
    links: ["constellation-energy", "microsoft", "quanta-services"],
  },
  {
    id: "constellation-energy",
    name: "Constellation Energy",
    ticker: "CEG",
    category: "energy",
    description:
      "The largest US nuclear fleet operator, signing landmark deals to supply nuclear power to Microsoft (including restarting a Three Mile Island unit) and Meta data centers.",
    role: "Nuclear power supplier to the hyperscalers.",
    investmentAngle:
      "Watched as the leading example of tech companies buying firm, carbon-free power directly — its deals set the template for the industry.",
    links: ["microsoft", "meta", "ge-vernova", "oklo"],
  },
  {
    id: "vistra",
    name: "Vistra",
    ticker: "VST",
    category: "energy",
    description:
      "Large independent power producer with gas and nuclear fleets in Texas and other key data-center markets.",
    role: "Merchant power generator in the heart of data-center country.",
    investmentAngle:
      "Watched because rising power prices in data-center regions flow straight to merchant generators' margins.",
    links: ["constellation-energy", "amazon", "oklo"],
  },
  {
    id: "schneider-electric",
    name: "Schneider Electric",
    ticker: "SU.PA",
    category: "energy",
    description:
      "French leader in energy management and data-center power equipment, and a reference-design partner for NVIDIA's AI factory blueprints.",
    role: "Global data-center power and cooling equipment leader.",
    investmentAngle:
      "Watched alongside Eaton and Vertiv as one of the three names that dominate the electrical content of new AI data centers.",
    links: ["eaton", "nvidia", "microsoft", "abb"],
  },
  {
    id: "abb",
    name: "ABB",
    ticker: "ABB",
    category: "energy",
    description:
      "Swiss-Swedish automation and electrification group supplying power distribution, robotics and industrial automation worldwide.",
    role: "Electrification and automation supplier to industry and data centers.",
    investmentAngle:
      "Watched for its combined exposure to data-center power demand and factory automation — two of the biggest capex themes of the decade.",
    links: ["schneider-electric", "nvidia", "eaton"],
  },
  {
    id: "quanta-services",
    name: "Quanta Services",
    ticker: "PWR",
    category: "energy",
    description:
      "The largest specialty contractor building electric transmission, substations and renewable infrastructure in North America — the crews who physically connect new power.",
    role: "The builder of the grid the AI buildout depends on.",
    investmentAngle:
      "Watched because grid interconnection is a multi-year queue: the companies that build it have visible, growing backlogs.",
    links: ["ge-vernova", "constellation-energy"],
  },
  {
    id: "bloom-energy",
    name: "Bloom Energy",
    ticker: "BE",
    category: "energy",
    description:
      "Makes fuel-cell systems that generate on-site power for data centers and factories, with partnerships including Oracle and Equinix.",
    role: "On-site generation for power-hungry facilities.",
    investmentAngle:
      "Watched as a solution to the grid-connection wait: fuel cells can be installed in months where grid power takes years.",
    links: ["oracle", "equinix", "intel"],
  },
  {
    id: "oklo",
    name: "Oklo",
    ticker: "OKLO",
    category: "energy",
    description:
      "Developing small modular nuclear reactors (SMRs) aimed at supplying dedicated power to data centers and industrial sites.",
    role: "Next-generation nuclear startup targeting AI power demand.",
    investmentAngle:
      "Watched as a long-dated bet on SMRs: no revenue yet, but its data-center power agreements show where buyers want the technology to go.",
    links: ["constellation-energy", "vistra", "nuscale"],
  },
  {
    id: "nuscale",
    name: "NuScale Power",
    ticker: "SMR",
    category: "energy",
    description:
      "First company with a US-approved small modular reactor design, working to deploy SMRs for utilities and industrial customers.",
    role: "Regulatory frontrunner in small modular reactors.",
    investmentAngle:
      "Watched alongside Oklo as the public face of the SMR theme that AI power demand has revived.",
    links: ["oklo", "constellation-energy"],
  },

  // ---------------------------------------------------------- Foundation Models
  {
    id: "openai",
    name: "OpenAI",
    ticker: "Private",
    category: "models",
    description:
      "Creator of ChatGPT and the GPT model family — the company that started the generative AI era. Backed by Microsoft and SoftBank, it anchors the Stargate data-center project.",
    role: "The frontier lab that defines the consumer and developer AI market.",
    investmentAngle:
      "Private, but watched obsessively: its compute commitments drive orders for Microsoft, Oracle, CoreWeave and NVIDIA, and its valuation anchors private AI markets.",
    links: ["microsoft", "oracle", "coreweave", "nvidia", "scale-ai"],
  },
  {
    id: "anthropic",
    name: "Anthropic",
    ticker: "Private",
    category: "models",
    description:
      "Maker of the Claude model family, founded by former OpenAI researchers with a focus on AI safety. Amazon is its primary cloud partner; Google is a major backer.",
    role: "The leading independent frontier lab besides OpenAI.",
    investmentAngle:
      "Private, but its cloud deals move public stocks: Amazon's and Alphabet's stakes, and its enormous compute purchases, are tracked as signals of the model race.",
    links: ["amazon", "alphabet", "nvidia", "scale-ai"],
  },
  {
    id: "meta",
    name: "Meta Platforms",
    ticker: "META",
    category: "models",
    description:
      "Owner of Facebook, Instagram and WhatsApp. Builds the open-weight Llama models, runs AI across its social apps, and is spending at a hyperscaler scale on data centers and chips.",
    role: "The open-weights champion and one of the largest AI infrastructure spenders.",
    investmentAngle:
      "Watched for the return on its enormous AI capex — in ads, engagement and its open-model strategy — and as one of NVIDIA's and AMD's biggest customers.",
    links: ["nvidia", "amd", "scale-ai", "arista", "constellation-energy"],
  },
  {
    id: "xai",
    name: "xAI",
    ticker: "Private",
    category: "models",
    description:
      "Elon Musk's AI lab, builder of the Grok models and the Colossus supercomputer in Memphis — one of the fastest large GPU cluster buildouts ever attempted.",
    role: "Fast-scaling frontier lab tied to the Musk ecosystem (X, Tesla).",
    investmentAngle:
      "Private, but its breakneck GPU purchases are a visible driver of NVIDIA demand and of power deals in Tennessee.",
    links: ["nvidia", "oracle", "tesla"],
  },
  {
    id: "mistral",
    name: "Mistral AI",
    ticker: "Private",
    category: "models",
    description:
      "Paris-based lab building efficient open and commercial models; Europe's leading AI champion, with partnerships spanning Microsoft and ASML.",
    role: "Europe's flagship foundation-model company.",
    investmentAngle:
      "Private, but watched as the test case for whether a non-US lab can stay at the frontier — and for Europe's 'sovereign AI' push.",
    links: ["microsoft", "asml", "nvidia"],
  },
  {
    id: "cohere",
    name: "Cohere",
    ticker: "Private",
    category: "models",
    description:
      "Canadian lab focused on enterprise language models and retrieval, selling secure deployments to large companies and governments, often on Oracle Cloud.",
    role: "The enterprise-first frontier lab.",
    investmentAngle:
      "Private, but watched for the enterprise segment of the model market, where security and deployment flexibility matter more than chatbot fame.",
    links: ["oracle", "nvidia", "salesforce"],
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    ticker: "Private",
    category: "models",
    description:
      "Chinese lab whose efficient open-weight models (V3, R1) shocked markets in early 2025 by matching frontier performance at a fraction of the reported training cost.",
    role: "Proof that efficiency breakthroughs can reshape AI economics overnight.",
    investmentAngle:
      "Private and not directly investable for most, but its releases have moved the entire AI complex — a reminder that algorithmic efficiency is a risk to compute-heavy assumptions.",
    links: ["openai", "anthropic", "nvidia"],
  },
  {
    id: "hugging-face",
    name: "Hugging Face",
    ticker: "Private",
    category: "models",
    description:
      "The central hub where the world shares open AI models and datasets — hundreds of thousands of models are hosted and downloaded from its platform.",
    role: "The GitHub of open AI models.",
    investmentAngle:
      "Private, but watched as infrastructure for the open ecosystem: whoever hosts the models sees every trend in AI development first.",
    links: ["meta", "nvidia", "amazon"],
  },
  {
    id: "ai21",
    name: "AI21 Labs",
    ticker: "Private",
    category: "models",
    description:
      "Israeli lab building enterprise language models and hybrid architectures aimed at efficient, controllable deployments.",
    role: "Enterprise-focused model lab from Israel's AI ecosystem.",
    investmentAngle:
      "Private; watched as part of the second tier of labs competing on efficiency and enterprise features rather than raw scale.",
    links: ["cohere", "nvidia"],
  },

  // ---------------------------------------------------------- Data & Labeling
  {
    id: "scale-ai",
    name: "Scale AI",
    ticker: "Private",
    category: "data",
    description:
      "The leading provider of labeled training data and model evaluation for AI labs, enterprises and the US government. Meta bought a large stake in 2025 and hired its founder to lead its AI efforts.",
    role: "The data engine behind frontier model training.",
    investmentAngle:
      "Private (with Meta as a major holder), but watched as the clearest signal that data quality and evaluation — not just compute — are now strategic bottlenecks.",
    links: ["meta", "openai", "microsoft", "anthropic"],
  },
  {
    id: "databricks",
    name: "Databricks",
    ticker: "Private",
    category: "data",
    description:
      "Data and AI platform built on the 'lakehouse' architecture; enterprises use it to store data, train models and deploy AI applications. One of the most valuable private software companies.",
    role: "The data platform where much enterprise AI is built.",
    investmentAngle:
      "Private, but its valuation rounds and revenue growth are tracked as a proxy for enterprise AI spending — and its rivalry with Snowflake frames the data-platform debate.",
    links: ["snowflake", "microsoft", "nvidia"],
  },
  {
    id: "snowflake",
    name: "Snowflake",
    ticker: "SNOW",
    category: "data",
    description:
      "Cloud data platform used by thousands of enterprises to store and analyze data, now adding AI features (Cortex) so customers can build AI apps on their governed data.",
    role: "The incumbent cloud data warehouse, moving into AI.",
    investmentAngle:
      "Watched for whether AI features re-accelerate its consumption growth — the cleanest public read on enterprises actually using their data for AI.",
    links: ["databricks", "microsoft", "nvidia", "confluent"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    ticker: "MDB",
    category: "data",
    description:
      "Maker of the popular document database and Atlas cloud service, adding vector search so developers can build AI applications directly on operational data.",
    role: "Developer-favorite database adapting to AI workloads.",
    investmentAngle:
      "Watched as a gauge of how much AI application data lands in general-purpose databases versus specialized vector stores.",
    links: ["snowflake", "amazon", "alphabet"],
  },
  {
    id: "innodata",
    name: "Innodata",
    ticker: "INOD",
    category: "data",
    description:
      "Provides training data and annotation services to several of the largest technology companies for their AI models.",
    role: "A behind-the-scenes data services supplier to Big Tech.",
    investmentAngle:
      "Watched as a small-cap, high-beta way investors track the labeling market that Scale AI leads.",
    links: ["microsoft", "meta", "scale-ai"],
  },
  {
    id: "labelbox",
    name: "Labelbox",
    ticker: "Private",
    category: "data",
    description:
      "Platform for building and managing training data, combining software, expert human labelers and model evaluation for labs and enterprises.",
    role: "Data labeling and evaluation platform.",
    investmentAngle:
      "Private; watched as a Scale AI competitor in the market for high-quality human feedback data.",
    links: ["scale-ai", "alphabet"],
  },
  {
    id: "surge-ai",
    name: "Surge AI",
    ticker: "Private",
    category: "data",
    description:
      "Bootstrapped data-labeling company that grew quietly into a major supplier of expert annotation and RLHF data to frontier labs.",
    role: "Profitable, independent rival in premium data labeling.",
    investmentAngle:
      "Private and famously self-funded; watched as evidence of how profitable the data layer can be without venture capital.",
    links: ["scale-ai", "openai", "anthropic"],
  },
);

COMPANIES.push(
  // ---------------------------------------------------------- Developer Tools & Infrastructure
  {
    id: "datadog",
    name: "Datadog",
    ticker: "DDOG",
    category: "devtools",
    description:
      "Cloud observability platform that monitors infrastructure and applications; now tracks AI workloads and LLM usage for thousands of companies.",
    role: "The monitoring layer for cloud and AI systems.",
    investmentAngle:
      "Watched because AI workloads are unusually monitoring-hungry — its AI customer metrics are a real-time gauge of production AI adoption.",
    links: ["microsoft", "amazon", "cloudflare"],
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    ticker: "NET",
    category: "devtools",
    description:
      "Global network that speeds and secures websites, now offering Workers AI — inference that runs on GPUs in hundreds of cities close to users.",
    role: "Edge network moving into distributed AI inference.",
    investmentAngle:
      "Watched for whether inference migrates toward the edge, where Cloudflare's network is already built — and for its role shielding sites from AI crawlers.",
    links: ["nvidia", "datadog", "zscaler"],
  },
  {
    id: "gitlab",
    name: "GitLab",
    ticker: "GTLB",
    category: "devtools",
    description:
      "DevSecOps platform covering the whole software lifecycle, adding AI coding assistants and agent features across planning, coding and security.",
    role: "End-to-end software development platform with AI woven in.",
    investmentAngle:
      "Watched as a test of whether independent dev-tool vendors can hold their ground as AI coding features become table stakes.",
    links: ["alphabet", "amazon", "anthropic"],
  },
  {
    id: "elastic",
    name: "Elastic",
    ticker: "ESTC",
    category: "devtools",
    description:
      "Maker of Elasticsearch, widely used for search and — with vector capabilities — as the retrieval layer in enterprise AI (RAG) applications.",
    role: "Search and vector retrieval for enterprise AI.",
    investmentAngle:
      "Watched for the RAG pattern: most enterprise AI apps need search over private documents, and Elastic is a default choice.",
    links: ["microsoft", "amazon", "alphabet"],
  },
  {
    id: "confluent",
    name: "Confluent",
    ticker: "CFLT",
    category: "devtools",
    description:
      "Commercial platform built on Apache Kafka for real-time data streaming — the pipes that feed live data into AI applications and agents.",
    role: "Real-time data streaming infrastructure.",
    investmentAngle:
      "Watched because AI agents need fresh data, not yesterday's batch files; streaming adoption is a leading indicator of production AI.",
    links: ["databricks", "snowflake", "microsoft"],
  },
  {
    id: "langchain",
    name: "LangChain",
    ticker: "Private",
    category: "devtools",
    description:
      "Maker of the most popular open-source framework for building LLM applications and agents, plus the LangSmith observability platform.",
    role: "The default toolkit for AI application developers.",
    investmentAngle:
      "Private; watched because framework adoption today often becomes platform revenue tomorrow — its usage is a map of what developers are building.",
    links: ["openai", "anthropic", "pinecone"],
  },
  {
    id: "pinecone",
    name: "Pinecone",
    ticker: "Private",
    category: "devtools",
    description:
      "The leading standalone vector database — the technology that lets AI apps search by meaning, powering retrieval-augmented generation.",
    role: "Pure-play vector database for AI applications.",
    investmentAngle:
      "Private; watched as the specialist in a category the big databases are absorbing — a live test of standalone vs. bundled infrastructure.",
    links: ["openai", "langchain", "mongodb"],
  },
  {
    id: "together-ai",
    name: "Together AI",
    ticker: "Private",
    category: "devtools",
    description:
      "Runs an 'AI acceleration cloud' offering fast, cheap inference and fine-tuning for open-weight models to developers and researchers.",
    role: "Inference cloud for the open-model ecosystem.",
    investmentAngle:
      "Private; watched as a price-setter for open-model inference — its rates show how fast inference costs are falling.",
    links: ["nvidia", "meta", "fireworks-ai"],
  },
  {
    id: "fireworks-ai",
    name: "Fireworks AI",
    ticker: "Private",
    category: "devtools",
    description:
      "Provides high-performance inference APIs for open and custom models, used by many AI startups and enterprises in production.",
    role: "Production inference platform for open models.",
    investmentAngle:
      "Private; watched alongside Together AI for the economics of the independent inference layer.",
    links: ["meta", "nvidia", "amd", "together-ai"],
  },
  {
    id: "anyscale",
    name: "Anyscale",
    ticker: "Private",
    category: "devtools",
    description:
      "Company behind Ray, the open-source framework used to scale AI training and serving across clusters; sells a managed Ray platform.",
    role: "The scaling layer behind many large AI training runs.",
    investmentAngle:
      "Private; watched because Ray sits underneath a large share of serious AI infrastructure, including at OpenAI.",
    links: ["openai", "microsoft"],
  },
  {
    id: "weights-biases",
    name: "Weights & Biases",
    ticker: "Private",
    category: "devtools",
    description:
      "The standard tool AI teams use to track experiments, evaluate models and manage the training process; acquired by CoreWeave in 2025.",
    role: "MLOps workbench for model developers.",
    investmentAngle:
      "Private (now part of CoreWeave); its acquisition showed how GPU clouds are buying the software layer above their hardware.",
    links: ["coreweave", "openai", "nvidia"],
  },

  // ---------------------------------------------------------- Enterprise AI Applications
  {
    id: "palantir",
    name: "Palantir",
    ticker: "PLTR",
    category: "enterprise",
    description:
      "Builds data-integration and AI platforms (Foundry, AIP) used by governments and large companies to run operations and deploy AI agents on their own data.",
    role: "The emblematic enterprise-AI platform company.",
    investmentAngle:
      "Watched as the market's favorite gauge of real enterprise AI demand — its US commercial growth is cited in nearly every debate about AI monetization.",
    links: ["microsoft", "amazon", "oracle", "nvidia"],
  },
  {
    id: "salesforce",
    name: "Salesforce",
    ticker: "CRM",
    category: "enterprise",
    description:
      "The largest CRM software company, betting its future on Agentforce — AI agents that handle sales, service and marketing tasks inside its platform.",
    role: "Enterprise software incumbent racing to become the agent platform.",
    investmentAngle:
      "Watched for whether AI agents expand or threaten the per-seat software model — Salesforce is the biggest test case.",
    links: ["openai", "anthropic", "cohere"],
  },
  {
    id: "servicenow",
    name: "ServiceNow",
    ticker: "NOW",
    category: "enterprise",
    description:
      "Runs the workflow platform behind IT and business operations at most large companies, embedding AI agents that resolve tickets and automate processes.",
    role: "The workflow backbone of the large enterprise, now agent-powered.",
    investmentAngle:
      "Watched because it sits where enterprise work actually happens; its AI product uptake is a clean signal of corporate AI budgets.",
    links: ["nvidia", "microsoft", "openai"],
  },
  {
    id: "sap",
    name: "SAP",
    ticker: "SAP",
    category: "enterprise",
    description:
      "German giant whose ERP software runs finance and supply chains for much of the world's industry, adding its Joule AI copilot across the suite.",
    role: "The system of record for global industry, adding AI.",
    investmentAngle:
      "Watched as Europe's largest software company and a test of AI adoption in traditional industries far from Silicon Valley.",
    links: ["microsoft", "nvidia", "alphabet"],
  },
  {
    id: "workday",
    name: "Workday",
    ticker: "WDAY",
    category: "enterprise",
    description:
      "Cloud software for finance and human resources, adding AI agents for hiring, expenses and workforce planning.",
    role: "HR and finance platform moving into AI agents.",
    investmentAngle:
      "Watched for the two-sided AI question in HR software: agents create new products, but automation also pressures per-employee pricing.",
    links: ["salesforce", "amazon", "openai"],
  },
  {
    id: "adobe",
    name: "Adobe",
    ticker: "ADBE",
    category: "enterprise",
    description:
      "Maker of Photoshop, Premiere and Acrobat, and of the Firefly generative AI models trained on licensed content for commercial creative work.",
    role: "Creative software leader with its own generative models.",
    investmentAngle:
      "Watched as the central case study of AI's effect on creative professions — disruption risk and product opportunity in the same company.",
    links: ["microsoft", "openai", "meta"],
  },
  {
    id: "intuit",
    name: "Intuit",
    ticker: "INTU",
    category: "enterprise",
    description:
      "Owner of TurboTax, QuickBooks and Mailchimp, embedding AI assistants that do bookkeeping, tax prep and marketing for small businesses.",
    role: "Small-business software platform going AI-first.",
    investmentAngle:
      "Watched because its millions of small-business customers make it a clean read on AI adoption outside big tech and big enterprise.",
    links: ["openai", "anthropic"],
  },
  {
    id: "uipath",
    name: "UiPath",
    ticker: "PATH",
    category: "enterprise",
    description:
      "Leader in robotic process automation, evolving its software robots into AI agents that operate business applications like a human user.",
    role: "Automation incumbent bridging RPA and AI agents.",
    investmentAngle:
      "Watched for whether the automation installed base converts into agent deployments — or gets bypassed by newer agent platforms.",
    links: ["microsoft", "openai"],
  },
  {
    id: "c3-ai",
    name: "C3.ai",
    ticker: "AI",
    category: "enterprise",
    description:
      "One of the earliest enterprise AI software companies, selling pre-built AI applications for energy, defense, manufacturing and finance.",
    role: "Veteran pure-play in enterprise AI applications.",
    investmentAngle:
      "Watched (ticker: AI) as a long-standing pure-play whose results are compared against the platform giants' AI claims.",
    links: ["microsoft", "amazon", "alphabet"],
  },
  {
    id: "applovin",
    name: "AppLovin",
    ticker: "APP",
    category: "enterprise",
    description:
      "Mobile advertising platform whose AI-driven ad engine (AXON) dramatically improved ad targeting, making it one of the standout AI monetization stories in software.",
    role: "AI-powered advertising engine for apps and games.",
    investmentAngle:
      "Watched as proof that applied AI — not foundation models — can produce enormous profit growth in a specific vertical.",
    links: ["meta", "alphabet"],
  },
  {
    id: "hubspot",
    name: "HubSpot",
    ticker: "HUBS",
    category: "enterprise",
    description:
      "CRM platform for small and mid-sized businesses, embedding AI agents (its 'Breeze' suite) across marketing, sales and service.",
    role: "SMB-focused CRM with an AI agent layer.",
    investmentAngle:
      "Watched alongside Salesforce for how AI pricing and agents reshape CRM economics at the smaller end of the market.",
    links: ["openai", "salesforce"],
  },

  // ---------------------------------------------------------- Consumer AI
  {
    id: "apple",
    name: "Apple",
    ticker: "AAPL",
    category: "consumer",
    description:
      "Maker of the iPhone and the world's largest consumer platform, rolling out Apple Intelligence features on-device and through partners, while designing its own silicon and buying chips from TSMC and Broadcom.",
    role: "The distribution giant for consumer AI.",
    investmentAngle:
      "Watched because with billions of devices, Apple's AI choices — build, buy or partner — move suppliers and set consumer expectations.",
    links: ["tsmc", "alphabet", "openai", "broadcom", "arm"],
  },
  {
    id: "perplexity",
    name: "Perplexity AI",
    ticker: "Private",
    category: "consumer",
    description:
      "AI answer engine that responds to questions with cited sources, positioning itself as an alternative to traditional search.",
    role: "The leading AI-native search challenger.",
    investmentAngle:
      "Private; watched as the most credible attempt to rebuild search around AI — and as a test of whether answers can take share from links.",
    links: ["nvidia", "amazon", "meta", "snap"],
  },
  {
    id: "character-ai",
    name: "Character.AI",
    ticker: "Private",
    category: "consumer",
    description:
      "Pioneer of consumer AI companions and character chatbots; its founders and technology were licensed by Google in a landmark 2024 deal.",
    role: "Consumer AI companionship pioneer.",
    investmentAngle:
      "Private; watched for the scale of consumer time spent with AI companions and for the acqui-license pattern it set for the industry.",
    links: ["alphabet"],
  },
  {
    id: "midjourney",
    name: "Midjourney",
    ticker: "Private",
    category: "consumer",
    description:
      "Independent, profitable image-generation company beloved by artists and designers, run by a small team with no venture funding.",
    role: "The independent champion of AI image generation.",
    investmentAngle:
      "Private and self-funded; watched as evidence that focused creative tools can thrive without hyperscaler backing.",
    links: ["nvidia", "adobe"],
  },
  {
    id: "runway",
    name: "Runway",
    ticker: "Private",
    category: "consumer",
    description:
      "AI video company whose Gen-series models generate and edit video from text, used by filmmakers, advertisers and creators.",
    role: "Leader in generative video for creative professionals.",
    investmentAngle:
      "Private; watched as the frontrunner in the race to make video a generated medium, competing with OpenAI's and Google's models.",
    links: ["nvidia", "alphabet", "amazon"],
  },
  {
    id: "duolingo",
    name: "Duolingo",
    ticker: "DUOL",
    category: "consumer",
    description:
      "Language-learning app that rebuilt itself around AI — generating lessons, powering conversation practice and personalizing learning paths.",
    role: "The consumer education app that went AI-first.",
    investmentAngle:
      "Watched as a two-sided AI story: AI both supercharges its product and raises the question of whether AI tutors disrupt it.",
    links: ["openai", "alphabet"],
  },
  {
    id: "snap",
    name: "Snap",
    ticker: "SNAP",
    category: "consumer",
    description:
      "Owner of Snapchat, embedding AI chat (My AI), generative lenses and an integration with Perplexity directly into its social app.",
    role: "Social platform distributing AI to a young audience.",
    investmentAngle:
      "Watched for whether AI features lift engagement and ad revenue at second-tier social platforms, not just at Meta.",
    links: ["perplexity", "alphabet", "amazon"],
  },
  {
    id: "reddit",
    name: "Reddit",
    ticker: "RDDT",
    category: "consumer",
    description:
      "The community platform whose archive of human discussion became one of the most valuable training-data sources in AI, licensed to Google and OpenAI.",
    role: "Owner of a uniquely valuable corpus of human conversation.",
    investmentAngle:
      "Watched for its data-licensing revenue — a model for how content owners get paid in the AI era — and for AI's effect on its search traffic.",
    links: ["alphabet", "openai"],
  },

  // ---------------------------------------------------------- Robotics & Autonomous Systems
  {
    id: "tesla",
    name: "Tesla",
    ticker: "TSLA",
    category: "robotics",
    description:
      "EV maker whose second act is autonomy and robotics: Full Self-Driving, a robotaxi network, and the Optimus humanoid robot, trained on one of the world's largest AI compute clusters.",
    role: "The largest company betting its future on physical AI.",
    investmentAngle:
      "Watched because a growing share of its valuation rests on robotaxis and Optimus rather than car sales — making it a physical-AI stock as much as an auto stock.",
    links: ["nvidia", "xai", "samsung"],
  },
  {
    id: "figure",
    name: "Figure AI",
    ticker: "Private",
    category: "robotics",
    description:
      "Humanoid robot startup backed by Microsoft, NVIDIA, Jeff Bezos and others, piloting its Figure robots in factories and logistics.",
    role: "The best-funded pure-play humanoid robot company.",
    investmentAngle:
      "Private; watched as the frontrunner in the humanoid race, with valuations that show how much capital is chasing physical AI.",
    links: ["openai", "microsoft", "nvidia", "apptronik"],
  },
  {
    id: "agility",
    name: "Agility Robotics",
    ticker: "Private",
    category: "robotics",
    description:
      "Maker of Digit, a bipedal warehouse robot deployed commercially with logistics customers including Amazon and GXO.",
    role: "First humanoid robot with real paying warehouse deployments.",
    investmentAngle:
      "Private; watched because Digit's live deployments give rare real-world data on humanoid economics.",
    links: ["amazon"],
  },
  {
    id: "apptronik",
    name: "Apptronik",
    ticker: "Private",
    category: "robotics",
    description:
      "Austin-based humanoid maker building Apollo robots for warehouses and factories, with investment from Google and partnerships with major manufacturers.",
    role: "Humanoid challenger focused on industrial work.",
    investmentAngle:
      "Private; watched alongside Figure for which humanoid design and business model reaches scale first.",
    links: ["figure", "nvidia", "alphabet"],
  },
  {
    id: "boston-dynamics",
    name: "Boston Dynamics",
    ticker: "Private",
    category: "robotics",
    description:
      "Hyundai-owned robotics pioneer behind Spot, Stretch and the new electric Atlas humanoid — famous for the most agile robots ever demonstrated.",
    role: "The research legend of advanced robotics, now commercializing.",
    investmentAngle:
      "Private (majority Hyundai); watched for the Atlas program and as a benchmark for humanoid capability.",
    links: ["nvidia", "alphabet"],
  },
  {
    id: "symbotic",
    name: "Symbotic",
    ticker: "SYM",
    category: "robotics",
    description:
      "Builds AI-driven warehouse automation systems — fleets of robots that store and retrieve goods — deployed at Walmart and other large retailers.",
    role: "Warehouse automation at national scale.",
    investmentAngle:
      "Watched as one of the few public companies with large, real robotics revenue today rather than promised revenue tomorrow.",
    links: ["nvidia"],
  },
  {
    id: "aurora",
    name: "Aurora Innovation",
    ticker: "AUR",
    category: "robotics",
    description:
      "Self-driving company focused on autonomous trucking, launching driverless freight operations on US highways.",
    role: "Leader in autonomous long-haul trucking.",
    investmentAngle:
      "Watched because freight is considered the most economically tractable first market for full autonomy.",
    links: ["nvidia", "wayve"],
  },
  {
    id: "wayve",
    name: "Wayve",
    ticker: "Private",
    category: "robotics",
    description:
      "British self-driving company using end-to-end deep learning — one AI model that learns to drive — backed by Microsoft and NVIDIA.",
    role: "The end-to-end AI approach to autonomous driving.",
    investmentAngle:
      "Private; watched as the main test of whether a single learned model beats the traditional modular self-driving stack.",
    links: ["microsoft", "nvidia", "aurora"],
  },
  {
    id: "physical-intelligence",
    name: "Physical Intelligence",
    ticker: "Private",
    category: "robotics",
    description:
      "Research company building general-purpose robot foundation models — software intended to let any robot learn physical tasks from data.",
    role: "The 'foundation model for robots' bet.",
    investmentAngle:
      "Private; watched because if robot intelligence becomes a software layer, its owner could occupy the OpenAI-like position in robotics.",
    links: ["openai", "alphabet", "figure"],
  },
  {
    id: "skild-ai",
    name: "Skild AI",
    ticker: "Private",
    category: "robotics",
    description:
      "Building a general-purpose 'robot brain' trained across many robot types, backed by SoftBank, NVIDIA, Amazon and others.",
    role: "Robot foundation-model developer.",
    investmentAngle:
      "Private; watched alongside Physical Intelligence in the race to own the intelligence layer for all robots.",
    links: ["nvidia", "amazon", "alphabet"],
  },
  {
    id: "serve-robotics",
    name: "Serve Robotics",
    ticker: "SERV",
    category: "robotics",
    description:
      "Operates fleets of sidewalk delivery robots in US cities, spun out of Uber with backing from NVIDIA.",
    role: "Last-mile delivery robots, deployed today.",
    investmentAngle:
      "Watched as a small, speculative public name with real deployed robots — a gauge of delivery-robot unit economics.",
    links: ["nvidia"],
  },

  // ---------------------------------------------------------- AI in Healthcare
  {
    id: "intuitive-surgical",
    name: "Intuitive Surgical",
    ticker: "ISRG",
    category: "healthcare",
    description:
      "Maker of the da Vinci surgical robot systems used in millions of minimally invasive procedures, with an installed base that generates recurring instrument revenue.",
    role: "The dominant surgical robotics platform.",
    investmentAngle:
      "Watched as the most profitable 'robotics' business in the world today — and as AI features are layered onto its surgical platform.",
    links: ["nvidia"],
  },
  {
    id: "tempus",
    name: "Tempus AI",
    ticker: "TEM",
    category: "healthcare",
    description:
      "Applies AI to one of the largest libraries of clinical and molecular data to guide cancer treatment and drug development.",
    role: "AI platform for precision medicine.",
    investmentAngle:
      "Watched for whether owning clinical data at scale becomes a durable moat in healthcare AI.",
    links: ["nvidia", "alphabet"],
  },
  {
    id: "recursion",
    name: "Recursion Pharmaceuticals",
    ticker: "RXRX",
    category: "healthcare",
    description:
      "Runs automated labs generating massive biological datasets and trains AI models on them to discover drugs faster; merged with Exscientia to form a leader in AI drug discovery.",
    role: "Industrial-scale AI drug discovery.",
    investmentAngle:
      "Watched as the flagship of the AI-biology thesis: if its pipeline produces approved drugs, it validates the whole sector.",
    links: ["nvidia", "tempus", "insilico"],
  },
  {
    id: "insilico",
    name: "Insilico Medicine",
    ticker: "Private",
    category: "healthcare",
    description:
      "AI drug-discovery company whose generative platform designs molecules and identifies targets, with a drug discovered end-to-end by AI in clinical trials.",
    role: "Generative AI for drug discovery pioneer.",
    investmentAngle:
      "Private; watched for clinical readouts that would be milestones for the entire AI-drug-discovery field.",
    links: ["nvidia", "recursion"],
  },
  {
    id: "schrodinger",
    name: "Schrödinger",
    ticker: "SDGR",
    category: "healthcare",
    description:
      "Sells physics-based computational chemistry software used across pharma, and runs its own drug pipeline designed with that platform.",
    role: "The software platform underneath computational drug design.",
    investmentAngle:
      "Watched as the 'picks and shovels' of drug discovery software, with a pipeline that adds upside if its own drugs succeed.",
    links: ["nvidia", "alphabet"],
  },
  {
    id: "veeva",
    name: "Veeva Systems",
    ticker: "VEEV",
    category: "healthcare",
    description:
      "The dominant cloud software for life-sciences companies — clinical trials, regulatory and commercial data — now adding AI agents for pharma workflows.",
    role: "The system of record for the pharmaceutical industry.",
    investmentAngle:
      "Watched because its entrenched position in pharma makes its AI rollout a signal for regulated-industry AI adoption.",
    links: ["salesforce", "amazon"],
  },
  {
    id: "abcellera",
    name: "AbCellera",
    ticker: "ABCL",
    category: "healthcare",
    description:
      "Uses AI and microfluidics to search immune systems and discover antibody medicines, partnering with pharma companies including Lilly.",
    role: "AI-driven antibody discovery platform.",
    investmentAngle:
      "Watched for whether its platform model — many partnered programs rather than one drug — de-risks AI biotech.",
    links: ["nvidia", "insilico"],
  },
  {
    id: "isomorphic",
    name: "Isomorphic Labs",
    ticker: "Private",
    category: "healthcare",
    description:
      "Alphabet's drug-discovery company, built around DeepMind's AlphaFold protein-structure breakthroughs, with major pharma partnerships.",
    role: "DeepMind's push into AI-designed medicine.",
    investmentAngle:
      "Private (inside Alphabet); watched because AlphaFold showed AI can crack problems science struggled with for 50 years.",
    links: ["alphabet", "nvidia"],
  },

  // ---------------------------------------------------------- Cybersecurity AI
  {
    id: "crowdstrike",
    name: "CrowdStrike",
    ticker: "CRWD",
    category: "cybersecurity",
    description:
      "Cloud-native security platform protecting endpoints and cloud workloads, using AI trained on trillions of security events; its Charlotte assistant automates analyst work.",
    role: "The AI-native endpoint security leader.",
    investmentAngle:
      "Watched as the benchmark for platform consolidation in security — and for how AI features defend pricing against Microsoft.",
    links: ["nvidia", "amazon", "microsoft", "sentinelone"],
  },
  {
    id: "palo-alto",
    name: "Palo Alto Networks",
    ticker: "PANW",
    category: "cybersecurity",
    description:
      "The largest pure-play cybersecurity company, spanning firewalls, cloud security and AI-driven security operations (its 'platformization' strategy).",
    role: "The security platform consolidator.",
    investmentAngle:
      "Watched for its bet that enterprises will buy security as one AI-powered platform rather than dozens of point tools.",
    links: ["alphabet", "microsoft", "zscaler"],
  },
  {
    id: "sentinelone",
    name: "SentinelOne",
    ticker: "S",
    category: "cybersecurity",
    description:
      "AI-first endpoint security company whose 'Purple AI' analyst assistant is central to its challenge against CrowdStrike.",
    role: "AI-native challenger in endpoint and cloud security.",
    investmentAngle:
      "Watched as the number-two pure-play in AI endpoint security, with growth that tests whether the market supports two winners.",
    links: ["crowdstrike", "palo-alto"],
  },
  {
    id: "zscaler",
    name: "Zscaler",
    ticker: "ZS",
    category: "cybersecurity",
    description:
      "Runs the largest cloud security platform for zero-trust access, inspecting traffic for thousands of enterprises and now securing AI applications themselves.",
    role: "Zero-trust cloud security leader.",
    investmentAngle:
      "Watched because AI adoption creates new traffic to secure — including employees using AI tools and agents acting on their behalf.",
    links: ["microsoft", "crowdstrike", "cloudflare"],
  },
  {
    id: "darktrace",
    name: "Darktrace",
    ticker: "Private",
    category: "cybersecurity",
    description:
      "British company built on 'self-learning AI' that models normal network behavior and autonomously responds to anomalies; taken private by Thoma Bravo in 2024.",
    role: "Pioneer of autonomous, AI-driven cyber defense.",
    investmentAngle:
      "Private; watched as an early proof that AI-first security could win large enterprise customers — and as a take-private comparable.",
    links: ["microsoft"],
  },
  {
    id: "abnormal-ai",
    name: "Abnormal AI",
    ticker: "Private",
    category: "cybersecurity",
    description:
      "Uses behavioral AI to stop email attacks and account takeovers that rules-based filters miss, increasingly including AI-generated phishing.",
    role: "Behavioral-AI email security leader.",
    investmentAngle:
      "Private; watched because AI-generated phishing is the attack trend boards ask about most, and Abnormal is the category's frontrunner.",
    links: ["microsoft", "crowdstrike"],
  },
);

/**
 * Investment themes: educational groupings of the web into the strategies
 * investors commonly use to think about AI exposure. Grouping only — these
 * are NOT recommendations.
 */
export const THEMES: Theme[] = [
  {
    id: "picks-and-shovels",
    name: "Picks & Shovels — Infrastructure",
    description:
      "The classic strategy: instead of betting on which AI product wins, own the companies selling the essential tools everyone needs — chips, fab equipment, memory, networking and power gear. Historically, in a gold rush, the tool sellers get paid regardless of which miner strikes gold.",
    categoryIds: ["chips", "manufacturing", "memory", "networking"],
    companyIds: ["vertiv", "eaton", "schneider-electric"],
  },
  {
    id: "power-bottleneck",
    name: "The Power Bottleneck",
    description:
      "AI growth is constrained by electricity: grid queues, turbines, nuclear deals and cooling. This theme groups the companies that control generation, grid equipment and thermal management — the layer where scarcity, not software, sets the pace.",
    categoryIds: ["energy"],
    companyIds: ["digital-realty", "equinix", "crusoe"],
  },
  {
    id: "model-makers",
    name: "Model Makers & Platforms",
    description:
      "The labs building frontier models and the hyperscalers that fund and distribute them. Most pure labs are private, so public exposure comes mainly through their cloud partners and backers — a key structural fact of AI investing.",
    categoryIds: ["models"],
    companyIds: ["microsoft", "amazon", "alphabet", "oracle", "coreweave"],
  },
  {
    id: "data-moats",
    name: "Data Moats",
    description:
      "As models commoditize, proprietary data becomes the differentiator. This theme groups the labeling and evaluation specialists and the platforms where enterprise data lives — the companies whose value grows with the world's need for high-quality, well-governed data.",
    categoryIds: ["data"],
    companyIds: ["reddit", "mongodb", "confluent", "elastic"],
  },
  {
    id: "applied-ai",
    name: "Applied AI — Software & Agents",
    description:
      "The layer where AI turns into revenue per seat: enterprise software with copilots and agents, developer tools, and security platforms. These companies already own customer relationships, so AI shows up in their results as pricing power and expansion.",
    categoryIds: ["enterprise", "devtools", "cybersecurity"],
    companyIds: ["applovin"],
  },
  {
    id: "physical-ai",
    name: "Physical AI — Robots & Autonomy",
    description:
      "Foundation models escape the screen: humanoid robots, self-driving trucks and AI-designed drugs. The timelines are longer and the risks higher, but the addressable markets — labor, transport, medicine — are among the largest in the economy.",
    categoryIds: ["robotics", "healthcare"],
    companyIds: ["tesla"],
  },
  {
    id: "consumer-distribution",
    name: "Consumer Distribution",
    description:
      "Whoever owns the phone, the feed and the search box owns the customer. This theme groups the consumer platforms and AI-native challengers fighting for the hundreds of millions of daily AI users.",
    categoryIds: ["consumer"],
    companyIds: ["meta", "apple"],
  },
];
