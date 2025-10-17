// Mock data for Éditions Germinal books
import book1 from "@/assets/book-1.jpg";
import book2 from "@/assets/book-2.jpg";
import book3 from "@/assets/book-3.jpg";
import book4 from "@/assets/book-4.jpg";
import book5 from "@/assets/book-5.jpg";
import book6 from "@/assets/book-6.jpg";

export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'roman' | 'poésie' | 'essai' | 'nouvelle' | 'théâtre' | 'conte' | 'développement-personnel' | 'autobiographie' | 'autre';
  price: number; // Prix en FCFA
  cover: string;
  excerpt: string;
  description: string;
  pages: number;
  content: string[]; // Contenu du livre pour le lecteur
  collection?: string; // Collection à laquelle appartient le livre
  isNew?: boolean; // Badge "Nouveauté"
  isUpcoming?: boolean; // Badge "À paraître"
  publishDate?: string; // Date de publication
  stock?: number; // Stock disponible pour livres physiques
}

export const books: Book[] = [
  {
    id: '1',
    title: 'Le Souffle des Ancêtres',
    author: 'Amina Kourouma',
    category: 'roman',
    price: 8500,
    cover: book1,
    description: 'Un récit poignant qui explore les racines africaines et la transmission de la mémoire ancestrale à travers trois générations.',
    excerpt: 'Dans la chaleur étouffante de l\'après-midi, le vieux sage réunit les enfants du village sous le grand baobab. « Écoutez bien, leur dit-il, car je vais vous raconter l\'histoire de nos ancêtres... »',
    pages: 324,
    collection: 'germinale',
    isNew: true,
    stock: 15,
    content: [
      'Dans la chaleur étouffante de l\'après-midi, le vieux sage réunit les enfants du village sous le grand baobab. « Écoutez bien, leur dit-il, car je vais vous raconter l\'histoire de nos ancêtres... »\n\nLe soleil descendait lentement sur l\'horizon, teintant le ciel d\'orange et de pourpre. Les enfants s\'installèrent en cercle, les yeux brillants d\'anticipation.',
      'Chapitre 1 - Les Racines\n\nIl était une fois, dans un temps où les dieux marchaient encore parmi les hommes, un village prospère au bord du grand fleuve...',
      // ... plus de pages (contenu complet uniquement accessible après achat/abonnement)
    ],
  },
  {
    id: '2',
    title: 'Murmures de l\'Aube',
    author: 'Jean Corpaur',
    category: 'poésie',
    price: 6000,
    cover: book2,
    description: 'Un recueil de poèmes délicats qui capturent la beauté éphémère des premières lueurs du jour et la mélancolie de l\'existence.',
    excerpt: 'L\'aube se lève, timide et fragile,\nDans le silence d\'un monde endormi.\nLes oiseaux chantent leur hymne gracile,\nEt la lumière caresse la nuit qui s\'enfuit.',
    pages: 156,
    collection: 'germinale',
    stock: 8,
    content: [
      'L\'aube se lève, timide et fragile,\nDans le silence d\'un monde endormi.\nLes oiseaux chantent leur hymne gracile,\nEt la lumière caresse la nuit qui s\'enfuit.\n\nPremière partie - Éveil',
      'Poème I - Le Premier Rayon\n\nQuand le soleil effleure l\'horizon...',
    ],
  },
  {
    id: '3',
    title: 'Chemins de Pensée',
    author: 'Dr. Atispan Bor',
    category: 'essai',
    price: 9500,
    cover: book3,
    description: 'Une exploration philosophique profonde sur la nature de la conscience et les voies de la connaissance dans le monde contemporain.',
    excerpt: 'Qu\'est-ce que penser ? Cette question apparemment simple ouvre un abîme vertigineux de réflexions sur la nature même de notre existence...',
    pages: 412,
    collection: 'continuite',
    stock: 12,
    content: [
      'Qu\'est-ce que penser ? Cette question apparemment simple ouvre un abîme vertigineux de réflexions sur la nature même de notre existence...\n\nIntroduction\n\nDans cet essai, nous explorerons les différentes dimensions de la pensée humaine.',
      'Chapitre 1 - La Conscience et l\'Être\n\nDepuis Descartes jusqu\'aux neurosciences modernes...',
    ],
  },
  {
    id: '4',
    title: 'L\'Ombre du Baobab',
    author: 'Avin Eliris',
    category: 'roman',
    price: 7800,
    cover: book4,
    description: 'Un roman contemporain puissant qui dépeint la vie dans un village africain moderne, entre traditions et aspirations nouvelles.',
    excerpt: 'Le baobab millénaire dominait la place du village comme un gardien silencieux. Sous son ombre généreuse, Kofi attendait, le cœur battant...',
    pages: 298,
    collection: 'vie-et-espoir',
    isNew: true,
    stock: 20,
    content: [
      'Le baobab millénaire dominait la place du village comme un gardien silencieux. Sous son ombre généreuse, Kofi attendait, le cœur battant...\n\nPrologue\n\nTout a commencé le jour où les étrangers sont arrivés au village.',
      'Chapitre 1 - Le Visiteur\n\nLe camion souleva un nuage de poussière rouge...',
    ],
  },
  {
    id: '5',
    title: 'Les Fils du Fleuve',
    author: 'Frilcfoling Historical',
    category: 'roman',
    price: 8200,
    cover: book5,
    description: 'Une saga historique épique qui retrace l\'histoire d\'une famille de pêcheurs sur trois siècles, le long du grand fleuve Niger.',
    excerpt: 'En 1720, sur les rives du grand fleuve, la famille Diallo posait les fondations de ce qui deviendrait une dynastie de navigateurs...',
    pages: 487,
    collection: 'continuite',
    stock: 10,
    content: [
      'En 1720, sur les rives du grand fleuve, la famille Diallo posait les fondations de ce qui deviendrait une dynastie de navigateurs...\n\nLivre I - Les Origines (1720-1780)',
      'Chapitre 1 - Le Fondateur\n\nMamadou Diallo contemplait le fleuve majestueux...',
    ],
  },
  {
    id: '6',
    title: 'Échos Urbains',
    author: 'Tyerina C.',
    category: 'nouvelle',
    price: 5500,
    cover: book6,
    description: 'Un recueil de nouvelles urbaines qui capture la vie trépidante des grandes villes africaines modernes avec sensibilité et humour.',
    excerpt: 'Les néons de la ville s\'allumaient un à un, comme des étoiles terrestres. Dans la foule pressée, chaque passant portait une histoire...',
    pages: 214,
    collection: 'voix-insoumises',
    isUpcoming: true,
    publishDate: '2025-11-15',
    stock: 0,
    content: [
      'Les néons de la ville s\'allumaient un à un, comme des étoiles terrestres. Dans la foule pressée, chaque passant portait une histoire...\n\nNouvelle 1 - Le Taxi de Minuit',
      'Il était minuit passé quand Amadou prit son dernier client...',
    ],
  },
];

export const categories = [
  'roman', 
  'poésie', 
  'essai', 
  'nouvelle', 
  'théâtre', 
  'conte', 
  'développement-personnel', 
  'autobiographie', 
  'autre'
] as const;

export const getBookById = (id: string): Book | undefined => {
  return books.find(book => book.id === id);
};

export const getBooksByCategory = (category: string): Book[] => {
  return books.filter(book => book.category === category);
};

export const searchBooks = (query: string): Book[] => {
  const lowerQuery = query.toLowerCase();
  return books.filter(
    book =>
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery) ||
      book.description.toLowerCase().includes(lowerQuery)
  );
};
