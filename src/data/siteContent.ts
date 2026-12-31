export const images = {
  hero: "/images/engineering.jpg",
  about: "/images/plant/reactor-hall.webp",
  sustainability: "/images/plant/solar-roof.webp",
  cta: "/images/plant/plant-exterior.webp"
};

export const navLinks = [
  { label: "Home", href: "#/" },
  { label: "About us", href: "#/about" },
  { label: "Products", href: "#/products" },
  { label: "Sustainability", href: "#/sustainability" },
  { label: "Events", href: "#/events" },
  { label: "CSR", href: "#/csr" },
  { label: "Blog", href: "#/blog" }
];

export interface Product {
  number: string;
  title: string;
  tag: string;
  applications: string;
  description: string;
  specs: string[];
  image: string;
  ctaLabel: string;
  href?: string;
}

export const products: Product[] = [
  {
    number: "01",
    title: "Recovered Carbon Black (rCB)",
    tag: "Circular Carbon",
    applications: "RUBBER / PLASTICS / COATINGS",
    description: "A sustainable output from the pyrolysis of end-of-life tyres: a greener alternative to petroleum-based carbon black for reinforcing rubber, plastics and coatings.",
    specs: ["Rubber", "Plastics", "Coatings"],
    image: "/images/products/rcb-beads.webp",
    ctaLabel: "Explore rCB →",
    href: "#/products/rcb"
  },
  {
    number: "02",
    title: "Tyre Pyrolysis Oil (TPO)",
    tag: "Liquid Hydrocarbon",
    applications: "PETROCHEMICAL COMPLEXES / FURNACES / FOUNDRIES",
    description: "A high-energy pyrolysis oil from the decomposition of end-of-life tyres.",
    specs: ["Industrial Oil", "Feedstock"],
    image: "/images/products/tpo-card.webp",
    ctaLabel: "Explore TPO",
    href: "#/products/tpo"
  },
  {
    number: "03",
    title: "Crumb Rubber",
    tag: "Circular Elastomer",
    applications: "ASPHALT / SPORTS SURFACES / MOULDED GOODS",
    description: "Made from 100% end-of-life tyres by mechanical grinding: a clean granulate free of steel and fibres.",
    specs: ["Asphalt", "Sports Surfaces", "Moulded Goods"],
    image: "/images/products/crumb-rubber.jpg",
    ctaLabel: "Explore Crumb Rubber",
    href: "#/products/crumb-rubber"
  },
  {
    number: "04",
    title: "Black Masterbatch",
    tag: "Color Concentrate",
    applications: "INJECTION / BLOW / ROTO MOULDING / EXTRUSION",
    description: "Made with virgin polymer and 30% to 45% carbon content, giving plastics black colour, UV resistance and opacity.",
    specs: ["Plastics", "Polymers"],
    image: "/images/products/black-masterbatch.jpg",
    ctaLabel: "Explore Masterbatch",
    href: "#/products/black-masterbatch"
  },
  {
    number: "05",
    title: "Recycled Pyrolysis Steel Wire",
    tag: "Recovered Steel",
    applications: "FOR CONCRETE REINFORCEMENT",
    description: "Small cut pieces of steel wire used as a heavy aggregate in concrete and building materials that need extra weight and strength.",
    specs: ["Concrete", "Building Materials"],
    image: "/images/products/pyrolysis-steel-wire.webp",
    ctaLabel: "Explore Steel Wire",
    href: "#/products/pyrolysis-steel"
  },
  {
    number: "06",
    title: "Steel Shots",
    tag: "Blasting Media",
    applications: "FOR SHOT BLASTING",
    description: "Small cut pieces of steel used for shot blasting.",
    specs: ["Shot Blasting"],
    image: "/images/products/steel-shots.webp",
    ctaLabel: "Explore Steel Shots",
    href: "#/products/steel-shots"
  }
];

// Figures as stated on the live finstercarbon.com home page.
export const companyStats = [
  { value: "15 Million", label: "End-of-Life Tyres Collected", detail: "Processed annually" },
  { value: "Zero", label: "Landfill", detail: "All tyres collected are recycled, none sent to landfill" },
  { value: "> 85%", label: "GHG Savings", detail: "Lower CO₂ emissions as compared to fossil fuels" },
  { value: "36,000 Tons", label: "Annual TPO Production", detail: "Single largest vertically integrated TPO facility in the world" }
];

export const operations = [
"Process-driven operations",
"Industrial infrastructure and equipment",
"Operational quality and control",
"Continuous improvement mindset"];


export const capabilities = [
{ title: "Process Excellence", description: "A structured approach to industrial processes and operational consistency." },
{ title: "Industrial Capability", description: "Infrastructure and operational expertise designed to support demanding industrial requirements." },
{ title: "Circular Thinking", description: "A resource-conscious perspective focused on recovery and more circular material lifecycles." },
{ title: "Continuous Improvement", description: "An ongoing commitment to operational development and responsible industrial progress." }];


export const footerLinks = [
  { label: "Home", href: "#/" },
  { label: "About Us", href: "#/about" },
  { label: "Products", href: "#/products" },
  { label: "Sustainability", href: "#/sustainability" },
  { label: "Events", href: "#/events" },
  { label: "CSR", href: "#/csr" },
  { label: "Blog", href: "#/blog" },
  { label: "Contact Us", href: "#/contact" }
];


export const contactDetails = {
  email: "sales@finstercarbon.com",
  phone: "+91 99675 17738",
  // One landline with three endings: 9532, 9500 and 9565
  telephone: { label: "+91 22 40829532 / 00 / 65", href: "tel:+912240829532" },
  addresses: [
    {
      title: "Corporate Office",
      lines: ["Finster Black Pvt. Ltd.", "New Era Mills Compound, Mogul Lane,", "Matunga (W), Mumbai 400016,", "Maharashtra, India"]
    },
    {
      title: "Manufacturing Complex",
      lines: [
        "M/s. Finster Black Pvt. Ltd.",
        "New Era Warehousing and Industrial Complex,",
        "Village Vanivali/Lohop, Tal-Khalapur,",
        "Dist-Raigad, Maharashtra, India"
      ]
    }
  ]
};

export const socialLinks = [
{ label: "LinkedIn", href: "https://www.linkedin.com" },
{ label: "Instagram", href: "https://www.instagram.com" },
{ label: "YouTube", href: "https://www.youtube.com" }];