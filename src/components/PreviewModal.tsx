import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Book } from '@/data/books';
import { X, Lock } from 'lucide-react';
import { useEffect } from 'react';

/**
 * PreviewModal - Affiche un aperçu limité du contenu d'un livre
 * Empêche la copie et le téléchargement pour protéger le contenu
 */
interface PreviewModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PreviewModal = ({ book, isOpen, onClose }: PreviewModalProps) => {
  // Empêcher la sélection de texte et le clic droit dans la modal
  useEffect(() => {
    if (isOpen) {
      const preventCopy = (e: Event) => e.preventDefault();
      const preventContextMenu = (e: MouseEvent) => e.preventDefault();
      
      document.addEventListener('copy', preventCopy);
      document.addEventListener('contextmenu', preventContextMenu);
      
      return () => {
        document.removeEventListener('copy', preventCopy);
        document.removeEventListener('contextmenu', preventContextMenu);
      };
    }
  }, [isOpen]);

  if (!book) return null;

  // Afficher seulement les 2 premières pages (extrait)
  const previewContent = book.content.slice(0, 2);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-playfair text-2xl flex items-center justify-between">
            <span>Aperçu : {book.title}</span>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </DialogTitle>
          <DialogDescription>
            Par {book.author} • {book.pages} pages
          </DialogDescription>
        </DialogHeader>

        {/* Contenu de l'aperçu - non sélectionnable */}
        <div 
          className="prose prose-invert max-w-none select-none"
          style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
        >
          {previewContent.map((page, index) => (
            <div key={index} className="mb-6 whitespace-pre-wrap">
              {page}
            </div>
          ))}
        </div>

        {/* Message de limitation */}
        <div className="bg-gradient-card p-6 rounded-lg border border-primary/20 mt-4">
          <div className="flex items-start gap-4">
            <Lock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold mb-2">Aperçu limité</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Vous visualisez les premières pages de ce livre. Pour accéder au contenu complet, 
                veuillez acheter le livre ou souscrire à un abonnement.
              </p>
              <div className="flex gap-3">
                <Button variant="premium" size="sm" onClick={onClose}>
                  Acheter ce livre
                </Button>
                <Button variant="outline" size="sm" onClick={onClose}>
                  Voir les abonnements
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
