import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

export const Cart = () => {
  const { items, removeFromCart, clearCart, getTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('fr-FR')} FCFA`;
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error('Veuillez vous connecter pour finaliser votre achat');
      navigate('/account');
      return;
    }

    // Simulate payment
    const purchases = JSON.parse(localStorage.getItem('germinal_purchases') || '[]');
    items.forEach(item => {
      if (!purchases.includes(item.book.id)) {
        purchases.push(item.book.id);
      }
    });
    localStorage.setItem('germinal_purchases', JSON.stringify(purchases));

    toast.success('Paiement effectué avec succès ! Les livres sont disponibles dans votre bibliothèque.');
    clearCart();
    navigate('/library');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-24 w-24 mx-auto mb-6 text-muted-foreground" />
          <h1 className="font-playfair text-3xl font-bold mb-4">Votre panier est vide</h1>
          <p className="text-muted-foreground mb-6">
            Découvrez notre catalogue et ajoutez des livres à votre panier.
          </p>
          <Link to="/catalogue">
            <Button size="lg">
              Parcourir le catalogue
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <h1 className="font-playfair text-4xl font-bold mb-8">Panier</h1>

        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <Card key={item.book.id}>
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <img
                    src={item.book.cover}
                    alt={item.book.title}
                    className="w-24 h-32 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-playfair text-xl font-semibold mb-1">
                      {item.book.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {item.book.author}
                    </p>
                    <p className="font-semibold text-primary">
                      {formatPrice(item.book.price)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.book.id)}
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-card">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-2xl font-bold text-primary">
                {formatPrice(getTotal())}
              </span>
            </div>
            <Button 
              size="lg" 
              className="w-full" 
              onClick={handleCheckout}
              variant="premium"
            >
              Finaliser l'achat
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Paiement simulé - Les livres seront ajoutés à votre bibliothèque
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
