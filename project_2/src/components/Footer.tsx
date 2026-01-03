import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111111] text-white pt-24 lg:pt-32 pb-12 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* 1. THE CONVERSION HEADER - Massive & Authoritative */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24 items-end">
          <div>
            <h2 className="text-5xl lg:text-8xl font-['Playfair_Display'] leading-[0.9] mb-8">
              Your Office. <br />
              {/* VOICE: Dark Sage (#5A6C57) - Matches Hero & Navbar Text */}
              <span className="text-[#5A6C57] italic">Perfectly Designed.</span>
            </h2>
            <p className="text-white/60 font-['Lato'] text-lg max-w-md leading-relaxed">
              Direct access to our principal designers to plan your workflow, aesthetics, and efficiency before construction begins.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 lg:justify-end">
            {/* ACTION: Brand Green (#8CAB5F) Button */}
            <a href="#contact" className="group relative px-10 py-6 bg-[#8CAB5F] text-white rounded-sm font-bold uppercase tracking-widest hover:bg-[#7A9652] transition-all duration-300 shadow-[0_0_40px_-10px_rgba(140,171,95,0.3)] hover:shadow-none">
              <span className="flex items-center gap-3">
                Book Consultation
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </a>
            
            {/* SECONDARY: White Border -> Green Border on Hover */}
            <a href="mailto:hello@luxemed.com" className="group px-10 py-6 border border-white/20 text-white rounded-sm font-bold uppercase tracking-widest hover:border-[#8CAB5F] hover:text-[#8CAB5F] transition-all flex items-center justify-center">
              Email Studio
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/10 mb-20" />

        {/* 2. THE NAVIGATION GRID - Clean & Architectural */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
          
          {/* Brand Col */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
                {/* LOGO: Exact same as Navbar (No invert, keeping original colors) */}
                <img 
                  src="/unique-interior-designs-logo-18-green-104x126.png" 
                  alt="Unique Interior Designs" 
                  className="h-10 w-auto" 
                />
                <div className="flex flex-col">
                  <span className="text-lg font-bold font-['Playfair_Display'] tracking-wide text-white leading-none">
                    Unique Interior Designs
                  </span>
                  {/* VOICE: Dark Sage (#5A6C57) - Matches Navbar Subtext */}
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#5A6C57] mt-1">
                    Medical Interiors
                  </span>
                </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs font-['Lato']">
              Specialized interior architecture for the medical and dental industries. <br />Est. 1983.
            </p>
          </div>

          {/* Sitemaps */}
          <div>
            {/* STRUCTURE: Gold (#BCA480) Headers */}
            <h4 className="text-xs font-bold text-[#BCA480] uppercase tracking-widest mb-8 font-['Lato']">Sitemap</h4>
            <ul className="space-y-6 text-sm text-white/60 font-['Lato']">
              <li><a href="#methodology" className="hover:text-[#8CAB5F] transition-colors">Methodology</a></li>
              <li><a href="#portfolio" className="hover:text-[#8CAB5F] transition-colors">Portfolio</a></li>
              <li><a href="#process" className="hover:text-[#8CAB5F] transition-colors">Process</a></li>
              <li><a href="#faq" className="hover:text-[#8CAB5F] transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-[#BCA480] uppercase tracking-widest mb-8 font-['Lato']">Connect</h4>
            <ul className="space-y-6 text-sm text-white/60 font-['Lato']">
              <li><a href="#" className="flex items-center gap-3 hover:text-[#8CAB5F] transition-colors"><Instagram className="w-4 h-4"/> Instagram</a></li>
              <li><a href="#" className="flex items-center gap-3 hover:text-[#8CAB5F] transition-colors"><Linkedin className="w-4 h-4"/> LinkedIn</a></li>
              <li><a href="#" className="flex items-center gap-3 hover:text-[#8CAB5F] transition-colors"><Facebook className="w-4 h-4"/> Facebook</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-xs font-bold text-[#BCA480] uppercase tracking-widest mb-8 font-['Lato']">Office</h4>
             <ul className="space-y-6 text-sm text-white/60 font-['Lato']">
               <li>hcontact@uniqueinteriordesigns.com</li>
               <li>(123) 456-7890</li>
               <li className="text-white/30 text-xs leading-relaxed">
                 Address <br />example 400<br />New York, NY 10012
               </li>
             </ul>
          </div>

        </div>

        {/* 3. SUB-FOOTER */}
        <div className="flex flex-col md:flex-row justify-between items-end pt-8 border-t border-white/5 text-[10px] text-white/30 uppercase tracking-widest font-['Lato']">
          <div className="flex flex-col gap-2">
            <p>© 2025 Unique Interior Designs. All Rights Reserved.</p>
            <p>Licensed in all 50 States.</p>
          </div>
          
          <div className="flex gap-8 mt-8 md:mt-0">
            <button onClick={scrollToTop} className="hover:text-white transition-colors">Back to Top ↑</button>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
}