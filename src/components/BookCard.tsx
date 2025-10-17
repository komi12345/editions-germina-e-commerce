import { Link } from 'react-router-dom';
import { Book } from '@/data/books';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(book);
    toast.success(`"${book.title}" ajouté au panier`);
  };

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('fr-FR')} FCFA`;
  };

  return (
    <Link to={`/book/${book.id}`}>
      <Card className="h-full group cursor-pointer">
        <div className="aspect-[2/3] overflow-hidden relative">
          <img 
            src={book.cover} 
            alt={book.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {/* Badges */}
          <div className="absolute top-2 right-2 flex flex-col gap-2">
            {book.isNew && (
              <Badge variant="default" className="shadow-lg">
                Nouveauté
              </Badge>
            )}
            {book.isUpcoming && (
              <Badge variant="secondary" className="shadow-lg">
                À paraître
              </Badge>
            )}
          </div>
          <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <Button variant="secondary" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Voir détails
            </Button>
          </div>
        </div>
        
        <CardContent className="p-4">
          <div className="mb-1 text-xs text-primary font-medium uppercase tracking-wider">
            {book.category}
          </div>
          <h3 className="font-playfair text-lg font-semibold mb-1 line-clamp-2">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
          <p className="text-sm text-foreground font-semibold">
            {formatPrice(book.price)}
          </p>
        </CardContent>
        
        <CardFooter className="p-4 pt-0">
          <Button 
            variant="default" 
            size="sm" 
            className="w-full"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Ajouter au panier
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
};
