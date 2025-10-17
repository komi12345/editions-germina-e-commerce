import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { books } from '@/data/books';
import { useCart } from '@/contexts/CartContext';
import { ShoppingCart, Package, Eye, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

/**
 * HomePhysicalList - Liste des livres physiques disponibles
 * Affichée sur la page d'accueil pour commander des livres papier
 */
export const HomePhysicalList = () => {
  const { addToCart } = useCart();
  const [selectedBooks, setSelectedBooks] = useState<Set<string>>(new Set());

  // Filtrer les livres avec stock disponible
  const physicalBooks = books.filter(book => book.stock && book.stock > 0);

  const handleAddToCart = (book: typeof books[0]) => {
    addToCart(book);
    setSelectedBooks(prev => new Set(prev).add(book.id));
    toast.success(`"${book.title}" ajouté au panier`);
    
    // Retirer l'indicateur après 2 secondes
    setTimeout(() => {
      setSelectedBooks(prev => {
        const newSet = new Set(prev);
        newSet.delete(book.id);
        return newSet;
      });
    }, 2000);
  };

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('fr-FR')} FCFA`;
  };

  if (physicalBooks.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <Package className="h-16 w-16 mx-auto mb-4 text-primary" />
          <h2 className="font-playfair text-4xl font-bold mb-4">Librairie Papier</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Commandez nos livres en version papier et recevez-les directement chez vous
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {physicalBooks.slice(0, 6).map((book) => (
            <Card key={book.id} className="hover-lift">
              <CardHeader>
                <div className="flex gap-4">
                  <img
                    src={book.cover}
                    alt={book.title}
                    className="w-20 h-28 object-cover rounded"
                  />
                  <div className="flex-1">
                    <CardTitle className="font-playfair text-lg line-clamp-2 mb-1">
                      {book.title}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {book.author}
                    </CardDescription>
                    <div className="flex items-center gap-2 mt-2">
                      {book.isNew && (
                        <Badge variant="default" className="text-xs">
                          Nouveauté
                        </Badge>
                      )}
                      {book.stock && book.stock > 0 ? (
                        <Badge variant="secondary" className="text-xs flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          En stock ({book.stock})
                        </Badge>
                      ) : (
                        <Badge variant="destructive" className="text-xs flex items-center gap-1">
                          <XCircle className="h-3 w-3" />
                          Épuisé
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {book.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(book.price)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {book.pages} pages
                  </span>
                </div>
                <div className="flex gap-2">
                  <Link to={`/book/${book.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full">
                      <Eye className="mr-2 h-4 w-4" />
                      Détails
                    </Button>
                  </Link>
                  <Button
                    variant={selectedBooks.has(book.id) ? 'secondary' : 'premium'}
                    size="sm"
                    className="flex-1"
                    onClick={() => handleAddToCart(book)}
                    disabled={!book.stock || book.stock === 0}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {selectedBooks.has(book.id) ? 'Ajouté' : 'Commander'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link to="/bookstore">
            <Button size="lg" variant="outline">
              <Package className="mr-2 h-5 w-5" />
              Voir toute la librairie
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
