import React, { useState, useRef } from 'react';
import { useLanguage, Language, languages } from '@/contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useClickOutside } from '@/hooks/use-click-outside';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className }) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const languageSwitcherRef = useRef<HTMLDivElement>(null);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const closeDropdown = () => setIsOpen(false);
  
  // Close dropdown when clicking outside
  useClickOutside(languageSwitcherRef, closeDropdown);

  const [wavingFlag, setWavingFlag] = useState<Language | null>(null);

  const handleLanguageChange = (newLanguage: Language) => {
    if (newLanguage !== language) {
      setWavingFlag(newLanguage);
      setTimeout(() => {
        setLanguage(newLanguage);
        setWavingFlag(null);
        closeDropdown();
      }, 600); // Match the duration of the wave animation
    } else {
      closeDropdown();
    }
  };

  // Animation variants for the dropdown
  const dropdownVariants = {
    hidden: { 
      opacity: 0,
      y: -5,
      scale: 0.95,
      transition: { duration: 0.2 }
    },
    visible: { 
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.2 }
    },
    exit: { 
      opacity: 0,
      y: -5,
      scale: 0.95,
      transition: { duration: 0.2 }
    }
  };

  // Animation variants for the flag
  const flagVariants = {
    initial: { scale: 1, rotate: 0 },
    hover: { 
      scale: 1.2, 
      rotate: 5, 
      transition: { 
        duration: 0.3,
        type: "spring",
        stiffness: 300
      } 
    },
    tap: { 
      scale: 0.9, 
      rotate: -5, 
      transition: { 
        duration: 0.2,
        type: "spring" 
      } 
    },
    selected: { 
      scale: 1.1, 
      y: -2, 
      boxShadow: "0px 0px 8px rgba(255,255,255,0.5)",
      transition: { 
        duration: 0.3,
        type: "spring",
        stiffness: 500
      } 
    },
    wave: {
      rotate: [0, 10, -10, 10, 0],
      transition: {
        duration: 0.6,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div ref={languageSwitcherRef} className={cn("relative", className)}>
      <button
        aria-label="Select language"
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-all duration-300",
          isOpen 
            ? "bg-white/20 backdrop-blur-md shadow-inner" 
            : "bg-white/10 backdrop-blur-sm hover:bg-white/15",
          className
        )}
        onClick={toggleDropdown}
      >
        <Globe className="h-4 w-4" />
        <motion.span
          initial={{ scale: 1 }}
          animate={isOpen ? 'hover' : 'initial'}
          variants={flagVariants}
          className="text-lg"
        >
          {languages[language].flag}
        </motion.span>
        <span className="hidden md:block">{languages[language].name}</span>
        <ChevronDown 
          className={cn(
            "h-4 w-4 transition-transform duration-200", 
            isOpen ? "rotate-180" : ""
          )} 
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={dropdownVariants}
            className="absolute right-0 mt-2 w-48 bg-white/15 backdrop-blur-md rounded-md shadow-xl z-50 overflow-hidden border border-white/30 dark:bg-gray-900/90"
          >
            <ul className="py-1">
              {Object.entries(languages).map(([code, { name, flag, longName }]) => (
                <li key={code}>
                  <button
                    aria-label={`Switch to ${longName}`}
                    className={cn(
                      "flex items-center w-full px-4 py-2 text-left hover:bg-white/20 transition-colors gap-3",
                      language === code && "bg-white/20 font-medium"
                    )}
                    onClick={() => handleLanguageChange(code as Language)}
                  >
                    <motion.span 
                      className="text-lg"
                      whileHover="hover"
                      whileTap="tap"
                      animate={
                        wavingFlag === code 
                          ? 'wave' 
                          : language === code 
                            ? 'selected' 
                            : 'initial'
                      }
                      variants={flagVariants}
                    >
                      {flag}
                    </motion.span>
                    <span className="whitespace-nowrap">{name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};