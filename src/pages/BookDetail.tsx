import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getBookById } from '@/data/books';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { ShoppingCart, BookOpen, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { hasActiveSubscription } = useAuth();
  const [showPreview, setShowPreview] = useState(false);

  const book = id ? getBookById(id) : undefined;

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Livre introuvable</h1>
          <Button onClick={() => navigate('/catalogue')}>
            Retour au catalogue
          </Button>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('fr-FR')} FCFA`;
  };

  const handleAddToCart = () => {
    addToCart(book);
    toast.success(`"${book.title}" ajouté au panier`);
  };

  const handleReadPreview = () => {
    setShowPreview(true);
  };

  const handleReadFull = () => {
    // Check if user has purchased this book (stored in localStorage)
    const purchases = JSON.parse(localStorage.getItem('germinal_purchases') || '[]');
    const hasPurchased = purchases.includes(book.id);

    if (hasPurchased || hasActiveSubscription()) {
      navigate(`/reader/${book.id}`);
    } else {
      toast.error('Vous devez acheter ce livre ou souscrire un abonnement pour le lire.');
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/catalogue')}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour au catalogue
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Book Cover */}
          <div className="animate-fade-in">
            <img
              src={book.cover}
              alt={book.title}
              className="w-full max-w-md mx-auto rounded-lg shadow-elegant"
            />
          </div>

          {/* Book Info */}
          <div className="space-y-6 animate-slide-up">
            <div>
              <div className="text-sm text-primary font-medium uppercase tracking-wider mb-2">
                {book.category}
              </div>
              <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-3">
                {book.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-4">{book.author}</p>
              <p className="text-2xl font-semibold text-primary">
                {formatPrice(book.price)}
              </p>
            </div>

            <div>
              <h2 className="font-semibold text-lg mb-2">Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                {book.description}
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{book.pages} pages</span>
            </div>

            <div className="space-y-3">
              <Button 
                size="lg" 
                className="w-full"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Ajouter au panier
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="w-full"
                onClick={handleReadPreview}
              >
                <BookOpen className="mr-2 h-5 w-5" />
                Aperçu gratuit
              </Button>
            </div>

            {/* Excerpt Preview */}
            {showPreview && (
              <Card className="animate-fade-in">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Extrait</h3>
                  <p className="text-muted-foreground italic leading-relaxed">
                    {book.excerpt}
                  </p>
                  <Button 
                    variant="link" 
                    className="mt-4 p-0"
                    onClick={handleReadFull}
                  >
                    Lire la suite →
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
