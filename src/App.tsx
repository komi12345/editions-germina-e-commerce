import { useState } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { Preloader } from "@/components/Preloader";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Home } from "./pages/Home";
import { Catalogue } from "./pages/Catalogue";
import { BookDetail } from "./pages/BookDetail";
import { Cart } from "./pages/Cart";
import { Account } from "./pages/Account";
import { Library } from "./pages/Library";
import { Reader } from "./pages/Reader";
import { Subscribe } from "./pages/Subscribe";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { SubmitManuscript } from "./pages/SubmitManuscript";
<<<<<<< HEAD
import { OurHouse } from "./pages/OurHouse";
import { Collections } from "./pages/Collections";
import { News } from "./pages/News";
import { Bookstore } from "./pages/Bookstore";
import { LegalNotice } from "./pages/LegalNotice";
=======
import { Collections } from "./pages/Collections";
import { CollectionDetail } from "./pages/CollectionDetail";
import { News } from "./pages/News";
import { Bookstore } from "./pages/Bookstore";
>>>>>>> 8ab1286 (Premier commit)
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

/**
 * App - Composant racine de l'application
 * Intègre le preloader, le scroll automatique et toutes les routes
 */
const App = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
  };

  if (showPreloader) {
    return <Preloader onComplete={handlePreloaderComplete} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <CartProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              {/* ScrollToTop : Scroll automatique en haut lors du changement de route */}
              <ScrollToTop />
              <div className="flex flex-col min-h-screen">
                <Header />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/catalogue" element={<Catalogue />} />
                    <Route path="/book/:id" element={<BookDetail />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/account" element={<Account />} />
                    <Route path="/library" element={<Library />} />
                    <Route path="/reader/:id" element={<Reader />} />
                    <Route path="/subscribe" element={<Subscribe />} />
                    <Route path="/collections" element={<Collections />} />
                    <Route path="/collections/:id" element={<CollectionDetail />} />
                    <Route path="/news" element={<News />} />
                    <Route path="/bookstore" element={<Bookstore />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/our-house" element={<OurHouse />} />
                    <Route path="/collections" element={<Collections />} />
                    <Route path="/news" element={<News />} />
                    <Route path="/bookstore" element={<Bookstore />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/submit-manuscript" element={<SubmitManuscript />} />
                    <Route path="/legal-notice" element={<LegalNotice />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </BrowserRouter>
          </CartProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
