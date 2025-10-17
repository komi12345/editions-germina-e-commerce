<<<<<<< HEAD
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookCard } from '@/components/BookCard';
import { books } from '@/data/books';
import { Store, Smartphone, CreditCard, Truck, Package, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Bookstore = () => {
  const featuredBooks = books.slice(0, 6);

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <div className="text-center mb-12">
          <Store className="h-16 w-16 mx-auto mb-4 text-primary" />
          <h1 className="font-playfair text-5xl font-bold mb-4">
            Nos Librairies
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Découvrez nos deux espaces de vente : la librairie physique Germinale et notre e-librairie en ligne
          </p>
        </div>

        {/* Germinale e-Librairie */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="font-playfair text-4xl font-bold mb-2">
              <span className="gradient-text">Germinale e-Librairie</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Versions numériques • Accès immédiat • Prix en FCFA
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredBooks.map((book) => (
              <div key={book.id} className="relative">
                <BookCard book={book} />
                <Badge className="absolute top-4 right-4 bg-primary/90">
                  Numérique
                </Badge>
              </div>
            ))}
          </div>

          <div className="text-center mb-8">
            <Link to="/catalogue">
              <Button size="lg" variant="premium">
                Voir tout le catalogue numérique
              </Button>
            </Link>
          </div>

          {/* Modes de paiement e-librairie */}
          <Card className="bg-gradient-card">
            <CardHeader>
              <CardTitle className="text-center">Modes de paiement en ligne</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Smartphone className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Mobile Money</h3>
                  <p className="text-sm text-muted-foreground">
                    MTN, Moov, Flooz - Paiement instantané sécurisé
                  </p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CreditCard className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Carte bancaire</h3>
                  <p className="text-sm text-muted-foreground">
                    Visa, Mastercard - Paiement sécurisé SSL
                  </p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CreditCard className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Virement bancaire</h3>
                  <p className="text-sm text-muted-foreground">
                    Coordonnées bancaires disponibles à la commande
                  </p>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-primary/5 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">
                  <strong>Accès immédiat :</strong> Vos livres numériques sont disponibles dans votre bibliothèque 
                  dès validation du paiement
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Librairie Germinale (physique) */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="font-playfair text-4xl font-bold mb-2">
              Librairie Germinale
            </h2>
            <p className="text-muted-foreground text-lg">
              Versions papier • En boutique et livraison
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-primary" />
                  Notre point de vente
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Adresse</h3>
                    <p className="text-muted-foreground">
                      Agoè Fiovi, Lomé<br />
                      Boîte postale : 20BP238 Lomé - Togo
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Horaires</h3>
                    <p className="text-muted-foreground text-sm">
                      Lundi - Vendredi : 9h - 18h<br />
                      Samedi : 10h - 16h<br />
                      Dimanche : Fermé
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold mb-2">Contact</h3>
                    <p className="text-muted-foreground text-sm">
                      <strong>Tél :</strong> <a href="tel:+22893439359" className="hover:text-primary">(+228) 93 43 93 59</a><br />
                      <strong>Email :</strong> <a href="mailto:edit.germinale@gmail.com" className="hover:text-primary">edit.germinale@gmail.com</a>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Truck className="h-6 w-6 text-primary" />
                  Livraison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <div className="flex items-start gap-3 mb-3">
                      <Package className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-1">Livraison à Lomé</h3>
                        <p className="text-sm text-muted-foreground">
                          Frais : 1 500 FCFA<br />
                          Délai : 24-48h
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <div className="flex items-start gap-3 mb-3">
                      <Truck className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-1">Livraison nationale</h3>
                        <p className="text-sm text-muted-foreground">
                          Frais : 3 000 - 5 000 FCFA selon la ville<br />
                          Délai : 3-5 jours ouvrés
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <h3 className="font-semibold mb-2">Paiement à la livraison</h3>
                    <p className="text-sm text-muted-foreground">
                      Payez en espèces ou par Mobile Money directement au livreur
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Librairies partenaires */}
        <section>
          <Card className="bg-gradient-card">
            <CardHeader>
              <CardTitle className="text-center text-2xl">Librairies partenaires</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground mb-6">
                Retrouvez également nos ouvrages chez nos partenaires libraires à travers le pays
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                <div className="p-4 bg-background rounded-lg border text-center">
                  <h3 className="font-semibold mb-1">Librairie Bon Pasteur</h3>
                  <p className="text-sm text-muted-foreground">Lomé Centre</p>
                </div>
                
                <div className="p-4 bg-background rounded-lg border text-center">
                  <h3 className="font-semibold mb-1">Librairie du Savoir</h3>
                  <p className="text-sm text-muted-foreground">Kara</p>
                </div>
                
                <div className="p-4 bg-background rounded-lg border text-center">
                  <h3 className="font-semibold mb-1">Espace Culturel Akodessewa</h3>
                  <p className="text-sm text-muted-foreground">Lomé</p>
                </div>
                
                <div className="p-4 bg-background rounded-lg border text-center">
                  <h3 className="font-semibold mb-1">Plus de partenaires à venir</h3>
                  <p className="text-sm text-muted-foreground">Contactez-nous</p>
                </div>
              </div>
              
              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground italic">
                  Vous êtes libraire et souhaitez distribuer nos ouvrages ? 
                  <Link to="/contact" className="text-primary hover:underline ml-1">
                    Contactez-nous
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};
=======
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Download, ShoppingCart, MapPin, Phone, Mail, Package, Eye, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { books } from '@/data/books';
import { useCart } from '@/contexts/CartContext';

