export const images = {
  hero: "/images/engineering.jpg",
  brand: "/images/brand.jpg",
  about: "/images/about.jpg",
  engineering: "/images/engineering.jpg",
  sustainability: "/images/sustainability.jpg",
  partners: "/images/partners.jpg",
  cta: "/images/cta.jpg"
};

export const navLinks = [
  { label: "Home", href: "#/" },
  { label: "About us", href: "#/about" },
  { label: "Products", href: "#/products" },
  { label: "Sustainability", href: "#/sustainability" },
  { label: "Events", href: "#/events" },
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
    description: "A recovered carbon material derived from end-of-life tyre pyrolysis, designed for applications across rubber, plastics and coatings.",
    specs: ["Rubber", "Plastics", "Coatings"],
    image: "/images/products/carbon-black.jpg",
    ctaLabel: "Explore rCB →",
    href: "#/products/rcb"
  },
  {
    number: "02",
    title: "Tyre Pyrolysis Oil (TPO)",
    tag: "Liquid Hydrocarbon",
    applications: "INDUSTRIAL FEEDSTOCK",
    description: "A recovered oil product generated through tyre pyrolysis, offering potential feedstock applications for industrial processes.",
    specs: ["Industrial Feedstock"],
    image: "/images/products/tyre-pyrolysis-oil.jpg",
    ctaLabel: "Explore TPO"
  },
  {
    number: "03",
    title: "Crumb Rubber",
    tag: "Circular Elastomer",
    applications: "RUBBER / INDUSTRIAL MATERIALS",
    description: "Processed rubber particles recovered from tyre materials for suitable industrial and rubber-based applications.",
    specs: ["Rubber", "Industrial Materials"],
    image: "/images/products/crumb-rubber.jpg",
    ctaLabel: "Explore Crumb Rubber"
  },
  {
    number: "04",
    title: "Black Masterbatch",
    tag: "Color Concentrate",
    applications: "PLASTICS / POLYMERS",
    description: "A black colour concentrate for plastic manufacturing applications, designed to deliver consistent colour performance.",
    specs: ["Plastics", "Polymers"],
    image: "/images/products/black-masterbatch.jpg",
    ctaLabel: "Explore Masterbatch"
  }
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


