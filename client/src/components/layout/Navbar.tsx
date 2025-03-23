import { useState, useEffect } from "react";
import { Link } from "wouter";
import { navLinks } from "@/lib/constants";
import { GlassButton } from "@/components/ui/glass-button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav 
      className={`fixed w-full z-50 py-4 transition-all duration-300 ${
        isScrolled ? "bg-white bg-opacity-95 backdrop-blur-sm shadow-md" : ""
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <Link href="/">
          <a className="flex items-center">
            <span className="text-primary font-bold text-2xl">
              on<span className="text-secondary">SAT</span>
            </span>
          </a>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.path}
              className="font-medium hover:text-primary transition-colors"
            >
              {link.title}
            </a>
          ))}
        </div>

        {/* Contact Button */}
        <div className="hidden md:block">
          <a href="#contact">
            <GlassButton variant="outline" className={isScrolled ? "text-primary" : ""}>
              Get Started
            </GlassButton>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden text-gray-800 focus:outline-none"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg py-4 px-4">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.path}
                className="font-medium py-2 hover:text-primary transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
              <GlassButton variant="default" size="lg" className="w-full">
                Get Started
              </GlassButton>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
