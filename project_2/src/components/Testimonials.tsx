import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "George designed two beautiful dental offices for me, handling city approvals and adding innovative touches. Building a dental office is stressful, but he made it seamless.",
    doctor: 'Dr. Gary Wirtschafter',
    credentials: 'DDS',
    location: 'San Fernando Valley, CA',
    impact: 'Stress-Free Approvals & Innovative Design'
  },
  {
    id: 2,
    quote: "George evaluated my leased space before I signed, saving me significant costs on plumbing and electrical upgrades. His expertise is indispensable from start to finish.",
    doctor: 'Dr. Keivan Sarraf',
    credentials: 'DDS',
    location: 'Los Angeles, CA',
    impact: 'Saved Thousands Before Lease'
  },
  {
    id: 3,
    quote: "We purchased a historic property and needed a complex layout with city permits. George delivered a flowing, elegant office while handling every approval and detail flawlessly.",
    doctor: 'Henrik Derhatonian',
    credentials: 'Vice-President, Derhartounian Dental Corp.',
    location: 'La Canada Flintridge, CA',
    impact: 'Historic Renovation with Elegant Flow'
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    // BG COLOR: Warm Stone (#F4F2ED)
    <section className="bg-[#F4F2ED] py-24 lg:py-40 relative overflow-hidden border-t border-[#1a1a1a]/5">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* LEFT: The Big Quote */}
          <div className="lg:col-span-8 relative">
            
            {/* DECOR: Gold (#BCA480) for the structural element */}
            <span className="absolute -top-20 -left-12 text-[12rem] text-[#BCA480]/20 font-serif leading-none select-none">
              &ldquo;
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="relative z-10"
              >
                {/* VOICE: Dark text for the main quote */}
                <h3 className="text-3xl lg:text-5xl font-['Playfair_Display'] text-[#1a1a1a] leading-tight mb-12">
                  {testimonials[currentIndex].quote}
                </h3>
                
                <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 border-t border-[#1a1a1a]/10 pt-8">
                  <div>
                    <div className="text-xl font-bold font-['Playfair_Display'] text-[#1a1a1a]">
                      {testimonials[currentIndex].doctor}
                    </div>
                    <div className="text-sm text-[#595959] font-['Lato'] mt-1">
                      {testimonials[currentIndex].credentials}
                    </div>
                    
                    {/* DECOR: Gold (#BCA480) for location tag */}
                    <div className="text-xs text-[#BCA480] font-bold uppercase tracking-widest mt-2">
                      {testimonials[currentIndex].location}
                    </div>
                  </div>
                  
                  {/* The Impact Stat */}
                  <div>
                     <div className="text-sm font-bold text-[#1a1a1a] uppercase tracking-widest mb-2">
                       Project Impact
                     </div>
                     {/* VOICE: Sage (#5A6C57) for the Emphasis text */}
                     <div className="text-2xl font-['Playfair_Display'] text-[#5A6C57] italic">
                       {testimonials[currentIndex].impact}
                     </div>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: The Controls */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full lg:border-l lg:border-[#1a1a1a]/10 lg:pl-12">
            
            <div className="mb-12 lg:mb-0">
               <div className="flex items-center gap-2 mb-4">
                 {/* DECOR: Gold (#BCA480) for Stars */}
                 {[1,2,3,4,5].map((star) => (
                   <Star key={star} className="w-4 h-4 text-[#BCA480] fill-[#BCA480]" />
                 ))}
               </div>
               <p className="text-[#1a1a1a] font-['Playfair_Display'] text-xl">
                 40+ Years of Excellence
               </p>
               <p className="text-[#595959] text-sm mt-2">
                 Rated best-in-class for clinical workflow design.
               </p>
            </div>

            <div className="flex gap-4">
              {/* ACTION: Brand Green (#8CAB5F) on Hover */}
              <button 
                onClick={prev}
                className="w-14 h-14 rounded-full border border-[#1a1a1a]/20 flex items-center justify-center hover:bg-[#8CAB5F] hover:border-[#8CAB5F] hover:text-white transition-all duration-300 group"
              >
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
              
              {/* ACTION: Brand Green (#8CAB5F) on Hover */}
              <button 
                onClick={next}
                className="w-14 h-14 rounded-full border border-[#1a1a1a]/20 flex items-center justify-center hover:bg-[#8CAB5F] hover:border-[#8CAB5F] hover:text-white transition-all duration-300 group"
              >
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}