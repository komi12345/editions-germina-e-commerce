import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { Check, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export const Subscribe = () => {
  const { isAuthenticated, updateUser, hasActiveSubscription } = useAuth();
  const navigate = useNavigate();

  const plans = [
    {
      id: 'monthly',
      name: 'Mensuel',
      price: 2500,
      duration: 'par mois',
      features: [
        'Accès illimité au catalogue',
        'Lecture sur tous vos appareils',
        'Nouveautés en avant-première',
        'Sans engagement',
      ],
    },
    {
      id: 'quarterly',
      name: 'Trimestriel',
      price: 6500,
      duration: 'par trimestre',
      popular: true,
      savings: 'Économisez 13%',
      features: [
        'Tous les avantages Mensuel',
        'Accès prioritaire aux événements',
        'Newsletter exclusive',
        'Badge membre premium',
      ],
    },
    {
      id: 'annual',
      name: 'Annuel',
      price: 22000,
      duration: 'par an',
      savings: 'Économisez 27%',
      features: [
        'Tous les avantages Trimestriel',
        'Rencontres avec les auteurs',
        'Éditions limitées offertes',
        'Meilleur rapport qualité-prix',
      ],
    },
  ];

  const handleSubscribe = (planId: string) => {
    if (!isAuthenticated) {
      toast.error('Veuillez vous connecter pour souscrire un abonnement');
      navigate('/account');
      return;
    }

    // Calculate expiration date
    let expiresAt = new Date();
    if (planId === 'monthly') {
      expiresAt.setMonth(expiresAt.getMonth() + 1);
    } else if (planId === 'quarterly') {
      expiresAt.setMonth(expiresAt.getMonth() + 3);
    } else if (planId === 'annual') {
      expiresAt.setFullYear(expiresAt.getFullYear() + 1);
    }

    // Update user subscription
    updateUser({
      subscription: {
        plan: planId as 'monthly' | 'quarterly' | 'annual',
        expiresAt: expiresAt.toISOString(),
      },
    });

    toast.success('Abonnement activé avec succès !');
    navigate('/library');
  };

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('fr-FR')} FCFA`;
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-5xl font-bold mb-4">
            Nos abonnements
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Accédez à l'intégralité de notre catalogue littéraire. 
            Lisez sans limite, découvrez sans cesse.
          </p>
        </div>

        {hasActiveSubscription() && (
          <div className="max-w-xl mx-auto mb-8">
            <Card className="bg-primary/10 border-primary">
              <CardContent className="p-6 text-center">
                <Sparkles className="h-8 w-8 mx-auto mb-3 text-primary" />
                <p className="font-semibold">
                  Vous avez déjà un abonnement actif
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Profitez de votre accès illimité à tout le catalogue
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card 
              key={plan.id}
              className={plan.popular ? 'border-primary shadow-gold relative' : ''}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Le plus populaire
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-playfair text-2xl">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-xs">
                  {plan.savings && (
                    <span className="text-primary font-semibold">{plan.savings}</span>
                  )}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{formatPrice(plan.price)}</span>
                  <span className="text-muted-foreground ml-2">{plan.duration}</span>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  variant={plan.popular ? 'premium' : 'default'}
                  size="lg"
                  className="w-full"
                  onClick={() => handleSubscribe(plan.id)}
                >
                  Choisir {plan.name}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-16 text-center">
          <h2 className="font-playfair text-3xl font-bold mb-6">
            Pourquoi s'abonner ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">📚 Catalogue illimité</h3>
                <p className="text-sm text-muted-foreground">
                  Accédez à plus de 100 œuvres littéraires sans restriction
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">✨ Nouveautés exclusives</h3>
                <p className="text-sm text-muted-foreground">
                  Découvrez les nouvelles publications en avant-première
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">📱 Multi-appareils</h3>
                <p className="text-sm text-muted-foreground">
                  Lisez sur ordinateur, tablette ou smartphone
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">🎭 Événements culturels</h3>
                <p className="text-sm text-muted-foreground">
                  Participez à nos rencontres avec les auteurs
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
