const ARTICLES_DATA = [
  {
    id: "quantum-fusion-2026",
    title: "Quantum Net-Energy Breakthrough Achieved in Clean Energy Reactor",
    subtitle: "Global consortium of physicists record continuous net-positive plasma stability for 72 hours.",
    category: "technology",
    categoryLabel: "Tech & AI",
    author: {
      name: "Dr. Elena Rostova",
      role: "Senior Science Correspondent",
      avatar: "ER"
    },
    date: "August 13, 2026",
    timestamp: 1786579200000,
    readTime: "6 min read",
    views: "28.4k",
    image: "assets/images/hero_news.png",
    isHero: true,
    isTrending: true,
    isBreaking: true,
    summary: "Physicists at the International Plasma Research Facility have sustained a net-energy fusion reaction using quantum magnetic field shaping, unlocking scalable clean power.",
    content: `
      <p class="lead-paragraph">In what researchers are calling a monumental leap for clean energy, an international team of plasma physicists has successfully sustained a net-positive nuclear fusion reaction for 72 continuous hours using advanced quantum magnetic confinement.</p>
      
      <h3>A Breakthrough Decades in the Making</h3>
      <p>The trial, conducted at the International Fusion Test Reactor, produced 4.2 gigajoules of thermal energy—yielding over 280% of the energy consumed by the magnetic confinement array. Previous fusion milestones lasted only seconds or milliseconds due to violent plasma turbulence.</p>
      
      <blockquote class="article-quote">
        "We are no longer discussing whether fusion power is theoretically viable. Today, we demonstrate that controlled fusion is an engineered reality ready for grid deployment."
        <cite>— Dr. Marcus Vance, Lead Plasma Director</cite>
      </blockquote>

      <h3>Key Innovations Driving Success</h3>
      <ul>
        <li><strong>Quantum Magnetic Stabilization:</strong> Sub-atomic sensors adjust tokamak magnetic coils every 4 nanoseconds to instantly suppress plasma disruptions.</li>
        <li><strong>Superconducting Alloys:</strong> Rare-earth barium copper oxide (REBCO) tapes allowed double the magnetic density with 30% lower cryogenic cooling overhead.</li>
        <li><strong>AI Plasma Prediction:</strong> Deep reinforcement neural networks mapped magnetic fluid dynamics in real-time.</li>
      </ul>

      <h3>Grid Integration Outlook</h3>
      <p>Utility operators in Northern Europe and North America are already drafting site proposals for 500-megawatt fusion pilot stations, expected to begin commercial pilot operations before 2030. The breakthrough offers zero carbon emissions, zero long-lived radioactive waste, and virtually limitless fuel sourced from seawater isotopes.</p>
    `
  },
  {
    id: "neural-processor-v4",
    title: "Photonic Processing Chips Achieve 100x Speedup in Machine Learning",
    subtitle: "Light-guided microchips eliminate electrical resistance bottlenecks in next-gen neural networks.",
    category: "technology",
    categoryLabel: "Tech & AI",
    author: {
      name: "Kaito Tanaka",
      role: "Silicon Architecture Editor",
      avatar: "KT"
    },
    date: "August 13, 2026",
    timestamp: 1786572000000,
    readTime: "4 min read",
    views: "19.1k",
    image: "assets/images/tech_news.png",
    isHero: false,
    isTrending: true,
    isBreaking: true,
    summary: "Silicon photonics replacing copper interconnects with laser pulses allow artificial intelligence models to process petabytes of data at the speed of light.",
    content: `
      <p class="lead-paragraph">Semiconductor engineers have unveiled the world's first commercially scalable photonic tensor processor. By routing data via pulses of laser light rather than electrons through copper wire, thermal throttling and electrical resistance have been virtually eliminated.</p>

      <h3>Light vs Electrons: The New Silicon Frontier</h3>
      <p>Modern silicon architectures have reached physical density limits due to thermal dissipation. Photonic chips transmit matrix multiplication data simultaneously across multiple light wavelengths, permitting parallel computations without heat generation.</p>

      <div class="stats-callout">
        <div class="stat-box">
          <span class="stat-number">100x</span>
          <span class="stat-label">Inference Velocity</span>
        </div>
        <div class="stat-box">
          <span class="stat-number">92%</span>
          <span class="stat-label">Energy Reduction</span>
        </div>
        <div class="stat-box">
          <span class="stat-number">0.1ms</span>
          <span class="stat-label">Latency Benchmark</span>
        </div>
      </div>

      <p>Tech giants plan to deploy photonic accelerator clusters into cloud datacenters by Q4, lowering AI training energy footprints across global grids.</p>
    `
  },
  {
    id: "geneva-climate-accord",
    title: "Global Geneva Accord Establishes Sovereign Clean Technology Fund",
    subtitle: "Delegates from 140 nations sign landmark economic treaty to accelerate renewable infrastructure.",
    category: "world",
    categoryLabel: "World News",
    author: {
      name: "Amara Diop",
      role: "Global Governance Bureau Chief",
      avatar: "AD"
    },
    date: "August 12, 2026",
    timestamp: 1786492800000,
    readTime: "5 min read",
    views: "22.8k",
    image: "assets/images/world_news.png",
    isHero: false,
    isTrending: true,
    isBreaking: false,
    summary: "The 2026 Geneva Accord creates a $2 Trillion international sovereign fund dedicated to grid modernization and disaster resilience in developing nations.",
    content: `
      <p class="lead-paragraph">After two weeks of intense negotiation at the United Nations Palace of Nations in Geneva, diplomatic envoys have unanimously ratified the 2026 Clean Infrastructure Accord.</p>

      <h3>Key Provisions of the Treaty</h3>
      <p>The agreement commits developed nations to mobilize $2 Trillion over six years into a sovereign fund. The fund will provide zero-interest loans for tidal power, high-voltage direct current (HVDC) cross-continent grids, and municipal desalination facilities.</p>

      <blockquote class="article-quote">
        "Economic resilience and climate mitigation are no longer competing interests—they are the foundational pillars of international security."
        <cite>— Secretary-General Maria Santos</cite>
      </blockquote>
    `
  },
  {
    id: "james-webb-exoplanet-atmosphere",
    title: "Deep Space Telescope Detects Water Vapor & Biosignatures on Exoplanet",
    subtitle: "Spectroscopic analysis of planet LHS-1140b reveals liquid oceans and atmospheric oxygen.",
    category: "science",
    categoryLabel: "Space & Science",
    author: {
      name: "Prof. Arthur Pendelton",
      role: "Astrophysics Editor",
      avatar: "AP"
    },
    date: "August 12, 2026",
    timestamp: 1786485600000,
    readTime: "7 min read",
    views: "34.5k",
    image: "assets/images/science_news.png",
    isHero: false,
    isTrending: true,
    isBreaking: false,
    summary: "Astronomers inspecting a super-Earth in the habitable zone of a nearby red dwarf have identified atmospheric carbon dioxide, ozone, and water vapor bands.",
    content: `
      <p class="lead-paragraph">Astronomers analyzing atmospheric transmission spectra gathered by orbital observatories have confirmed high concentrations of water vapor, nitrogen, and potential ozone signatures around exoplanet LHS-1140b, located 48 light-years away in the constellation Cetus.</p>

      <h3>An Ocean World in the Habitable Zone</h3>
      <p>LHS-1140b orbits a quiet red dwarf star once every 24 days. Because the star exhibits low flare activity, the planet has retained a thick nitrogen-dominated atmosphere capable of sustaining liquid surface oceans.</p>

      <h3>Next Phase: Direct Optical Imaging</h3>
      <p>Space agencies are preparing to orient upcoming space optical interferometers to capture direct spectral maps of the planet's cloud cover and continental landmasses.</p>
    `
  },
  {
    id: "market-rally-clean-tech",
    title: "Global Markets Surge as Renewable Energy Equities Hit Record Highs",
    subtitle: "Stock indices rally following lower energy tariffs and high quarterly earnings reports.",
    category: "business",
    categoryLabel: "Business & Economy",
    author: {
      name: "Sophia Chen",
      role: "Financial Markets Analyst",
      avatar: "SC"
    },
    date: "August 11, 2026",
    timestamp: 1786399200000,
    readTime: "4 min read",
    views: "15.3k",
    image: "assets/images/business_news.png",
    isHero: false,
    isTrending: false,
    isBreaking: false,
    summary: "S&P 500 and European equities reached new historic peaks as clean technology earnings beat Wall Street consensus estimates for the third consecutive quarter.",
    content: `
      <p class="lead-paragraph">Global equity markets posted broad-based gains today as lower industrial energy costs and surging demand for electric transport components drove major stock indexes into positive territory.</p>

      <h3>Sector Highlights</h3>
      <p>Clean tech manufacturing surged +4.8%, semiconductor equipment rose +3.2%, while municipal grid utilities added +2.5%. Financial analysts attribute the rally to structural margin expansion resulting from cheaper local solar and fusion grid power tariffs.</p>
    `
  },
  {
    id: "digital-art-architecture-biennale",
    title: "Venice Architecture Biennale Celebrates Biophilic & Kinetic Structures",
    subtitle: "Architects harness living algae facades and self-healing bio-concrete in urban designs.",
    category: "culture",
    categoryLabel: "Culture & Art",
    author: {
      name: "Mateo Rossi",
      role: "Arts & Culture Correspondent",
      avatar: "MR"
    },
    date: "August 10, 2026",
    timestamp: 1786312800000,
    readTime: "5 min read",
    views: "11.7k",
    image: "assets/images/culture_news.png",
    isHero: false,
    isTrending: false,
    isBreaking: false,
    summary: "The 2026 Biennale showcases buildings that absorb atmospheric carbon and adapt dynamically to ambient temperature using responsive kinetic facades.",
    content: `
      <p class="lead-paragraph">Visitors to the 2026 Venice Architecture Biennale were greeted by pavilions that breathe, filter air, and alter shape based on sunlight and wind currents.</p>

      <h3>Living Architecture</h3>
      <p>Featured exhibits include micro-algae glass facade panels that generate biofuel while shading interiors, alongside self-healing bacterial concrete capable of repairing structural cracks using ambient moisture.</p>
    `
  },
  {
    id: "world-stadium-championship",
    title: "Next-Gen Smart Stadium Host Finals with Holographic Replays & Zero Waste",
    subtitle: "Over 90,000 fans experience 3D volumetric replay technology and fully circular food logistics.",
    category: "sports",
    categoryLabel: "Sports & Athletics",
    author: {
      name: "Liam O'Connor",
      role: "Sports Technology Writer",
      avatar: "LO"
    },
    date: "August 10, 2026",
    timestamp: 1786305600000,
    readTime: "4 min read",
    views: "18.9k",
    image: "assets/images/sports_news.png",
    isHero: false,
    isTrending: false,
    isBreaking: false,
    summary: "The grand stadium finale set new benchmarks in athletic spectator technology, offering fans real-time augmented player tracking metrics and zero landfill waste.",
    content: `
      <p class="lead-paragraph">In front of a sold-out crowd of 90,000 spectators, the World Athletic Finals showcased the sports venue of tomorrow—combining zero-waste venue logistics with instant volumetric 3D spatial replays visible right on fan mobile devices.</p>

      <h3>Augmented Fan Experience</h3>
      <p>Spectators equipped with lightweight AR glasses or smart displays viewed real-time speed vectors, heart rate Telemetry, and trajectory predictions layered seamlessly over the field.</p>
    `
  }
];

const BREAKING_TICKER_ITEMS = [
  "⚡ BREAKING: Quantum net-positive fusion trial achieves 72-hour continuous stability record in Geneva test facility.",
  "📈 MARKET UPDATE: S&P 500 reaches record high as clean energy equities surge 4.8% following tariff reductions.",
  "🚀 SPACE DISCOVERY: James Webb Telescope identifies water vapor and potential atmospheric ozone on exoplanet LHS-1140b.",
  "🌍 CLIMATE DIPLOMACY: 140 nations sign $2 Trillion Sovereign Infrastructure Accord at UN Headquarters."
];

const MARKET_TICKER = [
  { symbol: "S&P 500", value: "5,842.10", change: "+1.2%", positive: true },
  { symbol: "NASDAQ", value: "18,420.50", change: "+1.6%", positive: true },
  { symbol: "FTSE 100", value: "8,310.80", change: "+0.4%", positive: true },
  { symbol: "BITCOIN", value: "$88,450", change: "+3.8%", positive: true },
  { symbol: "BRENT CRUDE", value: "$64.20", change: "-2.1%", positive: false }
];
