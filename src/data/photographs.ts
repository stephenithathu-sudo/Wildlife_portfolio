export type WildlifeCategory = 'All photographs' | 'Mammals' | 'Birds' | 'Reptiles';

export interface PhotographExif {
  camera?: string;
  lens?: string;
  focalLength?: string;
  aperture?: string;
  shutterSpeed?: string;
  iso?: string;
}

export interface Photograph {
  id: string;
  title: string;
  src: string;
  alt: string;
  aspectRatio: '16 / 9' | '3 / 2' | '3 / 4';
  category: Exclude<WildlifeCategory, 'All photographs'>;
  ecosystem: 'Savanna' | 'Woodland' | 'Arid North' | 'Wetlands';
  species: string;
  caption: string;
  location?: string;
  date?: string;
  year: string;
  technical: string;
  fieldContext: string;
  exif?: PhotographExif;
  featuredOnHome?: boolean;
}

export const PHOTOGRAPHS: Photograph[] = [
  {
    id: 'amboseli-matriarch',
    title: 'First Light Across the Basin',
    src: '/images/hero-amboseli-elephants.jpg',
    alt: 'A matriarch African elephant and her calf walking across dusty savanna at dawn with a snow-capped mountain in the distant mist.',
    aspectRatio: '16 / 9',
    category: 'Mammals',
    ecosystem: 'Savanna',
    species: 'African Savanna Elephant (Loxodonta africana)',
    caption: 'A matriarch and calf crossing open acacia flats at sunrise.',
    location: 'Southern Kenya',
    year: '[Year placeholder]',
    technical: 'Telephoto zoom · Early morning light',
    fieldContext:
      'Observed quietly from a stationary vehicle at the edge of the open plains as the family moved toward permanent water.',
    featuredOnHome: true,
  },
  {
    id: 'laikipia-leopard',
    title: 'Fever Tree Vigil',
    src: '/images/conservancy-leopard-acacia.jpg',
    alt: 'A wild African leopard resting along a yellow-barked fever-tree acacia branch in dappled dusk light, full body and tail visible.',
    aspectRatio: '3 / 4',
    category: 'Mammals',
    ecosystem: 'Woodland',
    species: 'African Leopard (Panthera pardus)',
    caption: 'Resting in the dappled shade of a fever-tree acacia at dusk.',
    location: 'Central Kenya',
    year: '[Year placeholder]',
    technical: 'Telephoto prime · Late afternoon light',
    fieldContext:
      'Located by listening to vervet monkey alarm calls along a wooded drainage line before waiting quietly at a respectful distance.',
    featuredOnHome: true,
  },
  {
    id: 'mara-lioness',
    title: 'Oat-Grass Crossing',
    src: '/images/mara-lioness-grass.jpg',
    alt: 'A wild African lioness walking calmly through tall golden oat-grass at sunrise.',
    aspectRatio: '3 / 2',
    category: 'Mammals',
    ecosystem: 'Savanna',
    species: 'African Lion (Panthera leo)',
    caption: 'Moving steadily through tall golden grass in warm morning light.',
    location: 'Southwestern Kenya',
    year: '[Year placeholder]',
    technical: 'Telephoto prime · Sunrise side-light',
    fieldContext:
      'Photographed from an established track as the lioness crossed an open grassland ridge after dawn.',
    featuredOnHome: true,
  },
  {
    id: 'samburu-grevy',
    title: 'Red Earth & Overcast Stripes',
    src: '/images/samburu-grevy-zebra.jpg',
    alt: 'Two Grevy’s zebras standing alert on dry red-earth scrubland under soft overcast morning light.',
    aspectRatio: '3 / 2',
    category: 'Mammals',
    ecosystem: 'Arid North',
    species: 'Grevy’s Zebra (Equus grevyi)',
    caption: 'Alert on dry red-earth scrubland under soft overcast skies.',
    location: 'Northern Kenya',
    year: '[Year placeholder]',
    technical: 'Telephoto zoom · Overcast morning light',
    fieldContext:
      'Soft cloud cover evened out the contrast between the narrow stripes and the iron-rich soil of the northern rangelands.',
    featuredOnHome: true,
  },
  {
    id: 'laikipia-wild-dogs',
    title: 'Granite Kopje Watch',
    src: '/images/laikipia-wild-dogs.jpg',
    alt: 'Three African wild dogs standing alert on a lichen-covered granite outcrop overlooking misty woodland at dawn.',
    aspectRatio: '3 / 2',
    category: 'Mammals',
    ecosystem: 'Woodland',
    species: 'African Wild Dog (Lycaon pictus)',
    caption: 'Three pack members scanning the valley from a granite outcrop at dawn.',
    location: 'Central Kenya',
    year: '[Year placeholder]',
    technical: 'Telephoto prime · First light',
    fieldContext:
      'Observed from a distance on higher ground as the pack paused to survey the misty woodland below.',
  },
  {
    id: 'nakuru-pelicans',
    title: 'Silver Mist Over Still Water',
    src: '/images/nakuru-pelicans-mist.jpg',
    alt: 'Great white pelicans gliding low in formation over still glassy lake water at dawn in silver mist.',
    aspectRatio: '16 / 9',
    category: 'Birds',
    ecosystem: 'Wetlands',
    species: 'Great White Pelican (Pelecanus onocrotalus)',
    caption: 'Gliding low over glassy Rift Valley water before morning thermals rise.',
    location: 'Rift Valley, Kenya',
    year: '[Year placeholder]',
    technical: 'Telephoto zoom · Dawn mist',
    fieldContext:
      'A small group commuting inches above the calm lake surface shortly after sunrise.',
  },
];

export const PORTRAIT_ASSET = {
  src: '/images/guide-portrait-field.jpg',
  alt: 'Danson Mwangi standing beside a safari Land Cruiser in warm late-afternoon savanna light, holding a telephoto camera.',
  aspectRatio: '3 / 4' as const,
};