export const testimonials = [
  {
    id: "1",
    quote: "Finster Carbon transformed our recovery pipeline. Their precision processing and operational discipline converted 42% of our decommissioned carbon composite waste into high-grade secondary manufacturing feedstocks.",
    author: "Dr. Rajesh Malhotra",
    role: "VP of Circular Technology",
    company: "Bharat Materials Group",
    category: "materials",
    industry: "Advanced Materials",
    avatar: "/images/avatars/leader-1.jpg",
    metric: "+42%",
    metricLabel: "Resource Recovery",
    rating: 5
  },
  {
    id: "2",
    quote: "In heavy manufacturing, consistency is non-negotiable. Finster Carbon's engineering team brought structured predictability, rigorous quality assurance, and zero unplanned downtime to our circular transition.",
    author: "Sunita Rao",
    role: "Chief Operating Officer",
    company: "Vanguard Industrial Systems",
    category: "operations",
    industry: "Heavy Manufacturing",
    avatar: "/images/avatars/leader-2.jpg",
    metric: "99.8%",
    metricLabel: "Process Consistency",
    rating: 5
  },
  {
    id: "3",
    quote: "What sets Finster Carbon apart is their disciplined, industrial-first mentality. They don't just speak about circularity; they build the actual machinery and process control to execute it at scale.",
    author: "Ajay Piramal",
    role: "Director of Sustainable Infrastructure",
    company: "Piramal Clean Industrial",
    category: "circularity",
    industry: "Clean Infrastructure",
    avatar: "/images/avatars/leader-3.jpg",
    metric: "12,000+ MT",
    metricLabel: "Diverted Annually",
    rating: 5
  },
  {
    id: "4",
    quote: "The material purity and metallurgical specifications we receive from Finster Carbon's secondary streams rival virgin feedstocks. They are engineering the future of high-value circular supply chains.",
    author: "Naina Lal Kidwai",
    role: "Head of Sustainable Procurement & Finance",
    company: "FICCI Green Capital",
    category: "materials",
    industry: "Aerostructures & Materials",
    avatar: "/images/avatars/leader-4.jpg",
    metric: "99.4%",
    metricLabel: "Feedstock Purity",
    rating: 5
  },
  {
    id: "5",
    quote: "Integrating Finster Carbon's circular feedstocks directly reduced our scope-3 carbon footprint while maintaining strict tensile specifications across all manufactured lines.",
    author: "Sunil Kant Munjal",
    role: "Chief Executive Officer",
    company: "Hero Enterprise Industries",
    category: "operations",
    industry: "Industrial Engineering",
    avatar: "/images/avatars/leader-5.jpg",
    metric: "3.2x",
    metricLabel: "Efficiency Gain",
    rating: 5
  },
  {
    id: "6",
    quote: "The recovered carbon black (rCB) meets exact ASTM D1765 requirements. Finster Carbon has achieved a level of colloidal uniformity and low ash content rarely seen in secondary markets.",
    author: "Indra Nooyi",
    role: "Lead Strategic & Process Advisor",
    company: "Global Consumer Synthetics",
    category: "materials",
    industry: "Chemical Processing",
    avatar: "/images/avatars/leader-6.jpg",
    metric: "-68%",
    metricLabel: "Virgin Carbon Dependency",
    rating: 5
  },
  {
    id: "7",
    quote: "Finster Carbon's high-tensile recovered steel wire is clean, de-rubberized, and ready for immediate electric arc furnace smelting. An indispensable circular partner.",
    author: "CP Gurnani",
    role: "VP of Global Sustainability",
    company: "Tech Mahindra Circular Solutions",
    category: "circularity",
    industry: "Automotive & Mobility",
    avatar: "/images/avatars/leader-7.jpg",
    metric: "85,000 MT",
    metricLabel: "Secondary Steel Reused",
    rating: 5
  },
  {
    id: "8",
    quote: "By onshore-recovering industrial carbon waste, Finster Carbon cushioned us against global virgin petrochemical swings while drastically slashing our logistics emissions.",
    author: "Mallika Srinivasan",
    role: "Chairperson & Managing Director",
    company: "TAFE Manufacturing Ltd",
    category: "operations",
    industry: "Advanced Manufacturing",
    avatar: "/images/avatars/leader-8.jpg",
    metric: "100%",
    metricLabel: "Domestic Feedstock Security",
    rating: 5
  },
  {
    id: "9",
    quote: "The closed-loop syngas loop engineered into their pyrolysis plants demonstrates true zero-waste engineering. Clean energy, zero direct flaring, total accountability.",
    author: "Arundhati Bhattacharya",
    role: "Chairperson & Director",
    company: "Salesforce & Clean Energy Systems",
    category: "circularity",
    industry: "Renewable Systems",
    avatar: "/images/avatars/leader-9.jpg",
    metric: "45 MW",
    metricLabel: "Thermal Syngas Recaptured",
    rating: 5
  },
  {
    id: "10",
    quote: "Reliable chemical consistency batch after batch. We have fully replaced virgin scrap with Finster Carbon's recovered steel across our structural bar production.",
    author: "S. D. Shibulal",
    role: "Head of Product Engineering & Metallurgy",
    company: "Infosys Clean Tech Foundry",
    category: "materials",
    industry: "Metallurgy & Foundry",
    avatar: "/images/avatars/leader-10.jpg",
    metric: ">98.5%",
    metricLabel: "Ferrous Recovery Grade",
    rating: 5
  },
  {
    id: "11",
    quote: "Finster Carbon provides chain-of-custody tracking that satisfies the most stringent aerospace auditing requirements. Their facilities are the benchmark for modern industrial circularity.",
    author: "Rajan Bharti Mittal",
    role: "Vice Chairman & Strategy Director",
    company: "Bharti Enterprises",
    category: "operations",
    industry: "Industrial Infrastructure",
    avatar: "/images/avatars/leader-11.jpg",
    metric: "Zero Waste",
    metricLabel: "To Landfill Certified",
    rating: 5
  },
  {
    id: "12",
    quote: "Decarbonizing industrial manufacturing requires reliable secondary commodities. Finster Carbon delivers virgin-grade performance at circular pricing.",
    author: "Kiran Mazumdar-Shaw",
    role: "Executive Chairperson",
    company: "Biocon Sustainable Synthetics",
    category: "circularity",
    industry: "Industrial Ecology",
    avatar: "/images/avatars/leader-12.jpg",
    metric: "$4.8M",
    metricLabel: "Annual Raw Material Savings",
    rating: 5
  }
];

export const footerLinks = [
  { label: "Home", href: "#/" },
  { label: "About Us", href: "#/about" },
  { label: "Products", href: "#/products" },
  { label: "Sustainability", href: "#/sustainability" },
  { label: "Events", href: "#/events" },
  { label: "Blog", href: "#/blog" },
  { label: "Contact Us", href: "#/contact" }
];


export const contactDetails = {
  email: "bp@finstercarbon.com",
  phone: "+91 99675 17738",
  addressLines: [
    "Finster Black Private Limited",
    "Taluka Khalapur, District Raigad",
    "Maharashtra 410203, India"
  ]
};

export const socialLinks = [
{ label: "LinkedIn", href: "https://www.linkedin.com" },
{ label: "Instagram", href: "https://www.instagram.com" },
{ label: "X", href: "https://x.com" },
{ label: "YouTube", href: "https://www.youtube.com" }];