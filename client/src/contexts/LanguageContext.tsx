import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define the supported languages
export type Language = 'en' | 'fr' | 'es' | 'ar' | 'zh';

// Define the language context type
type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: Record<string, Record<string, string>>;
  t: (key: string) => string;
};

// Create the language context with default values
const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  translations: {},
  t: (key) => key,
});

// Define language metadata with flags and names
export const languages = {
  en: {
    name: 'English',
    flag: '🇬🇧',
    longName: 'English (UK)'
  },
  fr: {
    name: 'Français',
    flag: '🇫🇷',
    longName: 'French'
  },
  es: {
    name: 'Español',
    flag: '🇪🇸',
    longName: 'Spanish'
  },
  ar: {
    name: 'العربية',
    flag: '🇸🇦',
    longName: 'Arabic'
  },
  zh: {
    name: '中文',
    flag: '🇨🇳',
    longName: 'Chinese'
  }
};

// Sample translations (would be more extensive in a real app)
const translations = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'hero.title': 'Secure Your Fleet with Advanced AI & Satellite Technology',
    'hero.description': 'onSAT delivers premium fleet management solutions powered by cutting-edge technology to optimize operations and enhance security worldwide.',
    'sector.individuals': 'Individuals',
    'sector.businesses': 'Businesses',
    'sector.governments': 'Governments',
    'sector.international': 'International Orgs',
    'btn.watch': 'Watch Video',
    'btn.learnMore': 'Learn More',
    'btn.getInTouch': 'Get in Touch',
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'hero.title': 'Sécurisez votre flotte avec la technologie IA et satellite avancée',
    'hero.description': 'onSAT propose des solutions premium de gestion de flotte propulsées par une technologie de pointe pour optimiser les opérations et renforcer la sécurité dans le monde entier.',
    'sector.individuals': 'Particuliers',
    'sector.businesses': 'Entreprises',
    'sector.governments': 'Gouvernements',
    'sector.international': 'Orgs Internationales',
    'btn.watch': 'Regarder la Vidéo',
    'btn.learnMore': 'En Savoir Plus',
    'btn.getInTouch': 'Nous Contacter',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.about': 'Acerca de',
    'nav.services': 'Servicios',
    'nav.contact': 'Contacto',
    'hero.title': 'Asegure su flota con tecnología avanzada de IA y satélite',
    'hero.description': 'onSAT ofrece soluciones premium de gestión de flotas impulsadas por tecnología de vanguardia para optimizar las operaciones y mejorar la seguridad en todo el mundo.',
    'sector.individuals': 'Individuos',
    'sector.businesses': 'Empresas',
    'sector.governments': 'Gobiernos',
    'sector.international': 'Orgs Internacionales',
    'btn.watch': 'Ver Video',
    'btn.learnMore': 'Más Información',
    'btn.getInTouch': 'Contactar',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'الخدمات',
    'nav.contact': 'اتصل بنا',
    'hero.title': 'أمّن أسطولك بتقنية الذكاء الاصطناعي والأقمار الصناعية المتقدمة',
    'hero.description': 'تقدم onSAT حلولاً متميزة لإدارة الأسطول مدعومة بتكنولوجيا متطورة لتحسين العمليات وتعزيز الأمن في جميع أنحاء العالم.',
    'sector.individuals': 'الأفراد',
    'sector.businesses': 'الشركات',
    'sector.governments': 'الحكومات',
    'sector.international': 'المنظمات الدولية',
    'btn.watch': 'مشاهدة الفيديو',
    'btn.learnMore': 'معرفة المزيد',
    'btn.getInTouch': 'تواصل معنا',
  },
  zh: {
    'nav.home': '首页',
    'nav.about': '关于我们',
    'nav.services': '服务',
    'nav.contact': '联系我们',
    'hero.title': '使用先进的人工智能和卫星技术保护您的车队',
    'hero.description': 'onSAT 提供由尖端技术支持的高级车队管理解决方案，以优化运营并增强全球安全。',
    'sector.individuals': '个人',
    'sector.businesses': '企业',
    'sector.governments': '政府',
    'sector.international': '国际组织',
    'btn.watch': '观看视频',
    'btn.learnMore': '了解更多',
    'btn.getInTouch': '联系我们',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  // Get initial language from localStorage or default to 'en'
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    return savedLanguage || 'en';
  });

  // Update localStorage when language changes
  useEffect(() => {
    localStorage.setItem('language', language);
    // Optional: you could also update the document lang attribute for accessibility
    document.documentElement.lang = language;
    
    // Add proper RTL support for Arabic
    document.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  // Translation function
  const t = (key: string): string => {
    return translations[language]?.[key as keyof typeof translations[typeof language]] || 
           translations.en[key as keyof typeof translations['en']] || 
           key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use the language context
export const useLanguage = () => useContext(LanguageContext);