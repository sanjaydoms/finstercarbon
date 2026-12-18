// Blog articles. Outside facts are paraphrased from the pages listed in each article's `sources`.
// Facts about Finster's own products match the product pages; keep the two in step.

export type Block = string | { list: string[] } | { table: { head: string[]; rows: string[][] } };

export type Article = {
  slug: string;
  category: string;
  tag: string;
  title: string;
  snippet: string;
  date: string;
  image: string;
  takeaways: string[];
  sections: { heading: string; body: Block[] }[];
  figure: { src: string; caption: string };
  sources: { label: string; url: string }[];
  cta: { text: string; label: string; href: string };
};

const SOURCE = {
  feedstock: {
    label: "The Importance of Feedstock and Process Control on the Composition of Recovered Carbon Black (Polymers, 2025)",
    url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12610651/",
  },
  pyrolysis: { label: "Pyrolysis of Waste Tires: A Review (Polymers, 2023)", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10097134/" },
  d8178: { label: "ASTM D8178, Terminology Relating to Recovered Carbon Black", url: "https://store.astm.org/d8178-26.html" },
  d8632: { label: "ASTM D8632, Classification for Recovered Carbon Black Used in Rubber Products", url: "https://store.astm.org/d8632-25.html" },
  astmNews: { label: "ASTM: Recovered Carbon Black Committee Approves First Standard", url: "https://newsroom.astm.org/node/4269/printable/print" },
  elt: { label: "WBCSD Tire Industry Project, End-of-Life Tyre Fact Sheet", url: "https://docs.wbcsd.org/2018/02/ELT_Fact_Sheet.pdf" },
  cpcb: { label: "Central Pollution Control Board, Waste Tyre FAQ", url: "https://cpcb.nic.in/uploads/Projects/Waste-Tyre/FAQ_Waste_Tyre.pdf" },
  niti: {
    label: "NITI Aayog, Enhancing Circular Economy of Waste Tyres in India",
    url: "https://www.niti.gov.in/sites/default/files/2026-01/Enhancing-Circular-Economy-of-Waste-Tyres-in-India.pdf",
  },
  icba: { label: "International Carbon Black Association, Product Carbon Footprint", url: "https://www.carbon-black.org/new-page-4" },
  pipe: {
    label: "PE100+ Association, Is PE Pipe Affected by Exposure to UV Light?",
    url: "https://www.pe100plus.com/PE-Pipes/Technical-guidance/model/Materials/resistance/Is-PE-pipe-affected-by-exposure-to-UV-light-i256.html",
  },
  birla: { label: "Birla Carbon, Carbon Black Prolongs the Life of Plastic Pipe", url: "https://www.birlacarbon.com/carbon-black-prolongs-the-life-of-plastic-pipe/" },
  carbonBlack: { label: "Wikipedia, Carbon Black (ASTM grades and particle sizes)", url: "https://en.wikipedia.org/wiki/Carbon_black" },
};

/** The first article is the featured story. */
export const articles: Article[] = [
  {
    slug: "future-of-recovered-carbon-black",
    category: "Material Innovation",
    tag: "Featured Story",
    title: "The Future of Recovered Carbon Black in Industrial Manufacturing",
    snippet:
      "Shared standards, better process control and tyre recycling rules are turning recovered carbon black from a promising idea into a material buyers can specify.",
    date: "October 2026",
    image: "/images/products/carbon-black.jpg",
    takeaways: [
      "rCB now has its own ASTM committee, terminology and classification, so buyers and suppliers can use the same language.",
      "Consistency between batches matters more to most buyers than any single headline figure.",
      "The fastest route to adoption is blending: start small, test, then raise the share.",
    ],
    sections: [
      {
        heading: "A material that used to be hard to buy",
        body: [
          "Carbon black is in almost everything made of black rubber, and in a great deal of black plastic, ink and paint. Nearly all of it is made by partly burning heavy oil. Recovered carbon black, or rCB, comes from a different place: tyres that have already done their job.",
          "The idea isn't new. What held it back was trust. Early products varied from one batch to the next, and nobody agreed on what the words meant. One seller's \"recovered carbon black\" was finely milled and tested. Another's was little more than raw char from a reactor. A compounder who had a bad trial with the second kind had little reason to try the first.",
          "Three changes are now making rCB easier to specify, test and buy.",
        ],
      },
      {
        heading: "Change one: a shared language",
        body: [
          "In 2017 ASTM International, the standards body, formed a committee just for recovered carbon black, known as D36. Its first standard, D8178, sets out the terms used in the industry, including the difference between recovered carbon black and recovered char. It has been revised several times since, most recently in 2026.",
          "A second document, D8632, gives a classification for rCB used in rubber products. This matters more than it sounds. Virgin carbon black has been bought by grade number for decades: ask for N550 and every supplier knows what you mean. rCB can't simply borrow those numbers, because it behaves differently. Its own classification lets a buyer describe what they need without pretending it is something else.",
        ],
      },
      {
        heading: "Change two: control over the process",
        body: [
          "rCB quality is decided long before the final test. It depends on which tyres go in, how evenly they are heated, and how the solid is cleaned and milled afterwards.",
          "Research published in 2025 looked at this directly. It found that carbon residue left on the surface by incomplete or poorly controlled pyrolysis harms performance more than ash does. It also found that low-ash rCB made from truck tyres came close to an N550 reference in rubber tests.",
          "Both findings point the same way. Good rCB is a matter of sorting the feedstock and controlling the reactor, and both are within a producer's control.",
        ],
      },
      {
        heading: "Change three: rules that reward recovery",
        body: [
          "Governments are making producers responsible for tyres at the end of their life. In India, the waste tyre rules place that duty on tyre makers and importers, who meet it by buying certificates from registered recyclers. Recovered carbon black is one of the recognised recycled products, alongside reclaimed rubber and crumb rubber.",
          "Customers are pushing too. A tyre, belt or film maker that has promised to use more recycled content needs materials that fit into existing recipes. rCB is one of the few that can replace part of a major ingredient.",
        ],
      },
      {
        heading: "Where it fits today",
        body: [
          "rCB is a strong candidate where semi-reinforcing grades are used now, and where deep black colour is useful but the highest jetness isn't essential.",
          {
            table: {
              head: ["Industry", "Good starting points", "Take more care with"],
              rows: [
                ["Rubber", "Mats, fenders, profiles, gaskets, belts", "Tyre treads and other high-wear parts"],
                ["Plastics", "Utility black masterbatch, moulded goods", "Pressure pipe and very thin film"],
                ["Coatings", "Primers, mastics, industrial paints", "High-gloss, high-jetness finishes"],
              ],
            },
          },
          "The right-hand column isn't a list of things rCB can't do. These are uses with tighter limits, where trials take longer and a blend with virgin carbon black is usually the sensible route.",
        ],
      },
      {
        heading: "What comes next",
        body: [
          "Expect buyers to ask harder questions: not only \"what is the ash content?\" but \"how much did it vary over the last twenty batches?\" Expect carbon footprint to be compared on agreed terms as well. In 2025 the International Carbon Black Association published an industry-average footprint for furnace carbon black, which gives recovered material a clearer benchmark.",
          "For manufacturers, the practical step is to begin now with one product. Choose a part with some room in its specification, replace a modest share of the carbon black, and test it properly. The companies that know how rCB behaves in their own recipes will be ready when customers ask for it.",
        ],
      },
    ],
    figure: { src: "/images/plant/reactor-hall.webp", caption: "Reactor hall at our plant. Steady conditions here decide the quality of the carbon that comes out." },
    sources: [SOURCE.d8178, SOURCE.d8632, SOURCE.astmNews, SOURCE.feedstock, SOURCE.cpcb, SOURCE.icba],
    cta: { text: "See our rCB specification, applications and process.", label: "Explore rCB", href: "#/products/rcb" },
  },
  {
    slug: "understanding-recovered-carbon-black",
    category: "Material Innovation",
    tag: "rCB Formulation",
    title: "Understanding Recovered Carbon Black and Its Industrial Applications",
    snippet: "What recovered carbon black is, how it differs from virgin grades, which numbers on a data sheet matter, and how to run a first trial.",
    date: "October 2026",
    image: "/images/products/crumb-rubber.jpg",
    takeaways: [
      "rCB is a blend of the carbon blacks used in the original tyres, plus minerals that stay behind as ash.",
      "It is not a like-for-like swap for a single virgin grade. Treat it as a material of its own.",
      "Start with a partial replacement and check cure, hardness and tensile before going further.",
    ],
    sections: [
      {
        heading: "What it is",
        body: [
          "A tyre is full of carbon black. It is what makes the rubber strong, hard-wearing and black. When a tyre is heated without oxygen, a process called pyrolysis, the rubber turns into vapour and the carbon black is left behind as a solid.",
          "That solid is called char. It isn't yet a finished product: it contains lumps, traces of steel and residue from the rubber. Once it has been cleaned, milled to a fine powder and usually formed into pellets, it becomes recovered carbon black. The difference between the two words is worth remembering when you compare prices.",
        ],
      },
      {
        heading: "How it differs from virgin carbon black",
        body: [
          "Virgin carbon black is made to a target. A furnace is tuned to give one particle size, and the product gets a grade number. rCB starts with whatever was in the tyre, and a tyre uses several grades in different parts. So rCB is always a mixture.",
          {
            table: {
              head: ["", "Virgin carbon black", "Recovered carbon black"],
              rows: [
                ["Starting material", "Heavy oil", "End-of-life tyres"],
                ["Particle type", "One grade at a time", "A blend of the grades in the tyre"],
                ["Ash", "Very low", "Higher, from silica, zinc oxide and other tyre ingredients"],
                ["Surface", "Clean and active", "Can carry some residue, depending on the process"],
                ["Bought by", "Grade number, such as N550", "Its own specification and test results"],
              ],
            },
          },
          "Ash is the difference people notice first. Much of it is silica, which modern tyres use in place of some carbon black. Silica needs a coupling agent to reinforce rubber well, so without one it adds weight but less strength.",
        ],
      },
      {
        heading: "Reading the data sheet",
        body: [
          "You don't need every number on the page. These five tell you most of what you need to know.",
          {
            list: [
              "Ash content: how much of the material is mineral, not carbon. Tyre makers often ask for 20% or less.",
              "Surface area (NSA and STSA): a guide to how fine the carbon is. Higher usually means more reinforcement, and harder mixing.",
              "Oil absorption (OAN): a guide to structure, which affects stiffness and how the compound flows.",
              "Volatiles or moisture: too much can cause bubbles and smell, and may point to incomplete pyrolysis.",
              "Sieve residue: coarse particles that can become weak points or surface marks.",
            ],
          },
          "Ask for the range over many batches as well as the typical value. A steady 14% ash is easier to work with than a figure that moves between 10% and 18%.",
        ],
      },
      {
        heading: "Where it is used",
        body: [
          "In rubber, rCB works as a semi-reinforcing filler. Common uses are conveyor belts, fenders, gaskets, seals, tubes, extruded profiles and moulded goods, along with some parts of a tyre.",
          "In plastics, it is used as a black pigment in masterbatch, moulded products and pipes that don't carry pressure. In coatings, it gives colour and UV absorption in paints, inks and protective finishes.",
        ],
      },
      {
        heading: "Running a first trial",
        body: [
          {
            list: [
              "Pick a product with some margin in its specification, not your most demanding one.",
              "Make a control batch with your current recipe, then batches with part of the carbon black replaced. Steps such as 10%, 20% and 30% show the trend clearly.",
              "Keep everything else the same. Change one thing at a time.",
              "Compare cure time, hardness, tensile strength, elongation and abrasion. Cure can shift, because rCB brings some zinc and sulphur with it.",
              "Check dispersion. Poor mixing can look like a poor material.",
              "Repeat with a second batch of rCB before you decide.",
            ],
          },
          "If strength drops a little, there is usually room to adjust: a higher loading, a small cure change, or a blend with a finer virgin grade. If it drops a lot, look at dispersion first.",
        ],
      },
      {
        heading: "Can it replace virgin carbon black completely?",
        body: [
          "In some products, yes. Mats, fenders and many moulded goods can use a high share. In parts that flex, wear or carry load, a blend is more realistic.",
          "Published results support a careful view. Low-ash rCB from truck tyres has come close to N550 in tests, while other studies report lower reinforcement where ash and volatiles are high. The source and the process matter, which is why your own trial is worth more than any general claim, including ours.",
        ],
      },
    ],
    figure: { src: "/images/plant/quality-lab.webp", caption: "Testing in our laboratory. Ask any supplier for the spread of results as well as the average." },
    sources: [SOURCE.feedstock, SOURCE.d8178, SOURCE.carbonBlack],
    cta: { text: "Planning a trial? See our rCB grades and typical values.", label: "Explore rCB", href: "#/products/rcb" },
  },
  {
    slug: "why-tyre-recovery-matters",
    category: "Circular Economy",
    tag: "Resource Recovery",
    title: "Why Tyre Recovery Matters for the Future of Manufacturing",
    snippet: "Around 25 million tonnes of tyres reach the end of their life each year. Here is what is inside them, and why industry wants it back.",
    date: "September 2026",
    image: "/images/plant/plant-exterior.webp",
    takeaways: [
      "About 25 million tonnes of end-of-life tyres are generated worldwide each year, and roughly 17 million tonnes are recovered.",
      "A tyre contains rubber, carbon black, steel and oil-based ingredients, and each has a second use.",
      "Recovery works best when every output has a buyer, so that nothing depends on a single product.",
    ],
    sections: [
      {
        heading: "The size of the problem",
        body: [
          "Tyres are made to survive heat, rain, salt and heavy loads for years. The same toughness makes them hard to get rid of. They don't rot, they take up a lot of space, and if a stockpile catches fire it is very difficult to put out. Piles also collect rainwater, where mosquitoes breed.",
          "The World Business Council for Sustainable Development estimates that about 25 million tonnes of tyres reach the end of their life each year, and that around 17 million tonnes are recovered. Estimates vary with the year and the countries counted, but the gap is always millions of tonnes wide. The same organisation has put the number of old tyres already lying in landfills and stockpiles at about four billion.",
        ],
      },
      {
        heading: "What is inside a tyre",
        body: [
          "A tyre looks like a single block of rubber. It is closer to a carefully built composite, and that is what makes it worth recovering.",
          {
            table: {
              head: ["Inside the tyre", "What it can become", "Where it is used"],
              rows: [
                ["Rubber", "Crumb rubber", "Sports surfaces, roads, mats, moulded goods"],
                ["Rubber and oils", "Tyre pyrolysis oil", "Industrial fuel and process feedstock"],
                ["Carbon black", "Recovered carbon black", "Rubber, plastics, coatings"],
                ["Steel wire", "Recovered steel", "Steelmaking and building materials"],
              ],
            },
          },
        ],
      },
      {
        heading: "Two routes, different jobs",
        body: [
          "Mechanical recycling keeps the rubber as rubber. Tyres are shredded, the steel and fibre are removed, and the rest is ground to size. It is a good choice when clean rubber is what the customer needs.",
          "Pyrolysis takes the tyre apart chemically. Heated without oxygen, the rubber breaks down into oil and gas, and leaves the carbon behind. It suits tyres and fractions that can't easily be reused as rubber, and it is the main practical way to get the carbon black back.",
          "Neither route is better in every case. Retreading a sound casing is better than either, because it keeps the whole tyre in use. A sensible system uses all three.",
        ],
      },
      {
        heading: "Why manufacturers should care",
        body: [
          "The environmental reason is clear enough. There are business reasons too.",
          {
            list: [
              "Supply: recovered materials come from a local waste stream, so they add a second source beside oil-based ones.",
              "Cost: recovered fuels and fillers are often chosen because they are cost-effective.",
              "Customer requirements: recycled content now appears in tenders and supplier questionnaires.",
              "Regulation: producer responsibility rules are spreading, and they reward companies that can show where material went.",
            ],
          },
        ],
      },
      {
        heading: "The picture in India",
        body: [
          "India's waste tyre rules, introduced in 2022, make tyre producers and importers responsible for end-of-life tyres. They meet the duty by buying certificates from registered recyclers. The recognised products include reclaimed rubber, crumb rubber, crumb rubber modified bitumen, recovered carbon black, and pyrolysis oil and char.",
          "The rules also separate uses by value. Recovered carbon black counts as a raw material that can go back into new tyres, whereas ordinary pyrolysis oil and char are treated as fuel. The direction is clear: the closer a material gets to its original use, the more it is worth recovering well.",
        ],
      },
      {
        heading: "What good recovery looks like",
        body: [
          "If you are choosing a recycling partner or a supplier of recovered material, ask four things. Where do the tyres come from? What happens to every output, including the gas? Is the plant registered and tested? And can they show you results from several batches?",
          "At Finster Carbon we started in tyre recycling in 2009, and the principle hasn't changed: recover as much as possible, and make each material good enough that someone wants to buy it. A tyre is only truly recycled when its materials are back in use.",
        ],
      },
    ],
    figure: { src: "/images/infrastructure/infra-tyre-sorting.jpg", caption: "Sorting comes first. Knowing what goes in makes every later step easier to control." },
    sources: [SOURCE.elt, SOURCE.cpcb, SOURCE.niti],
    cta: { text: "See how we recover value from every part of a tyre.", label: "Our Approach", href: "#/sustainability" },
  },
  {
    slug: "process-control-recovered-materials",
    category: "Technology",
    tag: "Process Engineering",
    title: "The Role of Process Control in Consistent Recovered Materials",
    snippet: "Recycled materials have a reputation for varying. Most of that variation can be traced to a few points in the process, and controlled there.",
    date: "August 2026",
    image: "/images/engineering.jpg",
    takeaways: [
      "Variation starts with the feedstock, so sorting is the first quality check.",
      "Temperature has the largest effect on what a pyrolysis reactor produces.",
      "Testing finds problems. Control prevents them. You need both.",
    ],
    sections: [
      {
        heading: "The reputation problem",
        body: [
          "Ask a production manager why they don't use recycled material and you will often hear the same answer: \"It was fine the first time.\" The sample worked, the second delivery didn't, and the line had to be adjusted.",
          "The concern is fair. A factory can work with a material that is slightly weaker, as long as it is always slightly weaker by the same amount. It can't work with one that surprises it. So the real task in recovery is to take a mixed waste stream and deliver something predictable.",
        ],
      },
      {
        heading: "Control point one: what goes in",
        body: [
          "Car tyres and truck tyres are different. Truck tyres generally contain more natural rubber, and car tyres more silica, which ends up as ash. Feed a different mix each day and the output will change each day, however good the reactor is.",
          "A 2025 study on recovered carbon black compared feedstocks and confirmed the effect: material from truck tyres had lower ash and better performance in rubber. Sorting, inspecting and recording each lot is simple work, and it removes a large part of the variation before any heat is used.",
        ],
      },
      {
        heading: "Control point two: preparation",
        body: [
          "Large and small pieces heat at different speeds. If both enter the reactor together, the small ones are finished while the centre of the large ones is still rubber. Even shredding gives even heating.",
          "Removing steel matters too. Loose wire damages equipment, and fragments in the finished carbon or crumb are a defect for the customer. Magnets at more than one stage catch what the first pass misses.",
        ],
      },
      {
        heading: "Control point three: the reactor",
        body: [
          "Three settings do most of the work here: temperature, how fast the material heats, and how long it stays.",
          {
            table: {
              head: ["Setting", "If too low or short", "If too high or long"],
              rows: [
                ["Temperature", "Rubber isn't fully converted, leaving residue in the carbon", "More of the oil breaks down into gas"],
                ["Heating rate", "Slow throughput, longer time in the reactor", "Uneven conversion in larger pieces"],
                ["Residence time", "Volatiles remain in the solid", "Energy is used for little benefit"],
              ],
            },
          },
          "Reviews of tyre pyrolysis rank temperature as the strongest influence. One suggests about 400 to 550 °C, with less than an hour of residence time, for good oil quality. The exact figures depend on the reactor, so they can't be copied from one plant to another. What carries over is the principle: find the right window, then stay inside it.",
          "Oxygen matters as well. Pyrolysis depends on a sealed system. Keeping air out protects the product, and it is also a basic safety requirement.",
        ],
      },
      {
        heading: "Control point four: finishing",
        body: [
          "What leaves the reactor isn't a finished product. Carbon has to be separated from any remaining metal, milled to a controlled fineness and, for most customers, pelletised so it flows and doesn't create dust. Oil has to be condensed, settled and stored cleanly. Crumb rubber has to be sieved to size.",
          "Each step has its own measurement: sieve residue for milling, pellet strength for pelletising, and passing percentage for sieving. Small drifts here are easy to correct if someone is watching the trend.",
        ],
      },
      {
        heading: "Testing and traceability",
        body: [
          "Laboratory tests confirm that a batch is right. They can't make it right. Their greater value is in showing a pattern over time, such as ash slowly rising over ten batches while each one still passes. That is the moment to act.",
          "This only works if each batch can be traced back to its feedstock and reactor conditions. A quality system such as ISO 9001:2015, which our operations are certified to, gives that record-keeping a structure.",
        ],
      },
      {
        heading: "Questions to ask a supplier",
        body: [
          {
            list: [
              "What type of tyres do you use, and how do you sort them?",
              "Can I see results for the last several batches, not only the best one?",
              "Which properties do you test on every batch, and which less often?",
              "What happens to a batch that falls outside the specification?",
              "If I report a problem, can you trace it back to the production run?",
            ],
          },
          "A supplier with good control will have ready answers, and will probably enjoy being asked.",
        ],
      },
    ],
    figure: { src: "/images/plant/processing-hall.webp", caption: "Processing hall. Even preparation makes for even results further down the line." },
    sources: [SOURCE.feedstock, SOURCE.pyrolysis],
    cta: { text: "Have a specification to meet? Talk it through with our team.", label: "Contact Us", href: "#/contact" },
  },
  {
    slug: "recovered-materials-plastics-masterbatch",
    category: "Industry Insights",
    tag: "Polymer Compounding",
    title: "Exploring the Applications of Recovered Materials in Plastics & Masterbatch",
    snippet: "Where recovered carbon black works well in plastics, where virgin grades are still the safer choice, and how to work out your masterbatch dose.",
    date: "July 2026",
    image: "/images/products/black-masterbatch.jpg",
    takeaways: [
      "Black masterbatch does three jobs: colour, opacity and UV protection. Each makes different demands on the carbon black.",
      "Outdoor polyethylene pipe typically needs 2% to 2.5% well-dispersed, fine carbon black.",
      "Recovered carbon black suits many utility black products, but not every critical one.",
    ],
    sections: [
      {
        heading: "Why plastics need masterbatch",
        body: [
          "Carbon black powder is light, dusty and difficult to mix. Add it straight to a moulding machine and you are likely to see streaks, specks and a black film on everything nearby.",
          "Masterbatch solves this by doing the hard mixing in advance. Carbon black is dispersed at a high concentration in a carrier polymer and cut into granules. The processor then adds a small amount to natural polymer, and it melts in evenly.",
        ],
      },
      {
        heading: "Three jobs, three sets of demands",
        body: [
          {
            list: [
              "Colour: fine particles give a deeper, bluer black. For a bucket or a pallet, a standard black is plenty.",
              "Opacity: matters most in thin sections. Mulch film has to block light to stop weeds, and a garbage bag shouldn't be see-through.",
              "UV protection: carbon black absorbs ultraviolet light that would otherwise make the plastic brittle. It only works if it is fine enough, present in the right amount and evenly spread.",
            ],
          },
          "The third job is the strictest. Industry guidance for black polyethylene pipe calls for 2% to 2.5% carbon black with a very fine particle size, around 20 to 25 nanometres. Dispersion matters just as much: clumps leave unprotected areas and can become weak points.",
        ],
      },
      {
        heading: "Working out the dose",
        body: [
          "The sum is simple. Divide the carbon black you want in the final part by the carbon content of the masterbatch.",
          {
            table: {
              head: ["Carbon in masterbatch", "Dose for 2% in the part", "Dose for 2.5% in the part"],
              rows: [
                ["30%", "6.7%", "8.3%"],
                ["40%", "5.0%", "6.3%"],
                ["45%", "4.4%", "5.6%"],
              ],
            },
          },
          "Indoor products made only for colour often need far less. A higher carbon content means less masterbatch to add, but it can be harder to disperse on a machine with limited mixing. If you see streaks, a lower concentration at a higher dose sometimes fixes the problem.",
        ],
      },
      {
        heading: "Where recovered carbon black fits",
        body: [
          "Recovered carbon black is a blend of the grades used in tyres, which are mostly coarser than the fine grades made for plastics. It also carries more ash. In practice, that points to a clear split.",
          {
            table: {
              head: ["Usually a good fit", "Test carefully", "Use a proven virgin grade"],
              rows: [
                ["Pallets and crates", "Garbage bags and general film", "Pressure pipe"],
                ["Buckets and furniture", "Mulch film", "Food-contact products, unless approved"],
                ["Non-pressure conduit and profiles", "Geomembranes", "High-gloss, deep-jet surfaces"],
              ],
            },
          },
          "The middle column is where trials pay off. Coarse particles and ash can block filters or cause pinholes in thin film, so check filter pressure and film quality over a full production run, not just a short test.",
        ],
      },
      {
        heading: "Matching the carrier",
        body: [
          "The carrier polymer should melt easily and mix with yours. LLDPE is widely used because it works well with polyethylene. For PC, ABS and other engineering plastics, check compatibility at your dose and look at strength as well as colour.",
          "Moisture deserves attention too. Damp masterbatch causes bubbles and silver streaks, which is why sealed, lined bags and dry storage are worth the trouble.",
        ],
      },
      {
        heading: "How we approach it",
        body: [
          "Our black masterbatch uses virgin LLDPE as the carrier, with a carbon content from 30% to 45% and moisture below 0.3%. It is made for injection, blow and roto moulding and for extrusion. Recovered carbon black is a separate product, for customers who want recycled content in their own compounds.",
          "We keep the two apart so you can choose. If recycled content is your aim, start with rCB in a product that has some margin. If UV life or food contact is the priority, begin with a masterbatch made for that purpose, and tell your supplier exactly where the part will be used.",
        ],
      },
    ],
    figure: { src: "/images/timeline/future-circular-polymers.jpg", caption: "Good dispersion starts with even granules and steady feeding." },
    sources: [SOURCE.pipe, SOURCE.birla, SOURCE.carbonBlack, SOURCE.feedstock],
    cta: { text: "See our masterbatch grades, carbon content and packaging.", label: "Explore Masterbatch", href: "#/products/black-masterbatch" },
  },
];

export const findArticle = (slug: string) => articles.find((a) => a.slug === slug);

/** Minutes to read, at about 200 words a minute. */
export const readMinutes = (a: Article) => {
  const words = JSON.stringify([a.takeaways, a.sections]).split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};
