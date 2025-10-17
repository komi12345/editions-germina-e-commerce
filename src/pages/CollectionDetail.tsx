import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BookCard } from '@/components/BookCard';
import { PreviewModal } from '@/components/PreviewModal';
import { collections } from '@/data/collections';
import { books, Book } from '@/data/books';
import { BookOpen, ArrowLeft, Eye } from 'lucide-react';

/**
 * CollectionDetail - Page détaillée d'une collection
 * Affiche tous les livres de la collection avec filtres et tri
 * Permet l'aperçu et l'ajout au panier
 */
export const CollectionDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [sortBy, setSortBy] = useState<string>('title');
  const [filterAuthor, setFilterAuthor] = useState<string>('all');
  const [previewBook, setPreviewBook] = useState<Book | null>(null);

  // Trouver la collection
  const collection = collections.find(c => c.id === id);

  // Filtrer les livres de cette collection
  const collectionBooks = useMemo(() => {
    return books.filter(book => book.collection === id);
  }, [id]);

  // Obtenir la liste des auteurs uniques
  const authors = useMemo(() => {
    const uniqueAuthors = [...new Set(collectionBooks.map(book => book.author))];
    return uniqueAuthors.sort();
  }, [collectionBooks]);

  // Appliquer les filtres et le tri
  const filteredAndSortedBooks = useMemo(() => {
    let result = [...collectionBooks];

    // Filtrer par auteur
    if (filterAuthor !== 'all') {
      result = result.filter(book => book.author === filterAuthor);
    }

    // Trier
    result.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return a.author.localeCompare(b.author);
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'newest':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        default:
          return 0;
      }
    });

    return result;
  }, [collectionBooks, filterAuthor, sortBy]);

  if (!collection) {
    return (
      <div className="min-h-screen py-12">
        <div className="container text-center">
          <h1 className="font-playfair text-4xl font-bold mb-4">Collection introuvable</h1>
          <Link to="/collections">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux collections
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link to="/collections" className="text-primary hover:underline flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Retour aux collections
          </Link>
        </div>

        {/* En-tête de la collection */}
        <div className="mb-12 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <BookOpen className="h-12 w-12 text-primary" />
            <div>
              <h1 className="font-playfair text-5xl font-bold">
                {collection.name}
              </h1>
              <p className="text-muted-foreground mt-2">
                {collectionBooks.length} {collectionBooks.length > 1 ? 'ouvrages' : 'ouvrage'}
              </p>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl">
            {collection.description}
          </p>
        </div>

        {/* Filtres et tri */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 bg-card p-4 rounded-lg">
          <div className="flex-1">
            <label className="text-sm font-medium mb-2 block">Filtrer par auteur</label>
            <Select value={filterAuthor} onValueChange={setFilterAuthor}>
              <SelectTrigger>
                <SelectValue placeholder="Tous les auteurs" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les auteurs</SelectItem>
                {authors.map(author => (
                  <SelectItem key={author} value={author}>
                    {author}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1">
            <label className="text-sm font-medium mb-2 block">Trier par</label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Titre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="title">Titre (A-Z)</SelectItem>
                <SelectItem value="author">Auteur (A-Z)</SelectItem>
                <SelectItem value="price-asc">Prix croissant</SelectItem>
                <SelectItem value="price-desc">Prix décroissant</SelectItem>
                <SelectItem value="newest">Nouveautés</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Grille de livres */}
        {filteredAndSortedBooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredAndSortedBooks.map((book) => (
              <div key={book.id} className="relative">
                <BookCard book={book} />
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-2"
                  onClick={() => setPreviewBook(book)}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  Aperçu
                </Button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">
              Aucun livre ne correspond à vos critères de recherche.
            </p>
          </div>
        )}
      </div>

      {/* Modal d'aperçu */}
      <PreviewModal
        book={previewBook}
        isOpen={!!previewBook}
        onClose={() => setPreviewBook(null)}
      />
    </div>
  );
};
