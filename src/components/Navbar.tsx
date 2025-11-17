import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { GraduationCap, LogOut, Settings, Menu } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-sm border border-primary/30 bg-primary/10 px-3 py-1 shadow-sm">
            <GraduationCap className="h-7 w-7 text-primary" />
            <span className="text-xl font-semibold tracking-tight text-primary">SPA</span>
          </div>
          <span className="sr-only">Submit Private Academy</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64">
              <div className="flex flex-col gap-6 mt-8">
                <Link
                  to="/"
                  onClick={handleLinkClick}
                  className={`text-base font-medium transition-colors hover:text-primary ${
                    isActive('/') ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  Home
                </Link>
                <Link
                  to="/how-it-works"
                  onClick={handleLinkClick}
                  className={`text-base font-medium transition-colors hover:text-primary ${
                    isActive('/how-it-works') ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  How It Works
                </Link>
                <Link
                  to="/about"
                  onClick={handleLinkClick}
                  className={`text-base font-medium transition-colors hover:text-primary ${
                    isActive('/about') ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  About
                </Link>
                <Link
                  to="/faq"
                  onClick={handleLinkClick}
                  className={`text-base font-medium transition-colors hover:text-primary ${
                    isActive('/faq') ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  FAQ
                </Link>
                <Link
                  to="/contact"
                  onClick={handleLinkClick}
                  className={`text-base font-medium transition-colors hover:text-primary ${
                    isActive('/contact') ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  Contact
                </Link>
                
                {user && (
                  <>
                    <Link
                      to="/upload"
                      onClick={handleLinkClick}
                      className={`text-base font-medium transition-colors hover:text-primary ${
                        isActive('/upload') ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      Upload Notes
                    </Link>
                    <Link
                      to="/my-notes"
                      onClick={handleLinkClick}
                      className={`text-base font-medium transition-colors hover:text-primary ${
                        isActive('/my-notes') ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      My Notes
                    </Link>
                    <Link
                      to="/wallet"
                      onClick={handleLinkClick}
                      className={`text-base font-medium transition-colors hover:text-primary ${
                        isActive('/wallet') ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      Wallet
                    </Link>
                    {profile?.roles?.includes('admin') && (
                      <Link
                        to="/admin"
                        onClick={handleLinkClick}
                        className={`text-base font-medium transition-colors hover:text-primary ${
                          isActive('/admin') ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      >
                        Admin
                      </Link>
                    )}
                    <Link
                      to="/settings"
                      onClick={handleLinkClick}
                      className={`text-base font-medium transition-colors hover:text-primary ${
                        isActive('/settings') ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      Settings
                    </Link>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/') ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Home
            </Link>
            <Link
              to="/how-it-works"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/how-it-works') ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              How It Works
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/about') ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              About
            </Link>
            <Link
              to="/faq"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/faq') ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/contact') ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              Contact
            </Link>
            
            {user && (
              <>
                <Link
                  to="/upload"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive('/upload') ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  Upload Notes
                </Link>
                <Link
                  to="/my-notes"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive('/my-notes') ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  My Notes
                </Link>
                <Link
                  to="/wallet"
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive('/wallet') ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  Wallet
                </Link>
                {profile?.roles?.includes('admin') && (
                  <Link
                    to="/admin"
                    className={`text-sm font-medium transition-colors hover:text-primary ${
                      isActive('/admin') ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    Admin
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Auth Actions */}
          {user ? (
            <div className="flex items-center gap-3">
              <Link to="/settings" className="hidden md:block">
                <Button variant="ghost" size="icon">
                  <Settings className="h-4 w-4" />
                </Button>
              </Link>
              <span className="hidden lg:inline text-sm text-muted-foreground">
                {profile?.email}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={signOut}
                className="gap-2"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          ) : (
            <Link to="/auth">
              <Button size="sm">Sign In</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
