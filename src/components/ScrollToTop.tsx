import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop - Composant qui scroll automatiquement en haut de la page
 * lors d'un changement de route
 * 
 * Utilisation : Placer dans App.tsx à l'intérieur du BrowserRouter
 */
export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll immédiat vers le haut (pas de smooth pour éviter les problèmes)
    window.scrollTo(0, 0);
    
    // Alternative : forcer le scroll après un court délai
    setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);
  }, [pathname]);

  return null;
};
