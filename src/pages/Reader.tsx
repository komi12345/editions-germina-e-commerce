import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { getBookById } from '@/data/books';
import { useAuth } from '@/contexts/AuthContext';
import { ChevronLeft, ChevronRight, X, Maximize, Minimize } from 'lucide-react';
import { toast } from 'sonner';

export const Reader = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, hasActiveSubscription } = useAuth();
  const [currentPage, setCurrentPage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const book = id ? getBookById(id) : undefined;

  // Check access
  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour accéder à la lecture');
      navigate('/account');
      return;
    }

    if (!book) return;

    const purchases = JSON.parse(localStorage.getItem('germinal_purchases') || '[]');
    const hasPurchased = purchases.includes(book.id);
    const hasSubscription = hasActiveSubscription();

    if (!hasPurchased && !hasSubscription) {
      toast.error('Vous devez acheter ce livre ou souscrire un abonnement');
      navigate(`/book/${id}`);
      return;
    }

    // Load saved reading progress
    const progress = JSON.parse(
      localStorage.getItem(`reading_progress_${id}`) || '{"page": 0}'
    );
    setCurrentPage(progress.page);
  }, [id, isAuthenticated, hasActiveSubscription, navigate, book]);

  // Save reading progress
  useEffect(() => {
    if (id && currentPage > 0) {
      localStorage.setItem(
        `reading_progress_${id}`,
        JSON.stringify({ page: currentPage })
      );
    }
  }, [id, currentPage]);

  // Prevent right-click, text selection, and copy in the reading area
  useEffect(() => {
    const readerElement = document.getElementById('reader-content');
    if (!readerElement) return;

    const preventContextMenu = (e: MouseEvent) => e.preventDefault();
    const preventCopy = (e: ClipboardEvent) => e.preventDefault();

    readerElement.addEventListener('contextmenu', preventContextMenu);
    readerElement.addEventListener('copy', preventCopy);

    return () => {
      readerElement.removeEventListener('contextmenu', preventContextMenu);
      readerElement.removeEventListener('copy', preventCopy);
    };
  }, []);

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Livre introuvable</p>
      </div>
    );
  }

  const totalPages = book.content.length;
  const canGoPrevious = currentPage > 0;
  const canGoNext = currentPage < totalPages - 1;

  const handlePrevious = () => {
    if (canGoPrevious) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (canGoNext) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handleClose = () => {
    navigate('/library');
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Reader Header */}
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="container flex items-center justify-between h-14">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handleClose}>
              <X className="h-5 w-5 mr-2" />
              Fermer
            </Button>
            <div>
              <p className="font-playfair font-semibold text-sm">{book.title}</p>
              <p className="text-xs text-muted-foreground">{book.author}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              Page {currentPage + 1} / {totalPages}
            </span>
            <Button variant="ghost" size="icon" onClick={toggleFullscreen}>
              {isFullscreen ? (
                <Minimize className="h-5 w-5" />
              ) : (
                <Maximize className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Reader Content */}
      <div className="container max-w-4xl py-12">
        <div
          id="reader-content"
          className="bg-card rounded-lg shadow-elegant p-8 md:p-12 min-h-[600px] select-none"
          style={{ userSelect: 'none' }}
        >
          <div className="prose prose-lg max-w-none">
            {book.content[currentPage]?.split('\n').map((paragraph, idx) => (
              <p key={idx} className="mb-4 leading-relaxed text-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <Button
            variant="outline"
            size="lg"
            onClick={handlePrevious}
            disabled={!canGoPrevious}
          >
            <ChevronLeft className="h-5 w-5 mr-2" />
            Page précédente
          </Button>
          <Button
            variant="default"
            size="lg"
            onClick={handleNext}
            disabled={!canGoNext}
          >
            Page suivante
            <ChevronRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};
