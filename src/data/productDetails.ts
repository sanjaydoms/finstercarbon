// Content for the detailed product pages.
// Figures come only from the client: the live site, the December 2026 feedback and the client's product brochures.
// Where the client has not supplied a value the page says so and invites an enquiry. Do not fill gaps with typical values.

export type ProductDetail = {
  breadcrumb: string;
  title: string;
  accent: string;
  tagline: string;
  image: string;
  /** Background behind the page title. */
  heroImage: string;
  intro: string;
  metrics: { value: string; label: string }[];
  overview: { heading: string; accent: string; paragraphs: string[]; highlights: string[]; caption: string };
  comparison: { heading: string; text: string; usual: ComparisonSide; ours: ComparisonSide };
  benefits: { heading: string; accent: string; items: { title: string; desc: string }[] };
  applications: {
    heading: string;
    accent: string;
    text: string;
    tabs: { label: string; tagline: string; desc: string; items: { name: string }[] }[];
  };
  specs: {
    text: string;
    rows: { label: string; value: string }[];
    table?: { title: string; head: string[]; rows: string[][]; note: string };
  };
  certifications: string[];
  supply: { text: string; cards: { title: string; desc: string }[] };
  /** Left out where the product isn't itself a recovered material. */
  circular?: { heading: string; accent: string; text: string };
  faqs: { q: string; a: string }[];
  /** Addresses shown beside the enquiry form. */
  emails: string[];
  enquiry: { heading: string; accent: string; text: string; applications: string[]; volumes: string[] };
};

type ComparisonSide = { tag: string; title: string; desc: string; points: string[] };

const defineProducts = <K extends string>(details: Record<K, ProductDetail>) => details;

const tonnes = ["Trial quantity", "1 - 10 Metric Tons / Month", "10 - 50 Metric Tons / Month", "50+ Metric Tons / Month"];

