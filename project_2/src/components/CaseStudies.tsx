import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeftRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Park Avenue Ortho",
    location: "Manhattan, NY",
    scope: "Full Gut Renovation",
    duration: "14 Weeks",
    beforeImg: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2400&auto=format&fit=crop", // Dark/Clinical
    afterImg: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop" // Bright/Luxury
  },
  {
    id: 2,
    title: "Apex Surgical Center",
    location: "Beverly Hills, CA",
    scope: "New Construction",
    duration: "22 Weeks",
    beforeImg: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=2400&auto=format&fit=crop", // Construction site vibe
    afterImg: "https://images.unsplash.com/photo-1519494080410-f9aa76cb4283?q=80&w=2400&auto=format&fit=crop" // High tech clean
  },
  {
    id: 3,
    title: "Coastal Pedodontics",
    location: "Santa Monica, CA",
    scope: "Interior Refresh",
    duration: "8 Weeks",
    beforeImg: "https://images.unsplash.com/photo-1597248881519-db089d3744a5?q=80&w=2400&auto=format&fit=crop", // Old waiting room
    afterImg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop" // Warm/Wood
  }
];

export default function CaseStudies() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset slider to center when project changes
  useEffect(() => {
    setSliderPosition(50);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  // Drag Logic
  const handleMove = useCallback((clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = (x / rect.width) * 100;
      setSliderPosition(Math.max(0, Math.min(100, percentage)));
    }
  }, []);

  const onMouseDown = () => setIsDragging(true);
  const onMouseUp = () => setIsDragging(false);
  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  const currentProject = projects[currentIndex];

  return (
    <section id="portfolio" className="bg-[#111111] py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* 1. HEADER ROW: Title (Left) + Navigation (Right) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-8">
          
          {/* Title Area */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#BCA480]" />
              <span className="text-xs font-bold text-[#BCA480] uppercase tracking-[0.2em] font-['Lato']">
                Selected Work
              </span>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.h2 
                key={currentProject.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-4xl lg:text-6xl font-['Playfair_Display'] text-white leading-none"
              >
                {currentProject.title}
                <span className="text-[#5A6C57] italic">.</span>
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-6">
            <span className="text-white/40 font-['Lato'] text-sm tracking-widest hidden md:block">
              {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            
            <div className="flex gap-2">
              <button 
                onClick={handlePrev}
                className="w-12 h-12 border border-white/20 hover:border-[#8CAB5F] hover:text-[#8CAB5F] text-white flex items-center justify-center rounded-sm transition-all active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={handleNext}
                className="w-12 h-12 border border-white/20 hover:border-[#8CAB5F] hover:text-[#8CAB5F] text-white flex items-center justify-center rounded-sm transition-all active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. THE CINEMATIC SLIDER */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentProject.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative w-full aspect-[4/5] md:aspect-[16/9] lg:aspect-[21/9] rounded-sm overflow-hidden cursor-ew-resize select-none border border-white/10 group"
          >
              <div 
                ref={containerRef}
                className="absolute inset-0 w-full h-full"
                onMouseDown={onMouseDown}
                onMouseUp={onMouseUp}
                onMouseMove={onMouseMove}
                onTouchMove={onTouchMove}
              >
                
                {/* IMAGE A: AFTER (Background) */}
                <img 
                  src={currentProject.afterImg} 
                  alt="After" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute top-6 right-6 bg-[#8CAB5F] text-white text-xs font-bold px-4 py-2 rounded-sm uppercase tracking-widest z-10 shadow-xl">
                  After
                </div>

                {/* IMAGE B: BEFORE (Foreground - Clipped) */}
                <div 
                  className="absolute inset-0 w-full h-full overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <img 
                    src={currentProject.beforeImg} 
                    alt="Before" 
                    className="absolute inset-0 w-full h-full object-cover grayscale brightness-75 scale-105" 
                  />
                  <div className="absolute top-6 left-6 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-sm uppercase tracking-widest border border-white/10">
                    Before
                  </div>
                </div>

                {/* THE HANDLE */}
                <div 
                  className="absolute top-0 bottom-0 w-[2px] bg-[#BCA480] cursor-ew-resize z-20 shadow-[0_0_20px_rgba(0,0,0,0.5)]" 
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#FDFCFB] rounded-full flex items-center justify-center shadow-2xl border-[3px] border-[#8CAB5F] transition-transform duration-200 hover:scale-110">
                    <ArrowLeftRight className="w-5 h-5 text-[#8CAB5F]" />
                  </div>
                </div>

              </div>
          </motion.div>
        </AnimatePresence>

        {/* 3. FOOTER INFO STRIP */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentProject.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mt-8 flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 gap-6"
          >
            
            <div className="flex flex-wrap gap-8 md:gap-12 w-full md:w-auto">
              <div>
                <span className="text-[#BCA480] text-[10px] uppercase tracking-widest block mb-1">Location</span>
                <span className="text-white font-['Lato']">{currentProject.location}</span>
              </div>
              <div>
                <span className="text-[#BCA480] text-[10px] uppercase tracking-widest block mb-1">Scope</span>
                <span className="text-white font-['Lato']">{currentProject.scope}</span>
              </div>
              <div>
                <span className="text-[#BCA480] text-[10px] uppercase tracking-widest block mb-1">Duration</span>
                <span className="text-white font-['Lato']">{currentProject.duration}</span>
              </div>
            </div>

            <button className="group flex items-center gap-3 text-white text-sm font-bold uppercase tracking-widest hover:text-[#8CAB5F] transition-colors whitespace-nowrap">
              View Case Study
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 text-[#8CAB5F]" />
            </button>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}