/**
 * Page Librairie - Propose deux modes d'achat :
 * 1. Librairie physique (livres papier)
 * 2. E-librairie (livres numériques avec packs et promos)
 */
export const Bookstore = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [selectedTab, setSelectedTab] = useState('physical');
    const [selectedBooks, setSelectedBooks] = useState<Set<string>>(new Set());

    // Filtrer les livres avec stock disponible
    const physicalBooks = books.filter(book => book.stock && book.stock > 0);

    // Packs numériques disponibles
    const digitalPacks = [
        {
            id: 'pack-decouverte',
            name: 'Pack Découverte',
            description: '5 livres numériques de votre choix',
            price: 35000,
            discount: 15,
            originalPrice: 42500,
        },
        {
            id: 'pack-passion',
            name: 'Pack Passion',
            description: '10 livres numériques + 2 offerts',
            price: 65000,
            discount: 20,
            originalPrice: 85000,
        },
        {
            id: 'pack-collection',
            name: 'Pack Collection',
            description: '20 livres numériques + 5 offerts',
            price: 120000,
            discount: 25,
            originalPrice: 170000,
        },
    ];

    const handlePurchase = (packName: string) => {
        toast.success(`${packName} ajouté au panier !`);
    };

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

    return (
        <div className="min-h-screen py-12">
            <div className="container">
                {/* En-tête */}
                <div className="text-center mb-12 animate-fade-in">
                    <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-primary" />
                    <h1 className="font-playfair text-5xl font-bold mb-4">
                        Notre Librairie
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        Choisissez votre mode de lecture : version papier en librairie physique
                        ou version numérique avec nos packs avantageux
                    </p>
                </div>

                {/* Onglets Physique / Numérique */}
                <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
                    <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
                        <TabsTrigger value="physical" className="flex items-center gap-2">
                            <BookOpen className="h-4 w-4" />
                            Librairie Physique
                        </TabsTrigger>
                        <TabsTrigger value="digital" className="flex items-center gap-2">
                            <Download className="h-4 w-4" />
                            E-Librairie
                        </TabsTrigger>
                    </TabsList>

                    {/* Contenu : Librairie Physique */}
                    <TabsContent value="physical" className="animate-fade-in">
                        <div className="max-w-4xl mx-auto">
                            <Card className="mb-8">
                                <CardHeader>
                                    <CardTitle className="font-playfair text-3xl">
                                        Visitez notre librairie à Lomé
                                    </CardTitle>
                                    <CardDescription>
                                        Découvrez nos ouvrages en version papier et profitez de conseils personnalisés
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {/* Informations de contact */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                                <MapPin className="h-6 w-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold mb-1">Adresse</h3>
                                                <p className="text-sm text-muted-foreground">
                                                    Agoè Fiovi, Lomé<br />
                                                    BP : 20BP238 Lomé - Togo
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                                <Phone className="h-6 w-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold mb-1">Téléphone</h3>
                                                <a
                                                    href="tel:+22893439359"
                                                    className="text-sm text-muted-foreground hover:text-primary"
                                                >
                                                    (+228) 93 43 93 59
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                                <Mail className="h-6 w-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold mb-1">Email</h3>
                                                <a
                                                    href="mailto:edit.germinale@gmail.com"
                                                    className="text-sm text-muted-foreground hover:text-primary"
                                                >
                                                    edit.germinale@gmail.com
                                                </a>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                                <Package className="h-6 w-6 text-primary" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold mb-1">Horaires</h3>
                                                <p className="text-sm text-muted-foreground">
                                                    Lun - Ven : 9h - 18h<br />
                                                    Sam : 10h - 16h
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Avantages librairie physique */}
                                    <div className="bg-gradient-card p-6 rounded-lg">
                                        <h3 className="font-playfair text-xl font-semibold mb-4">
                                            Pourquoi visiter notre librairie ?
                                        </h3>
                                        <ul className="space-y-2 text-sm text-muted-foreground">
                                            <li className="flex items-start gap-2">
                                                <span className="text-primary mt-1">✓</span>
                                                <span>Conseils personnalisés de nos libraires passionnés</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="text-primary mt-1">✓</span>
                                                <span>Feuilletez les livres avant d'acheter</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="text-primary mt-1">✓</span>
                                                <span>Rencontres et dédicaces avec les auteurs</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="text-primary mt-1">✓</span>
                                                <span>Événements littéraires réguliers</span>
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="text-primary mt-1">✓</span>
                                                <span>Commandes spéciales possibles</span>
                                            </li>
                                        </ul>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Contenu : E-Librairie */}
                    <TabsContent value="digital" className="animate-fade-in">
                        <div className="max-w-5xl mx-auto">
                            {/* Packs numériques */}
                            <div className="mb-12">
                                <h2 className="font-playfair text-3xl font-bold text-center mb-8">
                                    Nos Packs Numériques
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    {digitalPacks.map((pack) => (
                                        <Card key={pack.id} className="hover-lift relative">
                                            {pack.discount > 0 && (
                                                <Badge
                                                    className="absolute -top-3 -right-3 z-10"
                                                    variant="destructive"
                                                >
                                                    -{pack.discount}%
                                                </Badge>
                                            )}
                                            <CardHeader>
                                                <CardTitle className="font-playfair text-2xl">
                                                    {pack.name}
                                                </CardTitle>
                                                <CardDescription>
                                                    {pack.description}
                                                </CardDescription>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="mb-6">
                                                    {pack.discount > 0 && (
                                                        <p className="text-sm text-muted-foreground line-through mb-1">
                                                            {pack.originalPrice.toLocaleString()} FCFA
                                                        </p>
                                                    )}
                                                    <p className="text-3xl font-bold text-primary">
                                                        {pack.price.toLocaleString()} FCFA
                                                    </p>
                                                </div>
                                                <Button
                                                    className="w-full"
                                                    variant="premium"
                                                    onClick={() => handlePurchase(pack.name)}
                                                >
                                                    <ShoppingCart className="mr-2 h-4 w-4" />
                                                    Acheter ce pack
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </div>

                            {/* Section Librairie Papier avec articles */}
                            <div className="mb-12">
                                <h2 className="font-playfair text-3xl font-bold text-center mb-4">
                                    Librairie Papier
                                </h2>
                                <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
                                    Commandez nos livres en version papier et recevez-les directement chez vous
                                </p>

                                {physicalBooks.length > 0 ? (
                                    <>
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
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                className="flex-1"
                                                                onClick={() => navigate(`/book/${book.id}`)}
                                                            >
                                                                <Eye className="mr-2 h-4 w-4" />
                                                                Détails
                                                            </Button>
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
                                    </>
                                ) : (
                                    <Card className="bg-gradient-card text-center">
                                        <CardContent className="pt-8">
                                            <Package className="h-16 w-16 mx-auto mb-4 text-primary" />
                                            <p className="text-muted-foreground mb-6">
                                                Aucun livre papier disponible pour le moment.
                                            </p>
                                        </CardContent>
                                    </Card>
                                )}
                            </div>

                            {/* Avantages version numérique */}
                            <Card className="bg-gradient-card">
                                <CardHeader>
                                    <CardTitle className="font-playfair text-2xl">
                                        Avantages de la version numérique
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="flex items-start gap-3">
                                            <Download className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                            <div>
                                                <h4 className="font-semibold mb-1">Accès instantané</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Téléchargez et lisez immédiatement après l'achat
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <BookOpen className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                            <div>
                                                <h4 className="font-semibold mb-1">Lecture multi-supports</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Lisez sur ordinateur, tablette ou smartphone
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <Package className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                            <div>
                                                <h4 className="font-semibold mb-1">Packs économiques</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Jusqu'à 25% de réduction sur nos packs
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3">
                                            <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                            <div>
                                                <h4 className="font-semibold mb-1">Accessible partout</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    Emportez votre bibliothèque où que vous soyez
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
};
>>>>>>> 8ab1286 (Premier commit)
