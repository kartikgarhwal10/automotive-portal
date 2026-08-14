export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  category: 'Latest' | 'Industry' | 'Launches' | 'Electric' | 'Reviews' | 'Motorsport' | 'Technology' | 'Business';
  author: string;
  date: string;
  readTime: string;
  thumbnail: string;
  heroImage: string;
  summary: string;
  content: string[];
  tags: string[];
  relatedVehicles: string[]; // vehicle IDs
  rating?: number; // for expert reviews
}

export const newsData: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Tata Curvv EV Launched In India: Price Starts From ₹ 17.49 Lakh',
    slug: 'tata-curvv-ev-launched-india-price',
    category: 'Launches',
    author: 'Siddharth Vinayak Patankar',
    date: 'Aug 12, 2026',
    readTime: '4 min read',
    thumbnail: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
    summary: 'Tata Motors has officially introduced the highly-anticipated Curvv EV in the Indian market, positioning it as an affordable premium Coupe-SUV.',
    content: [
      'Tata Motors has finally taken the wraps off the pricing details of its new electric flagship, the Curvv EV. Starting at an aggressive ex-showroom price of ₹17.49 Lakh, the Curvv EV introduces the SUV-Coupe silhouette to the mass-market EV space in India.',
      'The Curvv EV is built on Tata\'s new acti.ev dedicated EV architecture. It is available in two battery pack options: a 45 kWh battery offering a MIDC range of 502 km, and a larger 55 kWh battery pack that extends the range to a massive 585 km on a single charge.',
      'Inside, the Curvv EV features a luxurious design derived from the Harrier and Safari. Highlight features include a massive 12.3-inch cinematic touchscreen, a fully digital instrument cluster with navigation map view, dual-pane panoramic sunroof, powered tailgate with gesture activation, and Level 2 ADAS containing 20+ safety features.',
      'Charging performance is also class-leading, supporting fast 70 kW DC chargers that can add 150 km of range in just 15 minutes of charging. V2L (Vehicle-to-Load) and V2V (Vehicle-to-Vehicle) technology are also standard, allowing the car to power home appliances or charge other electric vehicles.'
    ],
    tags: ['Tata Motors', 'Curvv EV', 'Electric Vehicle', 'New Launch'],
    relatedVehicles: ['car-4']
  },
  {
    id: 'news-2',
    title: 'Mahindra Scorpio-N Achieves Record Sales Milestone in Q2 2026',
    slug: 'mahindra-scorpio-n-milestone-sales-q2',
    category: 'Business',
    author: 'Cyrus Dhabhar',
    date: 'Aug 10, 2026',
    readTime: '3 min read',
    thumbnail: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
    summary: 'Mahindra & Mahindra reported a record quarterly delivery volume for the Scorpio-N, establishing it as the top-selling body-on-frame SUV.',
    content: [
      'Mahindra\'s flagship Scorpio-N continues its dream run in the Indian automotive market, with waiting lists stretching over six months for premium trims. Q2 2026 sales figures show a 25% year-on-year growth, reinforcing Mahindra\'s dominance in the mid-size SUV segment.',
      'The mStallion petrol and mHawk diesel motors remain the key drivers of interest, offering power metrics that outclass standard compact monocoque crossovers. Mahindra has also ramped up production capacity at its Chakan facility to reduce delivery wait times.'
    ],
    tags: ['Mahindra', 'Scorpio-N', 'SUV Sales', 'Industry News'],
    relatedVehicles: ['car-3']
  },
  {
    id: 'news-3',
    title: '2026 Hyundai Creta Comprehensive Review: Still The Segment King?',
    slug: '2026-hyundai-creta-review',
    category: 'Reviews',
    author: 'Aditya Chatterjee',
    date: 'Aug 08, 2026',
    readTime: '6 min read',
    thumbnail: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    summary: 'We test drive the new Creta over 1000 km to evaluate its performance, ADAS utility, engine refinement, and overall value.',
    content: [
      'For nearly a decade, the Hyundai Creta has remained the gold standard of compact SUVs in India. The latest 2026 version introduces a completely revised design theme and Level 2 ADAS features.',
      'We spent a week driving the Creta across highway stretches and choked urban paths. The 1.5L diesel engine coupled with the torque-converter automatic remains exceptionally refined, returning an impressive 18.5 kmpl on highway cruises.',
      'Inside, the new horizontal screen layout looks premium and high-tech. The ADAS calibrations are customized for Indian road conditions, avoiding unnecessary emergency braking in tight traffic while keeping steering corrections smooth on the expressway.'
    ],
    tags: ['Hyundai', 'Creta', 'Road Test', 'Expert Review'],
    relatedVehicles: ['car-1'],
    rating: 4.5
  },
  {
    id: 'news-4',
    title: 'Royal Enfield Classic 350 J-Series: Retro Aesthetic Meets Refinement',
    slug: 'royal-enfield-classic-350-expert-review',
    category: 'Reviews',
    author: 'Kranti Sambhav',
    date: 'Aug 05, 2026',
    readTime: '5 min read',
    thumbnail: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80',
    summary: 'The J-Series engine upgrade transforms the Classic 350 into a vibration-free cruiser while preserving its vintage character.',
    content: [
      'Can you modernise an icon without diluting its character? That was the challenge Royal Enfield faced with the J-series Classic 350. The resulting motorcycle is a brilliant combination of heritage design and modern engineering.',
      'Vibrations, which were the trademark and bane of the older UCE classic, are now almost entirely gone. Cruising at 90 km/h is a serene experience, and the new chassis offers significantly more composure around corners.'
    ],
    tags: ['Royal Enfield', 'Classic 350', 'Bike Review', 'Cruiser'],
    relatedVehicles: ['bike-1'],
    rating: 4.7
  },
  {
    id: 'news-5',
    title: 'Formula E Sets Up Iconic Street Circuit Layout In Hyderabad For 2027',
    slug: 'formula-e-hyderabad-street-circuit-layout-2027',
    category: 'Motorsport',
    author: 'F1 Expert',
    date: 'Aug 03, 2026',
    readTime: '3 min read',
    thumbnail: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
    heroImage: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80',
    summary: 'Formula E race organisers have announced a revamped street layout along the Hussain Sagar lake for the upcoming Gen3 Evo era.',
    content: [
      'Exciting news for Indian motorsport enthusiasts as Formula E officially schedules its return with a faster street circuit layout in Hyderabad. The new track boasts extended straight lines to fully exploit the Gen3 Evo cars acceleration capabilities.',
      'Organisers have finalized safety barrier upgrades and road re-carpeting schedules to meet stringent FIA Grade 1 guidelines.'
    ],
    tags: ['Motorsport', 'Formula E', 'Racing', 'Hyderabad GP'],
    relatedVehicles: []
  }
];
