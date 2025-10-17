import { Card, CardContent } from '@/components/ui/card';
import { Building2, User, BookText, Calendar } from 'lucide-react';

export const OurHouse = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-5xl">
        <div className="text-center mb-12">
          <Building2 className="h-16 w-16 mx-auto mb-4 text-primary" />
          <h1 className="font-playfair text-5xl font-bold mb-4">
            Notre Maison
          </h1>
          <p className="text-2xl gradient-text font-semibold mb-4">
            Les Éditions Germinale, un label de qualité et de professionnalisme !
          </p>
          <p className="text-xl text-muted-foreground">
            Découvrez qui nous sommes et ce qui nous anime
          </p>
        </div>

        {/* Qui sommes-nous */}
        <section className="mb-16">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-playfair text-3xl font-bold mb-4">Qui sommes-nous ?</h2>
                </div>
              </div>
              
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-4">
                  Les <strong className="text-foreground">Éditions Germinale</strong> sont une maison d'édition littéraire 
                  créée avec la mission de promouvoir la littérature francophone et africaine de qualité. 
                  Nous nous engageons à découvrir et accompagner des auteurs talentueux dont les voix 
                  enrichissent le paysage littéraire contemporain.
                </p>
                <p className="mb-4">
                  Notre nom, "Germinale", symbolise la germination, la croissance et le renouveau. 
                  Comme une graine qui germe pour devenir un arbre majestueux, nous cultivons les talents 
                  littéraires et permettons aux histoires de s'épanouir et de toucher les cœurs et les esprits.
                </p>
                <p>
                  Avec un engagement ferme envers le professionnalisme, la qualité éditoriale et 
                  l'innovation, nous offrons à nos auteurs un accompagnement personnalisé et à nos lecteurs 
                  des œuvres soigneusement sélectionnées qui reflètent la richesse et la diversité 
                  de la création littéraire.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Mot du Directeur */}
        <section className="mb-16">
          <Card className="bg-gradient-card">
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-playfair text-3xl font-bold mb-2">Mot du Directeur</h2>
                  <p className="text-sm text-muted-foreground">Un engagement pour l'excellence</p>
                </div>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <blockquote className="border-l-4 border-primary pl-6 italic text-lg mb-6">
                  "La littérature est un pont entre les cultures, un miroir de nos sociétés 
                  et un phare qui éclaire l'avenir. Aux Éditions Germinale, nous croyons au pouvoir 
                  transformateur des mots et à la nécessité de donner une voix à ceux qui ont 
                  des histoires à raconter."
                </blockquote>
                
                <p className="text-muted-foreground mb-4">
                  Depuis notre création, notre vision est restée constante : offrir une plateforme 
                  d'excellence aux auteurs francophones et africains, tout en garantissant à nos lecteurs 
                  des œuvres de la plus haute qualité littéraire.
                </p>
                
                <p className="text-muted-foreground mb-4">
                  Nous sommes fiers d'avoir publié des dizaines d'auteurs talentueux et de continuer 
                  à découvrir de nouvelles voix qui enrichissent notre catalogue. Notre engagement 
                  envers le professionnalisme et l'équité pour nos auteurs fait de nous un partenaire 
                  de confiance dans l'industrie éditoriale.
                </p>
                
                <p className="text-muted-foreground">
                  Je vous invite à explorer notre catalogue, à découvrir nos collections et à partager 
                  avec nous cette passion pour la littérature qui nous anime chaque jour.
                </p>
                
                <div className="mt-6 pt-6 border-t">
                  <p className="font-semibold text-foreground">— La Direction</p>
                  <p className="text-sm text-muted-foreground">Éditions Germinale</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Ligne éditoriale */}
        <section className="mb-16">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <BookText className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-playfair text-3xl font-bold mb-4">Ligne éditoriale</h2>
                </div>
              </div>
              
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-4">
                  Notre ligne éditoriale s'articule autour de trois piliers fondamentaux :
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
                  <div className="bg-background p-6 rounded-lg border">
                    <h3 className="font-playfair text-xl font-semibold text-foreground mb-3">Excellence</h3>
                    <p className="text-sm">
                      Nous sélectionnons uniquement des œuvres qui démontrent une maîtrise 
                      littéraire exceptionnelle et une originalité dans l'approche narrative.
                    </p>
                  </div>
                  
                  <div className="bg-background p-6 rounded-lg border">
                    <h3 className="font-playfair text-xl font-semibold text-foreground mb-3">Diversité</h3>
                    <p className="text-sm">
                      Nous valorisons la pluralité des voix, des genres et des perspectives 
                      qui reflètent la richesse de la francophonie.
                    </p>
                  </div>
                  
                  <div className="bg-background p-6 rounded-lg border">
                    <h3 className="font-playfair text-xl font-semibold text-foreground mb-3">Pertinence</h3>
                    <p className="text-sm">
                      Nous privilégions les œuvres qui résonnent avec les enjeux contemporains 
                      tout en respectant l'intemporalité de la grande littérature.
                    </p>
                  </div>
                </div>
                
                <p>
                  Nos collections thématiques permettent d'explorer différents aspects de l'expérience humaine, 
                  de l'introspection personnelle aux grandes questions sociétales, en passant par l'imaginaire 
                  et la créativité sans limites.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Événements */}
        <section>
          <Card>
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-playfair text-3xl font-bold mb-4">Événements</h2>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-6 py-2">
                  <h3 className="font-semibold text-lg mb-1">Salon du Livre de Lomé 2025</h3>
                  <p className="text-sm text-muted-foreground mb-2">15-17 Mars 2025 • Centre des Congrès, Lomé</p>
                  <p className="text-sm text-muted-foreground">
                    Retrouvez-nous au Salon du Livre pour rencontrer nos auteurs, découvrir nos nouveautés 
                    et participer à des séances de dédicaces.
                  </p>
                </div>
                
                <div className="border-l-4 border-primary/50 pl-6 py-2">
                  <h3 className="font-semibold text-lg mb-1">Rencontre littéraire mensuelle</h3>
                  <p className="text-sm text-muted-foreground mb-2">Chaque dernier samedi du mois</p>
                  <p className="text-sm text-muted-foreground">
                    Discussions autour des œuvres de notre catalogue avec les auteurs et les lecteurs passionnés.
                  </p>
                </div>
                
                <div className="border-l-4 border-primary/50 pl-6 py-2">
                  <h3 className="font-semibold text-lg mb-1">Ateliers d'écriture</h3>
                  <p className="text-sm text-muted-foreground mb-2">À venir • Dates à confirmer</p>
                  <p className="text-sm text-muted-foreground">
                    Ateliers animés par nos auteurs pour perfectionner votre art de l'écriture.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};