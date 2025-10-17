import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, ArrowRight } from 'lucide-react';

/**
 * AboutPreview - Aperçu de la présentation de la maison d'édition
 * Affiché sur la page d'accueil avec lien vers la page complète
 */
export const AboutPreview = () => {
  return (
    <Card className="hover-lift">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <BookOpen className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="font-playfair text-2xl">Notre Maison</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">
          Les Éditions Germinale sont nées d'une passion pour la littérature francophone et africaine. 
          Nous sommes un label de qualité et de professionnalisme, engagés à promouvoir des voix 
          authentiques et des œuvres qui germent et fleurissent dans le cœur des lecteurs.
        </p>
        <p className="text-muted-foreground mb-6">
          Notre mission : découvrir, accompagner et diffuser des talents littéraires qui enrichissent 
          le patrimoine culturel francophone.
        </p>
        <Link to="/about">
          <Button variant="outline" className="w-full group">
            En savoir plus
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};
