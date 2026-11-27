/**
 * Natural resources: the physical foundation of the AI stack.
 *
 * Each resource is a node on the web (rendered as a diamond with its
 * chemical symbol) linked to the companies that extract it, refine it,
 * and depend on it. Factual and educational only — no recommendations.
 */
export interface Resource {
  id: string;
  name: string;
  /** Chemical symbol or formula shown inside the diamond, e.g. "Li". */
  symbol: string;
  /** What it is and where it comes from. */
  description: string;
  /** Why it matters to AI — its role in the supply chain. */
  role: string;
  /** Why investors watch it (educational, not advice). */
  investmentAngle: string;
  /** Company ids that extract, refine, or critically depend on it. */
  links: string[];
}

export const RESOURCES: Resource[] = [
  {
    id: "lithium",
    name: "Lithium",
    symbol: "Li",
    description:
      "The lightest metal, mined from hard rock in Australia and evaporated from salt-flat brines in Chile, Argentina and Bolivia, then refined — mostly in China — into battery-grade chemicals.",
    role: "Powers the battery backup systems in data centers and the EV and grid-storage build-out around them; also a key material for the energy storage that smooths AI's spiky power demand.",
    investmentAngle:
      "Watched as the bellwether battery metal: its price swung from shortage-driven spikes to oversupply within two years, showing how violently slow mine supply and fast AI-era demand can collide.",
    links: ["albemarle", "sqm", "ganfeng", "rio-tinto", "tesla"],
  },
  {
    id: "cobalt",
    name: "Cobalt",
    symbol: "Co",
    description:
      "A battery and superalloy metal produced mainly as a by-product of copper and nickel mining; roughly 70% of world supply comes from the Democratic Republic of Congo, with refining concentrated in China.",
    role: "Used in high-energy-density battery cathodes and in the heat-resistant superalloys inside gas turbines and jet engines — both part of the power chain behind AI data centers.",
    investmentAngle:
      "Watched because its supply is a by-product (it cannot simply be mined faster on its own) and geographically concentrated, making it a recurring case study in supply-chain risk and substitution toward cobalt-free chemistries.",
    links: ["glencore", "vale", "umicore", "freeport-mcmoran"],
  },
  {
    id: "rare-earths",
    name: "Rare Earth Elements",
    symbol: "Nd",
    description:
      "A group of 17 elements — neodymium and dysprosium matter most — mined in China, the US (Mountain Pass) and Australia, and separated in facilities where China holds the dominant share.",
    role: "Neodymium-iron-boron magnets made from rare earths are inside hard drives, cooling fans, robotics actuators, EV motors and the precision motors throughout data centers and robots.",
    investmentAngle:
      "Watched because rare earths are the clearest example of processing — not geology — as the chokepoint: the elements are not rare, but separating them is hard, dirty, and concentrated, which is why non-China supply chains command strategic premiums.",
    links: ["mp-materials", "lynas", "apple", "tesla"],
  },
  {
    id: "copper",
    name: "Copper",
    symbol: "Cu",
    description:
      "The wiring metal, mined chiefly in Chile, Peru and the US. Ore grades have fallen for decades, so each new ton takes more rock, water and time than the last.",
    role: "AI data centers are copper-intensive: busbars, transformers, cabling and cooling systems can use several times more copper per megawatt than traditional facilities, on top of grid build-out demand.",
    investmentAngle:
      "Watched because copper sits under every part of the electrification story at once — data centers, grids, EVs — while new mine supply is the slowest to arrive; analysts regularly model a structural deficit this decade.",
    links: [
      "freeport-mcmoran",
      "rio-tinto",
      "bhp",
      "glencore",
      "quanta-services",
      "emcor",
      "vertiv",
    ],
  },
  {
    id: "graphite",
    name: "Graphite",
    symbol: "C",
    description:
      "Carbon in flake form, mined in China, Mozambique and Canada, and also made synthetically from petroleum coke. China dominates both mining and the purification/coating steps battery makers need.",
    role: "The main material in battery anodes — every lithium-ion battery, including data-center backup and grid storage, contains more graphite by weight than lithium.",
    investmentAngle:
      "Watched because anode-grade processing is even more concentrated than mining, and export controls introduced in 2023 made graphite a template for how battery materials become trade leverage.",
    links: ["nouveau-monde", "tesla", "ganfeng"],
  },
  {
    id: "nickel",
    name: "Nickel",
    symbol: "Ni",
    description:
      "A stainless-steel and battery metal mined in Indonesia (now the dominant producer), Canada, Australia and Brazil, in two forms — sulfide and laterite — with very different costs and footprints.",
    role: "High-nickel cathodes raise battery energy density for EVs and storage; nickel alloys also serve in turbines and chemical plant equipment across the power chain.",
    investmentAngle:
      "Watched because Indonesia's rapid, coal-powered expansion crashed prices and squeezed Western producers — a live example of how processing economics, not scarcity, can decide who survives in a critical material.",
    links: ["vale", "bhp", "glencore", "tesla"],
  },
  {
    id: "uranium",
    name: "Uranium",
    symbol: "U",
    description:
      "The fuel of nuclear power, mined in Kazakhstan, Canada, Namibia and Australia, then converted and enriched — a step where Russia historically held a large share of capacity.",
    role: "Nuclear energy has become a core AI power strategy: hyperscalers have signed deals to restart reactors and fund small modular reactors, all of which run on uranium.",
    investmentAngle:
      "Watched because a decade of underinvestment left mine supply thin just as utilities and tech companies returned as buyers; long-term contracting prices are the signal investors follow.",
    links: [
      "cameco",
      "constellation-energy",
      "vistra",
      "oklo",
      "nuscale",
      "terrapower",
      "x-energy",
    ],
  },
  {
    id: "silicon",
    name: "Silicon & High-Purity Quartz",
    symbol: "Si",
    description:
      "Silicon starts as quartz — but semiconductor-grade polysilicon requires quartz of exceptional purity, sourced overwhelmingly from one district: Spruce Pine, North Carolina, whose mines supply most of the world's high-purity quartz.",
    role: "This is the literal foundation of every AI chip: quartz crucibles melt the polysilicon from which silicon ingots — and then wafers — are grown. No high-purity quartz, no chips.",
    investmentAngle:
      "Watched since 2024, when hurricanes briefly shut the Spruce Pine mines and exposed that the entire semiconductor industry leans on a single small town — the supply chain's most famous single point of failure.",
    links: ["quartz-corp", "hemlock", "shin-etsu", "tsmc", "asml", "entegris"],
  },
  {
    id: "gallium",
    name: "Gallium",
    symbol: "Ga",
    description:
      "A soft metal recovered as a by-product of refining bauxite (aluminum ore) and zinc. China produces the overwhelming majority of primary gallium and restricted its export in 2023.",
    role: "Gallium arsenide and gallium nitride make the lasers in optical transceivers, high-frequency chips and the power electronics that are replacing silicon in efficient data-center power supplies.",
    investmentAngle:
      "Watched as the first material in the modern export-control era: its 2023 restrictions showed how a by-product metal with one dominant producer can pressure optics, defense and power-chip supply chains at once.",
    links: ["rio-tinto", "umicore", "coherent", "lumentum"],
  },
  {
    id: "germanium",
    name: "Germanium",
    symbol: "Ge",
    description:
      "A metalloid recovered from zinc refining and coal fly ash, with production concentrated in China and a small number of Western refiners such as Umicore.",
    role: "Essential in fiber-optic glass (it raises the refractive index of the core), infrared optics, and the silicon-germanium layers inside high-speed chips — the physical medium of AI networking.",
    investmentAngle:
      "Watched alongside gallium after China's 2023 export licensing: prices for Western buyers spiked, and fiber demand from AI data-center build-outs tightened an already small market.",
    links: ["umicore", "coherent", "lumentum", "tsmc"],
  },
  {
    id: "helium",
    name: "Helium",
    symbol: "He",
    description:
      "An inert gas captured from a few natural-gas fields (the US, Qatar and Algeria dominate), with no substitute for its coldest and most inert uses — and a history of recurring shortages.",
    role: "Fabs use helium for leak detection, wafer cooling and as an inert atmosphere in chip-making; it also cools the superconducting magnets in research and medical imaging that AI workloads increasingly support.",
    investmentAngle:
      "Watched because supply depends on a handful of gas fields and plants, so outages repeatedly ripple into semiconductor output — a quiet, recurring bottleneck most investors only notice when it breaks.",
    links: ["linde", "air-liquide", "air-products", "tsmc", "asml"],
  },
  {
    id: "water",
    name: "Water",
    symbol: "H₂O",
    description:
      "Not mined but consumed at industrial scale: a single large data center can use millions of gallons a day for cooling, and chip fabs need vast volumes of ultrapure water — thousands of gallons to rinse a single wafer batch.",
    role: "Water is the hidden utility of AI: it cools the clusters, generates steam in power plants, and washes every wafer. Siting decisions for fabs and data centers increasingly turn on local water rights.",
    investmentAngle:
      "Watched because water is where AI's physical footprint meets local politics: permits, drought rules and community pushback over data-center water use have already delayed or reshaped major projects.",
    links: ["microsoft", "alphabet", "amazon", "equinix", "vertiv"],
  },
];
