import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PenTool, Send, FileText, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

/**
 * SubmitManuscriptSection - Section pour soumettre un manuscrit
 * Formulaire simplifié sur la page d'accueil avec lien vers page complète
 */
export const SubmitManuscriptSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    genre: '',
    summary: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Créer le contenu de l'email
    const subject = `Soumission de manuscrit : ${formData.title}`;
    const body = `
Nom : ${formData.name}
Email : ${formData.email}
Titre du manuscrit : ${formData.title}
Genre : ${formData.genre}

Résumé :
${formData.summary}
    `.trim();

    // Ouvrir le client email
    window.location.href = `mailto:edit.germinale@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    toast.success('Votre client email a été ouvert. Veuillez envoyer le message.');
    
    // Réinitialiser le formulaire
    setFormData({
      name: '',
      email: '',
      title: '',
      genre: '',
      summary: '',
    });
  };

  return (
    <Card className="hover-lift bg-gradient-card">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <PenTool className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle className="font-playfair text-2xl">Soumettre un manuscrit</CardTitle>
            <CardDescription>Partagez votre œuvre avec nous</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Nom complet *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="Votre nom"
              />
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                placeholder="votre@email.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Titre du manuscrit *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                placeholder="Titre de votre œuvre"
              />
            </div>
            <div>
              <Label htmlFor="genre">Genre *</Label>
              <Select value={formData.genre} onValueChange={(value) => setFormData({ ...formData, genre: value })}>
                <SelectTrigger id="genre">
                  <SelectValue placeholder="Sélectionner un genre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="roman">Roman</SelectItem>
                  <SelectItem value="poésie">Poésie</SelectItem>
                  <SelectItem value="essai">Essai</SelectItem>
                  <SelectItem value="nouvelle">Nouvelle</SelectItem>
                  <SelectItem value="théâtre">Théâtre</SelectItem>
                  <SelectItem value="conte">Conte</SelectItem>
                  <SelectItem value="développement-personnel">Développement personnel</SelectItem>
                  <SelectItem value="autobiographie">Autobiographie</SelectItem>
                  <SelectItem value="autre">Autre</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="summary">Résumé (max 500 mots) *</Label>
            <Textarea
              id="summary"
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              required
              placeholder="Présentez votre manuscrit en quelques lignes..."
              rows={4}
              maxLength={3000}
            />
          </div>

          <div className="bg-background/50 p-4 rounded-lg text-sm text-muted-foreground">
            <FileText className="h-4 w-4 inline mr-2" />
            <strong>Format accepté :</strong> Document Word (.doc/.docx), format A4, 
            interligne simple, police taille 12 (Times New Roman ou Arial).
          </div>

          <div className="flex gap-3">
            <Button type="submit" variant="premium" className="flex-1">
              <Send className="mr-2 h-4 w-4" />
              Envoyer par email
            </Button>
            <Link to="/submit-manuscript" className="flex-1">
              <Button type="button" variant="outline" className="w-full group">
                Formulaire complet
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
