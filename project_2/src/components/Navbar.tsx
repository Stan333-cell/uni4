import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#FDFCFB]/90 backdrop-blur-md border-b border-[#1a1a1a]/5 py-4'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            
            {/* 1. LOGO SECTION */}
            <a href="#" className="flex items-center gap-3 group">
              <img
                 src="/unique-interior-designs-logo-18-green-104x126.png"
                 alt="Unique Interior Designs Logo"
                 className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
               />
              <div className="hidden md:flex flex-col">
                 <span className={`text-lg font-bold font-['Playfair_Display'] leading-none tracking-tight transition-colors duration-300 ${isScrolled ? 'text-[#1a1a1a]' : 'text-[#1a1a1a]'}`}>
                   Unique Interior Designs
                 </span>
                 
                 {/* TEXT COLOR FIX: Now using Dark Sage (#5A6C57) to match Hero Text */}
                 <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#5A6C57] mt-1 group-hover:text-[#8CAB5F] transition-colors">
                   Medical Interiors
                 </span>
              </div>
            </a>

            {/* 2. DESKTOP NAVIGATION */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group relative py-2"
                >
                  <span className={`text-sm font-bold font-['Lato'] uppercase tracking-widest transition-colors duration-300 ${
                    isScrolled ? 'text-[#1a1a1a]' : 'text-[#1a1a1a]'
                  }`}>
                    {link.name}
                  </span>
                  
                  {/* HOVER LINE: Uses Brand Green (#8CAB5F) for "Action" visibility */}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#8CAB5F] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* 3. ACTIONS */}
            <div className="hidden lg:flex items-center gap-8">
              
              <a href="tel:1234567890" className="group flex items-center gap-2">
                {/* Circle uses Gold (#BCA480) to match the "Est. 1999" dividers */}
                <div className="w-8 h-8 rounded-full border border-[#BCA480]/30 flex items-center justify-center text-[#1a1a1a] group-hover:border-[#8CAB5F] group-hover:text-[#8CAB5F] transition-all">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold font-['Lato'] text-[#1a1a1a]">
                  (123) 456-7890
                </span>
              </a>

              {/* CTA BUTTON: Uses Brand Green (#8CAB5F) because it's a primary action */}
              <a 
                href="#contact" 
                className="group relative px-6 py-3 bg-[#8CAB5F] text-white rounded-sm font-bold text-xs uppercase tracking-widest hover:bg-[#7A9652] transition-all shadow-lg shadow-[#8CAB5F]/20"
              >
                <span className="flex items-center gap-2">
                  Consultation
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

            {/* 4. MOBILE HAMBURGER */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#1a1a1a]"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#FDFCFB] pt-24 px-6 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-['Playfair_Display'] text-[#1a1a1a] border-b border-[#1a1a1a]/5 pb-4"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 w-full py-4 bg-[#8CAB5F] text-white text-center font-bold uppercase tracking-widest text-sm rounded-sm"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}