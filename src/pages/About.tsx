import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Heart, Users, Globe, Award, Calendar } from 'lucide-react';

/**
 * Page Notre Maison - Présente les Éditions Germinale
 * Sous-sections : Qui sommes-nous / Mot du Directeur / Ligne éditoriale / Événements
 */
export const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-5xl">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="font-playfair text-5xl font-bold mb-4">
            Notre Maison
          </h1>
          <p className="text-xl text-muted-foreground">
            Les Éditions Germinale, un label de qualité et de professionnalisme
          </p>
        </div>

        {/* Onglets pour les sous-sections */}
        <Tabs defaultValue="qui-sommes-nous" className="mb-12">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
            <TabsTrigger value="qui-sommes-nous">Qui sommes-nous</TabsTrigger>
            <TabsTrigger value="mot-directeur">Mot du Directeur</TabsTrigger>
            <TabsTrigger value="ligne-editoriale">Ligne éditoriale</TabsTrigger>
            <TabsTrigger value="evenements">Événements</TabsTrigger>
          </TabsList>

          {/* Qui sommes-nous */}
          <TabsContent value="qui-sommes-nous" className="animate-fade-in">
            <Card>
              <CardContent className="p-8">
                <h2 className="font-playfair text-3xl font-bold mb-6">Qui sommes-nous ?</h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg leading-relaxed mb-4">
                    Fondées en 2020, les <strong>Éditions Germinale</strong> sont nées d'une passion commune 
                    pour la littérature francophone et africaine. Notre maison d'édition s'est donnée 
                    pour mission de promouvoir des voix nouvelles et authentiques, de faire découvrir 
                    des récits qui résonnent avec notre époque tout en honorant nos racines culturelles.
                  </p>

                  <p className="text-lg leading-relaxed mb-4">
                    Le nom "Germinale" évoque le renouveau, la croissance et l'espoir. Comme les graines 
                    qui germent au printemps, nous croyons au pouvoir des mots pour transformer les esprits 
                    et cultiver de nouvelles perspectives. Notre catalogue reflète cette philosophie : 
                    des œuvres qui osent, qui questionnent, qui célèbrent la diversité de l'expérience humaine.
                  </p>

                  <p className="text-lg leading-relaxed">
                    Basées à Lomé, au Togo, nous rayonnons dans toute la francophonie et au-delà. 
                    Nous sommes fiers d'être un pont entre les auteurs africains et le monde, 
                    tout en restant profondément ancrés dans nos valeurs de qualité, d'intégrité 
                    et d'excellence littéraire.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Mot du Directeur */}
          <TabsContent value="mot-directeur" className="animate-fade-in">
            <Card>
              <CardContent className="p-8">
                <h2 className="font-playfair text-3xl font-bold mb-6">Mot du Directeur</h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-lg leading-relaxed italic mb-6">
                    "Chers lecteurs, chers auteurs, chers partenaires,"
                  </p>

                  <p className="text-lg leading-relaxed mb-4">
                    C'est avec une immense fierté et une profonde gratitude que je m'adresse à vous aujourd'hui. 
                    Depuis la création des Éditions Germinale, notre vision a toujours été claire : 
                    faire rayonner la littérature francophone et africaine dans toute sa richesse et sa diversité.
                  </p>

                  <p className="text-lg leading-relaxed mb-4">
                    Chaque livre que nous publions est le fruit d'un travail passionné, d'une collaboration 
                    étroite entre nos auteurs talentueux et notre équipe éditoriale dévouée. Nous ne nous 
                    contentons pas de publier des livres ; nous cultivons des voix, nous façonnons des récits, 
                    nous construisons des ponts entre les cultures et les générations.
                  </p>

                  <p className="text-lg leading-relaxed mb-4">
                    Notre engagement envers l'excellence n'est pas qu'un slogan. C'est une promesse que nous 
                    tenons chaque jour : offrir à nos lecteurs des œuvres de qualité, donner à nos auteurs 
                    les moyens de s'épanouir, et contribuer activement au développement de l'écosystème 
                    littéraire africain.
                  </p>

                  <p className="text-lg leading-relaxed mb-6">
                    Je vous invite à découvrir notre catalogue, à vous laisser emporter par les histoires 
                    que nous avons le privilège de partager avec vous, et à rejoindre notre communauté 
                    de passionnés de littérature.
                  </p>

                  <p className="text-lg leading-relaxed font-semibold">
                    Ensemble, faisons germer les idées et fleurir les talents.
                  </p>

                  <p className="text-muted-foreground mt-6">
                    [Nom du Directeur]<br />
                    Directeur des Éditions Germinale
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Ligne éditoriale */}
          <TabsContent value="ligne-editoriale" className="animate-fade-in">
            <Card>
              <CardContent className="p-8">
                <h2 className="font-playfair text-3xl font-bold mb-6">Notre Ligne Éditoriale</h2>
                <div className="prose prose-lg max-w-none mb-8">
                  <p className="text-lg leading-relaxed mb-4">
                    Les Éditions Germinale se distinguent par une ligne éditoriale exigeante et ouverte, 
                    qui privilégie la qualité littéraire, l'originalité des voix et la pertinence des propos.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-gradient-card">
                    <CardContent className="p-6">
                      <BookOpen className="h-8 w-8 text-primary mb-3" />
                      <h3 className="font-playfair text-xl font-semibold mb-3">Excellence littéraire</h3>
                      <p className="text-muted-foreground">
                        Nous recherchons des œuvres qui témoignent d'une maîtrise de la langue, 
                        d'une construction narrative solide et d'une profondeur thématique.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-card">
                    <CardContent className="p-6">
                      <Users className="h-8 w-8 text-primary mb-3" />
                      <h3 className="font-playfair text-xl font-semibold mb-3">Diversité des voix</h3>
                      <p className="text-muted-foreground">
                        Nous valorisons la pluralité des perspectives, des genres et des styles, 
                        en donnant la parole aux auteurs émergents comme aux plumes confirmées.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-card">
                    <CardContent className="p-6">
                      <Globe className="h-8 w-8 text-primary mb-3" />
                      <h3 className="font-playfair text-xl font-semibold mb-3">Ancrage africain</h3>
                      <p className="text-muted-foreground">
                        Tout en rayonnant à l'international, nous restons fidèles à nos racines 
                        africaines et à la promotion de la culture francophone du continent.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-card">
                    <CardContent className="p-6">
                      <Heart className="h-8 w-8 text-primary mb-3" />
                      <h3 className="font-playfair text-xl font-semibold mb-3">Engagement social</h3>
                      <p className="text-muted-foreground">
                        Nous encourageons les œuvres qui questionnent, qui éveillent les consciences 
                        et qui contribuent au débat d'idées dans nos sociétés.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Événements */}
          <TabsContent value="evenements" className="animate-fade-in">
            <Card>
              <CardContent className="p-8">
                <h2 className="font-playfair text-3xl font-bold mb-6">Nos Événements</h2>
                <div className="prose prose-lg max-w-none mb-8">
                  <p className="text-lg leading-relaxed">
                    Les Éditions Germinale organisent et participent régulièrement à des événements 
                    littéraires pour promouvoir la lecture, rencontrer nos lecteurs et célébrer 
                    la création littéraire.
                  </p>
                </div>

                <div className="space-y-6">
                  <Card className="bg-gradient-card">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Calendar className="h-8 w-8 text-primary flex-shrink-0" />
                        <div>
                          <h3 className="font-playfair text-xl font-semibold mb-2">Salons du livre</h3>
                          <p className="text-muted-foreground mb-2">
                            Nous participons aux principaux salons du livre en Afrique et en France : 
                            Lomé, Abidjan, Dakar, Paris, Bruxelles...
                          </p>
                          <p className="text-sm text-primary">
                            Prochain événement : Salon du Livre de Lomé - Novembre 2025
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-card">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Users className="h-8 w-8 text-primary flex-shrink-0" />
                        <div>
                          <h3 className="font-playfair text-xl font-semibold mb-2">Rencontres avec les auteurs</h3>
                          <p className="text-muted-foreground">
                            Dédicaces, lectures publiques, tables rondes... Nos auteurs vont à la rencontre 
                            de leurs lecteurs dans notre librairie et lors d'événements spéciaux.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-card">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <BookOpen className="h-8 w-8 text-primary flex-shrink-0" />
                        <div>
                          <h3 className="font-playfair text-xl font-semibold mb-2">Ateliers d'écriture</h3>
                          <p className="text-muted-foreground">
                            Nous organisons régulièrement des ateliers d'écriture créative animés par 
                            nos auteurs pour encourager les talents émergents.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-card">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <Award className="h-8 w-8 text-primary flex-shrink-0" />
                        <div>
                          <h3 className="font-playfair text-xl font-semibold mb-2">Prix littéraires</h3>
                          <p className="text-muted-foreground">
                            Nos auteurs sont régulièrement distingués par des prix littéraires prestigieux, 
                            témoignant de la qualité de notre catalogue.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="prose prose-lg max-w-none mb-16">
          <p className="text-lg leading-relaxed">
            Fondées en 2020, les <strong>Éditions Germinal</strong> sont nées d'une passion commune 
            pour la littérature francophone et africaine. Notre maison d'édition s'est donnée 
            pour mission de promouvoir des voix nouvelles et authentiques, de faire découvrir 
            des récits qui résonnent avec notre époque tout en honorant nos racines culturelles.
          </p>

          <p className="text-lg leading-relaxed mt-6">
            Le nom "Germinal" évoque le renouveau, la croissance et l'espoir. Comme les graines 
            qui germent au printemps, nous croyons au pouvoir des mots pour transformer les esprits 
            et cultiver de nouvelles perspectives. Notre catalogue reflète cette philosophie : 
            des œuvres qui osent, qui questionnent, qui célèbrent la diversité de l'expérience humaine.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card>
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-3">Notre mission</h3>
              <p className="text-muted-foreground">
                Rendre la littérature francophone et africaine accessible à tous, tout en 
                garantissant une juste rémunération des auteurs et une qualité éditoriale irréprochable.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-3">Nos valeurs</h3>
              <p className="text-muted-foreground">
                Excellence littéraire, diversité des voix, équité pour les auteurs, 
                innovation dans la diffusion, et engagement pour la culture francophone.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-3">Notre équipe</h3>
              <p className="text-muted-foreground">
                Une équipe passionnée d'éditeurs, de correcteurs et de designers travaille 
                chaque jour pour offrir des œuvres d'exception à nos lecteurs.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-playfair text-xl font-semibold mb-3">Notre impact</h3>
              <p className="text-muted-foreground">
                Plus de 50 auteurs publiés, 100 000 lecteurs dans le monde, et un engagement 
                continu pour la promotion de la culture francophone.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Engagement envers les auteurs */}
        <Card className="bg-gradient-card">
          <CardContent className="p-8 text-center">
            <h2 className="font-playfair text-3xl font-bold mb-4">
              Notre engagement envers les auteurs
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Nous croyons qu'un auteur épanoui crée de meilleures œuvres. C'est pourquoi 
              nous offrons un accompagnement personnalisé, des conditions équitables, et 
              une visibilité maximale pour chaque publication.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">70%</div>
                <div className="text-sm text-muted-foreground">des revenus pour l'auteur</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">3 mois</div>
                <div className="text-sm text-muted-foreground">délai moyen de publication</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">accompagnement éditorial</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
