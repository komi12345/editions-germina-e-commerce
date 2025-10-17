<<<<<<< HEAD
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { BookCard } from '@/components/BookCard';
import { books, Book } from '@/data/books';
import { Library } from 'lucide-react';

interface Collection {
  id: string;
  name: string;
  description: string;
  focus: string;
}

const collections: Collection[] = [
  {
    id: 'germinale',
    name: 'Germinale',
    description: 'Notre collection phare qui célèbre la littérature contemporaine africaine et francophone. Des voix audacieuses qui explorent les réalités sociales, culturelles et humaines de notre temps.',
    focus: 'Littérature contemporaine, romans sociaux, récits engagés'
  },
  {
    id: 'vie-et-espoir',
    name: 'Vie et Espoir',
    description: 'Des récits inspirants qui célèbrent la résilience humaine, l\'optimisme et la force de l\'esprit. Cette collection met en lumière des histoires de transformation et de dépassement.',
    focus: 'Témoignages, biographies inspirantes, récits de résilience'
  },
  {
    id: 'jeunesse',
    name: 'Jeunesse',
    description: 'Une collection dédiée aux jeunes lecteurs, avec des histoires captivantes qui éveillent l\'imagination, transmettent des valeurs positives et encouragent l\'amour de la lecture.',
    focus: 'Contes, romans jeunesse, littérature éducative'
  },
  {
    id: 'continuite',
    name: 'Continuité',
    description: 'Cette collection explore les liens entre passé et présent, tradition et modernité. Des œuvres qui interrogent notre héritage culturel et sa transmission aux générations futures.',
    focus: 'Romans historiques, mémoires, récits patrimoniaux'
  },
  {
    id: 'sauveur',
    name: 'Sauveur',
    description: 'Des récits puissants sur la rédemption, le pardon et la quête de sens. Cette collection aborde les dimensions spirituelles et philosophiques de l\'existence humaine.',
    focus: 'Romans philosophiques, récits spirituels, quêtes existentielles'
  },
  {
    id: 'reussite-osee',
    name: 'Réussite Osée',
    description: 'Biographies et essais sur l\'entrepreneuriat, le leadership et l\'innovation. Des histoires de parcours exceptionnels qui inspirent et motivent.',
    focus: 'Développement personnel, success stories, essais inspirants'
  },
  {
    id: 'masques-et-paroles',
    name: 'Masques et Paroles',
    description: 'Théâtre contemporain africain et francophone. Des pièces qui donnent voix aux non-dits, explorent les identités multiples et révèlent les vérités cachées derrière les apparences.',
    focus: 'Théâtre, monologues, pièces engagées'
  },
  {
    id: 'voix-insoumises',
    name: 'Voix Insoumises',
    description: 'Poésie rebelle et engagée. Cette collection accueille les plumes audacieuses qui défient les conventions, questionnent l\'ordre établi et expriment les voix marginalisées.',
    focus: 'Poésie engagée, slam, écriture militante'
  }
];

export const Collections = () => {
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);

  // Filter books by collection (for demo, we'll just show all books)
  // In a real implementation, books would have a collection property
  const getCollectionBooks = (collectionId: string): Book[] => {
    // This is a placeholder - in real app, filter by book.collection === collectionId
    return books.slice(0, 3);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="text-center mb-12">
          <Library className="h-16 w-16 mx-auto mb-4 text-primary" />
=======
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { collections } from '@/data/collections';
import { BookOpen, ArrowRight } from 'lucide-react';

/**
 * Page Collections - Présente les 8 collections des Éditions Germinale
 * Chaque collection a sa propre identité et regroupe des livres thématiques
 */
export const Collections = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* En-tête de la page */}
        <div className="text-center mb-12 animate-fade-in">
>>>>>>> 8ab1286 (Premier commit)
          <h1 className="font-playfair text-5xl font-bold mb-4">
            Nos Collections
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
<<<<<<< HEAD
            Chaque collection représente un univers littéraire unique, une vision éditoriale spécifique 
            qui guide notre sélection d'œuvres exceptionnelles.
          </p>
        </div>

        <div className="space-y-8">
          {collections.map((collection) => (
            <Card 
              key={collection.id}
              className="hover-lift cursor-pointer transition-all"
              onClick={() => setSelectedCollection(
                selectedCollection === collection.id ? null : collection.id
              )}
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="font-playfair text-3xl font-bold mb-2 gradient-text">
                      {collection.name}
                    </h2>
                    <p className="text-sm text-primary font-medium mb-4">
                      {collection.focus}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Library className="h-6 w-6 text-primary" />
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {collection.description}
                </p>

                {selectedCollection === collection.id && (
                  <div className="mt-8 pt-8 border-t animate-fade-in">
                    <h3 className="font-playfair text-xl font-semibold mb-6">
                      Ouvrages de la collection
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {getCollectionBooks(collection.id).map((book) => (
                        <BookCard key={book.id} book={book} />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground text-center mt-6 italic">
                      Note : Cette section affiche des exemples. La fonctionnalité complète de filtrage 
                      par collection sera ajoutée prochainement.
                    </p>
                  </div>
                )}

                <p className="text-sm text-muted-foreground mt-4 italic">
                  Cliquez pour {selectedCollection === collection.id ? 'masquer' : 'voir'} les ouvrages
                </p>
=======
            Découvrez nos collections thématiques, chacune portant une vision unique 
            de la littérature francophone et africaine
          </p>
        </div>

        {/* Grille des collections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Card 
              key={collection.id} 
              className="hover-lift animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-full h-48 bg-gradient-card rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                  <img 
                    src={collection.image} 
                    alt={collection.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardTitle className="font-playfair text-2xl">
                  {collection.name}
                </CardTitle>
                <CardDescription className="flex items-center gap-2 text-primary">
                  <BookOpen className="h-4 w-4" />
                  {collection.bookCount} {collection.bookCount > 1 ? 'ouvrages' : 'ouvrage'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {collection.description}
                </p>
                <Link to={`/collections/${collection.id}`}>
                  <Button variant="outline" className="w-full group">
                    Découvrir la collection
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
>>>>>>> 8ab1286 (Premier commit)
              </CardContent>
            </Card>
          ))}
        </div>

<<<<<<< HEAD
        <Card className="mt-12 bg-gradient-card">
          <CardContent className="p-8 text-center">
            <h2 className="font-playfair text-2xl font-bold mb-4">
              Une collection manque à notre catalogue ?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Nous sommes toujours à l'écoute de nos lecteurs et auteurs. 
              N'hésitez pas à nous faire part de vos suggestions pour enrichir notre offre éditoriale.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
=======
        {/* Section CTA */}
        <div className="mt-16 text-center bg-gradient-card p-12 rounded-lg">
          <h2 className="font-playfair text-3xl font-bold mb-4">
            Explorez toutes nos collections
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Chaque collection reflète notre engagement envers la diversité littéraire 
            et la promotion des talents francophones et africains
          </p>
          <Link to="/catalogue">
            <Button size="lg" variant="premium">
              <BookOpen className="mr-2 h-5 w-5" />
              Voir le catalogue complet
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
>>>>>>> 8ab1286 (Premier commit)
