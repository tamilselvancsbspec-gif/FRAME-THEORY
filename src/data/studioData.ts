export type PortfolioCategory =
  | 'All'
  | 'College events'
  | 'Corporate events'
  | 'Hackathons and symposiums'
  | 'Weddings and celebrations'
  | 'Concerts'
  | 'Fashion events';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  description: string;
  deliverables: string[];
  turnaround: string;
  idealFor: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  format: string;
  duration: string;
  image: string;
  imageAlt: string;
  aspect: 'wide' | 'standard';
  summary: string;
  productionNotes: string;
  servicesUsed: string[];
  isDemo: boolean;
}

export interface ShowreelChapter {
  id: string;
  title: string;
  category: string;
  image: string;
  startTime: number;
  endTime: number;
  caption: string;
}

export const STUDIO_INFO = {
  name: 'FRAME THEORY',
  tagline: 'Every Frame Has a Story.',
  supportingLine: 'We capture moments. We create visual stories.',
  city: 'Chennai, Tamil Nadu, India',
  email: 'hello@frametheory.in',
  phoneDisplay: '+91 98400 00000',
  whatsappNumber: '919840000000',
  instagramHandle: '@frametheory.chennai',
  instagramUrl: 'https://www.instagram.com/',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'event-videography',
    number: '01',
    title: 'Event Videography',
    shortDesc: 'Multi-camera cinema coverage engineered for live energy.',
    description:
      'Disciplined multi-angle coverage using cinema cameras, stabilized gimbals, and dedicated field audio. We document every keynote, performance, and candid corridor moment without interrupting the flow of your event.',
    deliverables: ['4K Master Footage', 'Multi-Cam Stage Sync', 'Clean Field Audio Capture'],
    turnaround: '7–14 business days',
    idealFor: 'Summits, concerts, cultural fests, and multi-day celebrations',
  },
  {
    id: 'event-photography',
    number: '02',
    title: 'Event Photography',
    shortDesc: 'Editorial stills with natural light sensitivity and sharp instinct.',
    description:
      'High-resolution documentary and portrait photography that balances atmosphere, architectural scale, and fleeting human expression. Every gallery is color-graded in-house for tonal consistency.',
    deliverables: ['Curated High-Res Gallery', 'Same-Day Press Selects', 'Print-Ready Color Grade'],
    turnaround: '48h selects · 7 days full',
    idealFor: 'Weddings, runway shows, conferences, and campus festivals',
  },
  {
    id: 'highlight-films',
    number: '03',
    title: 'Highlight Films',
    shortDesc: 'Narrative-led edits woven from soundbites, pace, and emotion.',
    description:
      'More than a chronological recap—our highlight films pair atmospheric sound design, live speeches, and intentional pacing to preserve how your event actually felt to be inside.',
    deliverables: ['3–6 Minute Feature Film', 'Licensed Sound Design', 'Custom Film Color LUT'],
    turnaround: '10–14 business days',
    idealFor: 'Weddings, flagship brand gatherings, and milestone summits',
  },
  {
    id: 'event-aftermovies',
    number: '04',
    title: 'Event Aftermovies',
    shortDesc: 'High-impact kinetic recaps built to amplify future editions.',
    description:
      'Fast-cut, rhythm-driven visual anthems designed around crowd momentum, lighting design, and headline moments—crafted specifically to build anticipation for your next launch or festival.',
    deliverables: ['90–150s Kinetic Cut', 'Beat-Synced Sound Mix', '4K & Web-Ready Masters'],
    turnaround: '5–10 business days',
    idealFor: 'Music concerts, college pro-shows, and large-scale expos',
  },
  {
    id: 'social-media-reels',
    number: '05',
    title: 'Social Media Reels',
    shortDesc: 'Vertical 9:16 stories delivered while your audience is still talking.',
    description:
      'Dedicated vertical framing and rapid on-site or overnight editing so organizers, artists, and guests can share cinema-grade reels within hours of the final curtain.',
    deliverables: ['3–6 Vertical 9:16 Edits', '24–48 Hour Express Cut', 'Hook-First Pacing'],
    turnaround: '24–48 hours',
    idealFor: 'Fashion weeks, hackathons, artist tours, and live launches',
  },
  {
    id: 'interviews-promotional',
    number: '06',
    title: 'Interviews & Promotional Films',
    shortDesc: 'Controlled-light conversations and pre-event campaign films.',
    description:
      'Backstage artist portraits, founder fireside interviews, and pre-event teaser films produced with sculpted cinema lighting and broadcast-grade lapel and boom audio.',
    deliverables: ['Lit Two-Camera Interviews', 'Pre-Event Teaser Trailers', 'Subtitled Social Cuts'],
    turnaround: '5–7 business days',
    idealFor: 'Corporate leadership, symposium promos, and brand stories',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'College events',
  'Corporate events',
  'Hackathons and symposiums',
  'Weddings and celebrations',
  'Concerts',
  'Fashion events',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'concert-stage-film',
    title: 'Neon Haze Arena Live',
    category: 'Concerts',
    location: 'Chennai, Tamil Nadu',
    format: '4K Anamorphic · 24fps',
    duration: '02:15 Aftermovie',
    image: '/src/assets/images/portfolio_concert_stage_1796619081555.jpg',
    imageAlt: 'Live concert stage bathed in warm bronze volumetric light beams with silhouetted audience',
    aspect: 'wide',
    summary:
      'Demo showcase reel illustrating multi-camera stage and crowd coverage under dramatic tungsten and haze lighting.',
    productionNotes:
      'Sample studio format: Dual cinema rigs (35mm & 85mm primes), board audio feed + ambient crowd mics, graded for deep shadow retention.',
    servicesUsed: ['Event Videography', 'Event Aftermovies', 'Social Media Reels'],
    isDemo: true,
  },
  {
    id: 'wedding-heritage-film',
    title: 'Courtyard Brass & Silk',
    category: 'Weddings and celebrations',
    location: 'Mylapore, Chennai',
    format: 'Full-Frame 4K · 24fps',
    duration: '04:40 Highlight Film',
    image: '/src/assets/images/portfolio_wedding_celebration_1796619081895.jpg',
    imageAlt: 'South Indian wedding celebration lit by warm brass oil lamps in a traditional wooden courtyard',
    aspect: 'standard',
    summary:
      'Demo showcase film exploring intimate, unscripted South Indian wedding rituals illuminated by warm traditional oil lamps.',
    productionNotes:
      'Sample studio format: Low-light prime lenses, discreet documentary footprint, natural ambient sound woven into a narrative highlight cut.',
    servicesUsed: ['Highlight Films', 'Event Photography', 'Social Media Reels'],
    isDemo: true,
  },
  {
    id: 'fashion-runway-editorial',
    title: 'Concrete Silhouette Series',
    category: 'Fashion events',
    location: 'Chennai, Tamil Nadu',
    format: '4K 60fps Slow Motion',
    duration: '01:30 Runway Cut',
    image: '/src/assets/images/portfolio_fashion_runway_1796619081974.jpg',
    imageAlt: 'Avant-garde monochrome fashion model walking an architectural dark concrete runway',
    aspect: 'standard',
    summary:
      'Demo fashion presentation showcasing crisp garment motion, brutalist runway geometry, and sculpted rim lighting.',
    productionNotes:
      'Sample studio format: Motorized gimbal tracking + locked telephoto runway unit, delivered with vertical backstage designer reels.',
    servicesUsed: ['Event Videography', 'Event Photography', 'Social Media Reels'],
    isDemo: true,
  },
  {
    id: 'corporate-summit-film',
    title: 'Founders & Futures Summit',
    category: 'Corporate events',
    location: 'Guindy, Chennai',
    format: '4K Multi-Cam · 25fps',
    duration: '03:10 Keynote & Recap',
    image: '/src/assets/images/portfolio_corporate_summit_1796619082695.jpg',
    imageAlt: 'Executive speaker on a minimalist dark auditorium stage under warm architectural spotlighting',
    aspect: 'standard',
    summary:
      'Demo corporate conference coverage combining clean keynote capture, executive corridor portraits, and backstage speaker soundbites.',
    productionNotes:
      'Sample studio format: Three-camera auditorium setup, wireless lavalier redundancy, 48-hour press gallery and social highlight cuts.',
    servicesUsed: ['Event Videography', 'Interviews & Promotional Films', 'Event Photography'],
    isDemo: true,
  },
  {
    id: 'hackathon-symposium-doc',
    title: 'Midnight Build Sprint',
    category: 'Hackathons and symposiums',
    location: 'OMR Tech Corridor, Chennai',
    format: '4K Documentary · 24fps',
    duration: '02:45 Docu-Recap',
    image: '/src/assets/images/portfolio_hackathon_campus_1796619082724.jpg',
    imageAlt: 'University developers and designers collaborating around glowing laptops during a night hackathon',
    aspect: 'standard',
    summary:
      'Demo documentary piece capturing 24 hours of late-night prototyping, mentor reviews, and pitch finals.',
    productionNotes:
      'Sample studio format: Handheld documentary rig paired with rapid overnight editing for closing-ceremony screening.',
    servicesUsed: ['Event Aftermovies', 'Interviews & Promotional Films', 'Social Media Reels'],
    isDemo: true,
  },
  {
    id: 'college-fest-aftermovie',
    title: 'Urban Campus Pro-Night',
    category: 'College events',
    location: 'Chennai, Tamil Nadu',
    format: '4K Cinema Rig · 24/60fps',
    duration: '02:00 Festival Reel',
    image: '/src/assets/images/hero_cinema_production_1796619080778.jpg',
    imageAlt: 'Cinematographer operating a gimbal cinema rig amid an energetic evening festival crowd in Chennai',
    aspect: 'wide',
    summary:
      'Demo campus cultural festival production capturing stage electricity, student collectives, and behind-the-scenes atmosphere.',
    productionNotes:
      'Sample studio format: Two gimbal operators + stage telephoto unit, high-energy sound design and 24-hour Instagram reel drops.',
    servicesUsed: ['Event Aftermovies', 'Event Videography', 'Social Media Reels'],
    isDemo: true,
  },
];

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'ch-01',
    title: 'In the Field — Chennai',
    category: 'Production Craft',
    image: '/src/assets/images/hero_cinema_production_1796619080778.jpg',
    startTime: 0,
    endTime: 8,
    caption: 'Gimbal & anamorphic cinema rigs capturing unscripted live energy.',
  },
  {
    id: 'ch-02',
    title: 'Live Music & Arena Cuts',
    category: 'Concerts',
    image: '/src/assets/images/portfolio_concert_stage_1796619081555.jpg',
    startTime: 8,
    endTime: 16,
    caption: 'Multi-camera concert films synced directly to live soundboards.',
  },
  {
    id: 'ch-03',
    title: 'Heritage & Intimate Vows',
    category: 'Weddings & Celebrations',
    image: '/src/assets/images/portfolio_wedding_celebration_1796619081895.jpg',
    startTime: 16,
    endTime: 24,
    caption: 'Warm natural light storytelling rooted in South Indian traditions.',
  },
  {
    id: 'ch-04',
    title: 'Runway & Editorial Motion',
    category: 'Fashion Events',
    image: '/src/assets/images/portfolio_fashion_runway_1796619081974.jpg',
    startTime: 24,
    endTime: 32,
    caption: 'Sculpted lighting and kinetic framing for contemporary labels.',
  },
  {
    id: 'ch-05',
    title: 'Keynotes & Leadership',
    category: 'Corporate Events',
    image: '/src/assets/images/portfolio_corporate_summit_1796619082695.jpg',
    startTime: 32,
    endTime: 40,
    caption: 'Clean architectural coverage for conferences and executive films.',
  },
  {
    id: 'ch-06',
    title: 'Hackathons & Campus Culture',
    category: 'Symposiums & College Fests',
    image: '/src/assets/images/portfolio_hackathon_campus_1796619082724.jpg',
    startTime: 40,
    endTime: 48,
    caption: '24-hour documentary storytelling and overnight aftermovie delivery.',
  },
];
