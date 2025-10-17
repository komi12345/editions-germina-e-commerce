import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { User, Mail, Calendar } from 'lucide-react';

export const Account = () => {
  const { user, isAuthenticated, login, register, hasActiveSubscription } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const success = await login(email, password);
    setIsLoading(false);

    if (success) {
      toast.success('Connexion réussie !');
      navigate('/library');
    } else {
      toast.error('Email ou mot de passe incorrect');
    }
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;

    const success = await register(email, password, firstName, lastName);
    setIsLoading(false);

    if (success) {
      toast.success('Inscription réussie !');
      navigate('/library');
    } else {
      toast.error('Cette adresse email est déjà utilisée');
    }
  };

  if (isAuthenticated && user) {
    return (
      <div className="min-h-screen py-12">
        <div className="container max-w-2xl">
          <h1 className="font-playfair text-4xl font-bold mb-8">Mon compte</h1>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Informations personnelles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{user.firstName} {user.lastName}</p>
                  <p className="text-sm text-muted-foreground">Nom</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">{user.email}</p>
                  <p className="text-sm text-muted-foreground">Email</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">
                    {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                  <p className="text-sm text-muted-foreground">Membre depuis</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Abonnement</CardTitle>
            </CardHeader>
            <CardContent>
              {hasActiveSubscription() && user.subscription ? (
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">Plan : </span>
                    {user.subscription.plan === 'monthly' && 'Mensuel'}
                    {user.subscription.plan === 'quarterly' && 'Trimestriel'}
                    {user.subscription.plan === 'annual' && 'Annuel'}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Expire le : </span>
                    {new Date(user.subscription.expiresAt).toLocaleDateString('fr-FR')}
                  </p>
                  <div className="pt-4">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                      Actif
                    </span>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-muted-foreground mb-4">
                    Vous n'avez pas d'abonnement actif
                  </p>
                  <Button onClick={() => navigate('/subscribe')}>
                    Découvrir nos offres
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="container max-w-md">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="font-playfair text-3xl">Éditions Germinal</CardTitle>
            <CardDescription>Connectez-vous ou créez un compte</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Connexion</TabsTrigger>
                <TabsTrigger value="register">Inscription</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="login-email">Email</Label>
                    <Input 
                      id="login-email"
                      name="email" 
                      type="email" 
                      required 
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="login-password">Mot de passe</Label>
                    <Input 
                      id="login-password"
                      name="password" 
                      type="password" 
                      required 
                      placeholder="••••••••"
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Connexion...' : 'Se connecter'}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <Label htmlFor="register-firstName">Prénom</Label>
                    <Input 
                      id="register-firstName"
                      name="firstName" 
                      type="text" 
                      required 
                      placeholder="Jean"
                    />
                  </div>
                  <div>
                    <Label htmlFor="register-lastName">Nom</Label>
                    <Input 
                      id="register-lastName"
                      name="lastName" 
                      type="text" 
                      required 
                      placeholder="Dupont"
                    />
                  </div>
                  <div>
                    <Label htmlFor="register-email">Email</Label>
                    <Input 
                      id="register-email"
                      name="email" 
                      type="email" 
                      required 
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="register-password">Mot de passe</Label>
                    <Input 
                      id="register-password"
                      name="password" 
                      type="password" 
                      required 
                      placeholder="••••••••"
                      minLength={6}
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Inscription...' : 'S\'inscrire'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
