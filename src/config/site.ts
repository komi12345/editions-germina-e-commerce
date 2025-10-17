/**
 * Configuration globale du site - Éditions Germinale
 * Modifiez ces valeurs pour mettre à jour les informations du site
 */

export const siteConfig = {
  // Informations générales
  name: "Éditions Germinale",
  slogan: "Un label de qualité et de professionnalisme",
  description: "Maison d'édition littéraire dédiée à la promotion de la littérature francophone et africaine",
  
  // Coordonnées
  contact: {
    address: {
      street: "Agoè Fiovi",
      city: "Lomé",
      postalBox: "BP : 20BP238 Lomé",
      country: "Togo",
      full: "Agoè Fiovi, Lomé - BP : 20BP238 Lomé - Togo"
    },
    phone: {
      display: "(+228) 93 43 93 59",
      link: "+22893439359"
    },
    email: "edit.germinale@gmail.com",
    hours: {
      weekdays: "Lundi - Vendredi : 9h - 18h",
      saturday: "Samedi : 10h - 16h",
      sunday: "Dimanche : Fermé"
    }
  },

  // Réseaux sociaux
  social: {
    tiktok: "https://www.tiktok.com/@les.editions.germinale",
    facebook: "https://www.facebook.com/germinaledition",
    linkedin: "https://www.linkedin.com/company/les-editions-germinale1",
    instagram: "https://www.instagram.com/edit.germinale?igsh=YzljYTk1ODg3Zg=="
  },

  // Configuration du preloader
  preloader: {
    durationMs: 3000, // Durée en millisecondes
  },

  // Statistiques (pour la page About)
  stats: {
    authorRevenue: "70%",
    publicationDelay: "3 mois",
    editorialSupport: "100%"
  },

  // Délais de réponse
  responseTime: {
    manuscript: "4 à 6 semaines",
    contact: "48 heures"
  }
};
