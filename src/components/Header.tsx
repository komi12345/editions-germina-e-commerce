<<<<<<< HEAD
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, ShoppingCart, User, LogOut, Library, ChevronDown } from 'lucide-react';
=======
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, LogOut, Library } from 'lucide-react';
>>>>>>> 8ab1286 (Premier commit)
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';

// Logo path - Remplacer par le nouveau logo
const LOGO_PATH = '/assets/logo.png';

/**
 * Header - Navigation principale avec menu hamburger accessible
 * Responsive : Menu desktop (md+) et menu mobile (< md)
 */
export const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerButtonRef = useRef<HTMLButtonElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  // Fermer le menu mobile lors du changement de route
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Gérer la fermeture du menu avec Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        hamburgerButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  // Gérer le clic en dehors du menu
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node) &&
        !hamburgerButtonRef.current?.contains(e.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  // Focus trap dans le menu mobile
  useEffect(() => {
    if (isMobileMenuOpen && mobileMenuRef.current) {
      const firstLink = mobileMenuRef.current.querySelector('a, button');
      if (firstLink instanceof HTMLElement) {
        firstLink.focus();
      }
    }
  }, [isMobileMenuOpen]);

  // Bloquer le scroll du body quand le menu est ouvert
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { to: '/', label: 'Accueil' },
    { to: '/collections', label: 'Collections' },
    { to: '/catalogue', label: 'Catalogue' },
    { to: '/subscribe', label: 'Abonnements' },
    { to: '/bookstore', label: 'Librairie' },
    { to: '/news', label: 'Actualités' },
    { to: '/about', label: 'Notre Maison' },
    { to: '/contact', label: 'Contact' },
  ];

  // Liens d'ancrage pour la page d'accueil (sections spécifiques uniquement)
  const anchorLinks = [
    { to: '/#selection', label: 'Sélection du moment', hash: '#selection' },
    { to: '/#notre-maison', label: 'Notre Maison', hash: '#notre-maison' },
    { to: '/#manuscrit', label: 'Soumettre un manuscrit', hash: '#manuscrit' },
  ];

  // Fonction pour gérer le scroll vers les ancres
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    // Si on est déjà sur la page d'accueil
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.querySelector(hash);
      if (element) {
        const headerOffset = 64; // Hauteur du header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
      setIsMobileMenuOpen(false);
    }
    // Sinon, laisser React Router gérer la navigation
  };

  return (
    <header className="sticky top-0 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60" style={{ zIndex: 9997 }}>
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center space-x-2 sm:space-x-3 hover:opacity-80 transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <img
            src={LOGO_PATH}
            alt="Éditions Germinale"
            className="h-8 sm:h-10 w-auto"
          />
          <span className="font-playfair text-base sm:text-xl font-semibold hidden sm:inline-block">
            Éditions Germinale
          </span>
        </Link>

<<<<<<< HEAD
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link to="/">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Accueil
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Notre maison</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4">
                  <li>
                    <Link to="/our-house" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Notre maison</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Qui sommes-nous, notre mission et nos valeurs
                      </p>
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">À propos</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Notre histoire et notre équipe
                      </p>
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Collections</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[500px] gap-3 p-4 md:grid-cols-2">
                  <li>
                    <Link to="/collections" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Toutes les collections</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        8 collections thématiques
                      </p>
                    </Link>
                  </li>
                  <li>
                    <Link to="/collections#germinale" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Germinale</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Littérature contemporaine
                      </p>
                    </Link>
                  </li>
                  <li>
                    <Link to="/collections#voix-insoumises" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Voix Insoumises</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Poésie engagée
                      </p>
                    </Link>
                  </li>
                  <li>
                    <Link to="/collections#jeunesse" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Jeunesse</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Pour jeunes lecteurs
                      </p>
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Catalogue</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4">
                  <li>
                    <Link to="/catalogue" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Tout le catalogue</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Romans, poésie, essais et plus
                      </p>
                    </Link>
                  </li>
                  <li>
                    <Link to="/catalogue?filter=nouveautes" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Nouveautés</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Dernières parutions
                      </p>
                    </Link>
                  </li>
                  <li>
                    <Link to="/catalogue?filter=a-paraitre" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">À paraître</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Prochaines sorties
                      </p>
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link to="/submit-manuscript">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Soumettre un manuscrit
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link to="/news">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Actualités
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger>Librairie</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4">
                  <li>
                    <Link to="/bookstore" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Nos librairies</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Physique et en ligne
                      </p>
                    </Link>
                  </li>
                  <li>
                    <Link to="/bookstore#e-librairie" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">e-Librairie</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Versions numériques
                      </p>
                    </Link>
                  </li>
                  <li>
                    <Link to="/subscribe" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground">
                      <div className="text-sm font-medium leading-none">Abonnements</div>
                      <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                        Accès illimité au catalogue
                      </p>
                    </Link>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <Link to="/contact">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Contact
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
=======
        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center space-x-4 lg:space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium hover:text-primary transition-colors whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>
>>>>>>> 8ab1286 (Premier commit)

        {/* Actions Desktop & Mobile */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {isAuthenticated && (
            <Link to="/library" className="hidden sm:block">
              <Button variant="ghost" size="icon" className="relative">
                <Library className="h-5 w-5" />
              </Button>
            </Link>
          )}

          <Link to="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-primary text-[10px] sm:text-xs flex items-center justify-center text-primary-foreground font-semibold">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>

          {isAuthenticated ? (
            <div className="hidden sm:flex items-center space-x-2">
              <Link to="/account">
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  <span className="hidden lg:inline">{user?.firstName}</span>
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Link to="/account" className="hidden sm:block">
              <Button variant="default" size="sm">
                <User className="h-4 w-4 mr-2" />
                <span>Connexion</span>
              </Button>
            </Link>
          )}

          {/* Bouton Hamburger Mobile */}
          <button
            ref={hamburgerButtonRef}
            className="md:hidden p-2 rounded-md transition-colors"
            style={{
              backgroundColor: isMobileMenuOpen ? '#2E2E2E' : 'transparent',
              color: '#f5f5f5'
            }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Menu Mobile - Version ultra-simple */}
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className="md:hidden"
          style={{
            position: 'fixed',
            top: '64px',
            left: '0',
            right: '0',
            zIndex: 1000,
            backgroundColor: '#121212',
            borderTop: '1px solid #333',
            maxHeight: 'calc(100vh - 64px)',
            overflowY: 'auto',
            display: 'block'
          }}
        >
          <div style={{ padding: '16px' }}>
            {/* Navigation principale */}
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  display: 'block',
                  padding: '12px 16px',
                  color: '#f5f5f5',
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '500',
                  borderRadius: '6px',
                  marginBottom: '4px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#2E2E2E';
                  e.currentTarget.style.color = '#C9A95A';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#f5f5f5';
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Séparateur */}
            <div style={{
              borderTop: '1px solid #333',
              margin: '16px 0'
            }} />

            {/* Liens d'ancrage (page d'accueil uniquement) */}
            {location.pathname === '/' && anchorLinks.length > 0 && (
              <>
                <div style={{
                  padding: '8px 16px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#888',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  Sections de cette page
                </div>
                {anchorLinks.map((link) => (
                  <a
                    key={link.hash}
                    href={link.to}
                    style={{
                      display: 'block',
                      padding: '12px 16px',
                      color: '#f5f5f5',
                      textDecoration: 'none',
                      fontSize: '16px',
                      fontWeight: '500',
                      borderRadius: '6px',
                      marginBottom: '4px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#2E2E2E';
                      e.currentTarget.style.color = '#C9A95A';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#f5f5f5';
                    }}
                    onClick={(e) => handleAnchorClick(e, link.hash)}
                  >
                    {link.label}
                  </a>
                ))}
                <div style={{
                  borderTop: '1px solid #333',
                  margin: '16px 0'
                }} />
              </>
            )}

            {/* Actions Mobile */}
            {isAuthenticated ? (
              <>
                <Link
                  to="/library"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '12px 16px',
                    color: '#f5f5f5',
                    textDecoration: 'none',
                    fontSize: '16px',
                    fontWeight: '500',
                    borderRadius: '6px',
                    marginBottom: '4px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#2E2E2E';
                    e.currentTarget.style.color = '#C9A95A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#f5f5f5';
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Library style={{ width: '20px', height: '20px', marginRight: '12px' }} />
                  Ma Bibliothèque
                </Link>
                <Link
                  to="/account"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '12px 16px',
                    color: '#f5f5f5',
                    textDecoration: 'none',
                    fontSize: '16px',
                    fontWeight: '500',
                    borderRadius: '6px',
                    marginBottom: '4px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#2E2E2E';
                    e.currentTarget.style.color = '#C9A95A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#f5f5f5';
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <User style={{ width: '20px', height: '20px', marginRight: '12px' }} />
                  Mon Compte ({user?.firstName})
                </Link>
                <button
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                    padding: '12px 16px',
                    color: '#f5f5f5',
                    backgroundColor: 'transparent',
                    border: 'none',
                    fontSize: '16px',
                    fontWeight: '500',
                    borderRadius: '6px',
                    marginBottom: '4px',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#2E2E2E';
                    e.currentTarget.style.color = '#C9A95A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#f5f5f5';
                  }}
                  onClick={handleLogout}
                >
                  <LogOut style={{ width: '20px', height: '20px', marginRight: '12px' }} />
                  Déconnexion
                </button>
              </>
            ) : (
              <Link
                to="/account"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px 16px',
                  backgroundColor: '#C9A95A',
                  color: '#121212',
                  textDecoration: 'none',
                  fontSize: '16px',
                  fontWeight: '500',
                  borderRadius: '6px',
                  marginBottom: '4px'
                }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User style={{ width: '20px', height: '20px', marginRight: '12px' }} />
                Connexion
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Overlay pour fermer le menu */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999,
            backgroundColor: 'rgba(0, 0, 0, 0.5)'
          }}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </header>
  );
};
