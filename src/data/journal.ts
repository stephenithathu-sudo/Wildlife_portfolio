export interface JournalEssay {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  location: string;
  coverImage: {
    src: string;
    alt: string;
    aspectRatio: '16 / 9' | '3 / 2' | '3 / 4';
  };
  excerpt: string;
  body: string[];
}

export const JOURNAL_ESSAYS: JournalEssay[] = [
  {
    slug: 'understanding-the-elusive-leopard',
    category: 'Behaviour & Tracking',
    title: 'Understanding the elusive leopard',
    subtitle: 'What fever-tree alarm calls, patience, and stillness reveal about Kenya’s most solitary big cat.',
    date: 'October 2026',
    readTime: '6 min read',
    location: 'Laikipia Riverine Belt',
    coverImage: {
      src: '/images/conservancy-leopard-acacia.jpg',
      alt: 'A wild African leopard resting calmly on a weathered fever-tree acacia branch in dappled dusk light.',
      aspectRatio: '3 / 4',
    },
    excerpt:
      'A leopard rarely announces itself. Learning to read vervet alarm calls, riverine tracks, and dusk light transforms a fleeting glimpse into real understanding.',
    body: [
      'Most people who spend time in Kenya’s woodlands hope for a leopard sighting, yet few realise how often we drive right past one. Unlike lions that hold open ground, leopards belong to the edges—thick luggas, granite kopjes, and the horizontal forks of yellow-barked fever trees.',
      'In the field, the first clue is almost always sound. A troop of vervet monkeys climbing to the outer crown of an acacia and barking downward at a forty-five-degree angle tells you far more than scanning the grass blindly. Switch off the vehicle, wait ten minutes, and the woodland begins to settle back into its rhythm.',
      'When this female finally shifted along the branch to catch the last warm light, she was completely unbothered by our presence. Giving an animal generous distance is not only ethical guiding—it is the only way to witness natural posture rather than a hurried retreat.',
    ],
  },
  {
    slug: 'why-birds-tell-us-more-about-an-ecosystem-than-we-think',
    category: 'Ecosystems',
    title: 'Why birds tell us more about an ecosystem than we think',
    subtitle: 'From Rift Valley soda lakes to savanna grasslands, avian patterns are the clearest barometer of habitat health.',
    date: 'August 2026',
    readTime: '5 min read',
    location: 'Lake Nakuru, Rift Valley',
    coverImage: {
      src: '/images/nakuru-pelicans-mist.jpg',
      alt: 'Great white pelicans gliding low over still glassy water of Lake Nakuru at dawn in silver mist.',
      aspectRatio: '16 / 9',
    },
    excerpt:
      'Before rainfall or drought visibly reshapes the plains, waterbirds and raptors have already registered the shift in water chemistry, insects, and cover.',
    body: [
      'On safari, it is easy for attention to gravitate exclusively toward large mammals. Yet as a field guide, some of the most urgent stories I read each season are written by birds.',
      'Along the Rift Valley lakes, fluctuations in water level and salinity immediately alter fish and algae populations, which in turn dictate when great white pelicans arrive, how they commute at dawn in ground-effect flight, and where they nest.',
      'Paying attention to birdlife slows a morning down. It teaches you to notice wind, thermals, and seasonal abundance—and turns every drive into a richer portrait of an interconnected landscape.',
    ],
  },
  {
    slug: 'reading-the-behaviour-of-lions-in-the-wild',
    category: 'Field Observation',
    title: 'Reading the behaviour of lions in the wild',
    subtitle: 'Understanding posture, vocalisations, and pride dynamics in the tall oat-grass of the Maasai Mara.',
    date: 'June 2026',
    readTime: '7 min read',
    location: 'Mara North',
    coverImage: {
      src: '/images/mara-lioness-grass.jpg',
      alt: 'A wild African lioness walking calmly through tall golden oat-grass in the Maasai Mara at sunrise.',
      aspectRatio: '3 / 2',
    },
    excerpt:
      'Between long hours of rest lie subtle social cues—head rubs, contact calls, and deliberate shifts in pace that tell a pride’s next move.',
    body: [
      'To an untrained eye, a lioness walking through tall morning grass looks simple. In the field, every detail of her pace carries information: the height of her head, the rhythm of her stride, and whether she glances back toward cover.',
      'After an unsuccessful night hunt, a mother returning to hidden cubs moves with quiet economy—avoiding open ridges where hyenas might follow her scent trail, pausing to listen whenever crowned lapwings call ahead.',
      'By holding back on the track and reading those cues, guests learn to see not just a predator, but a careful parent navigating a complex landscape.',
    ],
  },
];
