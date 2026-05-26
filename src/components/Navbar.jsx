import React, { useState } from 'react';
import { Shield, Compass, Navigation, Globe, ChevronDown, Check } from 'lucide-react';

const languages = [
  { code: 'VN', label: 'Tiếng Việt' },
  { code: 'EN', label: 'English' },
  { code: 'TH', label: 'ไทย' },
];

const translations = {
  VN: {
    lineup: 'Dòng Xe',
    configurator: 'Bộ Chọn Màu',
    testdrive: 'Đăng Ký Lái Thử',
    dealers: 'Tìm Đại Lý',
    brandStory: 'Câu Chuyện Thương Hiệu',
    cta: 'Đặt Cọc Ngay',
  },
  EN: {
    lineup: 'Models',
    configurator: 'Configurator',
    testdrive: 'Book Test Drive',
    dealers: 'Find Dealer',
    brandStory: 'Our Story',
    cta: 'Pre-Order Now',
  },
  TH: {
    lineup: 'รุ่นรถ',
    configurator: 'เลือกสีรถ',
    testdrive: 'จองทดลองขับ',
    dealers: 'ค้นหาดีลเลอร์',
    brandStory: 'เรื่องราวแบรนด์',
    cta: 'จองตอนนี้',
  }
};

export default function Navbar({ activePage, setActivePage, activeBrand, language, setLanguage }) {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const t = translations[language];

  // Dynamic theme class names
  const isOmoda = activeBrand === 'omoda';
  const accentColor = isOmoda ? 'text-omoda-cyan' : 'text-jaecoo-bronze';
  const borderHighlight = isOmoda ? 'border-omoda-cyan/30' : 'border-jaecoo-emerald/30';
  const glowShadow = isOmoda ? 'shadow-[0_0_15px_rgba(0,242,254,0.15)]' : 'shadow-[0_0_15px_rgba(0,128,96,0.1)]';

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-500 backdrop-blur-md ${
        isOmoda 
          ? 'bg-black/60 border-b border-white/5' 
          : 'bg-[#0b0e0d]/75 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Image */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center cursor-pointer"
          >
            <img 
              src="/assets/logo2.png" 
              alt="Omoda & Jaecoo Logo" 
              className="h-10 sm:h-12 w-auto object-contain transition-all duration-300 hover:scale-102 hover:brightness-110" 
            />
          </div>

          {/* Center Navigation Menu */}
          <nav className="hidden md:flex space-x-1 lg:space-x-4">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-4 py-2 text-sm font-medium font-outfit uppercase tracking-wider rounded-lg transition-all duration-300 ${
                activePage === 'home'
                  ? isOmoda 
                    ? 'text-omoda-cyan bg-white/5 shadow-[inset_0_0_8px_rgba(0,242,254,0.1)]' 
                    : 'text-jaecoo-bronze bg-white/5 shadow-[inset_0_0_8px_rgba(0,128,96,0.1)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Trang Chủ
            </button>
            
            <button
              onClick={() => handleNavClick('configurator')}
              className={`px-4 py-2 text-sm font-medium font-outfit uppercase tracking-wider rounded-lg transition-all duration-300 ${
                activePage === 'configurator'
                  ? isOmoda 
                    ? 'text-omoda-cyan bg-white/5 shadow-[inset_0_0_8px_rgba(0,242,254,0.1)]' 
                    : 'text-jaecoo-bronze bg-white/5 shadow-[inset_0_0_8px_rgba(0,128,96,0.1)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {t.configurator}
            </button>

            <button
              onClick={() => handleNavClick('testdrive')}
              className={`px-4 py-2 text-sm font-medium font-outfit uppercase tracking-wider rounded-lg transition-all duration-300 ${
                activePage === 'testdrive'
                  ? isOmoda 
                    ? 'text-omoda-cyan bg-white/5 shadow-[inset_0_0_8px_rgba(0,242,254,0.1)]' 
                    : 'text-jaecoo-bronze bg-white/5 shadow-[inset_0_0_8px_rgba(0,128,96,0.1)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {t.testdrive} / {t.dealers}
            </button>
          </nav>

          {/* Right Area - Language Switcher + Brand Badge */}
          <div className="flex items-center space-x-4">
            
            {/* Brand Active Badge */}
            <div className={`hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider ${
              isOmoda 
                ? 'bg-omoda-cyan/5 border-omoda-cyan/20 text-omoda-cyan shadow-[0_0_10px_rgba(0,242,254,0.1)]' 
                : 'bg-jaecoo-emerald/5 border-jaecoo-emerald/20 text-jaecoo-emerald shadow-[0_0_10px_rgba(0,128,96,0.08)]'
            }`}>
              <span className={`w-2.5 h-2.5 rounded-full animate-ping ${isOmoda ? 'bg-omoda-cyan' : 'bg-jaecoo-emerald'}`} />
              <span>{isOmoda ? 'Omoda Future Tech' : 'Jaecoo Premium SUV'}</span>
            </div>

            {/* Language Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center space-x-1.5 bg-white/5 hover:bg-white/10 px-3 py-2 rounded-lg border border-white/10 transition duration-300 text-sm"
              >
                <Globe className="w-4 h-4 text-gray-400" />
                <span className="font-medium text-gray-200">{language}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-300 ${
                  langDropdownOpen ? 'rotate-180' : ''
                }`} />
              </button>

              {langDropdownOpen && (
                <>
                  {/* Backdrop overlay to close dropdown */}
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setLangDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-40 rounded-xl glass-dropdown z-20 py-1.5 shadow-2xl animate-fade-in border border-white/10">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-sm transition ${
                          language === lang.code 
                            ? isOmoda 
                              ? 'text-omoda-cyan bg-white/5' 
                              : 'text-jaecoo-bronze bg-white/5'
                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span>{lang.label}</span>
                        {language === lang.code && (
                          <Check className={`w-4 h-4 ${isOmoda ? 'text-omoda-cyan' : 'text-jaecoo-emerald'}`} />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Sticky Pre-Order Glowing CTA */}
            <button 
              onClick={() => handleNavClick('testdrive')}
              className={`hidden sm:inline-flex px-5 py-2.5 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-500 transform hover:-translate-y-0.5 active:translate-y-0 ${
                isOmoda 
                  ? 'bg-gradient-to-r from-omoda-cyan to-omoda-purple text-black shadow-lg shadow-omoda-cyan/25 hover:shadow-omoda-cyan/40 hover:brightness-110' 
                  : 'bg-gradient-to-r from-jaecoo-bronze to-jaecoo-emerald text-white shadow-lg shadow-jaecoo-emerald/20 hover:shadow-jaecoo-emerald/30 hover:brightness-110'
              }`}
            >
              {t.cta}
            </button>
            
          </div>

        </div>
      </div>
    </header>
  );
}
