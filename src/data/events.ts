/** Past exhibitions with photos, newest first. Shown on the Events page. `aspect` is for photos that are not 4:3. */
export const pastEvents: { title: string; place?: string; aspect?: string; images: { src: string; alt: string }[] }[] = [
  {
    title: "India Rubber Expo (IRExpo) 2026",
    place: "New Delhi, India",
    images: [
      { src: "/images/events/irexpo-2026-stall.webp", alt: "The Finster Black stall at India Rubber Expo 2026" },
      { src: "/images/events/irexpo-2026-team.webp", alt: "Four team members at the recovered carbon black stall" },
      { src: "/images/events/irexpo-2026-meeting.webp", alt: "A meeting with visitors beside samples of recovered carbon black" },
      { src: "/images/events/irexpo-2026-counter.webp", alt: "A team member at the Finster Carbon counter" },
      { src: "/images/events/irexpo-2026-visitor.webp", alt: "A team member talking to a visitor at the stall" },
    ],
  },
  {
    title: "Yashobhoomi 2025",
    place: "Yashobhoomi, New Delhi",
    images: [
      { src: "/images/events/yashobhoomi-2025-stall.webp", alt: "Two team members at the Finster Carbon stall at Yashobhoomi, New Delhi" },
    ],
  },
  {
    title: "Arabplast 2023",
    place: "Dubai, UAE",
    images: [{ src: "/images/events/arabplast-2023.webp", alt: "The Arabplast sign in the exhibition hall" }],
  },
  {
    title: "Plastivision 2023",
    place: "Mumbai, India",
    aspect: "aspect-[16/9]",
    images: [
      { src: "/images/events/plastivision-2023-team.webp", alt: "Five team members at the Finster Black stall at Plastivision 2023" },
      { src: "/images/events/plastivision-2023-group.webp", alt: "Six team members in front of the Finster Black stall" },
      { src: "/images/events/plastivision-2023-stall.webp", alt: "Visitors at the Finster Carbon counter in the Plastivision hall" },
    ],
  },
  {
    title: "Indplas 2022",
    place: "Kolkata, India",
    aspect: "aspect-square",
    images: [
      { src: "/images/events/indplas-2022-stall.webp", alt: "Visitors at the Finster Black stall at Indplas 2022" },
      { src: "/images/events/indplas-2022-visitors.webp", alt: "Two team members talking to visitors at the stall" },
    ],
  },
  {
    title: "Expo 2019",
    images: [
      { src: "/images/events/expo-2019-team.webp", alt: "Three team members at the black masterbatch stall" },
      { src: "/images/events/expo-2019-stall.webp", alt: "Two team members beside the black masterbatch samples" },
    ],
  },
  {
    title: "IPLEX 2018",
    place: "Hyderabad, India",
    images: [
      { src: "/images/events/iplex-2018-team.webp", alt: "Three team members beside the IPLEX 18 sign in Hyderabad" },
      { src: "/images/events/iplex-2018-stall.webp", alt: "Visitors at the Masterbatch Technologies stall at IPLEX 2018" },
    ],
  },
];
