import { Card, CardContent } from '@/components/ui/card';
import { Scale } from 'lucide-react';

export const LegalNotice = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <Scale className="h-16 w-16 mx-auto mb-4 text-primary" />
          <h1 className="font-playfair text-5xl font-bold mb-4">
            Mentions Légales
          </h1>
          <p className="text-xl text-muted-foreground">
            Informations légales et réglementaires
          </p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardContent className="p-8">
              <h2 className="font-playfair text-2xl font-bold mb-4">Éditeur du site</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p><strong className="text-foreground">Raison sociale :</strong> Les Éditions Germinale</p>
                <p><strong className="text-foreground">Adresse :</strong> Agoè Fiovi, Lomé - Togo</p>
                <p><strong className="text-foreground">Boîte postale :</strong> 20BP238 Lomé - Togo</p>
                <p><strong className="text-foreground">Téléphone :</strong> (+228) 93 43 93 59</p>
                <p><strong className="text-foreground">Email :</strong> edit.germinale@gmail.com</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="font-playfair text-2xl font-bold mb-4">Directeur de la publication</h2>
              <p className="text-muted-foreground">
                [Nom du directeur - À compléter]
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="font-playfair text-2xl font-bold mb-4">Hébergement du site</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p><strong className="text-foreground">Hébergeur :</strong> [Nom de l'hébergeur - À compléter]</p>
                <p><strong className="text-foreground">Adresse :</strong> [Adresse - À compléter]</p>
                <p><strong className="text-foreground">Contact :</strong> [Contact - À compléter]</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="font-playfair text-2xl font-bold mb-4">Propriété intellectuelle</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-4">
                  L'ensemble du contenu de ce site (textes, images, graphismes, logo, icônes, sons, logiciels) 
                  est la propriété exclusive des Éditions Germinale, à l'exception des marques, logos ou contenus 
                  appartenant à d'autres sociétés partenaires ou auteurs.
                </p>
                <p className="mb-4">
                  Toute reproduction, distribution, modification, adaptation, retransmission ou publication, 
                  même partielle, de ces différents éléments est strictement interdite sans l'accord exprès 
                  par écrit des Éditions Germinale.
                </p>
                <p>
                  Les œuvres littéraires publiées sont protégées par le droit d'auteur et appartiennent 
                  à leurs auteurs respectifs.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="font-playfair text-2xl font-bold mb-4">Protection des données personnelles</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-4">
                  Conformément à la législation en vigueur sur la protection des données personnelles, 
                  les Éditions Germinale s'engagent à protéger la vie privée de leurs utilisateurs.
                </p>
                <p className="mb-4">
                  Les informations recueillies via les formulaires présents sur le site sont destinées 
                  exclusivement à un usage interne. Elles ne seront en aucun cas cédées ou vendues à des tiers.
                </p>
                <p>
                  Vous disposez d'un droit d'accès, de modification, de rectification et de suppression 
                  des données vous concernant. Pour exercer ce droit, contactez-nous à : edit.germinale@gmail.com
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="font-playfair text-2xl font-bold mb-4">Cookies</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-4">
                  Ce site utilise des cookies pour améliorer l'expérience utilisateur et mémoriser vos préférences. 
                  Les cookies sont de petits fichiers texte stockés sur votre appareil.
                </p>
                <p>
                  Vous pouvez désactiver l'utilisation des cookies en modifiant les paramètres de votre navigateur. 
                  Cependant, cela peut affecter certaines fonctionnalités du site.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-8">
              <h2 className="font-playfair text-2xl font-bold mb-4">Limitation de responsabilité</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-4">
                  Les Éditions Germinale s'efforcent d'assurer au mieux l'exactitude et la mise à jour des informations 
                  diffusées sur ce site. Toutefois, elles ne peuvent garantir l'exactitude, la précision ou 
                  l'exhaustivité des informations mises à disposition.
                </p>
                <p>
                  En conséquence, les Éditions Germinale déclinent toute responsabilité pour toute imprécision, 
                  inexactitude ou omission portant sur des informations disponibles sur ce site.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5">
            <CardContent className="p-8">
              <h2 className="font-playfair text-2xl font-bold mb-4">Nous contacter</h2>
              <p className="text-muted-foreground">
                Pour toute question concernant ces mentions légales ou notre politique de confidentialité, 
                n'hésitez pas à nous contacter :
              </p>
              <div className="mt-4 space-y-2 text-muted-foreground">
                <p><strong className="text-foreground">Email :</strong> edit.germinale@gmail.com</p>
                <p><strong className="text-foreground">Téléphone :</strong> (+228) 93 43 93 59</p>
                <p><strong className="text-foreground">Adresse :</strong> Agoè Fiovi, Lomé - Togo</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};