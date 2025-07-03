import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { navLinks } from "@/lib/constants";
import { GlassButton } from "@/components/ui/glass-button";
import { Menu, X, ChevronDown } from "lucide-react";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import * as LucideIcons from "lucide-react";
import { ZohoForm } from "@/components/ui/zoho-form";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [isZohoFormOpen, setIsZohoFormOpen] = useState(false);
  const menuRefs = useRef<Array<HTMLDivElement | null>>([]);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [location] = useLocation();
  const isHomePage = location === "/";
  const isContactPage = location === "/contact";
  const isProductPage = location.startsWith("/products/");
  const isDeveloperPage = location === "/developer";
  const isIndustryPage = location.startsWith("/industries/");
  const isCaseStudyPage = location.startsWith("/case-studies/");
  const isOtherPage = !isHomePage;
  
  // Dynamic icon rendering function
  const renderIcon = (iconName?: string) => {
    if (!iconName) return null;
    
    // Convert kebab-case to PascalCase for lucide icons
    const pascalCaseName = iconName
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('');
      
    const IconComponent = (LucideIcons as any)[pascalCaseName];
    
    return IconComponent ? <IconComponent className="h-4 w-4 mr-2 inline-block" /> : null;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (activeMenu !== null) {
        const isClickInside = menuRefs.current[activeMenu]?.contains(event.target as Node);
        if (!isClickInside) {
          setActiveMenu(null);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [activeMenu]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleMegaMenu = (index: number) => {
    setActiveMenu(activeMenu === index ? null : index);
  };

  const handleMouseEnter = (index: number) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setActiveMenu(index);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150); // 150ms delay before closing
  };

  const clearHoverTimeout = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };

  return (
    <nav 
      className={`fixed w-full z-50 py-4 transition-all duration-300 ${
        isScrolled 
          ? "bg-white bg-opacity-95 backdrop-blur-sm shadow-md" 
          : isHomePage
            ? "bg-white/5 backdrop-blur-sm"
            : "bg-white bg-opacity-95 backdrop-blur-sm shadow-md"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <img src="/images/onsat-logo.png" alt="onSAT Logo" className="h-10 w-auto" />
          <span className={`font-bold text-2xl ${isScrolled || isOtherPage ? 'text-primary' : 'text-white'}`}>
            on<span className={isScrolled || isOtherPage ? 'text-secondary' : 'text-blue-300'}>SAT</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link, index) => (
            <div 
              key={index}
              ref={(el) => (menuRefs.current[index] = el)}
              className="relative"
              onMouseEnter={() => link.megaMenu && handleMouseEnter(index)}
              onMouseLeave={() => link.megaMenu && handleMouseLeave()}
            >
              {link.megaMenu ? (
                <button
                  className={`font-medium px-3 py-2 rounded-md flex items-center gap-1 ${
                    isScrolled || isOtherPage ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-blue-300'
                  } transition-colors`}
                  onClick={() => toggleMegaMenu(index)}
                >
                  {link.title}
                  <ChevronDown className="h-4 w-4" />
                </button>
              ) : (
                <Link 
                  href={link.path} 
                  className={`font-medium px-3 py-2 rounded-md flex items-center gap-1 ${
                    isScrolled || isOtherPage ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-blue-300'
                  } transition-colors`}
                >
                  {link.title}
                </Link>
              )}
              
              {/* Mega Menu */}
              {link.megaMenu && activeMenu === index && (
                <div 
                  className="absolute left-0 mt-2 w-max bg-white rounded-lg shadow-xl p-6 grid grid-cols-3 gap-6 z-50"
                  style={{ minWidth: '600px' }}
                  onMouseEnter={clearHoverTimeout}
                  onMouseLeave={handleMouseLeave}
                >
                  {link.megaMenu.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="space-y-3">
                      <h3 className="font-bold text-gray-800 pb-2 border-b border-gray-200 text-sm">
                        {section.title}
                      </h3>
                      <ul className="space-y-1">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex}>
                            <Link
                              href={item.path}
                              className="text-gray-600 hover:text-primary transition-colors block py-1 flex items-center text-sm"
                            >
                              {renderIcon(item.icon)}
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Language Switcher and Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher className={isScrolled || isOtherPage ? "text-primary" : "text-white"} />
          <a
            href="http://portal.myonsat.com/jsp/zuoix_login.jsp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GlassButton 
              variant="default" 
              className={`${isScrolled || isOtherPage ? 
                "bg-primary text-white hover:bg-primary/90 shadow-lg" : 
                "bg-white/10 text-white hover:bg-white/20 border-white/30 shadow-lg backdrop-blur-md"
              } font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105`}
            >
              Login
            </GlassButton>
          </a>
          <GlassButton 
            variant="outline" 
            className={isScrolled || isOtherPage ? "text-primary" : "text-white border-white hover:text-blue-100"}
            onClick={() => setIsZohoFormOpen(true)}
          >
            Get Started
          </GlassButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden focus:outline-none"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className={`h-6 w-6 ${isScrolled || isOtherPage ? 'text-gray-800' : 'text-white'}`} />
          ) : (
            <Menu className={`h-6 w-6 ${isScrolled || isOtherPage ? 'text-gray-800' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white absolute top-full left-0 w-full shadow-lg py-4 px-4 max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  {link.megaMenu ? (
                    <span className="font-medium py-2">{link.title}</span>
                  ) : (
                    <Link
                      href={link.path}
                      className="font-medium py-2 hover:text-primary transition-colors w-full"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.title}
                    </Link>
                  )}
                  {link.megaMenu && (
                    <button 
                      onClick={() => toggleMegaMenu(index)}
                      className="p-1 rounded-full hover:bg-gray-100"
                    >
                      <ChevronDown className={`h-5 w-5 transition-transform ${activeMenu === index ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>
                
                {/* Mobile Mega Menu */}
                {link.megaMenu && activeMenu === index && (
                  <div className="pl-4 space-y-4 py-2 border-l-2 border-blue-100">
                    {link.megaMenu.map((section, sectionIndex) => (
                      <div key={sectionIndex} className="space-y-2">
                        <h3 className="font-semibold text-gray-700">{section.title}</h3>
                        <ul className="space-y-1 pl-2">
                          {section.items.map((item, itemIndex) => (
                            <li key={itemIndex}>
                              <Link
                                href={item.path}
                                className="text-gray-600 hover:text-primary transition-colors block py-1 text-sm flex items-center"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {renderIcon(item.icon)}
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="py-3 border-t border-gray-100">
              <h3 className="font-semibold text-gray-700 mb-2">Language</h3>
              <LanguageSwitcher className="text-gray-700" />
            </div>
            <div className="space-y-3">
              <a
                href="http://portal.myonsat.com/jsp/zuoix_login.jsp"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <GlassButton 
                  variant="default" 
                  size="lg" 
                  className="w-full bg-primary text-white hover:bg-primary/90 shadow-lg font-semibold transition-all duration-300 hover:shadow-xl"
                >
                  Login
                </GlassButton>
              </a>
              <GlassButton 
                variant="default" 
                size="lg" 
                className="w-full" 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsZohoFormOpen(true);
                }}
              >
                Get Started
              </GlassButton>
            </div>
          </div>
        </div>
      )}
      
      {/* Zoho Form Dialog */}
      <ZohoForm open={isZohoFormOpen} onOpenChange={setIsZohoFormOpen} />
    </nav>
  );
};

export default Navbar;
