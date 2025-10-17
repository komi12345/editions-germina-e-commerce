<<<<<<< HEAD
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Newspaper, Calendar, Award, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: 'parution' | 'evenement' | 'prix' | 'auteur';
  excerpt: string;
  image?: string;
}

const newsArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'Nouvelle parution : "Les Échos du Temps" de Marie Kouassi',
    date: '15 Février 2025',
    category: 'parution',
    excerpt: 'Nous sommes fiers d\'annoncer la sortie du dernier roman de Marie Kouassi, une fresque historique captivante qui explore trois générations d\'une famille togolaise entre 1960 et nos jours.'
  },
  {
    id: '2',
    title: 'Prix Littéraire Germinal 2025 : Appel à candidatures',
    date: '10 Février 2025',
    category: 'prix',
    excerpt: 'Le Prix Littéraire Germinal récompense chaque année une œuvre de fiction francophone exceptionnelle. Les manuscrits peuvent être soumis jusqu\'au 30 avril 2025. Dotation : 5 000 000 FCFA.'
  },
  {
    id: '3',
    title: 'Rencontre avec Amina Kourouma au Salon du Livre',
    date: '5 Février 2025',
    category: 'evenement',
    excerpt: 'L\'auteure du best-seller "Le Souffle des Ancêtres" animera une conférence sur l\'écriture romanesque et dédicacera son ouvrage le samedi 17 mars au stand des Éditions Germinale.'
  },
  {
    id: '4',
    title: '"Murmures de l\'Aube" remporte le Prix de Poésie Francophone',
    date: '28 Janvier 2025',
    category: 'prix',
    excerpt: 'Le recueil de Jean Corpaur, publié aux Éditions Germinale, a été primé lors de la cérémonie annuelle du Prix de Poésie Francophone à Paris. Une reconnaissance méritée pour ce poète talentueux.'
  },
  {
    id: '5',
    title: 'Lancement de la collection "Voix Insoumises"',
    date: '20 Janvier 2025',
    category: 'parution',
    excerpt: 'Notre nouvelle collection dédiée à la poésie engagée et au slam accueille ses trois premiers titres. Découvrez des voix audacieuses qui bousculent les conventions.'
  },
  {
    id: '6',
    title: 'Portrait d\'auteur : Dr. Atispan Bor, philosophe et essayiste',
    date: '15 Janvier 2025',
    category: 'auteur',
    excerpt: 'Rencontre avec l\'auteur de "Chemins de Pensée", un essai philosophique remarquable qui interroge la nature de la conscience dans le monde contemporain.'
  }
];

const categoryConfig = {
  parution: { label: 'Nouvelle parution', icon: BookOpen, color: 'bg-primary/20 text-primary' },
  evenement: { label: 'Événement', icon: Calendar, color: 'bg-blue-500/20 text-blue-400' },
  prix: { label: 'Prix & distinctions', icon: Award, color: 'bg-yellow-500/20 text-yellow-400' },
  auteur: { label: 'Portrait d\'auteur', icon: Newspaper, color: 'bg-purple-500/20 text-purple-400' }
};

export const News = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-5xl">
        <div className="text-center mb-12">
=======
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { newsArticles } from '@/data/news';
import { Calendar, User, Newspaper, Award, PartyPopper, BookOpen } from 'lucide-react';

/**
 * Page Actualités - Affiche les nouveautés, événements, distinctions et articles de blog
 * des Éditions Germinale
 */
export const News = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filtrer les articles par catégorie
  const filteredNews = selectedCategory === 'all' 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory);

  // Fonction pour obtenir l'icône selon la catégorie
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'nouveaute':
        return <BookOpen className="h-4 w-4" />;
      case 'evenement':
        return <PartyPopper className="h-4 w-4" />;
      case 'distinction':
        return <Award className="h-4 w-4" />;
      case 'blog':
        return <Newspaper className="h-4 w-4" />;
      default:
        return <Newspaper className="h-4 w-4" />;
    }
  };

  // Fonction pour obtenir le label de la catégorie
  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'nouveaute':
        return 'Nouveauté';
      case 'evenement':
        return 'Événement';
      case 'distinction':
        return 'Distinction';
      case 'blog':
        return 'Blog';
      default:
        return category;
    }
  };

  // Formater la date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* En-tête */}
        <div className="text-center mb-12 animate-fade-in">
>>>>>>> 8ab1286 (Premier commit)
          <Newspaper className="h-16 w-16 mx-auto mb-4 text-primary" />
          <h1 className="font-playfair text-5xl font-bold mb-4">
            Actualités
          </h1>
<<<<<<< HEAD
          <p className="text-xl text-muted-foreground">
            Suivez les dernières nouvelles de la maison Germinale : parutions, événements, prix littéraires
          </p>
        </div>

        <div className="space-y-8">
          {newsArticles.map((article) => {
            const config = categoryConfig[article.category];
            const CategoryIcon = config.icon;

            return (
              <Card key={article.id} className="hover-lift transition-all">
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${config.color}`}>
                      <CategoryIcon className="h-7 w-7" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <Badge variant="outline" className="mb-2">
                          {config.label}
                        </Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {article.date}
                        </span>
                      </div>
                      
                      <h2 className="font-playfair text-2xl font-bold mb-3">
                        {article.title}
                      </h2>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Newsletter CTA */}
        <Card className="mt-12 bg-gradient-card">
          <CardContent className="p-8 text-center">
            <h2 className="font-playfair text-2xl font-bold mb-4">
              Ne manquez aucune actualité
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Inscrivez-vous à notre newsletter pour recevoir nos dernières parutions, 
              événements et informations exclusives directement dans votre boîte mail.
            </p>
            <Link to="/#newsletter">
              <Button size="lg" variant="premium">
                S'inscrire à la newsletter
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
=======
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Restez informés de nos nouveautés, événements littéraires, 
            prix et distinctions, et découvrez nos articles de blog
          </p>
        </div>

        {/* Filtres par catégorie */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
          >
            Toutes les actualités
          </Button>
          <Button
            variant={selectedCategory === 'nouveaute' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('nouveaute')}
          >
            <BookOpen className="mr-2 h-4 w-4" />
            Nouveautés
          </Button>
          <Button
            variant={selectedCategory === 'evenement' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('evenement')}
          >
            <PartyPopper className="mr-2 h-4 w-4" />
            Événements
          </Button>
          <Button
            variant={selectedCategory === 'distinction' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('distinction')}
          >
            <Award className="mr-2 h-4 w-4" />
            Distinctions
          </Button>
          <Button
            variant={selectedCategory === 'blog' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('blog')}
          >
            <Newspaper className="mr-2 h-4 w-4" />
            Blog
          </Button>
        </div>

        {/* Liste des articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((article, index) => (
            <Card 
              key={article.id} 
              className="hover-lift animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-full h-48 bg-gradient-card rounded-lg mb-4 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    {getCategoryIcon(article.category)}
                    {getCategoryLabel(article.category)}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(article.date)}
                  </span>
                </div>
                <CardTitle className="font-playfair text-xl line-clamp-2">
                  {article.title}
                </CardTitle>
                {article.author && (
                  <CardDescription className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {article.author}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                  {article.excerpt}
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Lire la suite
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Message si aucun résultat */}
        {filteredNews.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              Aucune actualité dans cette catégorie pour le moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
>>>>>>> 8ab1286 (Premier commit)
