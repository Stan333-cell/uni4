import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const niches = [
  {
    id: '01',
    title: 'New Office Build-Outs',
    count: '1,200 Projects',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1200&h=1500&fit=crop&q=80',
    description: 'End-to-end design for ground-up and first-generation medical and dental spaces—planned to meet codes, approvals, and operational needs from day one.',
  },
  {
    id: '02',
    title: 'Lease & Property Evaluations',
    count: '450 Projects',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=1200&h=1500&fit=crop&q=80',
    description: 'Pre-lease and pre-purchase design analysis to uncover hidden compliance, zoning, and construction risks before commitments are made.',
  },
  {
    id: '03',
    title: 'Space Reconfiguration & Expansion',
    count: '600 Projects',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200&h=1500&fit=crop&q=80',
    description: 'Redesigns that adapt existing square footage to new codes, additional operatories, or future growth—without sacrificing workflow.',
  },
  {
    id: '04',
    title: 'Code-Driven Remediation Projects',
    count: '350 Projects',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&h=1500&fit=crop&q=80',
    description: 'Strategic redesigns that resolve ADA, accessibility, and regulatory deficiencies uncovered during inspections or plan review.',
  },
];

export default function NicheSelector() {
  const [activeNiche, setActiveNiche] = useState(0);

  return (
    // BG COLOR: #F4F2ED (Alabaster/Warm Stone). 
    // This creates a soft 'zoning' effect separate from the white sections.
    <section id="specialities" className="bg-[#F4F2ED] py-24 lg:py-32 overflow-hidden transition-colors duration-1000">
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* HEADER */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-[#BCA480]" />
            <span className="text-xs font-bold text-[#BCA480] uppercase tracking-[0.2em] font-['Lato']">
              Specialized Expertise
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-['Playfair_Display'] text-[#1a1a1a] leading-[1.1]">
            Designed around <br/>
            <span className="italic text-[#5A6C57]">real-world constraints.</span>
          </h2>
        </div>

        {/* THE COMPACT MODULE */}
        <div className="grid lg:grid-cols-12 gap-0 lg:gap-16 items-start">
          
          {/* LEFT: The Image Stage */}
          <div className="lg:col-span-5 relative h-[450px] lg:h-[600px] w-full rounded-sm overflow-hidden shadow-2xl order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNiche}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <img
                  src={niches[activeNiche].image}
                  alt={niches[activeNiche].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#1a1a1a]/10" />
              </motion.div>
            </AnimatePresence>
            
            {/* The Badge - Minimalist */}
            <div className="absolute top-0 left-0 bg-[#F4F2ED] px-6 py-4 border-b border-r border-[#1a1a1a]/10 z-20">
               <span className="text-xs font-bold uppercase tracking-widest text-[#1a1a1a]">
                 {niches[activeNiche].count}
               </span>
            </div>
          </div>

          {/* RIGHT: The Interactive List */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full order-1 lg:order-2 mb-12 lg:mb-0">
            
            {/* The List */}
            <div className="space-y-0 divide-y divide-[#1a1a1a]/10 border-y border-[#1a1a1a]/10">
              {niches.map((niche, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setActiveNiche(index)}
                  className="group relative py-8 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <h3 className={`text-3xl font-['Playfair_Display'] transition-all duration-300 ${activeNiche === index ? 'text-[#1a1a1a] translate-x-4' : 'text-[#1a1a1a]/40 group-hover:text-[#1a1a1a]/70'}`}>
                      {niche.title}
                    </h3>
                    <ArrowRight 
                      className={`w-5 h-5 text-[#BCA480] transition-all duration-300 ${activeNiche === index ? 'opacity-100 -translate-x-4' : 'opacity-0 translate-x-4'}`} 
                    />
                  </div>

                  {/* Expandable Description */}
                  <div 
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${activeNiche === index ? 'max-h-24 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-[#595959] font-['Lato'] leading-relaxed pl-4 border-l-2 border-[#BCA480] max-w-md">
                      {niche.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* THE NEW FOOTER / BUTTONS (Aligned to bottom of image height) */}
            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-8">
              
              {/* Primary Action */}
              <button className="group relative px-8 py-4 bg-[#1a1a1a] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#2C3329] transition-all shadow-xl">
                <span className="flex items-center gap-2">
                  View Full Portfolio
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>

              {/* Secondary Action */}
              <a href="#contact" className="group flex items-center gap-2 text-[#1a1a1a] text-xs font-bold uppercase tracking-widest">
                <span className="border-b border-transparent group-hover:border-[#1a1a1a] transition-all pb-0.5">
                  Discuss Your Project
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}