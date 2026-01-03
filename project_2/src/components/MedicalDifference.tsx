import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'Workflow Optimization',
    shortTitle: 'Workflow',
    description: 'Layouts designed for smooth staff movement and effortless daily operations, so your team can focus on care—not traffic.',
    features: ['Efficient Staff Flow', 'Ergonomic Layouts', 'Clear Circulation Paths'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&h=1200&fit=crop&q=80'
  },
  {
    id: '02',
    title: 'Sterilization & Labs',
    shortTitle: 'Sterilization',
    description: 'Clean, organized workspaces that support fast, seamless sterilization and lab processes, keeping your practice running smoothly.',
    features: ['Logical Work Zones', 'Streamlined Tray Flow', 'Optimized Prep Areas'],
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=1600&h=1200&fit=crop&q=80'
  },
  {
    id: '03',
    title: 'Patient Experience',
    shortTitle: 'Comfort',
    description: 'Spaces designed to make patients feel calm and confident, from welcoming reception areas to thoughtfully lit treatment rooms.',
    features: ['Acoustic Privacy', 'Natural Materials', 'Calming Lighting'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&h=1200&fit=crop&q=80'
  },
];


export default function MedicalDifference() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-white py-24 lg:py-40 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* Header - Centered */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-[#BCA480]" />
            <span className="text-xs font-bold text-[#BCA480] uppercase tracking-[0.2em] font-['Lato']">
              How Your Office Works Better
            </span>
            <span className="h-[1px] w-8 bg-[#BCA480]" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-['Playfair_Display'] text-[#1a1a1a] leading-[1.1]">
            Crafted with Purpose. <br />
            <span className="italic text-[#5A6C57]">Precision in every detail.</span>
          </h2>
        </div>

        {/* The Expanding Gallery (Desktop) */}
        <div className="hidden lg:flex h-[600px] gap-2">
          {services.map((service, index) => (
            <motion.div
              key={index}
              onHoverStart={() => setActive(index)}
              className="relative rounded-sm overflow-hidden cursor-pointer"
              animate={{ 
                flex: active === index ? 2.5 : 1, // The expansion magic
                filter: active === index ? "grayscale(0%)" : "grayscale(100%)" // Focus effect
              }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover"
                />
                {/* Dark Overlay for inactive states */}
                <div className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${active === index ? 'opacity-30' : 'opacity-70'}`} />
                {/* Gradient for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-90" />
              </div>

              {/* Content Container */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                
                {/* The "Collapsed" State (Vertical Text) - Visible when NOT active */}
                {active !== index && (
                  <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full flex flex-col items-center gap-4">
                    <span className="text-4xl font-['Playfair_Display'] text-white/40">{service.id}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/60 -rotate-90 whitespace-nowrap origin-center translate-y-12">
                      {service.shortTitle}
                    </span>
                  </div>
                )}

                {/* The "Expanded" State - Visible when ACTIVE */}
                <div className={`transition-all duration-500 delay-100 ${active === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 absolute'}`}>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-5xl font-['Playfair_Display'] text-white/20">{service.id}</span>
                    <div className="h-[1px] w-12 bg-[#BCA480]" />
                  </div>

                  <h3 className="text-4xl font-['Playfair_Display'] text-white mb-6 leading-tight max-w-md">
                    {service.title}
                  </h3>

                  <p className="text-white/80 font-['Lato'] leading-relaxed mb-8 max-w-lg text-lg">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-6">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Check className="w-4 h-4 text-[#BCA480]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-white/90">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View (Standard Stack) */}
        <div className="lg:hidden space-y-4">
          {services.map((service, index) => (
            <div key={index} className="relative rounded-lg overflow-hidden h-[400px] group">
              <img src={service.image} alt={service.title} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <div className="text-xs font-bold text-[#BCA480] mb-2">{service.id}</div>
                <h3 className="text-2xl font-['Playfair_Display'] text-white mb-3">{service.title}</h3>
                <p className="text-white/70 text-sm mb-4 line-clamp-2">{service.description}</p>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white">
                  Read More <Plus className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}