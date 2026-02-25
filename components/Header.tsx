
import React, { useState, useEffect } from 'react';

interface HeaderProps {
  onContactClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onContactClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 px-6 md:px-12 py-6 ${
      isScrolled ? 'bg-[#08164F]/95 backdrop-blur-md border-b border-[#D4AF37]/10 py-4 shadow-xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="group cursor-pointer">
          <img
            src="/legendary-wordmark.svg"
            alt="Legendary Tax Service"
            className="h-14 w-auto rounded-md border border-[#D4AF37]/20 shadow-[0_0_18px_rgba(212,175,55,0.2)] group-hover:shadow-[0_0_26px_rgba(212,175,55,0.4)] transition-all"
          />
        </div>

        <nav className="hidden md:flex items-center gap-8 text-[10px] font-bold tracking-[0.3em] text-gray-400">
          <a href="#" className="hover:text-[#D4AF37] transition-all relative group">
            HOME
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all group-hover:w-full"></span>
          </a>
          <a href="#promos" className="hover:text-[#D4AF37] transition-all relative group">
            UPDATES
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all group-hover:w-full"></span>
          </a>
          <a href="#success" className="hover:text-[#D4AF37] transition-all relative group">
            SUCCESS
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all group-hover:w-full"></span>
          </a>
          <a href="#irs" className="hover:text-[#D4AF37] transition-all relative group">
            IRS
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all group-hover:w-full"></span>
          </a>
          <a href="#pricing" className="hover:text-[#D4AF37] transition-all relative group">
            PRICING
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#D4AF37] transition-all group-hover:w-full"></span>
          </a>
        </nav>

        <button 
          onClick={onContactClick}
          className="relative overflow-hidden bg-transparent border border-[#D4AF37] text-[#D4AF37] px-8 py-2.5 rounded-full text-[10px] font-bold tracking-widest transition-all duration-300 hover:bg-[#D4AF37] hover:text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.6)] hover:scale-105 active:scale-95 group"
        >
          <span className="relative z-10">CONSULTATION</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
