// Actualités des Éditions Germinale
export interface NewsArticle {
  id: string;
  title: string;
  category: 'nouveaute' | 'evenement' | 'distinction' | 'blog';
  date: string;
  excerpt: string;
  content: string;
  image: string;
  author?: string;
}

export const newsArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'Nouvelle publication : "Les Échos du Sahel"',
    category: 'nouveaute',
    date: '2025-10-10',
    excerpt: 'Découvrez le nouveau roman de Fatou Diallo qui nous transporte dans les paysages envoûtants du Sahel.',
    content: 'Nous sommes fiers d\'annoncer la publication de "Les Échos du Sahel", le dernier roman de Fatou Diallo. Cette œuvre magistrale nous plonge dans l\'univers fascinant des communautés sahéliennes...',
    image: '/placeholder.svg',
    author: 'Équipe éditoriale',
  },
  {
    id: '2',
    title: 'Salon du Livre de Lomé 2025',
    category: 'evenement',
    date: '2025-10-05',
    excerpt: 'Les Éditions Germinale seront présentes au Salon du Livre de Lomé du 15 au 20 novembre 2025.',
    content: 'Retrouvez-nous au stand B12 lors du Salon du Livre de Lomé. Rencontres avec nos auteurs, dédicaces et offres spéciales vous attendent !',
    image: '/placeholder.svg',
  },
  {
    id: '3',
    title: 'Prix Littéraire Africain pour "Le Souffle des Ancêtres"',
    category: 'distinction',
    date: '2025-09-28',
    excerpt: 'Amina Kourouma remporte le prestigieux Prix Littéraire Africain 2025 pour son roman "Le Souffle des Ancêtres".',
    content: 'C\'est avec une immense fierté que nous célébrons cette reconnaissance. Le jury a salué "une œuvre d\'une profondeur exceptionnelle qui honore la mémoire ancestrale".',
    image: '/placeholder.svg',
  },
  {
    id: '4',
    title: 'L\'importance de la lecture chez les jeunes',
    category: 'blog',
    date: '2025-09-20',
    excerpt: 'Réflexion sur le rôle crucial de la littérature dans l\'éducation et le développement des jeunes générations.',
    content: 'Dans un monde de plus en plus digitalisé, la lecture reste un pilier fondamental de l\'éducation. Découvrez pourquoi il est essentiel d\'encourager nos jeunes à lire...',
    image: '/placeholder.svg',
    author: 'Dr. Kofi Mensah',
  },
  {
    id: '5',
    title: 'Atelier d\'écriture créative - Inscriptions ouvertes',
    category: 'evenement',
    date: '2025-09-15',
    excerpt: 'Participez à notre atelier d\'écriture créative animé par des auteurs reconnus. Places limitées !',
    content: 'Du 1er au 15 décembre 2025, rejoignez notre atelier d\'écriture créative. Un programme intensif pour développer votre plume et libérer votre créativité.',
    image: '/placeholder.svg',
  },
  {
    id: '6',
    title: 'Lancement de la collection "Voix Insoumises"',
    category: 'nouveaute',
    date: '2025-09-10',
    excerpt: 'Une nouvelle collection dédiée à la littérature engagée et aux voix qui osent questionner.',
    content: 'Nous sommes ravis de lancer "Voix Insoumises", une collection qui donnera la parole aux auteurs engagés qui n\'ont pas peur de bousculer les conventions...',
    image: '/placeholder.svg',
  },
];

export const getNewsByCategory = (category: string): NewsArticle[] => {
  return newsArticles.filter(article => article.category === category);
};

export const getNewsById = (id: string): NewsArticle | undefined => {
  return newsArticles.find(article => article.id === id);
};
