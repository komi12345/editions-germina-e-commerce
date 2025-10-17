import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { FaTiktok } from 'react-icons/fa';
import { toast } from 'sonner';

/**
 * Page Contact - Formulaire de contact et coordonnées des Éditions Germinale
 * Coordonnées réelles : Agoè Fiovi, Lomé - Togo
 */
export const Contact = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success('Message envoyé ! Nous vous répondrons dans les plus brefs délais.');
    e.currentTarget.reset();
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="font-playfair text-5xl font-bold mb-4">Contactez-nous</h1>
          <p className="text-xl text-muted-foreground">
            Une question ? Une suggestion ? Nous sommes à votre écoute
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulaire de contact */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Envoyez-nous un message</CardTitle>
                <CardDescription>
                  Remplissez le formulaire ci-dessous et nous vous répondrons rapidement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Prénom</Label>
                      <Input 
                        id="firstName"
                        name="firstName"
                        required 
                        placeholder="Jean"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nom</Label>
                      <Input 
                        id="lastName"
                        name="lastName"
                        required 
                        placeholder="Dupont"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email"
                      name="email"
                      type="email" 
                      required 
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="subject">Sujet</Label>
                    <Input 
                      id="subject"
                      name="subject"
                      required 
                      placeholder="De quoi souhaitez-vous parler ?"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message"
                      name="message"
                      required 
                      placeholder="Votre message..."
                      rows={6}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Envoyer le message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Informations de contact */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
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
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Téléphone</h3>
                    <a 
<<<<<<< HEAD
                      href="tel:+22893439359"
=======
                      href="tel:+22893439359" 
>>>>>>> 8ab1286 (Premier commit)
                      className="text-sm text-muted-foreground hover:text-primary"
                    >
                      (+228) 93 43 93 59
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Adresse</h3>
                    <p className="text-sm text-muted-foreground">
                      Agoè Fiovi, Lomé
                      <br />
<<<<<<< HEAD
                      BP 20BP238 Lomé - Togo
=======
                      BP : 20BP238 Lomé - Togo
>>>>>>> 8ab1286 (Premier commit)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/10">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Horaires d'ouverture</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Lundi - Vendredi : 9h - 18h</p>
                  <p>Samedi : 10h - 16h</p>
                  <p>Dimanche : Fermé</p>
                </div>
              </CardContent>
            </Card>

            {/* Réseaux sociaux */}
            <Card className="bg-gradient-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Suivez-nous</h3>
                <div className="flex flex-wrap gap-3">
                  <a 
                    href="https://www.tiktok.com/@les.editions.germinale" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-background rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    <FaTiktok className="h-5 w-5" />
                    <span className="text-sm">TikTok</span>
                  </a>
                  <a 
                    href="https://www.facebook.com/germinaledition" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-background rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    <Facebook className="h-5 w-5" />
                    <span className="text-sm">Facebook</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/company/les-editions-germinale1" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-background rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                  <a 
                    href="https://www.instagram.com/edit.germinale?igsh=YzljYTk1ODg3Zg==" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 bg-background rounded-lg hover:bg-primary/10 transition-colors"
                  >
                    <Instagram className="h-5 w-5" />
                    <span className="text-sm">Instagram</span>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
