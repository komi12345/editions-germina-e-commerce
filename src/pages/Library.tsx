import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { books } from '@/data/books';
import { BookOpen, Lock } from 'lucide-react';

export const Library = () => {
  const { isAuthenticated, hasActiveSubscription } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Lock className="h-24 w-24 mx-auto mb-6 text-muted-foreground" />
          <h1 className="font-playfair text-3xl font-bold mb-4">
            Bibliothèque privée
          </h1>
          <p className="text-muted-foreground mb-6">
            Connectez-vous pour accéder à votre bibliothèque
          </p>
          <Button onClick={() => navigate('/account')}>
            Se connecter
          </Button>
        </div>
      </div>
    );
  }

  const purchases = JSON.parse(localStorage.getItem('germinal_purchases') || '[]');
  const hasSubscription = hasActiveSubscription();

  // User has access to all books if subscribed, otherwise only purchased books
  const accessibleBooks = hasSubscription 
    ? books 
    : books.filter(book => purchases.includes(book.id));

  const handleContinueReading = (bookId: string) => {
    navigate(`/reader/${bookId}`);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="mb-8">
          <h1 className="font-playfair text-4xl font-bold mb-2">Ma bibliothèque</h1>
          <p className="text-muted-foreground">
            {hasSubscription 
              ? 'Accès illimité à tout le catalogue' 
              : `${accessibleBooks.length} livre(s) disponible(s)`}
          </p>
        </div>

        {accessibleBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accessibleBooks.map((book) => {
              const readingProgress = JSON.parse(
                localStorage.getItem(`reading_progress_${book.id}`) || '{"page": 0}'
              );

              return (
                <Card key={book.id} className="overflow-hidden hover-lift">
                  <div className="aspect-[2/3] overflow-hidden">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-playfair text-lg font-semibold mb-1 line-clamp-2">
                      {book.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {book.author}
                    </p>
                    {readingProgress.page > 0 && (
                      <p className="text-xs text-muted-foreground mb-3">
                        Page {readingProgress.page} / {book.pages}
                      </p>
                    )}
                    <Button
                      variant="default"
                      size="sm"
                      className="w-full"
                      onClick={() => handleContinueReading(book.id)}
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      {readingProgress.page > 0 ? 'Continuer' : 'Commencer'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <BookOpen className="h-24 w-24 mx-auto mb-6 text-muted-foreground" />
            <h2 className="font-playfair text-2xl font-bold mb-4">
              Votre bibliothèque est vide
            </h2>
            <p className="text-muted-foreground mb-6">
              Achetez des livres ou souscrivez un abonnement pour commencer à lire
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => navigate('/catalogue')}>
                Parcourir le catalogue
              </Button>
              <Button variant="outline" onClick={() => navigate('/subscribe')}>
                Voir les abonnements
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
