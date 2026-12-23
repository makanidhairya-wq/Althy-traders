import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, Droplets, Sun, Moon, Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { useTheme } from './ThemeProvider';
import logoImage from './assets/logo.png';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 100);
      setShowBackToTop(scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false); // Close mobile menu after navigation
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Navigation Header */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.header
            initial={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border"
          >
            <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 md:py-4">
              <div className="flex items-center justify-between relative">
                {/* Mobile Logo - Centered */}
                <div className="md:hidden absolute left-1/2 transform -translate-x-1/2 flex items-center space-x-2">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-white shadow-[0_0_20px_rgba(0,0,0,0.3)] dark:shadow-[0_0_20px_rgba(255,255,255,0.3)] p-2 flex items-center justify-center">
                      <img 
                        src={logoImage} 
                        alt="Althy Logo" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <span className="text-lg font-semibold text-foreground tracking-wide">Althy</span>
                </div>
                
                {/* Desktop Logo - Left */}
                <div className="hidden md:flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-white shadow-[0_0_20px_rgba(0,0,0,0.3)] dark:shadow-[0_0_20px_rgba(255,255,255,0.3)] p-2 flex items-center justify-center">
                      <img 
                        src={logoImage} 
                        alt="Althy Logo" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <span className="text-xl font-semibold text-foreground tracking-wide">Althy</span>
                </div>
                
                {/* Mobile spacer to maintain layout */}
                <div className="md:hidden w-10 h-10"></div>

                {/* Navigation */}
                <nav className="hidden md:flex items-center space-x-1">
                  <div className="flex items-center space-x-1 bg-muted/50 backdrop-blur-sm px-6 py-3 rounded-full border border-border">
                    {[
                      { name: 'Products', id: 'products' },
                      { name: 'Benefits', id: 'benefits' },
                      { name: 'Quality', id: 'features' },
                      { name: 'Reviews', id: 'testimonials' },
                      { name: 'Contact', id: 'footer' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className="relative px-4 py-2 text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-xl"
                      >
                        <span className="relative z-10 font-medium">{item.name}</span>
                      </button>
                    ))}
                  </div>
                </nav>

                {/* Theme Switcher & Order Button */}
                <div className="hidden md:flex items-center space-x-4">
                  <button
                    onClick={toggleTheme}
                    className="p-3 bg-muted/50 hover:bg-muted rounded-full border border-border transition-all duration-200"
                  >
                    {theme === 'light' ? (
                      <Moon className="w-5 h-5 text-foreground" />
                    ) : (
                      <Sun className="w-5 h-5 text-foreground" />
                    )}
                  </button>
                  
                  <Button 
                    className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full shadow-lg transition-all duration-200"
                    onClick={() => window.open('https://wa.me/919260268075?text=Hello%20Althy%20Oils!%20I%27m%20interested%20in%20your%20products', '_blank')}
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.108"/>
                    </svg>
                    Chat on WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Circular Logo at Top Right */}
      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-40">
        <AnimatePresence mode="wait">
          {!isScrolled ? (
            <motion.div
              key="oil-logo"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(0,0,0,0.3)] dark:shadow-[0_0_25px_rgba(255,255,255,0.3)] backdrop-blur-sm border border-border p-2 md:p-3">
                <img 
                  src={logoImage} 
                  alt="Althy Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 md:-bottom-1 md:-right-1 w-3 h-3 md:w-5 md:h-5 bg-green-500 rounded-full border-2 border-background shadow-lg"></div>
            </motion.div>
          ) : (
            <motion.div
              key="whatsapp-logo"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="relative cursor-pointer"
              onClick={() => window.open('https://wa.me/919260268075?text=Hello%20Althy%20Oils!%20I%27m%20interested%20in%20your%20products', '_blank')}
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-sm border border-border">
                <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.108"/>
                </svg>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 md:-bottom-1 md:-right-1 w-3 h-3 md:w-5 md:h-5 bg-green-500 rounded-full border-2 border-background shadow-lg"></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-2xl hover:shadow-lg transition-all duration-300 flex items-center justify-center group border border-border"
          >
            <ChevronUp className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <motion.div 
          className="bg-background/90 backdrop-blur-md rounded-full p-2 shadow-lg border border-border"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full w-12 h-12 p-0"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </motion.div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-md"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center h-full space-y-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Mobile Logo */}
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-12 h-12 rounded-full bg-white shadow-lg p-2 flex items-center justify-center">
                  <img 
                    src={logoImage} 
                    alt="Althy Logo" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-2xl font-semibold text-foreground tracking-wide">Althy</span>
              </div>

              {/* Mobile Navigation */}
              <nav className="flex flex-col items-center space-y-6">
                {[
                  { name: 'Products', id: 'products' },
                  { name: 'Benefits', id: 'benefits' },
                  { name: 'Quality', id: 'features' },
                  { name: 'Reviews', id: 'testimonials' },
                  { name: 'Contact', id: 'footer' }
                ].map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-2xl font-light text-foreground hover:text-primary transition-colors duration-200 py-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.name}
                  </motion.button>
                ))}
              </nav>

              {/* Mobile Theme Switcher & WhatsApp */}
              <div className="flex flex-col items-center space-y-4 mt-8">
                <button
                  onClick={() => {
                    toggleTheme();
                    setIsMobileMenuOpen(false);
                  }}
                  className="p-4 bg-muted/50 hover:bg-muted rounded-full border border-border transition-all duration-200 flex items-center space-x-2"
                >
                  {theme === 'light' ? (
                    <>
                      <Moon className="w-5 h-5 text-foreground" />
                      <span className="text-foreground">Dark Mode</span>
                    </>
                  ) : (
                    <>
                      <Sun className="w-5 h-5 text-foreground" />
                      <span className="text-foreground">Light Mode</span>
                    </>
                  )}
                </button>
                
                <Button 
                  className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full shadow-lg transition-all duration-200 flex items-center space-x-3"
                  onClick={() => {
                    window.open('https://wa.me/919260268075?text=Hello%20Althy%20Oils!%20I%27m%20interested%20in%20your%20products', '_blank');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.108"/>
                  </svg>
                  <span>Chat on WhatsApp</span>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;