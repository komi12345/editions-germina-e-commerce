import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Compass, ArrowRight } from 'lucide-react';

/**
 * EditorialLine - Aperçu de la ligne éditoriale
 * Affiché sur la page d'accueil avec lien vers la page complète
 */
export const EditorialLine = () => {
  return (
    <Card className="hover-lift">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Compass className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="font-playfair text-2xl">Ligne Éditoriale</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">
          Notre ligne éditoriale privilégie la qualité littéraire, l'authenticité des voix 
          et la diversité des perspectives. Nous publions des œuvres qui :
        </p>
        <ul className="space-y-2 text-sm text-muted-foreground mb-6">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Célèbrent la richesse de la culture francophone et africaine</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Explorent des thématiques universelles avec une sensibilité unique</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Offrent une expérience de lecture enrichissante et mémorable</span>
          </li>
        </ul>
        <Link to="/about">
          <Button variant="outline" className="w-full group">
            Découvrir notre vision
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};
