export interface FieldNote {
  id: string;
  number: string;
  topic: string;
  title: string;
  species: string;
  region: string;
  season: string;
  summary: string;
  observation: string;
  guideTakeaway: string;
  relatedImage?: {
    src: string;
    alt: string;
    aspectRatio: '16 / 9' | '3 / 2' | '3 / 4';
  };
}

export const FIELD_NOTES: FieldNote[] = [
  {
    id: 'alarm-calls-as-a-map',
    number: 'Note 01',
    topic: 'Acoustic Ecology',
    title: 'Reading Vervet & Baboon Alarm Calls in Riverine Woodland',
    species: 'Panthera pardus & Cercopithecus pygerythrus',
    region: 'Laikipia Riverine Belt',
    season: 'Dry Season (July – October)',
    summary:
      'Before you ever see a leopard in thick fever-tree woodland, the canopy tells you where to look—and how high.',
    observation:
      'Vervets produce distinct acoustic alarm calls for aerial raptors, snakes, and terrestrial predators such as leopards. When an entire troop climbs to the outer crown of an acacia and stares downward at a forty-five-degree angle while barking rhythmically, a cat is almost certainly resting in the lower forks or moving along the bank below.',
    guideTakeaway:
      'Stop the vehicle thirty metres short of the troop’s line of sight, switch off the engine, and scan the horizontal fever-tree limbs rather than the ground.',
    relatedImage: {
      src: '/images/conservancy-leopard-acacia.jpg',
      alt: 'African leopard resting on a fever-tree acacia branch in dappled dusk light.',
      aspectRatio: '3 / 4',
    },
  },
  {
    id: 'wild-dog-greeting-rituals',
    number: 'Note 02',
    topic: 'Pack Behaviour',
    title: 'The Pre-Hunt Greeting Ritual of Painted Wolves',
    species: 'Lycaon pictus',
    region: 'Laikipia Plateau',
    season: 'Early Morning / Dusk',
    summary:
      'Why African wild dogs twitter, sneeze, and rally together before leaving the den or kopje.',
    observation:
      'Wild dogs are obligate cooperative hunters. Before moving off, pack members engage in an energetic rally—touching muzzles, emitting high-pitched bird-like twitters, and producing sharp nasal sneezes. Recent field studies and decades of guide observation confirm that these sneezes act as a quorum vote: once enough dominant and subordinate adults sneeze, the pack departs together.',
    guideTakeaway:
      'Never position a vehicle between the rally site and the open valley they are facing; they will almost always travel down-slope toward their first listening post.',
    relatedImage: {
      src: '/images/laikipia-wild-dogs.jpg',
      alt: 'Three African wild dogs alert on a granite kopje overlooking misty woodland.',
      aspectRatio: '3 / 2',
    },
  },
  {
    id: 'thermals-and-wetland-flight',
    number: 'Note 03',
    topic: 'Wetland Dynamics',
    title: 'Why Pelicans Skim inches Above Glassy Alkaline Water',
    species: 'Pelecanus onocrotalus',
    region: 'Rift Valley Soda Lakes',
    season: 'Dawn (06:15 – 07:00)',
    summary:
      'Understanding ground effect aerodynamics in early morning waterbird flight.',
    observation:
      'At dawn, cool air sits undisturbed over Lake Nakuru before solar heating generates vertical thermals. Great white pelicans commute across the lake in tight echelons barely a wing-chord above the surface, using the cushion of compressed air between their wings and the water—known as ground effect—to reduce induced drag and conserve energy.',
    guideTakeaway:
      'Watch the far shoreline rather than the open sky in the first twenty minutes after sunrise; birds in ground effect are easily missed if you scan too high.',
    relatedImage: {
      src: '/images/nakuru-pelicans-mist.jpg',
      alt: 'Great white pelicans gliding over still glassy water of Lake Nakuru at dawn.',
      aspectRatio: '16 / 9',
    },
  },
  {
    id: 'identifying-grevy-vs-plains-zebra',
    number: 'Note 04',
    topic: 'Species Identification',
    title: 'Distinguishing Grevy’s Zebra in the Northern Rangelands',
    species: 'Equus grevyi',
    region: 'Samburu & Buffalo Springs',
    season: 'Year-round',
    summary:
      'Three reliable field markers to tell endangered Grevy’s zebra apart from plains zebra at a distance.',
    observation:
      'In southern Laikipia and Samburu, both species occasionally overlap. Grevy’s zebra can be identified immediately by three traits: narrow, closely spaced vertical stripes that stop cleanly at a pure white belly; a bold dark dorsal stripe bordered by white along the rump; and large, rounded, mule-like ears adapted to dispersing heat and picking up sound across open scrub.',
    guideTakeaway:
      'Notice also their social structure: unlike plains zebras that live in tight family harems, Grevy’s zebras form looser associations around territorial stallions and water sources.',
  },
];
