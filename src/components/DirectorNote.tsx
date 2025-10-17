import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Quote, ArrowRight } from 'lucide-react';

/**
 * DirectorNote - Extrait du mot du directeur
 * Affiché sur la page d'accueil avec lien vers la page complète
 */
export const DirectorNote = () => {
  return (
    <Card className="hover-lift bg-gradient-card">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Quote className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="font-playfair text-2xl">Mot du Directeur</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <blockquote className="italic text-muted-foreground mb-4 border-l-4 border-primary pl-4">
          "Chaque livre que nous publions est une graine plantée dans le jardin de la culture. 
          Notre rôle est de cultiver ces graines avec soin, passion et professionnalisme, 
          pour qu'elles deviennent des arbres majestueux qui offrent leur ombre et leurs fruits 
          aux générations futures."
        </blockquote>
        <p className="text-sm text-muted-foreground mb-6">
          — Direction des Éditions Germinale
        </p>
        <Link to="/about">
          <Button variant="outline" className="w-full group">
            Lire le message complet
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};
