// Precedent projects shown on /past-work.
// These are REAL projects by other organisations. Aspira is a fictional student consultancy
// and did not work on them, so the page says so and credits and links each source.
// Images are loaded from each project's own website (credited under each photo).
// If a source site changes an image address, that photo will stop loading: swap the URL here.

export interface Photo { src: string; alt: string; }
export interface PastProject {
  id: string;
  name: string;
  place: string;
  since: string;
  owner: string; // who runs the project (credit)
  url: string;
  urlLabel: string;
  summary: string;
  themes: { rehab: string; community: string; sustainability: string };
  hero: Photo;
  gallery: Photo[];
}

export const pastWork: PastProject[] = [
  {
    id: 'calthorpe',
    name: 'Calthorpe Community Garden',
    place: "Gray's Inn Road, King's Cross, London",
    since: 'Since 1984',
    owner: 'Calthorpe Community Garden',
    url: 'https://www.calthorpecommunitygarden.org.uk',
    urlLabel: 'calthorpecommunitygarden.org.uk',
    summary:
      'A stalled 1960s office scheme left this site with foundations and nothing else. Local residents campaigned against a revived office plan, and in 1983 Camden funded gardens, play space and early-years activities instead. Forty years on it is a green oasis open seven days a week.',
    themes: {
      rehab: 'An abandoned development plot turned into a permanent public asset.',
      community: 'Gardening, sport, play, volunteering and a community kitchen for a diverse neighbourhood.',
      sustainability: 'A "Living Lab" closed loop: food waste is digested into biogas and fertiliser that grows the next crop.',
    },
    hero: {
      src: 'https://images.squarespace-cdn.com/content/v1/5f5f3054d641c054986c353d/abeeadcc-ee00-4cb8-9d6c-f9b1a9d3541c/21.05.26+9.JPG?format=1500w',
      alt: 'Planting and paths in Calthorpe Community Garden',
    },
    gallery: [
      { src: 'https://images.squarespace-cdn.com/content/v1/5f5f3054d641c054986c353d/67716ecc-3660-4ea4-b354-df4603d2232d/_LDL7270.jpg?format=1500w', alt: 'The Calthorpe Community Garden entrance sign with flowers' },
      { src: 'https://images.squarespace-cdn.com/content/v1/5f5f3054d641c054986c353d/f3af6fec-196e-4b5c-a949-64310a285e55/IMG_0787.jpg?format=1000w', alt: 'Flowers growing in the garden' },
      { src: 'https://images.squarespace-cdn.com/content/v1/5f5f3054d641c054986c353d/24af2d7f-7bcf-48c9-8cd3-b1d20dd50965/Credit+Katrina+Campbell+%284%29.jpg?format=1000w', alt: 'A volunteer watering plants (photo: Katrina Campbell)' },
    ],
  },
  {
    id: 'peckham-arches',
    name: 'Peckham Arches',
    place: 'Peckham Rye, south-east London',
    since: 'Neighbourhood bar and event space',
    owner: 'Peckham Arches / Bird House London',
    url: 'https://peckhamarches.com',
    urlLabel: 'peckhamarches.com',
    summary:
      'Space beside and beneath the railway arches at Peckham Rye, brought back into use as a neighbourhood bar, kitchen and event venue with an all-weather covered terrace.',
    themes: {
      rehab: 'Leftover railway-arch space given a new, everyday use.',
      community: 'Live music, DJs, workshops and private hire for the neighbourhood.',
      sustainability: 'Makes use of existing arches and open ground, with planting, lighting and a covered terrace rather than new build.',
    },
    hero: {
      src: 'https://peckhamarches.com/images/peckham-arches-events-gallery-and-bar-gallery-the-terrace-2.jpg?_cchid=b19a8486c93e15fb7b57d8a1e1c7af76',
      alt: 'Outdoor seating beneath hanging lights at Peckham Arches',
    },
    gallery: [
      { src: 'https://peckhamarches.com/images/peckham-arches-new-years-eve.jpg?_cchid=fa3f76b5e6034900933e5b3fdb636435', alt: 'The covered space at Peckham Arches lit by globe lights' },
      { src: 'https://peckhamarches.com/images/peckham-arches-daytime.jpg?_cchid=7c7301f2f12a1b4f76078e97a3585849', alt: 'A crowd on the covered garden terrace' },
      { src: 'https://peckhamarches.com/uploads/peckham-arches-workshops-food-drink.jpg?_cchid=3be0e0b031b3f9397152fa28fb0da0ae', alt: 'A Sunday workshop at Peckham Arches' },
    ],
  },
  {
    id: 'yurt-cafe',
    name: 'The Yurt Café',
    place: 'Limehouse, east London',
    since: 'Since 2016, rebuilt 2026',
    owner: 'The Royal Foundation of St Katharine',
    url: 'https://www.rfsk.org.uk/yurt-cafe',
    urlLabel: 'rfsk.org.uk/yurt-cafe',
    summary:
      "London's first yurt café, a minute from Limehouse DLR. After ten years the yurts had worn out. Supporters raised more than £40,000, and two new yurts went up in October 2026, giving the café and community hub a new chapter.",
    themes: {
      rehab: 'Renewal rather than replacement: the same use and site, with worn-out shelters rebuilt.',
      community: 'Affordable café whose profits fund local activities, music, exhibitions and events.',
      sustainability: 'Lightweight, demountable structures and locally sourced food.',
    },
    hero: {
      src: 'https://www.rfsk.org.uk/hubfs/Yurt%20Cafe/IMG-20210611-WA0100.jpg',
      alt: 'Outdoor seating under green gazebos at the Royal Foundation of St Katharine',
    },
    gallery: [
      { src: 'https://www.rfsk.org.uk/hubfs/Yurt%20Cafe/2026%20fundraiser/Yurt%20caf%C3%A9%20rebuild.png', alt: 'Inside one of the new yurts' },
      { src: 'https://www.rfsk.org.uk/hubfs/Yurt%20summer%20evenings%20%282%29.jpg', alt: 'A shared meal in the Yurt Café' },
      { src: 'https://www.rfsk.org.uk/hubfs/Untitled%20design%20%2819%29-1.jpg', alt: 'A repair café session in the yurt' },
    ],
  },
];
