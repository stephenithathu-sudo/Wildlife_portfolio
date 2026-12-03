export interface PrintEdition {
  id: string;
  title: string;
  photographSrc: string;
  photographAlt: string;
  aspectRatio: '16 / 9' | '3 / 2' | '3 / 4';
  location: string;
  editionSize: number;
  remaining: number;
  paper: string;
  sizes: {
    label: string;
    dimensions: string;
    priceUsd: number;
  }[];
  storyNote: string;
}

export const PRINT_EDITIONS: PrintEdition[] = [
  {
    id: 'print-amboseli',
    title: 'First Light Beneath Kilimanjaro',
    photographSrc: '/images/hero-amboseli-elephants.jpg',
    photographAlt: 'Fine-art print of a matriarch elephant and calf in Amboseli at dawn.',
    aspectRatio: '16 / 9',
    location: 'Amboseli Basin, Kenya',
    editionSize: 15,
    remaining: 6,
    paper: 'Hahnemühle Photo Rag 308gsm · Archival Pigment',
    sizes: [
      { label: 'Collector', dimensions: '60 × 34 cm (24 × 13 in)', priceUsd: 480 },
      { label: 'Gallery', dimensions: '90 × 51 cm (35 × 20 in)', priceUsd: 820 },
      { label: 'Museum', dimensions: '120 × 68 cm (47 × 27 in)', priceUsd: 1350 },
    ],
    storyNote:
      'Signed, titled, and numbered in pencil on the verso. Printed with a generous 5 cm archival border.',
  },
  {
    id: 'print-leopard',
    title: 'Fever Tree Vigil, Laikipia',
    photographSrc: '/images/conservancy-leopard-acacia.jpg',
    photographAlt: 'Fine-art print of an African leopard resting on a fever-tree acacia branch.',
    aspectRatio: '3 / 4',
    location: 'Ol Pejeta Conservancy',
    editionSize: 12,
    remaining: 4,
    paper: 'Hahnemühle Photo Rag 308gsm · Archival Pigment',
    sizes: [
      { label: 'Collector', dimensions: '45 × 60 cm (18 × 24 in)', priceUsd: 460 },
      { label: 'Gallery', dimensions: '68 × 90 cm (27 × 35 in)', priceUsd: 790 },
      { label: 'Museum', dimensions: '90 × 120 cm (35 × 47 in)', priceUsd: 1280 },
    ],
    storyNote:
      'Each print includes a signed certificate of authenticity and field note detailing the sighting.',
  },
  {
    id: 'print-lioness',
    title: 'Oat-Grass Crossing at Sunrise',
    photographSrc: '/images/mara-lioness-grass.jpg',
    photographAlt: 'Fine-art print of a wild lioness walking through golden oat-grass in the Maasai Mara.',
    aspectRatio: '3 / 2',
    location: 'Mara North Conservancy',
    editionSize: 15,
    remaining: 9,
    paper: 'Hahnemühle Photo Rag Baryta 315gsm · Archival Pigment',
    sizes: [
      { label: 'Collector', dimensions: '60 × 40 cm (24 × 16 in)', priceUsd: 450 },
      { label: 'Gallery', dimensions: '90 × 60 cm (35 × 24 in)', priceUsd: 780 },
      { label: 'Museum', dimensions: '120 × 80 cm (47 × 31 in)', priceUsd: 1250 },
    ],
    storyNote:
      'Ten percent of every edition directly supports community ranger patrols in Mara North and Laikipia.',
  },
  {
    id: 'print-pelicans',
    title: 'Silver Mist Over Nakuru',
    photographSrc: '/images/nakuru-pelicans-mist.jpg',
    photographAlt: 'Fine-art print of great white pelicans gliding over Lake Nakuru in dawn mist.',
    aspectRatio: '16 / 9',
    location: 'Lake Nakuru, Rift Valley',
    editionSize: 20,
    remaining: 11,
    paper: 'Hahnemühle Photo Rag 308gsm · Archival Pigment',
    sizes: [
      { label: 'Collector', dimensions: '60 × 34 cm (24 × 13 in)', priceUsd: 420 },
      { label: 'Gallery', dimensions: '90 × 51 cm (35 × 20 in)', priceUsd: 740 },
    ],
    storyNote:
      'Shipped unframed in an archival tube from Nairobi or framed to order in untreated Kenyan cedar.',
  },
];
