import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export const SubmitManuscript = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success('Manuscrit soumis avec succès ! Nous l\'examinerons dans les 4 semaines.');
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <FileText className="h-16 w-16 mx-auto mb-4 text-primary" />
          <h1 className="font-playfair text-5xl font-bold mb-4">
            Soumettre un manuscrit
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Vous avez écrit une œuvre exceptionnelle ? Nous serions honorés de la découvrir.
          </p>
        </div>

        {/* Criteria */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Critères de soumission</CardTitle>
            <CardDescription>
              Veuillez vous assurer que votre manuscrit répond à ces critères
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {[
                'Œuvre originale et inédite en français',
                'Minimum 40 000 mots pour un roman',
                'Texte relu et corrigé',
                'Synopsis de 1 à 2 pages',
                'Note d\'intention de l\'auteur',
                'Format accepté : PDF, DOCX',
              ].map((criterion, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{criterion}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Submission Form */}
        <Card>
          <CardHeader>
            <CardTitle>Formulaire de soumission</CardTitle>
            <CardDescription>
              Complétez tous les champs pour soumettre votre manuscrit
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="author-firstName">Prénom de l'auteur</Label>
                  <Input 
                    id="author-firstName"
                    name="firstName"
                    required 
                    placeholder="Jean"
                  />
                </div>
                <div>
                  <Label htmlFor="author-lastName">Nom de l'auteur</Label>
                  <Input 
                    id="author-lastName"
                    name="lastName"
                    required 
                    placeholder="Dupont"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="author-email">Email</Label>
                <Input 
                  id="author-email"
                  name="email"
                  type="email" 
                  required 
                  placeholder="auteur@email.com"
                />
              </div>

              <div>
                <Label htmlFor="phone">Téléphone</Label>
                <Input 
                  id="phone"
                  name="phone"
                  type="tel" 
                  required 
                  placeholder="+225 01 23 45 67 89"
                />
              </div>

              <div>
                <Label htmlFor="title">Titre de l'œuvre</Label>
                <Input 
                  id="title"
                  name="title"
                  required 
                  placeholder="Le titre de votre manuscrit"
                />
              </div>

              <div>
                <Label htmlFor="category">Genre littéraire</Label>
                <Select name="category" required>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Sélectionnez un genre" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="roman">Roman</SelectItem>
                    <SelectItem value="poésie">Poésie</SelectItem>
                    <SelectItem value="essai">Essai</SelectItem>
                    <SelectItem value="nouvelle">Nouvelle</SelectItem>
                    <SelectItem value="théâtre">Théâtre</SelectItem>
                    <SelectItem value="autre">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="wordCount">Nombre de mots (approximatif)</Label>
                <Input 
                  id="wordCount"
                  name="wordCount"
                  type="number" 
                  required 
                  placeholder="75000"
                />
              </div>

              <div>
                <Label htmlFor="synopsis">Synopsis (1-2 pages)</Label>
                <Textarea 
                  id="synopsis"
                  name="synopsis"
                  required 
                  placeholder="Résumez votre œuvre en quelques paragraphes..."
                  rows={8}
                />
              </div>

              <div>
                <Label htmlFor="intention">Note d'intention</Label>
                <Textarea 
                  id="intention"
                  name="intention"
                  required 
                  placeholder="Qu'est-ce qui vous a inspiré à écrire cette œuvre ? Quels sont vos objectifs ?"
                  rows={6}
                />
              </div>

              <div>
                <Label htmlFor="manuscript">Manuscrit (PDF ou DOCX)</Label>
                <Input 
                  id="manuscript"
                  name="manuscript"
                  type="file" 
                  required 
                  accept=".pdf,.doc,.docx"
                  className="cursor-pointer"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Taille maximale : 10 MB
                </p>
              </div>

              <Button type="submit" size="lg" className="w-full" variant="premium">
                Soumettre le manuscrit
              </Button>

              <p className="text-sm text-muted-foreground text-center">
                Délai de réponse : 4 à 6 semaines. Nous accusons réception de toutes les soumissions.
              </p>
            </form>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <Card className="mt-8 bg-gradient-card">
          <CardContent className="p-6">
            <h3 className="font-playfair text-xl font-semibold mb-3">
              Processus d'évaluation
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Chaque manuscrit est lu attentivement par notre comité éditorial. 
              Nous recherchons des œuvres originales, bien écrites, et qui résonnent 
              avec notre ligne éditoriale.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary mb-1">1-2 semaines</div>
                <div className="text-xs text-muted-foreground">Première lecture</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary mb-1">2-3 semaines</div>
                <div className="text-xs text-muted-foreground">Analyse approfondie</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary mb-1">4-6 semaines</div>
                <div className="text-xs text-muted-foreground">Réponse finale</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
