// Collections des Éditions Germinale
export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  bookCount: number;
}

export const collections: Collection[] = [
  {
    id: 'germinale',
    name: 'Germinale',
    description: 'Notre collection phare qui célèbre les voix émergentes de la littérature francophone et africaine. Des œuvres audacieuses qui germent et fleurissent.',
    image: '/placeholder.svg',
    bookCount: 24,
  },
  {
    id: 'vie-et-espoir',
    name: 'Vie et Espoir',
    description: 'Des récits inspirants qui célèbrent la résilience humaine, l\'optimisme et la force de l\'esprit face aux défis de la vie.',
    image: '/placeholder.svg',
    bookCount: 18,
  },
  {
    id: 'jeunesse',
    name: 'Jeunesse',
    description: 'Littérature jeunesse et young adult qui éveille l\'imagination, transmet des valeurs et accompagne les jeunes lecteurs dans leur découverte du monde.',
    image: '/placeholder.svg',
    bookCount: 15,
  },
  {
    id: 'continuite',
    name: 'Continuité',
    description: 'Œuvres qui explorent les liens entre passé et présent, tradition et modernité, pour construire un pont entre les générations.',
    image: '/placeholder.svg',
    bookCount: 12,
  },
  {
    id: 'sauveur',
    name: 'Sauveur',
    description: 'Récits de transformation, de rédemption et de quête spirituelle qui touchent l\'âme et élèvent l\'esprit.',
    image: '/placeholder.svg',
    bookCount: 10,
  },
  {
    id: 'reussite-osee',
    name: 'Réussite Osée',
    description: 'Développement personnel et success stories qui inspirent l\'audace, l\'entrepreneuriat et la réalisation de soi.',
    image: '/placeholder.svg',
    bookCount: 14,
  },
  {
    id: 'masques-et-paroles',
    name: 'Masques et Paroles',
    description: 'Théâtre contemporain et classique qui donne voix aux personnages et explore la condition humaine à travers l\'art dramatique.',
    image: '/placeholder.svg',
    bookCount: 8,
  },
  {
    id: 'voix-insoumises',
    name: 'Voix Insoumises',
    description: 'Littérature engagée qui ose questionner, dénoncer et proposer de nouvelles perspectives sur les enjeux sociaux et politiques.',
    image: '/placeholder.svg',
    bookCount: 11,
  },
];

export const getCollectionById = (id: string): Collection | undefined => {
  return collections.find(collection => collection.id === id);
};
