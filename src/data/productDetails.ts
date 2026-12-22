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
  process: {
    heading: string;
    accent: string;
    text: string;
    steps: { title: string; subtitle: string; desc: string; highlight: string; image: string }[];
  };
  benefits: { heading: string; accent: string; items: { title: string; desc: string }[] };
  applications: {
    heading: string;
    accent: string;
    text: string;
    tabs: { label: string; tagline: string; desc: string; items: { name: string; detail: string }[] }[];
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
    image: "/images/products/tpo-density-test.webp",
    heroImage: "/images/products/pyrolysis-oil.jpg",
    intro:
      "Tyre Pyrolysis Oil (TPO) is a high-energy liquid fuel derived from the thermal decomposition of waste tyres. It serves as a sustainable, cost-effective alternative to conventional fossil fuels, helping industries reduce their environmental footprint while maintaining high calorific efficiency.",
    metrics: [
      { value: "Liquid", label: "Physical appearance" },
      { value: "Tanker", label: "Load supply" },
      { value: "In-house", label: "Laboratory testing" },
      { value: "ISO 9001", label: "Certified operations" }
    ],
    overview: {
      heading: "From Waste Tyres",
      accent: "to Industrial Fuel.",
      paragraphs: [
        "When shredded tyres are heated in a sealed reactor without oxygen, the rubber doesn't burn. It breaks down into vapour, gas and solid carbon. The vapour is cooled and condensed into a liquid: Tyre Pyrolysis Oil.",
        "That liquid is an energy-dense industrial fuel, and a feedstock for refining and petrochemical processes. It turns a difficult waste stream into something industry already knows how to use."
      ],
      highlights: [
        "High-energy industrial fuel.",
        "Cost-effective alternative to fossil fuels.",
        "Recovered from waste, not new crude.",
        "Usable as a fuel or a feedstock."
      ],
      caption: "Condensed, stored and tested before dispatch."
    },
    comparison: {
      heading: "Same Job. Different Starting Point.",
      text: "Conventional furnace oil starts as crude. TPO starts as a tyre that has reached the end of its life. Suitability always depends on your burner, process and emission requirements, so we recommend a trial first.",
      usual: {
        tag: "CRUDE OIL FEEDSTOCK",
        title: "Conventional Furnace Oil",
        desc: "A heavy residual fuel left after crude oil is refined.",
        points: [
          "Made from newly extracted crude oil",
          "Price moves with the crude oil market",
          "Adds new fossil carbon to the cycle",
          "Does nothing to reduce tyre waste"
        ]
      },
      ours: {
        tag: "END-OF-LIFE TYRE FEEDSTOCK",
        title: "Tyre Pyrolysis Oil (TPO)",
        desc: "A liquid fuel condensed from tyre vapour in a sealed, oxygen-free process.",
        points: [
          "Recovered from end-of-life tyres",
          "Cost-effective alternative to conventional fuels",
          "Puts an existing resource back to work",
          "Keeps tyres out of landfill"
        ]
      }
    },
    process: {
      heading: "How a Tyre",
      accent: "Becomes Fuel.",
      text: "Choose a stage to see what happens between the tyre yard and the tanker.",
      steps: [
        {
          title: "Tyre Collection",
          subtitle: "Feedstock",
          desc: "End-of-life tyres are collected, inspected and sorted before they enter the plant.",
          highlight: "End-of-life tyres only",
          image: "/images/infrastructure/infra-tyre-sorting.jpg"
        },
        {
          title: "Shredding",
          subtitle: "Preparation",
          desc: "Tyres are shredded into even pieces, and the embedded steel wire is separated so it can be recovered too.",
          highlight: "Steel separated for recovery",
          image: "/images/plant/rubber-chips.webp"
        },
        {
          title: "Pyrolysis",
          subtitle: "Thermal conversion",
          desc: "The rubber is heated in a sealed reactor without oxygen. It breaks down into hydrocarbon vapour, gas and solid carbon instead of burning.",
          highlight: "Sealed, oxygen-free reactor",
          image: "/images/plant/reactor-hall.webp"
        },
        {
          title: "Condensation",
          subtitle: "Oil recovery",
          desc: "The vapour is cooled and condensed into liquid oil. Gas that doesn't condense is used to fire the reactors.",
          highlight: "Process gas reused as plant fuel",
          image: "/images/engineering.jpg"
        },
        {
          title: "Storage & Dispatch",
          subtitle: "Testing and supply",
          desc: "The oil is stored in tanks, tested in our laboratory and loaded into road tankers for delivery.",
          highlight: "Supplied by the tanker load",
          image: "/images/plant/storage-tanks.webp"
        }
      ]
    },
    benefits: {
      heading: "More Energy.",
      accent: "Less Waste.",
      items: [
        { title: "High calorific value", desc: "Energy-dense fuel for industrial heat, recovered from recycled rubber waste." },
        { title: "Cost-effective", desc: "A cost-effective alternative to conventional fossil fuels such as furnace oil." },
        { title: "Two uses in one product", desc: "Burn it as an industrial fuel, or use it as feedstock for refining, petrochemicals and carbon black." },
        { title: "Batch tested", desc: "Every batch is tested in our own laboratory before it leaves the plant." },
        { title: "Lower footprint", desc: "Made from tyres that already exist, so it reduces the need for newly extracted oil." },
        { title: "Export ready", desc: "Our plant is 40 km from Mumbai Port, which keeps export loading simple." }
      ]
    },
    applications: {
      heading: "One Recovered Oil.",
      accent: "Fuel and Feedstock.",
      text: "TPO works in two ways: as a source of heat, and as a raw material for further processing.",
      tabs: [
        {
          label: "Industrial Fuel",
          tagline: "Heat for Demanding Processes",
          desc: "Used where industry needs steady, high heat and is looking for an alternative to conventional furnace oil.",
          items: [
            { name: "Industrial furnaces", detail: "Direct heat for furnace operations." },
            { name: "Foundries", detail: "Liquid fuel for melting and heating." },
            { name: "Marine fuel", detail: "Blending for marine fuel use." }
          ]
        },
        {
          label: "Process Feedstock",
          tagline: "A Raw Material for Industry",
          desc: "Used as an input that is refined, upgraded or converted into other products.",
          items: [
            { name: "Petrochemical complexes", detail: "A circular input for the petrochemical chain." },
            { name: "Refinery feedstock", detail: "For further refining and upgrading." },
            { name: "Carbon black feedstock", detail: "An oil feedstock for carbon black production." }
          ]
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
      text: "TPO is supplied in bulk. Tell us your location and monthly need, and we'll plan deliveries around it.",
      cards: [
        { title: "Tanker loads", desc: "Supplied by the tanker load, direct from storage at our plant." },
        { title: "Trial before you switch", desc: "Send us your burner or process details so you can test TPO on your own system first." },
        { title: "Near Mumbai Port", desc: "Our Khalapur plant is 40 km from Mumbai Port, for domestic and export supply." }
      ]
    },
    circular: {
      heading: "Energy That Was",
      accent: "Already There.",
      text: "Every tyre is made with oil-based rubber. Pyrolysis recovers that energy instead of burying it. The steel and carbon are recovered as well, and the gas produced along the way helps run the plant."
    },
    faqs: [
      { q: "What is Tyre Pyrolysis Oil?", a: "A liquid fuel made by heating waste tyres in a sealed reactor without oxygen, then condensing the vapour that comes off." },
      { q: "Is pyrolysis the same as burning tyres?", a: "No. Burning needs oxygen. Pyrolysis heats the rubber without it, so the material breaks down into oil, gas and carbon that can all be recovered." },
      { q: "Where is TPO used?", a: "In petrochemical complexes, industrial furnaces, foundries and marine fuel blending, and as feedstock for refineries and carbon black producers." },
      { q: "Can it replace furnace oil in my system?", a: "It is used as an alternative to furnace oil, but the right answer depends on your burner, process and local emission rules. Share your details and we'll help you plan a trial." },
      { q: "How is it supplied?", a: "By the tanker load from our plant at Khalapur, 40 km from Mumbai Port." },
      { q: "Can I see test reports?", a: "Yes. Send an enquiry from this page and our team will share the test reports and specification." }
    ],
    enquiry: {
      heading: "Looking for a",
      accent: "Better Industrial Fuel?",
      text: "Tell us how you plan to use TPO and how much you need. We'll reply with test reports, a specification and a quote.",
      applications: ["Petrochemical complex", "Industrial furnace", "Foundry", "Refinery feedstock", "Carbon black feedstock", "Marine fuel", "Other"],
      volumes: ["Trial quantity", "1 tanker load / Month", "2 - 5 tanker loads / Month", "More than 5 tanker loads / Month"]
    }
  },

  "crumb-rubber": {
    breadcrumb: "CRUMB RUBBER",
    title: "Crumb",
    accent: "Rubber",
    tagline: "Clean Granules. Consistent Quality.",
    image: "/images/products/crumb-rubber.jpg",
    heroImage: "/images/plant/plant-exterior.webp",
    intro:
      "Crumb rubber is made from 100% recycled scrap tyres. Our advanced mechanical grinding process guarantees a clean granulate free of steel and fibres, making it suitable for high-performance industrial and consumer applications.",
    metrics: [
      { value: "8", label: "Grades and sizes" },
      { value: "100%", label: "Recycled tyres" },
      { value: "99.9%", label: "Wire and fibre free" },
      { value: "ISO 9001", label: "Certified operations" }
    ],
    overview: {
      heading: "Made from Truck Tyres.",
      accent: "Built to Last.",
      paragraphs: [
        "Not all crumb rubber is the same. Ours is cut from truck tyres, not car tyres. They contain more natural rubber and less ash, so each granule lasts longer.",
        "Multi-stage magnetic and air-suction separation removes the steel and fibre. Precision sifting then sorts the granules into eight sizes, so you get the same texture from one order to the next."
      ],
      highlights: [
        "Cut from truck tyres.",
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
          "Mixed or car tyre feedstock",
          "Fibre and dust left in the material",
          "Quality varies between deliveries",
          "Higher consumption when granules break down"
        ]
      },
      ours: {
        tag: "TRUCK TYRE FEEDSTOCK",
        title: "Finster Crumb Rubber",
        desc: "Cut on Eldan machinery from Scandinavia, then separated and sifted to size.",
        points: [
          "Higher tensile material: less degradation, longer life",
          "No fibre, so granules have clean cuts",
          "Higher natural rubber content, low ash",
          "No dust for players to inhale"
        ]
      }
    },
    process: {
      heading: "From Truck Tyre",
      accent: "to Clean Granule.",
      text: "Choose a stage to see how a whole tyre becomes a precise, clean granulate.",
      steps: [
        {
          title: "Tyre Selection",
          subtitle: "Feedstock",
          desc: "Truck tyres are selected for their higher natural rubber content, then inspected and sorted.",
          highlight: "Truck tyres, not car tyres",
          image: "/images/infrastructure/infra-tyre-sorting.jpg"
        },
        {
          title: "Shredding",
          subtitle: "Size reduction",
          desc: "Whole tyres are shredded into chips that can be fed evenly into the granulating line.",
          highlight: "Even chips for steady grinding",
          image: "/images/plant/rubber-chips.webp"
        },
        {
          title: "Separation",
          subtitle: "Steel and fibre removal",
          desc: "Magnets lift out the steel wire, and air suction removes the textile fibre, over several stages.",
          highlight: "99.9% wire and fibre free",
          image: "/images/plant/processing-hall.webp"
        },
        {
          title: "Granulating & Sifting",
          subtitle: "Sizing",
          desc: "The rubber is cut to size and passed through precision sieves to give a uniform particle size.",
          highlight: "Eight grades and sizes",
          image: "/images/products/crumb-rubber-closeup.webp"
        },
        {
          title: "Testing & Dispatch",
          subtitle: "Quality control",
          desc: "Batches are checked in our laboratory, then packed for delivery.",
          highlight: "Tested in-house",
          image: "/images/plant/laboratory.webp"
        }
      ]
    },
    benefits: {
      heading: "Better Granules.",
      accent: "Better Results.",
      items: [
        { title: "Longer life", desc: "Truck tyre rubber has higher tensile strength, so granules degrade less in use." },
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
            { name: "Turf infill", detail: "Supports the grass fibres and cushions play." },
            { name: "Athletic & jogging tracks", detail: "A resilient base for running surfaces." },
            { name: "Playgrounds", detail: "Safety flooring for recreation areas." },
            { name: "Sports courts", detail: "Surfaces for tennis and basketball." },
            { name: "Gym flooring", detail: "Rubber tiles and interlocking tiles." },
            { name: "Sound absorption", detail: "Base layers that reduce impact noise." }
          ]
        },
        {
          label: "Roads & Construction",
          tagline: "Stronger, Quieter Infrastructure",
          desc: "Rubber granulate used in road surfaces and civil engineering.",
          items: [
            { name: "Rubberised asphalt", detail: "For highways and noise-reducing pavements." },
            { name: "Road building & repairs", detail: "For roads and driveways." },
            { name: "Vibration damping", detail: "Civil engineering layers that absorb vibration." },
            { name: "Lightweight fill", detail: "A lighter alternative to conventional fill." }
          ]
        },
        {
          label: "Rubber Products",
          tagline: "A Raw Material for New Goods",
          desc: "Moulded, extruded and reclaimed into everyday rubber products.",
          items: [
            { name: "Mats & sheets", detail: "Cow mats, restaurant mats and industrial sheets." },
            { name: "Automotive", detail: "Bumpers, splash guards and floor mats." },
            { name: "Reclaim rubber", detail: "For tyre and non-tyre applications." },
            { name: "Footwear & industrial goods", detail: "Soles and parts that need durability." }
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
        { title: "1-ton jumbo bags", desc: "Bulk bags for large surfaces and continuous production." },
        { title: "Near Mumbai Port", desc: "Our Khalapur plant is 40 km from Mumbai Port, for domestic and export supply." }
      ]
    },
    circular: {
      heading: "A Second Life",
      accent: "Underfoot.",
      text: "Tyres are designed to last, which makes them hard to dispose of. Crumb rubber puts that same durability to work in sports surfaces, roads and new rubber products, instead of sending it to landfill."
    },
    faqs: [
      { q: "What is crumb rubber made from?", a: "100% recycled scrap tyres. Ours is cut from truck tyres, which have a higher natural rubber content than car tyres." },
      { q: "Which sizes are available?", a: "Eight: 1–4 mm, 2–4 mm, 0.8–2.34 mm, 0.8–2 mm, and 20, 30, 40 and 80 mesh." },
      { q: "Does it contain steel or fibre?", a: "Multi-stage magnetic and air-suction separation makes the product 99.9% free of wire and fibre." },
      { q: "Which size should I use for turf infill?", a: "It depends on the turf system and pile height. Tell us about your project and we'll suggest a size." },
      { q: "Can it be used in roads?", a: "Yes. Crumb rubber is used in rubberised asphalt for highways and noise-reducing pavements, and in road repairs." },
      { q: "Can I get a sample?", a: "Yes. Send an enquiry from this page with the size you need." }
    ],
    enquiry: {
      heading: "Need Clean,",
      accent: "Consistent Crumb?",
      text: "Tell us the size, application and quantity. We'll reply with a data sheet, sample options and a quote.",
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
      "Black masterbatch is a highly concentrated granular additive used in the plastics industry to give thermoplastic products deep black colour, UV resistance and opacity. Ours is made with virgin polymer and offered with a carbon content of 30% to 45%, for injection moulding, blow moulding, roto moulding and extrusion.",
    metrics: [
      { value: "30–45%", label: "Carbon content" },
      { value: "Virgin", label: "LLDPE polymer" },
      { value: "< 0.3%", label: "Moisture content" },
      { value: "25 kg", label: "Laminated PP bags" }
    ],
    overview: {
      heading: "Deep Black.",
      accent: "Evenly Dispersed.",
      paragraphs: [
        "Getting an even black in plastic is harder than it looks. Loose carbon black is dusty and tends to clump. Masterbatch solves this by locking the carbon into polymer granules, so it melts and mixes smoothly into your material.",
        "We use virgin LLDPE as the carrier for clean processing and consistent quality. Choose your carbon content, from 30% to 45%, to suit your product and process."
      ],
      highlights: [
        "Made with virgin polymer.",
        "High jetness and gloss.",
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
    process: {
      heading: "How We Make",
      accent: "the New Black.",
      text: "Choose a stage to see how carbon black and virgin polymer become a uniform granule.",
      steps: [
        {
          title: "Raw Materials",
          subtitle: "Selection",
          desc: "Virgin LLDPE and carbon black are selected to suit the grade being made.",
          highlight: "Virgin polymer carrier",
          image: "/images/products/rcb-beads.webp"
        },
        {
          title: "Blending",
          subtitle: "Carbon loading",
          desc: "The polymer and carbon black are measured and blended to reach the chosen carbon content.",
          highlight: "30% to 45% carbon",
          image: "/images/plant/processing-hall.webp"
        },
        {
          title: "Compounding",
          subtitle: "Dispersion",
          desc: "The blend is melted and mixed so the carbon is spread evenly through the polymer.",
          highlight: "Uniform dispersion",
          image: "/images/engineering.jpg"
        },
        {
          title: "Granulating",
          subtitle: "Finishing",
          desc: "The compound is cooled and cut into even granules that feed smoothly into your machine.",
          highlight: "Free-flowing granules",
          image: "/images/products/black-masterbatch-closeup.webp"
        },
        {
          title: "Testing & Packing",
          subtitle: "Quality control",
          desc: "Batches are tested in our laboratory, then packed in lined bags that keep moisture out.",
          highlight: "Moisture below 0.3%",
          image: "/images/plant/laboratory.webp"
        }
      ]
    },
    benefits: {
      heading: "Colour You Can",
      accent: "Count On.",
      items: [
        { title: "High jetness", desc: "Deep black colour with high gloss." },
        { title: "Uniform dispersion", desc: "Consistent colour and performance across the product, preventing patches and surface defects." },
        { title: "Excellent opacity", desc: "Full coverage, even in thin sections such as film." },
        { title: "UV resistance", desc: "Helps protect plastic products used outdoors." },
        { title: "Wide compatibility", desc: "Works with a wide range of polymers, including PE, PC and ABS." },
        { title: "Virgin polymer", desc: "A clean carrier for smooth processing and consistent quality." }
      ]
    },
    applications: {
      heading: "One Masterbatch.",
      accent: "Four Processes.",
      text: "Choose your process to see where our masterbatch is used.",
      tabs: [
        {
          label: "Injection Moulding",
          tagline: "Strong Colour for Solid Articles",
          desc: "For moulded products that need an even, glossy black finish.",
          items: [
            { name: "Buckets", detail: "Even colour and a clean surface finish." },
            { name: "Chairs", detail: "Deep black that holds up outdoors." },
            { name: "Crates", detail: "Consistent colour across large runs." },
            { name: "Pallets", detail: "Full coverage on heavy-duty parts." },
            { name: "Other solid articles", detail: "Ask us about your product." }
          ]
        },
        {
          label: "Blow Moulding",
          tagline: "Opaque, Even Walls",
          desc: "For hollow products where opacity matters as much as colour.",
          items: [
            { name: "Barrels", detail: "Full opacity for storage and transport." },
            { name: "Carboys", detail: "Even colour through the wall." },
            { name: "Jars", detail: "Clean black finish." },
            { name: "Jerry cans", detail: "UV resistance for outdoor use." }
          ]
        },
        {
          label: "Roto Moulding",
          tagline: "Built for the Outdoors",
          desc: "For large hollow products that spend years in the sun.",
          items: [{ name: "Water tanks", detail: "Opacity and UV resistance for outdoor storage." }]
        },
        {
          label: "Extrusion",
          tagline: "From Thin Film to Thick Pipe",
          desc: "For continuous products that need steady colour along their length.",
          items: [
            { name: "Mulch film", detail: "Blocks light to suppress weeds." },
            { name: "Garbage bags", detail: "Opacity in thin film." },
            { name: "Pipes", detail: "UV resistance for exposed pipework." },
            { name: "Pond liner geomembranes", detail: "Durable black lining for water storage." }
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
        { title: "India and Europe", desc: "Supplied from India, with an office in Valencia, Spain." }
      ]
    },
    faqs: [
      { q: "What is black masterbatch?", a: "A concentrate of carbon black in a polymer carrier, made as granules. You mix a small amount into your plastic to give it colour, opacity and UV resistance." },
      { q: "Which polymer do you use?", a: "Virgin LLDPE." },
      { q: "What carbon content is available?", a: "From 30% to 45%. The right level depends on your product, wall thickness and process." },
      { q: "Which plastics does it work with?", a: "A wide range of polymers, including PE, PC and ABS. Tell us your material and we'll confirm the best grade." },
      { q: "Which processes is it suitable for?", a: "Injection moulding, blow moulding, roto moulding and extrusion." },
      { q: "How much should I add?", a: "It depends on the grade, part thickness and the finish you want. Share your product details and we'll recommend a starting dose for a trial." },
      { q: "How is it packed?", a: "In 25 kg laminated PP bags with an HM liner." }
    ],
    enquiry: {
      heading: "Find Your",
      accent: "Perfect Black.",
      text: "Tell us your polymer, process and end product. We'll reply with a matching grade, data sheet and quote.",
      applications: ["Injection moulding", "Blow moulding", "Roto moulding", "Extrusion: film", "Extrusion: pipe", "Other"],
      volumes: tonnes
    }
  },

  "steel-shots": {
    breadcrumb: "STEEL SHOTS",
    title: "Steel",
    accent: "Shots",
    tagline: "Small Pieces. Serious Weight.",
    image: "/images/products/steel-shots.webp",
    heroImage: "/images/products/recovered-steel.jpg",
    intro:
      "Steel shots are small, cut pieces of steel used in concrete and building materials. Mixed in as a heavy aggregate, they add weight and density where ordinary stone can't, from counterweights to shielding walls.",
    metrics: [
      { value: "Cut", label: "Steel pieces" },
      { value: "Dense", label: "Heavy aggregate" },
      { value: "Concrete", label: "Main use" },
      { value: "ISO 9001", label: "Certified operations" }
    ],
    overview: {
      heading: "The Steel Inside Tyres,",
      accent: "Put to Work in Concrete.",
      paragraphs: [
        "Every tyre has steel inside it. High-strength wire holds the bead to the wheel and reinforces the tread. When we process end-of-life tyres, that steel is separated and recovered as a material in its own right.",
        "As steel shot, it can be used in concrete as a heavy aggregate. Steel is around three times as dense as ordinary stone, so a mix made with it packs far more weight into the same space."
      ],
      highlights: [
        "Adds weight without adding volume.",
        "Weighed and mixed like other aggregates.",
        "Much denser than stone aggregate.",
        "Part of our tyre recovery value chain."
      ],
      caption: "Steel shots. Ask us for a sample of the current grade."
    },
    comparison: {
      heading: "When Ordinary Stone Isn't Heavy Enough.",
      text: "Most concrete doesn't need steel shot. It earns its place when weight or density is part of the design and space is limited.",
      usual: {
        tag: "STANDARD MIX",
        title: "Stone Aggregate",
        desc: "Gravel or crushed rock, used in most everyday concrete.",
        points: [
          "Right for general building work",
          "Lower density, so more volume for the same weight",
          "Larger counterweights and ballast blocks",
          "Thicker walls needed for shielding"
        ]
      },
      ours: {
        tag: "HIGH-DENSITY MIX",
        title: "Steel Shots",
        desc: "Cut steel pieces that replace some of the aggregate in a heavyweight mix.",
        points: [
          "Around three times as dense as stone",
          "Smaller counterweights for the same mass",
          "Adds density for shielding concrete",
          "Small pieces fill gaps between larger aggregate"
        ]
      }
    },
    process: {
      heading: "From Tyre Wire",
      accent: "to Steel Shot.",
      text: "Choose a stage to follow the steel from the tyre to the concrete mix.",
      steps: [
        {
          title: "Tyre Collection",
          subtitle: "Feedstock",
          desc: "End-of-life tyres arrive at our plant with their steel bead and belt wire still inside.",
          highlight: "Steel in every tyre",
          image: "/images/infrastructure/infra-tyre-sorting.jpg"
        },
        {
          title: "Shredding",
          subtitle: "Opening up the tyre",
          desc: "Tyres are shredded so the steel wire can be released from the rubber.",
          highlight: "Wire released from rubber",
          image: "/images/plant/rubber-chips.webp"
        },
        {
          title: "Steel Separation",
          subtitle: "Recovery",
          desc: "Magnets separate the steel from the rubber and fibre, so each material can be used on its own.",
          highlight: "Magnetic separation",
          image: "/images/products/tyre-steel-wire.webp"
        },
        {
          title: "Steel Shots",
          subtitle: "Finished material",
          desc: "Steel is supplied as small cut pieces that can be weighed and mixed like any other aggregate.",
          highlight: "Cut steel pieces",
          image: "/images/products/steel-shots-closeup.webp"
        },
        {
          title: "Dispatch",
          subtitle: "Supply",
          desc: "Material is packed and sent to concrete producers and building material manufacturers.",
          highlight: "Domestic and export supply",
          image: "/images/plant/finished-bags.webp"
        }
      ]
    },
    benefits: {
      heading: "Weight Where",
      accent: "You Need It.",
      items: [
        { title: "High density", desc: "Puts more mass into the same volume than stone aggregate." },
        { title: "Compact designs", desc: "Counterweights and ballast can be made smaller for the same weight." },
        { title: "Good packing", desc: "Small pieces help fill the spaces between larger aggregate." },
        { title: "Easy to batch", desc: "The pieces can be weighed and added like other aggregates." },
        { title: "Flexible mix design", desc: "Adjust the share of steel shot to reach the density you're aiming for." },
        { title: "Resource recovery", desc: "Part of a value chain that recovers the steel, rubber, oil and carbon in tyres." }
      ]
    },
    applications: {
      heading: "Made for Concrete",
      accent: "That Has to Be Heavy.",
      text: "Typical uses for steel shot in construction. Your engineer should confirm the mix design for each project.",
      tabs: [
        {
          label: "Weight & Ballast",
          tagline: "More Mass in Less Space",
          desc: "Heavyweight concrete for parts whose job is simply to be heavy.",
          items: [
            { name: "Counterweights", detail: "For lifts, cranes and heavy machinery." },
            { name: "Ballast blocks", detail: "Dense blocks that hold structures in place." },
            { name: "Machine foundations", detail: "Extra mass to steady vibrating equipment." }
          ]
        },
        {
          label: "Shielding",
          tagline: "Density That Protects",
          desc: "High-density concrete is widely used where walls need to block radiation.",
          items: [
            { name: "Hospital & X-ray rooms", detail: "Dense concrete for shielding walls." },
            { name: "Industrial radiography", detail: "Enclosures for testing facilities." },
            { name: "Specialist facilities", detail: "Mix designs set by the project's shielding engineer." }
          ]
        },
        {
          label: "Building Materials",
          tagline: "For Precast and Block Makers",
          desc: "A heavy aggregate for manufacturers of concrete products.",
          items: [
            { name: "Precast concrete", detail: "Heavy precast parts in compact sizes." },
            { name: "High-density blocks", detail: "Blocks made for added weight." },
            { name: "Heavy mortars & grouts", detail: "Dense fill for tight spaces." }
          ]
        }
      ]
    },
    specs: {
      text: "Size range, hardness, chemistry and packaging depend on the grade. Tell us what your mix needs and we'll confirm the details.",
      rows: [
        { label: "Product", value: "Steel Shots" },
        { label: "Physical appearance", value: "Cut steel pieces" },
        { label: "Main use", value: "Concrete and building materials" },
        { label: "Size range", value: "Shared on request" },
        { label: "Packaging", value: "Shared on request" }
      ]
    },
    certifications: [],
    supply: {
      text: "Tell us your quantity and delivery location, and we'll confirm grade, packing and lead time.",
      cards: [
        { title: "Made for your mix", desc: "Share your target density or mix design so we can discuss the right grade." },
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
      { q: "What are steel shots?", a: "Small, cut pieces of steel. In construction they are used as a heavy aggregate in concrete and other building materials." },
      { q: "Why add steel to concrete?", a: "For weight. Steel is around three times as dense as stone, so it raises the density of the mix without making the part bigger." },
      { q: "Are steel shots the same as steel fibres?", a: "No. Fibres are thin strands that help control cracking. Shots are short, solid pieces that add density. They do different jobs." },
      { q: "Do they replace reinforcing bars?", a: "No. Steel shot is an aggregate. Structural reinforcement should still be designed by your engineer." },
      { q: "Does the mix need special care?", a: "Yes. Heavy aggregate can settle if the mix is too wet or over-vibrated, so mix design, placing and compaction need proper control." },
      { q: "Which sizes do you supply?", a: "Send us an enquiry with your application and our team will confirm the sizes and grades available." }
    ],
    enquiry: {
      heading: "Planning a",
      accent: "Heavyweight Mix?",
      text: "Tell us about your concrete product, target density and quantity. We'll confirm the grade, size and price.",
      applications: ["Counterweights", "Ballast blocks", "Shielding concrete", "Precast concrete", "Machine foundations", "Other"],
      volumes: tonnes
    }
  },
  "pyrolysis-steel": {
    breadcrumb: "TYRE PYROLYSIS STEEL",
    title: "Tyre Pyrolysis",
    accent: "Steel",
    tagline: "Tyre Wire, Ready for a Second Melt.",
    image: "/images/products/tyre-steel-wire.webp",
    heroImage: "/images/plant/processing-hall.webp",
    intro:
      "Tyre pyrolysis steel is the steel wire left behind when end-of-life tyres go through pyrolysis. Once the rubber has broken down, the wire is separated and supplied as scrap feedstock for making new steel.",
    metrics: [
      { value: "Wire", label: "Physical form" },
      { value: "Steel", label: "From tyre bead and belts" },
      { value: "Scrap", label: "Feedstock for melting" },
      { value: "ISO 9001", label: "Certified operations" }
    ],
    overview: {
      heading: "The Steel Inside Tyres,",
      accent: "Ready to Melt Again.",
      paragraphs: [
        "Steel wire holds a tyre to the wheel and reinforces its tread. It is bonded tightly to the rubber, which makes it hard to recover cleanly by cutting alone.",
        "Pyrolysis solves that. Heating the tyre without oxygen breaks the rubber down into oil, gas and solid carbon. The steel doesn't melt at these temperatures, so it stays behind as wire that can be separated and recycled."
      ],
      highlights: [
        "Recovered from end-of-life tyres.",
        "Rubber broken down by heat, not just cut away.",
        "Can be melted and recycled again.",
        "Part of our tyre recovery value chain."
      ],
      caption: "Representative image. Ask us for photos and samples of current material."
    },
    comparison: {
      heading: "Two Ways to Get Steel from a Tyre.",
      text: "Tyre steel can be pulled out mechanically or recovered after pyrolysis. The main difference is how much rubber is still attached.",
      usual: {
        tag: "MECHANICAL RECOVERY",
        title: "Shredded Tyre Wire",
        desc: "Wire pulled from tyres by shredding, grinding and magnets.",
        points: [
          "Rubber and fibre can stay stuck to the wire",
          "Leftover rubber burns off in the furnace",
          "Often needs extra cleaning before melting",
          "Recovered while the rubber is ground into crumb"
        ]
      },
      ours: {
        tag: "AFTER PYROLYSIS",
        title: "Tyre Pyrolysis Steel",
        desc: "Wire left in the reactor once the rubber has broken down.",
        points: [
          "Rubber is broken down by heat",
          "Wire separates from the loose carbon",
          "May carry some carbon dust on the surface",
          "Recovered alongside oil, gas and carbon"
        ]
      }
    },
    process: {
      heading: "From Worn Tyre",
      accent: "to Steel Feedstock.",
      text: "Choose a stage to follow the steel from the tyre to the melt shop.",
      steps: [
        {
          title: "Tyre Collection",
          subtitle: "Feedstock",
          desc: "End-of-life tyres arrive at our plant with steel wire in their beads and belts.",
          highlight: "Steel in every tyre",
          image: "/images/infrastructure/infra-tyre-sorting.jpg"
        },
        {
          title: "Shredding",
          subtitle: "Preparation",
          desc: "Tyres are shredded into smaller pieces so they heat evenly in the reactor.",
          highlight: "Sized for the reactor",
          image: "/images/plant/rubber-chips.webp"
        },
        {
          title: "Pyrolysis",
          subtitle: "Heat without oxygen",
          desc: "The rubber breaks down into oil vapour, gas and solid carbon. The steel stays solid.",
          highlight: "Rubber removed by heat",
          image: "/images/plant/reactor-hall.webp"
        },
        {
          title: "Steel Separation",
          subtitle: "Recovery",
          desc: "Magnets lift the steel wire out of the solid carbon, so each material can be used on its own.",
          highlight: "Magnetic separation",
          image: "/images/products/pyrolysis-steel.jpg"
        },
        {
          title: "Dispatch",
          subtitle: "Supply",
          desc: "The recovered steel is sent to steelmakers, foundries and metal recyclers.",
          highlight: "Domestic and export supply",
          image: "/images/plant/plant-exterior.webp"
        }
      ]
    },
    benefits: {
      heading: "Scrap with",
      accent: "a Clear Origin.",
      items: [
        { title: "Known source", desc: "It comes from one type of product: end-of-life tyres." },
        { title: "Less attached rubber", desc: "Pyrolysis breaks down the rubber that clings to mechanically recovered wire." },
        { title: "Recyclable again", desc: "Steel can be melted and reused many times." },
        { title: "Less ore needed", desc: "Scrap steel takes the place of some newly mined iron ore." },
        { title: "Kept out of landfill", desc: "The wire goes back into industry, not into waste." },
        { title: "One supply partner", desc: "Available from the same plant as our recovered carbon, oil and crumb rubber." }
      ]
    },
    applications: {
      heading: "Back into",
      accent: "New Steel.",
      text: "Typical uses for steel recovered from tyres. Each buyer should confirm the grade against their own charge requirements.",
      tabs: [
        {
          label: "Steelmaking",
          tagline: "Scrap for the Furnace",
          desc: "Recovered wire can form part of the scrap mix used to make new steel.",
          items: [
            { name: "Electric arc furnaces", detail: "Part of the scrap charge." },
            { name: "Induction furnaces", detail: "Melting stock for smaller mills." },
            { name: "Billets & long products", detail: "New steel made from recycled scrap." }
          ]
        },
        {
          label: "Foundries",
          tagline: "Melting Stock for Castings",
          desc: "Foundries blend steel scrap into the melt to reach the composition they need.",
          items: [
            { name: "Iron castings", detail: "Steel scrap blended into the charge." },
            { name: "Steel castings", detail: "Feedstock subject to chemistry checks." },
            { name: "Machine parts", detail: "Cast components for industry." }
          ]
        },
        {
          label: "Metal Recycling",
          tagline: "For Scrap Processors and Traders",
          desc: "A regular stream of tyre steel for businesses that sort, press and supply scrap.",
          items: [
            { name: "Scrap processors", detail: "Material for pressing or further cleaning." },
            { name: "Scrap traders", detail: "Supply for domestic and export markets." },
            { name: "Steel shot makers", detail: "Raw material for remelting." }
          ]
        }
      ]
    },
    specs: {
      text: "Wire size, cleanliness, chemistry and packing can vary by batch. Tell us what your furnace or process needs and we'll confirm the details.",
      rows: [
        { label: "Product", value: "Tyre Pyrolysis Steel" },
        { label: "Physical appearance", value: "Recovered steel wire" },
        { label: "Source", value: "End-of-life tyres, after pyrolysis" },
        { label: "Main use", value: "Scrap feedstock for melting" },
        { label: "Chemistry & cleanliness", value: "Shared on request" },
        { label: "Packaging", value: "Shared on request" }
      ]
    },
    certifications: [],
    supply: {
      text: "Tell us your quantity and delivery location, and we'll confirm condition, packing and lead time.",
      cards: [
        { title: "Matched to your process", desc: "Share your limits for rubber, carbon and wire size so we can discuss the right material." },
        { title: "Trial quantity", desc: "Ask about a trial quantity to test in your own furnace before you order." },
        { title: "Near Mumbai Port", desc: "Our Khalapur plant is 40 km from Mumbai Port, for domestic and export supply." }
      ]
    },
    circular: {
      heading: "One Tyre,",
      accent: "Nothing Wasted.",
      text: "The rubber becomes oil, gas and carbon. The steel goes back to the furnace. Recovering both means more of every tyre stays in use."
    },
    faqs: [
      { q: "What is tyre pyrolysis steel?", a: "It is the steel wire from inside a tyre, recovered after the rubber has been broken down by heat in a pyrolysis reactor." },
      { q: "How is it different from your steel shots?", a: "Pyrolysis steel is wire, sold as scrap to be melted. Steel shots are small cut pieces, used as a heavy aggregate in concrete." },
      { q: "Does pyrolysis melt the steel?", a: "No. Pyrolysis runs far below the melting point of steel, so the wire stays solid while the rubber breaks down." },
      { q: "Is there rubber or carbon left on the wire?", a: "Most of the rubber is broken down, but some carbon dust can remain on the surface. Tell us your limits and we'll confirm the condition of the current batch." },
      { q: "Can I use it without melting it?", a: "It is supplied as scrap feedstock, not as finished wire. It shouldn't be used as reinforcement or structural steel." },
      { q: "Can I get a chemical analysis?", a: "Send us an enquiry with the elements and limits you need, and our team will confirm what we can provide." }
    ],
    enquiry: {
      heading: "Need Steel Scrap",
      accent: "from a Known Source?",
      text: "Tell us about your process, quality limits and quantity. We'll confirm the condition, packing and price.",
      applications: ["Steelmaking", "Foundry", "Scrap processing", "Trading", "Other"],
      volumes: tonnes
    }
  }
});

export type ProductSlug = keyof typeof productDetails;