export const productDetails = defineProducts({
  tpo: {
    breadcrumb: "TYRE PYROLYSIS OIL",
    title: "Tyre Pyrolysis Oil",
    accent: "(TPO)",
    tagline: "Energy Recovered from Every Tyre.",
    image: "/images/products/tyre-pyrolysis-oil.jpg",
    heroImage: "/images/products/tpo-tanker.webp",
    intro:
      "Tyre Pyrolysis Oil (TPO) is a high-energy liquid derived from the thermal decomposition of end-of-life tyres. It serves as a sustainable alternative to conventional oil, helping industries lower their environmental footprint.",
    metrics: [
      { value: "Liquid", label: "Physical appearance" },
      { value: "Tanker", label: "Load supply" },
      { value: "In-house", label: "Testing" },
      { value: "ISO 9001", label: "Certified operations" }
    ],
    overview: {
      heading: "From End-of-Life Tyres",
      accent: "to Industrial Oil.",
      paragraphs: [
        "When end-of-life tyres are heated in a sealed reactor without oxygen, the rubber breaks down into vapour, gas and solid carbon. The vapour is cooled and condensed into a liquid: Tyre Pyrolysis Oil.",
        "That liquid is an energy-dense industrial oil, and a feedstock for petrochemical complexes. It puts the energy inside a tyre back to work."
      ],
      highlights: [
        "High-energy industrial oil.",
        "Sustainable alternative to conventional oil.",
        "Recovered from tyres, not new crude.",
        "Usable as an oil or a feedstock."
      ],
      caption: "Condensed, stored and tested before dispatch."
    },
    comparison: {
      heading: "Same Job. Different Starting Point.",
      text: "Conventional furnace oil starts as crude. TPO starts as a tyre that has reached the end of its life. Suitability always depends on your process and emission requirements, so we recommend a trial first.",
      usual: {
        tag: "CRUDE OIL FEEDSTOCK",
        title: "Conventional Furnace Oil",
        desc: "A heavy oil made from crude.",
        points: [
          "Made from newly extracted crude oil",
          "Price moves with the crude oil market",
          "Adds new fossil carbon to the cycle",
          "Does nothing for end-of-life tyres"
        ]
      },
      ours: {
        tag: "END-OF-LIFE TYRE FEEDSTOCK",
        title: "Tyre Pyrolysis Oil (TPO)",
        desc: "Oil condensed from tyre vapour in a sealed reactor.",
        points: [
          "Recovered from end-of-life tyres",
          "Sustainable alternative to conventional oil",
          "Puts an existing resource back to work",
          "Keeps tyres out of landfill"
        ]
      }
    },
    benefits: {
      heading: "More Energy.",
      accent: "Less Landfill.",
      items: [
        { title: "High energy", desc: "Energy-dense industrial oil, recovered from end-of-life tyres." },
        { title: "Two uses in one product", desc: "Used as an industrial oil, or as a feedstock for petrochemical complexes." },
        { title: "Batch tested", desc: "Every batch is tested before it leaves the plant." },
        { title: "Lower footprint", desc: "Made from tyres that already exist, so it lowers the need for newly extracted oil." },
        { title: "Supplied in tankers", desc: "Loaded into road tankers direct from storage at our plant." },
        { title: "Export ready", desc: "Our plant is 40 km from Mumbai Port, which keeps export loading simple." }
      ]
    },
    applications: {
      heading: "One Recovered Oil.",
      accent: "Two Ways to Use It.",
      text: "TPO works in two ways: as an industrial oil, and as a feedstock for petrochemical complexes.",
      tabs: [
        {
          label: "Industrial Oil",
          tagline: "Heat for Demanding Processes",
          desc: "Used where industry needs steady, high heat and is looking for an alternative to conventional furnace oil.",
          items: [{ name: "Industrial furnaces" }, { name: "Foundries" }]
        },
        {
          label: "Feedstock",
          tagline: "For Petrochemical Complexes",
          desc: "A circular input for the petrochemical chain, for further refining and upgrading.",
          items: [{ name: "Petrochemical complexes" }]
        }
      ]
    },
    specs: {
      text: "Test reports and the full specification are available on request.",
      rows: [
        { label: "Product", value: "Tyre Pyrolysis Oil (TPO)" },
        { label: "Physical appearance", value: "Liquid" },
        { label: "Packaging", value: "Tanker load" },
        { label: "Test reports", value: "Shared on request" }
      ]
    },
    certifications: [],
    supply: {
      text: "TPO is supplied in tankers. Tell us your location and monthly need, and we'll plan deliveries around it.",
      cards: [
        { title: "Tanker loads", desc: "Supplied by the tanker load, direct from storage at our plant." },
        { title: "Trial before you switch", desc: "Send us your process details so you can test TPO on your own system first." },
        { title: "Near Mumbai Port", desc: "Our Khalapur plant is 40 km from Mumbai Port, for domestic and export supply." }
      ]
    },
    circular: {
      heading: "Energy That Was",
      accent: "Already There.",
      text: "Every tyre is made with oil-based rubber. Pyrolysis recovers that energy instead of burying it. The steel and carbon are recovered as well, and the gas produced along the way helps run the plant."
    },
    faqs: [
      { q: "What is Tyre Pyrolysis Oil?", a: "An industrial oil made by heating end-of-life tyres in a sealed reactor without oxygen, then condensing the vapour that comes off." },
      { q: "Does pyrolysis involve combustion?", a: "No. Combustion needs oxygen. Pyrolysis heats the rubber without it, so the material breaks down into oil, gas and carbon that can all be recovered." },
      { q: "Where is TPO used?", a: "As a feedstock for petrochemical complexes, and as an industrial oil in furnaces and foundries." },
      { q: "Can it replace furnace oil in my system?", a: "It is used as an alternative to furnace oil, but the right answer depends on your process and local emission rules. Share your details and we'll help you plan a trial." },
      { q: "How is it supplied?", a: "In tankers, from our plant at Khalapur, 40 km from Mumbai Port." },
      { q: "Can I see test reports?", a: "Yes. Send an enquiry from this page and our team will share the test reports and specification." }
    ],
    emails: ["bp@finstercarbon.com", "sales@finstercarbon.com", "coordinator1@finstercarbon.com"],
    enquiry: {
      heading: "Looking for a",
      accent: "Sustainable Industrial Oil?",
      text: "Share your requirements. Our team will review your enquiry and get back to you shortly.",
      applications: ["Petrochemical complex", "Industrial furnace", "Foundry", "Other"],
      volumes: ["Trial quantity", "1 tanker load / Month", "2 - 5 tanker loads / Month", "More than 5 tanker loads / Month"]
    }
  },

  "crumb-rubber": {
    breadcrumb: "CRUMB RUBBER",
    title: "Crumb",
    accent: "Rubber",
    tagline: "Clean Granules. Consistent Quality.",
    image: "/images/products/crumb-rubber.jpg",
    heroImage: "/images/products/crumb-rubber.jpg",
    intro:
      "Crumb rubber is made from 100% end-of-life tyres. Our advanced mechanical grinding process guarantees a clean granulate free of steel and fibres, making it suitable for high-performance industrial and consumer applications.",
    metrics: [
      { value: "8", label: "Grades and sizes" },
      { value: "100%", label: "Recycled tyres" },
      { value: "99.9%", label: "Wire and fibre free" },
      { value: "ISO 9001", label: "Certified operations" }
    ],
    overview: {
      heading: "Made from End-of-Life Tyres.",
      accent: "Built to Last.",
      paragraphs: [
        "Not all crumb rubber is the same. Ours has a high natural rubber content and low ash, so each granule lasts longer.",
        "Multi-stage magnetic and air-suction separation removes the steel and fibre. Precision sifting then sorts the granules into eight sizes, so you get the same texture from one order to the next."
      ],
      highlights: [
        "High natural rubber, low ash.",
        "Free of steel, fibre and dust.",
        "Uniform particle size.",
        "Clean, sharp-edged granules."
      ],
      caption: "Clean-cut granules in eight sizes, from 1–4 mm to 80 mesh."
    },
    comparison: {
      heading: "What's in Your Crumb Matters.",
      text: "Fibre, dust and uneven sizes lead to higher consumption and shorter life. These are the differences our customers notice.",
      usual: {
        tag: "MIXED FEEDSTOCK",
        title: "Ordinary Crumb Rubber",
        desc: "Often produced from mixed tyres, with less control over what goes in.",
        points: [
          "Less control over the feedstock",
          "Fibre and dust left in the material",
          "Quality varies between deliveries",
          "Higher consumption when granules break down"
        ]
      },
      ours: {
        tag: "END-OF-LIFE TYRE FEEDSTOCK",
        title: "Finster Crumb Rubber",
        desc: "Cut on Eldan machinery from Scandinavia, then separated and sifted to size.",
        points: [
          "Higher tensile material: less degradation, longer life",
          "No fibre, so granules have clean cuts",
          "High natural rubber content, low ash",
          "No dust for players to inhale"
        ]
      }
    },
    benefits: {
      heading: "Better Granules.",
      accent: "Better Results.",
      items: [
        { title: "Longer life", desc: "Higher tensile material, so granules degrade less in use." },
        { title: "No fibre content", desc: "Granules look better and have clean cuts, with nothing to clump or bind." },
        { title: "High natural rubber, low ash", desc: "More useful rubber in every granule, for extra life." },
        { title: "Sharp, clean edges", desc: "Cleanly cut granules help turf grass stand straight." },
        { title: "No dust", desc: "Dust is removed, so there are no micro-particles for players to inhale." },
        { title: "Uniform size", desc: "Precision sifting gives a consistent texture across the whole delivery." }
      ]
    },
    applications: {
      heading: "One Granule.",
      accent: "Many Surfaces.",
      text: "From stadium turf to highways, choose the size that suits the job.",
      tabs: [
        {
          label: "Sports & Fitness",
          tagline: "Safer, Springier Surfaces",
          desc: "Infill and base layers that cushion impact and keep their shape.",
          items: [
            { name: "Turf infill" },
            { name: "Athletic & jogging tracks" },
            { name: "Playgrounds" },
            { name: "Sports courts" },
            { name: "Gym flooring" },
            { name: "Sound absorption" }
          ]
        },
        {
          label: "Roads & Construction",
          tagline: "Stronger, Quieter Infrastructure",
          desc: "Rubber granulate used in road surfaces and civil engineering.",
          items: [
            { name: "Rubberised asphalt" },
            { name: "Road building & repairs" },
            { name: "Vibration damping" },
            { name: "Lightweight fill" }
          ]
        },
        {
          label: "Rubber Products",
          tagline: "A Raw Material for New Goods",
          desc: "Moulded, extruded and reclaimed into everyday rubber products.",
          items: [
            { name: "Mats & sheets" },
            { name: "Automotive" },
            { name: "Reclaim rubber" },
            { name: "Footwear & industrial goods" }
          ]
        }
      ]
    },
    specs: {
      text: "Typical values across our main sizes. Tell us your size and we'll share the matching data sheet.",
      rows: [
        { label: "Sizes", value: "1–4 mm, 2–4 mm, 0.8–2.34 mm, 0.8–2 mm" },
        { label: "Mesh grades", value: "20, 30, 40 and 80 mesh" },
        { label: "Particle shape", value: "Irregular, class A3" },
        { label: "Bulk density", value: "0.46 g/cm³" }
      ],
      table: {
        title: "Typical specification by size",
        head: ["Property", "1–4 mm", "0.8–2.34 mm", "2–4 mm", "0.8–2 mm", "20 mesh", "30 mesh"],
        rows: [
          ["Ash", "7 ± 2%", "7 ± 2%", "7 ± 2%", "7 ± 2%", "7 ± 2%", "7 ± 2%"],
          ["Rubber", "> 50%", "> 50%", "> 50%", "> 50%", "> 50%", "> 50%"],
          ["Carbon", "25 ± 1%", "25 ± 1%", "25 ± 1%", "25 ± 1%", "25 ± 1%", "25 ± 1%"],
          ["Oil", "12–14%", "12–14%", "12–14%", "12–14%", "12–14%", "12–14%"],
          ["Passing", "97 ± 2%", "97 ± 2%", "97 ± 2%", "97 ± 2%", "98 ± 2%", "98 ± 2%"]
        ],
        note: "Typical values. Contact us for 40 and 80 mesh data."
      }
    },
    certifications: [],
    supply: {
      text: "Choose the pack size that suits your site or production line.",
      cards: [
        { title: "25 kg bags", desc: "Multi-wall bags that are easy to handle on site or at the mixer." },
        { title: "1-ton jumbo bags", desc: "Large bags for large surfaces and continuous production." },
        { title: "Near Mumbai Port", desc: "Our Khalapur plant is 40 km from Mumbai Port, for domestic and export supply." }
      ]
    },
    circular: {
      heading: "A Second Life",
      accent: "Underfoot.",
      text: "Tyres are designed to last, which makes them hard to dispose of. Crumb rubber puts that same durability to work in sports surfaces, roads and new rubber products, instead of sending it to landfill."
    },
    faqs: [
      { q: "What is crumb rubber made from?", a: "100% end-of-life tyres, ground mechanically and separated from the steel and fibre." },
      { q: "Which sizes are available?", a: "Eight: 1–4 mm, 2–4 mm, 0.8–2.34 mm, 0.8–2 mm, and 20, 30, 40 and 80 mesh." },
      { q: "Does it contain steel or fibre?", a: "Multi-stage magnetic and air-suction separation makes the product 99.9% free of wire and fibre." },
      { q: "Which size should I use for turf infill?", a: "It depends on the turf system and pile height. Tell us about your project and we'll suggest a size." },
      { q: "Can it be used in roads?", a: "Yes. Crumb rubber is used in rubberised asphalt for highways and noise-reducing pavements, and in road repairs." },
      { q: "Can I get a sample?", a: "Yes. Send an enquiry from this page with the size you need." }
    ],
    emails: ["bp@finstercarbon.com", "crumb@rcbl.in"],
    enquiry: {
      heading: "Need Clean,",
      accent: "Consistent Crumb?",
      text: "Share your requirements. Our team will review your enquiry and get back to you shortly.",
      applications: ["Turf infill", "Sports & gym flooring", "Rubberised asphalt", "Mats & sheets", "Reclaim rubber", "Automotive parts", "Other"],
      volumes: tonnes
    }
  },

  "black-masterbatch": {
    breadcrumb: "BLACK MASTERBATCH",
    title: "Black",
    accent: "Masterbatch",
    tagline: "It's the New Black.",
    image: "/images/products/black-masterbatch.jpg",
    heroImage: "/images/plant/finished-bags.webp",
    intro:
      "Black masterbatch is a highly concentrated granular additive used in the plastics industry to give thermoplastic products black colour, UV resistance and opacity. Ours is made with virgin polymer and offered with a carbon content of 30% to 45%, for injection moulding, blow moulding, roto moulding and extrusion.",
    metrics: [
      { value: "30–45%", label: "Carbon content" },
      { value: "Virgin", label: "LLDPE polymer" },
      { value: "< 0.3%", label: "Moisture content" },
      { value: "25 kg", label: "Laminated PP bags" }
    ],
    overview: {
      heading: "Solid Black.",
      accent: "Evenly Dispersed.",
      paragraphs: [
        "Getting an even black in plastic is harder than it looks. Loose carbon black is dusty and tends to clump. Masterbatch solves this by locking the carbon into polymer granules, so it melts and mixes smoothly into your material.",
        "We use virgin LLDPE as the carrier for clean processing and consistent quality. Choose your carbon content, from 30% to 45%, to suit your product and process."
      ],
      highlights: [
        "Made with virgin polymer.",
        "Consistent black colour.",
        "Uniform colour dispersion.",
        "Excellent opacity and UV resistance."
      ],
      caption: "Uniform granules that feed and mix cleanly."
    },
    comparison: {
      heading: "Why Not Just Use Carbon Black Powder?",
      text: "Both add black colour. The difference is how easily they handle, mix and perform on your production line.",
      usual: {
        tag: "LOOSE PIGMENT",
        title: "Carbon Black Powder",
        desc: "Raw pigment that has to be wetted and dispersed during processing.",
        points: [
          "Dusty to store, weigh and load",
          "Needs high-shear mixing to disperse",
          "Can clump, leaving streaks and specks",
          "Harder to dose accurately"
        ]
      },
      ours: {
        tag: "PRE-DISPERSED GRANULES",
        title: "Finster Black Masterbatch",
        desc: "Carbon black already dispersed in virgin LLDPE, in free-flowing granules.",
        points: [
          "Clean, low-dust handling",
          "Melts and mixes into your polymer",
          "Prevents patches and surface defects",
          "Simple, repeatable dosing"
        ]
      }
    },
    benefits: {
      heading: "Colour You Can",
      accent: "Count On.",
      items: [
        { title: "Black colour", desc: "Consistent black colour from batch to batch." },
        { title: "Uniform dispersion", desc: "Consistent colour and performance across the product, preventing patches and surface defects." },
        { title: "Excellent opacity", desc: "Full coverage, even in thin sections such as film." },
        { title: "UV resistance", desc: "Helps protect plastic products used outdoors." },
        { title: "Wide compatibility", desc: "Works with multiple ranges of polymers." },
        { title: "Virgin polymer", desc: "A clean carrier for smooth processing and consistent quality." }
      ]
    },
    applications: {
      heading: "One Masterbatch.",
      accent: "Four Processes.",
      text: "Scroll to see where our masterbatch is used in each process.",
      tabs: [
        {
          label: "Injection Moulding",
          tagline: "Strong Colour for Solid Articles",
          desc: "For moulded products that need an even black finish.",
          items: [
            { name: "Buckets" },
            { name: "Chairs" },
            { name: "Crates" },
            { name: "Pallets" },
            { name: "Other solid articles" }
          ]
        },
        {
          label: "Blow Moulding",
          tagline: "Opaque, Even Walls",
          desc: "For hollow products where opacity matters as much as colour.",
          items: [
            { name: "Barrels" },
            { name: "Carboys" },
            { name: "Jars" },
            { name: "Jerry cans" }
          ]
        },
        {
          label: "Roto Moulding",
          tagline: "Built for the Outdoors",
          desc: "For large hollow products that spend years in the sun.",
          items: [{ name: "Water tanks" }]
        },
        {
          label: "Extrusion",
          tagline: "From Thin Film to Thick Pipe",
          desc: "For continuous products that need steady colour along their length.",
          items: [
            { name: "Mulch film" },
            { name: "Garbage bags" },
            { name: "Pipes" },
            { name: "Pond liner geomembranes" }
          ]
        }
      ]
    },
    specs: {
      text: "Need a specific carbon loading? Tell us your process and end product and we'll match a grade.",
      rows: [
        { label: "Physical appearance", value: "Granules" },
        { label: "Polymer", value: "LLDPE (virgin)" },
        { label: "Carbon content", value: "30% to 45%" },
        { label: "Moisture content", value: "< 0.3%" },
        { label: "Packaging", value: "25 kg laminated PP bags with HM liner" }
      ],
      table: {
        title: "Standard grades",
        head: ["Grade", "Min. carbon", "MFI (g/10 min)", "Density (g/cc)", "Dispersion", "Blackness /10", "Best suited for"],
        rows: [
          ["Pearl Black FG-CS5300", "40%", "1–3", "1.20–1.25", "Excellent", "7", "Carry bags, mono-layer film, drip-irrigation pipes, tapes"],
          ["Premium Black K-CS6034", "45–47%", "1–3", "1.25–1.30", "Average", "7.5", "Garbage bags, pallets, HDPE pipes, water tanks, sprinklers"],
          ["Premium Black K-CS5400", "40%", "0–2", "1.20–1.25", "Good", "7", "Garbage bags, non-ISI pipes, drip irrigation, tarpaulins"],
          ["Prime Black KP-CS2520", "40%", "1–3", "1.00–1.25", "Good", "9", "Pipes, mono-layer film, caps and closures, crates, jerry cans"],
          ["Prime Black KP-C4210", "42%", "1–3", "1.50–2.00", "Good", "7.5", "ISI pipes, mono-layer film, lamination, water tanks"],
          ["Prime Black TP-CS2520", "40%", "1–3", "1.20–1.25", "Excellent", "9", "Pipes, mono-layer film, caps and closures, crates, sprinklers"]
        ],
        note: "Typical values. MFI measured at 190 °C / 5 kg (some grades at 10 kg). Data sheets available on request."
      }
    },
    certifications: ["RoHS", "Food grade"],
    supply: {
      text: "Packed to stay dry and ready to use, from a single trial bag to regular supply.",
      cards: [
        { title: "25 kg laminated PP bags", desc: "With an HM liner inside to keep moisture out." },
        { title: "Matched to your process", desc: "Tell us your polymer, process and end product, and we'll match a grade or adjust the carbon loading." },
        { title: "Made in India", desc: "Supplied from India, for domestic and export customers." }
      ]
    },
    faqs: [
      { q: "What is black masterbatch?", a: "A concentrate of carbon black in a polymer carrier, made as granules. You mix a small amount into your plastic to give it colour, opacity and UV resistance." },
      { q: "Which polymer do you use?", a: "Virgin LLDPE." },
      { q: "What carbon content is available?", a: "From 30% to 45%. The right level depends on your product, wall thickness and process." },
      { q: "Which plastics does it work with?", a: "It works with multiple ranges of polymers. Tell us your material and we'll confirm the best grade." },
      { q: "Which processes is it suitable for?", a: "Injection moulding, blow moulding, roto moulding and extrusion." },
      { q: "How much should I add?", a: "It depends on the grade, part thickness and the finish you want. Share your product details and we'll recommend a starting dose for a trial." },
      { q: "How is it packed?", a: "In 25 kg laminated PP bags with an HM liner." }
    ],
    emails: ["bp@blackmasterbatch.in", "ns@blackmasterbatch.in", "marketing@masterbatcheu.com"],
    enquiry: {
      heading: "Find Your",
      accent: "Perfect Black.",
      text: "Share your requirements. Our team will review your enquiry and get back to you shortly.",
      applications: ["Injection moulding", "Blow moulding", "Roto moulding", "Extrusion: film", "Extrusion: pipe", "Other"],
      volumes: tonnes
    }
  },

  "steel-shots": {
    breadcrumb: "STEEL SHOTS",
    title: "Steel",
    accent: "Shots",
    tagline: "For Shot Blasting.",
    image: "/images/products/steel-shots.webp",
    heroImage: "/images/products/steel-shots-closeup.webp",
    intro:
      "Steel shots are small cut pieces of steel used for shot blasting. They are thrown at a metal surface at high speed to clean it and prepare it for the next step.",
    metrics: [
      { value: "Cut", label: "Steel pieces" },
      { value: "Blasting", label: "Main use" },
      { value: "Reusable", label: "Blasting media" },
      { value: "ISO 9001", label: "Certified operations" }
    ],
    overview: {
      heading: "Small Pieces.",
      accent: "Clean Surfaces.",
      paragraphs: [
        "Shot blasting cleans metal by striking it with a stream of small, hard pieces. Rust, scale and old coatings are knocked off, leaving a surface that is ready for painting, coating or further work.",
        "Steel shots are made for this job. They are heavy for their size, so they strike hard, and they can be collected and used again."
      ],
      highlights: [
        "Small cut pieces of steel.",
        "Made for shot blasting.",
        "Can be collected and reused.",
        "Suits blasting cabinets and machines."
      ],
      caption: "Steel shots. Ask us for a sample of the current grade."
    },
    comparison: {
      heading: "Why Blast with Steel?",
      text: "Different blasting media suit different jobs. This is how steel compares with loose mineral grit.",
      usual: {
        tag: "MINERAL MEDIA",
        title: "Sand and Mineral Grit",
        desc: "Loose abrasive, often used once and thrown away.",
        points: [
          "Breaks up on impact",
          "Creates more dust",
          "Usually used only once or a few times",
          "More used material to clear away"
        ]
      },
      ours: {
        tag: "STEEL MEDIA",
        title: "Steel Shots",
        desc: "Cut steel pieces that hold together under repeated impact.",
        points: [
          "Strikes harder for its size",
          "Creates less dust",
          "Can be collected and used many times",
          "Less used material to clear away"
        ]
      }
    },
    benefits: {
      heading: "Made to",
      accent: "Hit Hard.",
      items: [
        { title: "Heavy for its size", desc: "Steel carries more force into the surface than lighter blasting media." },
        { title: "Reusable", desc: "Shots can be collected, cleaned and sent through the machine again." },
        { title: "Less dust", desc: "Steel doesn't shatter like mineral grit, so the work area stays cleaner." }
      ]
    },
    applications: {
      heading: "Made for",
      accent: "Shot Blasting.",
      text: "Typical jobs for steel shots. Your equipment supplier can confirm the size your machine needs.",
      tabs: [
        {
          label: "Surface Cleaning",
          tagline: "Back to Bare Metal",
          desc: "Removing what has built up on the surface of metal parts.",
          items: [{ name: "Rust removal" }, { name: "Mill scale removal" }, { name: "Old paint removal" }, { name: "Cleaning castings" }]
        },
        {
          label: "Surface Preparation",
          tagline: "Ready for the Next Step",
          desc: "Preparing metal so that coatings hold well.",
          items: [{ name: "Before painting" }, { name: "Before coating" }, { name: "Steel structures" }, { name: "Fabricated parts" }]
        }
      ]
    },
    specs: {
      text: "Size range, hardness, chemistry and packaging depend on the grade. Tell us about your blasting job and we'll confirm the details.",
      rows: [
        { label: "Product", value: "Steel Shots" },
        { label: "Physical appearance", value: "Small cut pieces of steel" },
        { label: "Main use", value: "Shot blasting" },
        { label: "Size range", value: "Shared on request" },
        { label: "Packaging", value: "Shared on request" }
      ]
    },
    certifications: [],
    supply: {
      text: "Tell us your quantity and delivery location, and we'll confirm grade, packing and lead time.",
      cards: [
        { title: "Matched to your machine", desc: "Share your equipment and the surface you're cleaning so we can discuss the right grade." },
        { title: "Trial quantity", desc: "Ask about a trial quantity to test in your own equipment before you order." },
        { title: "Near Mumbai Port", desc: "Our Khalapur plant is 40 km from Mumbai Port, for domestic and export supply." }
      ]
    },
    faqs: [
      { q: "What are steel shots?", a: "Small cut pieces of steel used for shot blasting." },
      { q: "What is shot blasting?", a: "A way of cleaning metal by striking it with small, hard pieces at high speed. It removes rust, scale and old coatings." },
      { q: "Can steel shots be reused?", a: "Yes. They can be collected and used again until they wear down." },
      { q: "Are steel shots used in concrete?", a: "No. For concrete and building materials, see our Recycled Pyrolysis Steel Wire." },
      { q: "Which sizes do you supply?", a: "Send us an enquiry with your application and our team will confirm the sizes and grades available." }
    ],
    emails: ["bp@finstercarbon.com", "sales@finstercarbon.com"],
    enquiry: {
      heading: "Planning a",
      accent: "Blasting Job?",
      text: "Share your requirements. Our team will review your enquiry and get back to you shortly.",
      applications: ["Surface cleaning", "Surface preparation", "Castings", "Other"],
      volumes: tonnes
    }
  },
  "pyrolysis-steel": {
    breadcrumb: "RECYCLED PYROLYSIS STEEL WIRE",
    title: "Recycled Pyrolysis",
    accent: "Steel Wire",
    tagline: "For Concrete Reinforcement.",
    image: "/images/products/pyrolysis-steel-wire.webp",
    heroImage: "/images/products/pyrolysis-steel-wire.webp",
    intro:
      "Small cut pieces of steel wire used as a heavy aggregate in concrete and building materials that need extra weight and strength. The wire is recovered from end-of-life tyres through pyrolysis.",
    metrics: [
      { value: "Wire", label: "Physical form" },
      { value: "Pyrolysis", label: "Source" },
      { value: "Concrete", label: "Main use" },
      { value: "ISO 9001", label: "Certified operations" }
    ],
    overview: {
      heading: "The Steel Inside Tyres,",
      accent: "Put to Work in Concrete.",
      paragraphs: [
        "Every tyre has steel inside it. During pyrolysis, heat breaks the rubber down into oil, gas and solid carbon. The steel stays solid, so it can be separated as wire and used again.",
        "Pyrolysis steel wire can be used in concrete as a heavy aggregate. Steel is around three times as dense as ordinary stone, so a mix made with it packs far more weight into the same space."
      ],
      highlights: [
        "Recovered from end-of-life tyres.",
        "Adds weight and strength.",
        "Around three times as dense as stone.",
        "Part of our tyre recovery value chain."
      ],
      caption: "Representative image. Ask us for photos and samples of current material."
    },
    comparison: {
      heading: "When Ordinary Stone Isn't Heavy Enough.",
      text: "Most concrete doesn't need steel wire. It earns its place when extra weight and strength are part of the design and space is limited.",
      usual: {
        tag: "STANDARD MIX",
        title: "Stone Aggregate",
        desc: "Gravel or crushed rock, used in most everyday concrete.",
        points: [
          "Right for general building work",
          "Lighter, so more volume for the same weight",
          "Larger counterweights and ballast blocks",
          "Taken from quarries"
        ]
      },
      ours: {
        tag: "HEAVYWEIGHT MIX",
        title: "Pyrolysis Steel Wire",
        desc: "Cut steel wire that replaces some of the aggregate in a heavyweight mix.",
        points: [
          "Around three times as dense as stone",
          "Smaller counterweights for the same mass",
          "Adds weight and strength",
          "Recovered from end-of-life tyres"
        ]
      }
    },
    benefits: {
      heading: "Weight and Strength",
      accent: "Where You Need Them.",
      items: [
        { title: "Extra weight", desc: "Puts more mass into the same volume than stone aggregate." },
        { title: "Extra strength", desc: "Used in concrete and building materials that need added strength." },
        { title: "Compact designs", desc: "Counterweights and ballast can be made smaller for the same weight." },
        { title: "Known source", desc: "It comes from one type of product: end-of-life tyres." },
        { title: "Kept out of landfill", desc: "The wire goes back into industry instead of being thrown away." },
        { title: "One supply partner", desc: "Available from the same plant as our recovered carbon, oil and crumb rubber." }
      ]
    },
    applications: {
      heading: "Made for Concrete",
      accent: "and Building Materials.",
      text: "Typical uses for pyrolysis steel wire. Your engineer should confirm the mix design for each project.",
      tabs: [
        {
          label: "Weight & Ballast",
          tagline: "More Mass in Less Space",
          desc: "Heavyweight concrete for parts whose job is simply to be heavy.",
          items: [{ name: "Counterweights" }, { name: "Ballast blocks" }, { name: "Machine foundations" }]
        },
        {
          label: "Building Materials",
          tagline: "For Precast and Block Makers",
          desc: "A heavy aggregate for manufacturers of concrete products.",
          items: [{ name: "Precast concrete" }, { name: "Heavy blocks" }, { name: "Heavy mortars & grouts" }]
        },
        {
          label: "Steelmaking",
          tagline: "Melted into New Steel",
          desc: "The wire can also be used as feedstock for furnaces and foundries.",
          items: [{ name: "Furnaces" }, { name: "Foundries" }, { name: "Metal recyclers" }]
        }
      ]
    },
    specs: {
      text: "Wire size, chemistry and packing can vary by batch. Tell us what your mix needs and we'll confirm the details.",
      rows: [
        { label: "Product", value: "Recycled Pyrolysis Steel Wire" },
        { label: "Physical appearance", value: "Small cut pieces of steel wire" },
        { label: "Source", value: "End-of-life tyres, after pyrolysis" },
        { label: "Main use", value: "Concrete and building materials" },
        { label: "Size and chemistry", value: "Shared on request" },
        { label: "Packaging", value: "Shared on request" }
      ]
    },
    certifications: [],
    supply: {
      text: "Tell us your quantity and delivery location, and we'll confirm condition, packing and lead time.",
      cards: [
        { title: "Made for your mix", desc: "Share your target weight or mix design so we can discuss the right material." },
        { title: "Trial quantity", desc: "Ask about a trial quantity to test in your own mix before you order." },
        { title: "Near Mumbai Port", desc: "Our Khalapur plant is 40 km from Mumbai Port, for domestic and export supply." }
      ]
    },
    circular: {
      heading: "Strength That",
      accent: "Stays in Use.",
      text: "The steel in a tyre is far from worn out when the tread is. Recovering it keeps a valuable metal in use and out of landfill, alongside the rubber, oil and carbon from the same tyre."
    },
    faqs: [
      { q: "What is pyrolysis steel wire?", a: "It is the steel wire from inside a tyre, recovered after the rubber has been broken down by heat in a pyrolysis reactor." },
      { q: "Why add steel wire to concrete?", a: "For weight and strength. Steel is around three times as dense as stone, so the mix gets heavier without making the part bigger." },
      { q: "How is it different from your steel shots?", a: "Pyrolysis steel wire is used in concrete and building materials. Steel shots are used for shot blasting." },
      { q: "Does it replace reinforcing bars?", a: "No. It is added to the mix as a heavy aggregate. Structural reinforcement should still be designed by your engineer." },
      { q: "Does pyrolysis melt the steel?", a: "No. Pyrolysis runs far below the melting point of steel, so the wire stays solid while the rubber breaks down." },
      { q: "Can I get a chemical analysis?", a: "Send us an enquiry with the elements and limits you need, and our team will confirm what we can provide." }
    ],
    emails: ["bp@finstercarbon.com", "sales@finstercarbon.com"],
    enquiry: {
      heading: "Planning a",
      accent: "Heavyweight Mix?",
      text: "Share your requirements. Our team will review your enquiry and get back to you shortly.",
      applications: ["Concrete reinforcement", "Counterweights & ballast", "Precast & blocks", "Steelmaking or foundry", "Other"],
      volumes: tonnes
    }
  }
});

export type ProductSlug = keyof typeof productDetails;
