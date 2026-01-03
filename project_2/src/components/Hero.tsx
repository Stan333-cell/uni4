import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center bg-[#FDFCFB] overflow-hidden pt-20">
      
      {/* 1. Texture Overlay: Adds a 'paper' feel to remove digital coldness */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-50 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-multiply"></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Typography (7 cols) */}
          <div className="lg:col-span-7 relative z-20 pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Refined Header Label - STRUCTURE = GOLD */}
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-12 bg-[#BCA480]" />
                <span className="text-[#BCA480] uppercase tracking-[0.2em] text-xs font-bold font-['Lato']">
                  Est. 1983 • Healthcare Design
                </span>
              </div>

              {/* Headline - VOICE = SAGE */}
              <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] text-[#1a1a1a] leading-[1.05] font-['Playfair_Display'] tracking-tight mb-8">
                Where Medicine, <br />
                <span className="italic text-[#5A6C57] font-normal">Meets Design.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-[#595959] leading-relaxed font-['Lato'] font-light max-w-xl mb-12">
                We design medical environments that reduce patient anxiety and optimize clinical workflow. Where function meets 
                <span className="text-[#1a1a1a] font-medium"> uncompromising aesthetic standards.</span>
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
                {/* Primary Button - ACTION = BRAND GREEN */}
                {/* Switched from Black to Green to match Navbar/Footer */}
                <button className="group relative px-8 py-4 bg-[#8CAB5F] text-white text-sm tracking-widest uppercase transition-all hover:bg-[#7A9652] shadow-lg shadow-[#8CAB5F]/20">
                  <span className="relative z-10 flex items-center gap-3 font-['Lato'] font-bold">
                    View Portfolio
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>

                {/* Secondary Link */}
                <a href="#concept" className="group flex items-center gap-2 text-[#5A6C57] text-sm uppercase tracking-widest font-['Lato'] font-bold border-b border-transparent hover:border-[#5A6C57] transition-all pb-0.5">
                  Request Consultation
                </a>
              </div>
            </motion.div>

            {/* TRUST SIGNALS REMOVED */}
            
          </div>

          {/* Right Column: Image (5 cols) - Breaking the grid */}
          <div className="lg:col-span-5 relative">
            <motion.div
               initial={{ clipPath: 'inset(100% 0 0 0)' }}
               animate={{ clipPath: 'inset(0% 0 0 0)' }}
               transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} // Slow reveal
               className="relative h-[600px] w-full lg:w-[120%] lg:-ml-[20%] z-10" // Pulling image left to overlap
            >
              <motion.div style={{ y }} className="h-full w-full">
                <img 
                  src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop" 
                  alt="Luxury Dental Interior"
                  className="w-full h-full object-cover shadow-2xl"
                />
              </motion.div>
              
              {/* Decoration: Bronze Border Offset - STRUCTURE = GOLD */}
              <div className="absolute top-6 -right-6 w-full h-full border border-[#BCA480]/30 -z-10 hidden lg:block" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}