// CSR activities, from the company's own activity reports and the newspaper coverage of 10 April 2026.
// Photos with a location stamp were cropped so the GPS coordinates aren't published.

export type CsrActivity = {
  title: string;
  date: string;
  place: string;
  text: string;
  points: string[];
  partners?: string;
  images: { src: string; alt: string }[];
};

/** Newest first. */
export const csrActivities: CsrActivity[] = [
  {
    title: "New Facilities for Asare School",
    date: "13 October 2026",
    place: "Asare ZP School, Khalapur",
    text: "The school told us what it needed, and we arranged it. Teachers, villagers and students joined us for the handover, and the school sent a letter of thanks.",
    points: ["RO water plant, 100 litres an hour", "6 chairs and 3 tables", "A colour printer", "Stationery for the school"],
    partners: "Carried out with the Royal Group of Companies.",
    images: [
      { src: "/images/csr/asare-school-group.webp", alt: "Company team, teachers and students outside Asare ZP School" },
      { src: "/images/csr/asare-school-classroom.webp", alt: "Handover programme in a classroom at Asare ZP School" }
    ]
  },
  {
    title: "Cooktops for 120 Homes in Vanivali",
    date: "April 2026",
    place: "Vanivali village, Rasayani",
    text: "A shortage of cooking gas was making it hard for families near our plant to prepare meals. We gave electric infrared cooktops to women from 120 households.",
    points: ["120 households supported", "Electric cooktops, so no gas needed", "Covered by seven newspapers"],
    images: [{ src: "/images/csr/vanivali-cooktops.webp", alt: "Women in Vanivali holding their new electric cooktops, from a newspaper photo" }]
  },
  {
    title: "School Supplies for 160 Students",
    date: "12 January 2026",
    place: "Dr. Vimlatai Parnerkar Prathamik Vidyamandir, Vashivali",
    text: "We marked Veer Jijamata Jayanti with students in Vashivali. They gave speeches and dressed up as great leaders, and 160 of them received school supplies.",
    points: ["School supplies for 160 students", "Speech competition", "Great leaders dress-up competition"],
    images: [
      { src: "/images/csr/vashivali-school-group.webp", alt: "Students and staff with their school supplies outside the school in Vashivali" },
      { src: "/images/csr/vashivali-school-programme.webp", alt: "Students listening to a speech during the programme" }
    ]
  },
  {
    title: "Plastic Ban Rally and Cloth Bags",
    date: "19 December 2025",
    place: "Vanivali village, Patalganga",
    text: "Volunteers walked through the village to talk about single-use plastic, handed out reusable cloth bags door to door and helped clean up.",
    points: ["Plastic ban awareness rally", "Cloth bags given to villagers", "Cleanliness drive"],
    partners:
      "Organised with Royal Carbon Black Pvt. Ltd., the Patalganga River and Environment Conservation Charitable Trust, and the NSS unit of Pillai HOC College, Rasayani.",
    images: [
      { src: "/images/csr/plastic-ban-rally.webp", alt: "Volunteers holding banners at the plastic ban awareness rally" },
      { src: "/images/csr/cloth-bag-distribution.webp", alt: "A volunteer giving a cloth bag to a villager" }
    ]
  },
  {
    title: "Helping Tribal Students Stay in School",
    date: "10 September 2025",
    place: "Government schools near our plant",
    text: "We visited government schools that serve tribal communities with materials to support learning and attendance. The headmaster of a local ZP school thanked us in a letter.",
    points: ["3 bicycles for students who passed their SSC", "50 tiffin boxes", "Geometry boxes for students", "A table and 2 chairs"],
    images: [
      { src: "/images/csr/government-school-group.webp", alt: "Students with bicycles and supplies outside a government school" },
      { src: "/images/csr/government-school-furniture.webp", alt: "Company team with a teacher at the donated table" }
    ]
  }
];

/** All published on 10 April 2026, about the Vanivali cooktops. Headlines are translated or shortened by us. */
export const csrPress = [
  { paper: "Ratnagiri Times, Raigad", headline: "Electric infrared cooktops distributed in Vanivali after gas shortage", image: "/images/csr/press-ratnagiri-times.webp", width: 1010, height: 678 },
  { paper: "Lokmat", headline: "An answer to Vanivali's gas shortage: induction cooktops distributed", image: "/images/csr/press-lokmat.webp", width: 535, height: 455 },
  { paper: "Krushival", headline: "Electric induction cooktops distributed to homemakers", image: "/images/csr/press-krushival.webp", width: 1042, height: 475 },
  { paper: "Saamana", headline: "Report on the distribution in Vanivali", image: "/images/csr/press-saamana.webp", width: 1050, height: 535 },
  { paper: "Ram Prahar", headline: "Electric stoves distributed in Vanivali", image: "/images/csr/press-ram-prahar.webp", width: 870, height: 340 },
  { paper: "Tehalka Samachar", headline: "Free electric infrared induction distributed in Vanivali", image: "/images/csr/press-tehalka-samachar.webp", width: 756, height: 225 },
  { paper: "Punya Nagari", headline: "Free induction cooktops distributed in Vanivali", image: "/images/csr/press-punya-nagari.webp", width: 812, height: 212 }
];
