export const images = {
  hero: "/images/engineering.jpg",
  brand: "/images/brand.jpg",
  about: "/images/plant/reactor-hall.webp",
  engineering: "/images/engineering.jpg",
  sustainability: "/images/products/crumb-rubber.jpg",
  partners: "/images/partners.jpg",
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
    image: "/images/products/carbon-black.jpg",
    ctaLabel: "Explore rCB →",
    href: "#/products/rcb"
  },
  {
    number: "02",
    title: "Tyre Pyrolysis Oil (TPO)",
    tag: "Liquid Hydrocarbon",
    applications: "PETROCHEMICAL COMPLEXES / FURNACES / FOUNDRIES",
    description: "A high-energy liquid fuel from the thermal decomposition of waste tyres: a cost-effective alternative to conventional fossil fuels.",
    specs: ["Industrial Fuel", "Feedstock"],
    image: "/images/products/tyre-pyrolysis-oil.jpg",
    ctaLabel: "Explore TPO",
    href: "#/products/tpo"
  },
  {
    number: "03",
    title: "Crumb Rubber",
    tag: "Circular Elastomer",
    applications: "ASPHALT / SPORTS SURFACES / MOULDED GOODS",
    description: "Made from 100% recycled scrap tyres by mechanical grinding: a clean granulate free of steel and fibres.",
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
    description: "Made with virgin polymer and 30% to 45% carbon content, giving plastics deep black colour, UV resistance and opacity.",
    specs: ["Plastics", "Polymers"],
    image: "/images/products/black-masterbatch.jpg",
    ctaLabel: "Explore Masterbatch",
    href: "#/products/black-masterbatch"
  },
  {
    number: "05",
    title: "Steel Shots",
    tag: "Recovered Steel",
    applications: "CONCRETE / BUILDING MATERIALS / COUNTERWEIGHTS",
    description: "Small, round steel beads used as a heavy aggregate in concrete and building materials that need extra weight and density.",
    specs: ["Concrete", "Building Materials"],
    image: "/images/products/steel-shot-illustration.jpg",
    ctaLabel: "Explore Steel Shots",
    href: "#/products/steel-shots"
  },
  {
    number: "06",
    title: "Tyre Pyrolysis Steel",
    tag: "Recovered Steel",
    applications: "STEELMAKING / FOUNDRIES / METAL RECYCLING",
    description: "Steel wire recovered from end-of-life tyres after pyrolysis: a scrap feedstock for steelmakers, foundries and metal recyclers.",
    specs: ["Steelmaking", "Foundries"],
    image: "/images/products/pyrolysis-steel.jpg",
    ctaLabel: "Explore Pyrolysis Steel",
    href: "#/products/pyrolysis-steel"
  }
];

// Figures as stated on the live finstercarbon.com home page.
export const companyStats = [
  { value: "15 Million", label: "Waste Tyres Collected", detail: "End-of-life tyres processed annually" },
  { value: "Zero", label: "Landfill", detail: "All tyres collected are recycled, none sent to landfill" },
  { value: "85%", label: "GHG Reduction", detail: "Lower CO₂ emissions than virgin carbon black production" },
  { value: "36,000 Tons", label: "Annual TPO Production", detail: "Single largest vertically integrated TPO facility in the world" }
];

export const approachStages = [
{ number: "01", title: "Resource Collection", description: "Responsible handling of end-of-life resources." },
{ number: "02", title: "Preparation", description: "Structured preparation for recovery processes." },
{ number: "03", title: "Transformation", description: "Industrial processes designed around resource recovery." },
{ number: "04", title: "Circular Value", description: "Supporting more responsible resource utilisation." }];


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
  email: "bp@finstercarbon.com",
  phone: "+91 99675 17738",
  addressLines: [
    "M/s. Finster Black Pvt. Ltd.",
    "New Era Warehousing and Industrial Complex,",
    "Village Vanivali/Lohop, Tal-Khalapur,",
    "Dist-Raigad, Maharashtra, India"
  ]
};

export const socialLinks = [
{ label: "LinkedIn", href: "https://www.linkedin.com" },
{ label: "Instagram", href: "https://www.instagram.com" },
{ label: "X", href: "https://x.com" },
{ label: "YouTube", href: "https://www.youtube.com" }];