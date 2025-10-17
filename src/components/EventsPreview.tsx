import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, ArrowRight, MapPin } from 'lucide-react';

/**
 * EventsPreview - Aperçu des événements à venir
 * Affiché sur la page d'accueil avec lien vers la page complète
 */
export const EventsPreview = () => {
  // Événements à venir (placeholder - à remplacer par des données réelles)
  const upcomingEvents = [
    {
      id: '1',
      title: 'Salon du Livre de Lomé 2025',
      date: '15-20 Nov 2025',
      location: 'Lomé, Togo',
      type: 'Salon',
    },
    {
      id: '2',
      title: 'Atelier d\'écriture créative',
      date: '1-15 Déc 2025',
      location: 'Agoè Fiovi',
      type: 'Atelier',
    },
  ];

  return (
    <Card className="hover-lift">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Calendar className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="font-playfair text-2xl">Événements</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 mb-6">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="border-l-2 border-primary pl-4">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="font-semibold">{event.title}</h4>
                <Badge variant="secondary" className="text-xs">
                  {event.type}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Calendar className="h-3 w-3" />
                {event.date}
              </p>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <MapPin className="h-3 w-3" />
                {event.location}
              </p>
            </div>
          ))}
        </div>
        <Link to="/news?category=evenement">
          <Button variant="outline" className="w-full group">
            Voir tous les événements
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};
