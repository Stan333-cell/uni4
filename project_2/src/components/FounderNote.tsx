import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, PenTool, DraftingCompass, Users } from 'lucide-react';

export default function FounderNote() {
  const [activeFounder, setActiveFounder] = useState('george');

  const founders = {
    george: {
      name: "George Fedyna",
      role: "Principal Architect & Founder",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800&h=1000&fit=crop&q=80", // Placeholder: Senior Architect
      headline: "Construction is 90% preparation.",
      bio: [
        "I started this firm with a simple belief: A dental office is a machine. If the gears (the floor plan) don't mesh, the machine grinds to a halt.",
        "My focus is on the structural integrity and workflow logic of your practice. I ensure that every wall, every outlet, and every sterilization center is placed with mathematical precision to support your clinical speed."
      ],
      stats: [
        { icon: DraftingCompass, label: "Technical Design", value: "Mastery" },
        { icon: Award, label: "Experience", value: "25+ Years" }
      ]
    },
    rene: {
      name: "Ren'e Fedyna",
      role: "Design Director & Co-Founder",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=1000&fit=crop&q=80", // Placeholder: Senior Designer
      headline: "Design is how the patient feels.",
      bio: [
        "While George focuses on how the practice works, I focus on how it feels. A sterile environment doesn't have to feel cold.",
        "My passion is color psychology and patient anxiety reduction. I curate textures, lighting, and flows that lower patient cortisol levels the moment they walk through the door, making case acceptance easier for you."
      ],
      stats: [
        { icon: PenTool, label: "Interior Concept", value: "Visionary" },
        { icon: Users, label: "Patient Focus", value: "Expert" }
      ]
    }
  };

  return (
    <section className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toggle Switch - The "Luxury" Control */}
        <div className="flex justify-center mb-16 lg:mb-24">
          <div className="bg-[#F9FAF8] p-1.5 rounded-full border border-[#EEF2EC] inline-flex relative shadow-inner">
            {/* The Sliding Background */}
            <motion.div 
              className="absolute top-1.5 bottom-1.5 bg-white rounded-full shadow-md border border-[#EEF2EC] z-0"
              initial={false}
              animate={{
                x: activeFounder === 'george' ? 0 : '100%',
                width: '50%'
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            
            {/* Buttons */}
            {['george', 'rene'].map((founderKey) => (
              <button
                key={founderKey}
                onClick={() => setActiveFounder(founderKey)}
                className={`relative z-10 px-8 py-3 rounded-full text-sm font-bold font-['Manrope'] tracking-wide transition-colors duration-300 w-40 text-center ${
                  activeFounder === founderKey ? 'text-[#1F241D]' : 'text-[#6B7366] hover:text-[#1F241D]'
                }`}
              >
                {founders[founderKey].name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: The Portrait */}
          <div className="lg:col-span-5 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFounder}
                initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
              >
                <img
                  src={founders[activeFounder].image}
                  alt={founders[activeFounder].name}
                  className="w-full h-full object-cover"
                />
                
                {/* Decorative Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F241D]/60 via-transparent to-transparent" />
                
                {/* Name on Image (Mobile Only - clean look) */}
                <div className="absolute bottom-6 left-6 text-white lg:hidden">
                  <p className="text-xl font-bold font-['Manrope']">{founders[activeFounder].name}</p>
                  <p className="text-sm opacity-80 font-['Inter']">{founders[activeFounder].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Decorative Element Behind */}
            <div className="absolute -top-10 -left-10 w-full h-full border border-[#EEF2EC] rounded-2xl -z-10 hidden lg:block" />
          </div>

          {/* Right Column: The Content */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFounder}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                {/* Header */}
                <div>
                  <div className="inline-block mb-4">
                    <span className="text-[#8CAB5F] font-bold text-xs uppercase tracking-[0.2em] font-['Inter']">
                      The Partnership
                    </span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F241D] mb-4 font-['Manrope'] leading-tight">
                    {founders[activeFounder].headline}
                  </h2>
                  <div className="flex items-center space-x-3 text-[#1E86B8] font-semibold font-['Inter']">
                    <div className="h-px w-8 bg-[#1E86B8]" />
                    <span>{founders[activeFounder].role}</span>
                  </div>
                </div>

                {/* Bio Text */}
                <div className="space-y-6 text-[#4B5563] text-lg leading-relaxed font-['Inter']">
                  {founders[activeFounder].bio.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {/* Signature / Credentials Grid */}
                <div className="pt-8 border-t border-[#EEF2EC] grid grid-cols-2 gap-8">
                  {founders[activeFounder].stats.map((stat, idx) => (
                    <div key={idx} className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full bg-[#F9FAF8] flex items-center justify-center border border-[#EEF2EC]">
                        <stat.icon className="w-5 h-5 text-[#1F241D]" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1F241D] uppercase tracking-wide font-['Manrope']">
                          {stat.label}
                        </p>
                        <p className="text-sm text-[#8CAB5F] font-medium font-['Inter']">
                          {stat.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}