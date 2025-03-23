import React, { useState } from 'react';
import { useLanguage, Language, languages } from '@/contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className }) => {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const closeDropdown = () => setIsOpen(false);

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    closeDropdown();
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
    hover: { scale: 1.2, rotate: 5, transition: { duration: 0.2 } },
    tap: { scale: 0.9, rotate: 0, transition: { duration: 0.2 } },
    selected: { scale: 1.1, y: -2, transition: { duration: 0.2 } }
  };

  return (
    <div className={cn("relative", className)}>
      <button
        aria-label="Select language"
        className="flex items-center gap-2 px-3 py-2 rounded-md bg-white/10 text-sm backdrop-blur-sm hover:bg-white/20 transition-colors"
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
            className="absolute right-0 mt-2 w-48 bg-white/10 backdrop-blur-md rounded-md shadow-lg z-50 overflow-hidden border border-white/20"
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
                      animate={language === code ? 'selected' : 'initial'}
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