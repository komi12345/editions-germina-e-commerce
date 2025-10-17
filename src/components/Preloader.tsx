import { useEffect, useState } from 'react';

// Configuration: Change preloader duration here (in milliseconds)
const PRELOADER_DURATION_MS = 3000;

// Logo path - Utilise le nouveau logo depuis public/assets
const LOGO_PATH = '/assets/logo.png';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Preloader - Écran de chargement avec logo et barre de progression
 * Durée configurable via PRELOADER_DURATION_MS
 * Transition douce (fade out) vers le site
 */
export const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, PRELOADER_DURATION_MS / 50);

    const timer = setTimeout(() => {
      setFadeOut(true);
      // Attendre la fin de l'animation fade-out avant de compléter
      setTimeout(() => {
        onComplete();
      }, 500);
    }, PRELOADER_DURATION_MS);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="animate-fade-in px-4">
        <img 
          src={LOGO_PATH} 
          alt="Éditions Germinale" 
          className="w-48 sm:w-64 md:w-72 h-auto mb-8 animate-pulse"
        />
      </div>
      
      <div className="w-64 sm:w-80 h-1 bg-muted rounded-full overflow-hidden mx-4">
        <div 
          className="h-full bg-gradient-gold transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <p className="mt-4 text-sm text-muted-foreground font-inter">
        Chargement...
      </p>
    </div>
  );
};
