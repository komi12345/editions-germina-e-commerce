import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookCard } from '@/components/BookCard';
import { AboutPreview } from '@/components/AboutPreview';
import { DirectorNote } from '@/components/DirectorNote';
import { EditorialLine } from '@/components/EditorialLine';
import { EventsPreview } from '@/components/EventsPreview';
import { HomePhysicalList } from '@/components/HomePhysicalList';
import { SubmitManuscriptSection } from '@/components/SubmitManuscriptSection';
import { books } from '@/data/books';
import { collections } from '@/data/collections';
import { BookOpen, Users, Sparkles, Facebook, Instagram, Linkedin } from 'lucide-react';
import { FaTiktok } from 'react-icons/fa';
import heroBg from '@/assets/hero-bg.jpg';

/**
 * Page d'accueil des Éditions Germinale
 * Structure : Hero → Abonnements → Collections → Sélection → Notre maison → CTA
 */
export const Home = () => {
  const featuredBooks = books.slice(0, 3);
  const featuredCollections = collections.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* 1. Hero Section - Image symbolisant la connaissance et les livres */}
      <section 
        className="relative h-[600px] flex items-center justify-center text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(18, 18, 18, 0.7), rgba(18, 18, 18, 0.85)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container animate-fade-in">
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
            Les Éditions Germinale
            <br />
            <span className="gradient-text">Un label de qualité et de professionnalisme</span>
          </h1>
          <p className="text-2xl font-semibold gradient-text mb-4">
            Les Éditions Germinale, un label de qualité et de professionnalisme !
          </p>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Romans, poésie, essais, théâtre : explorez notre catalogue d'œuvres francophones et africaines. 
            Lecture en ligne et abonnements illimités.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/catalogue">
              <Button size="lg" variant="premium">
                <BookOpen className="mr-2 h-5 w-5" />
                Explorer le catalogue
              </Button>
            </Link>
            <Link to="/subscribe">
              <Button size="lg" variant="outline">
                <Sparkles className="mr-2 h-5 w-5" />
                Découvrir nos abonnements
              </Button>
            </Link>
          </div>

          {/* Réseaux sociaux */}
          <div className="mt-12 flex justify-center gap-6">
            <a 
              href="https://www.tiktok.com/@les.editions.germinale" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="TikTok"
            >
              <FaTiktok className="h-6 w-6" />
            </a>
            <a 
              href="https://www.facebook.com/germinaledition" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6" />
            </a>
            <a 
              href="https://www.linkedin.com/company/les-editions-germinale1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="https://www.instagram.com/edit.germinale?igsh=YzljYTk1ODg3Zg==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Découvrir nos abonnements - Section CTA */}
      <section id="abonnements" className="py-20 bg-gradient-card">
        <div className="container text-center">
          <Sparkles className="h-16 w-16 mx-auto mb-6 text-primary" />
          <h2 className="font-playfair text-4xl font-bold mb-4">
            Découvrir nos abonnements
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Accédez à l'intégralité de notre catalogue avec nos formules d'abonnement flexibles. 
            Lecture illimitée, nouveautés en avant-première, et bien plus encore.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/subscribe">
              <Button size="lg" variant="premium">
                <Sparkles className="mr-2 h-5 w-5" />
                Voir les abonnements
              </Button>
            </Link>
            <Link to="/bookstore">
              <Button size="lg" variant="outline">
                <BookOpen className="mr-2 h-5 w-5" />
                Acheter à l'unité
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Collections */}
      <section id="collections" className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold mb-4">Nos Collections</h2>
            <p className="text-muted-foreground text-lg">
              Explorez nos collections thématiques soigneusement élaborées
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredCollections.map((collection, index) => (
              <Link 
                key={collection.id} 
                to="/collections"
                className="group"
              >
                <div 
                  className="bg-card p-6 rounded-lg hover-lift animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-full h-32 bg-gradient-card rounded-lg mb-4 flex items-center justify-center">
                    <BookOpen className="h-12 w-12 text-primary" />
                  </div>
                  <h3 className="font-playfair text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {collection.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {collection.description}
                  </p>
                  <p className="text-xs text-primary mt-2">
                    {collection.bookCount} ouvrages
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <Link to="/collections">
              <Button size="lg" variant="outline">
                Voir toutes les collections
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Sélection du moment */}
      <section id="selection" className="py-20 bg-card">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold mb-4">Sélection du moment</h2>
            <p className="text-muted-foreground text-lg">
              Nos coups de cœur et nouveautés à ne pas manquer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredBooks.map((book) => (
              <div key={book.id} className="animate-fade-in">
                <BookCard book={book} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/catalogue">
              <Button size="lg" variant="outline">
                Voir tout le catalogue
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Librairie papier - Livres physiques */}
      <div id="librairie-papier">
        <HomePhysicalList />
      </div>

      {/* 6. Contenus de la maison d'édition */}
      <section id="notre-maison" className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold mb-4">Notre Maison d'Édition</h2>
            <p className="text-muted-foreground text-lg">
              Découvrez notre vision, nos valeurs et nos événements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <AboutPreview />
            <DirectorNote />
            <EditorialLine />
            <EventsPreview />
          </div>
        </div>
      </section>

      {/* 7. Soumettre un manuscrit */}
      <section id="manuscrit" className="py-20 bg-card">
        <div className="container max-w-4xl">
          <SubmitManuscriptSection />
        </div>
      </section>

      {/* 8. CTA Final */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 animate-slide-up">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-2">Catalogue riche</h3>
              <p className="text-muted-foreground">
                Plus de 100 titres de littérature francophone et africaine, soigneusement sélectionnés.
              </p>
            </div>

            <div className="text-center p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-2">Excellence éditoriale</h3>
              <p className="text-muted-foreground">
                Un label de qualité et de professionnalisme reconnu dans le monde francophone.
              </p>
            </div>

            <div className="text-center p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-2">Auteurs émergents</h3>
              <p className="text-muted-foreground">
                Découvrez de nouveaux talents et soutenez la création littéraire contemporaine.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/about">
              <Button size="lg" variant="outline">
                En savoir plus sur notre maison
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
