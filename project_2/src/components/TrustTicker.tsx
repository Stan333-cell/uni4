import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function MethodologySystem() {
  const pillars = [
    {
      id: "01",
      title: "Workflow First",
      desc: "Every layout decision is made to improve speed, clarity, and operational performance."
    },
    {
      id: "02",
      title: "Calm by Design",
      desc: "Environmental choices that lower stress and support a better patient mindset."
    },
    {
      id: "03",
      title: "Designed to Approve",
      desc: "Codes and accessibility standards are addressed upfront—so reviews move forward without costly revisions."
    }
  ];

  return (
    <section className="bg-[#FDFCFB] py-32 lg:py-40 relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* HEADER SECTION */}
        <div className="grid lg:grid-cols-12 gap-12 mb-16 items-end">
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-8"
            >
              <span className="h-[1px] w-12 bg-[#BCA480]" />
              <span className="text-xs font-bold text-[#BCA480] uppercase tracking-[0.2em] font-['Lato']">
                Evidence-Based Design
              </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-['Playfair_Display'] text-[#1a1a1a] leading-[1.1]"
            >
              Not decoration. <br />
              <span className="italic text-[#5A6C57] font-serif">Designed to perform.</span>
            </motion.h2>
          </div>
        </div>

        {/* THE MASTER GRID */}
        <div className="border-t border-[#1a1a1a]"> 
          
          {/* ROW 1: The Pillars (Unchanged) */}
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1a1a1a]/10">
            {pillars.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (index * 0.1) }}
                className="group relative p-8 lg:p-12 transition-colors duration-500 hover:bg-[#F5F5F3]"
              >
                <div className="mb-8 overflow-hidden">
                  <span className="block text-6xl font-['Playfair_Display'] text-[#E5E5E5] group-hover:text-[#BCA480] transition-colors duration-500 transform group-hover:-translate-y-2">
                    {item.id}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-[#1a1a1a] mb-4 font-['Playfair_Display']">
                  {item.title}
                </h3>
                <p className="text-[#595959] leading-relaxed font-light font-['Lato'] text-lg">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* ROW 2: The Integrated Footer */}
          {/* Changed to Flexbox to remove grid constraints and dividers */}
          <div className="border-t border-[#1a1a1a]/10 px-8 lg:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            
            {/* The Unified Stats Group */}
            <div className="flex flex-col sm:flex-row gap-12 sm:gap-24">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <span className="block text-4xl font-['Playfair_Display'] text-[#1a1a1a]">40+ Years</span>
                <span className="text-xs font-bold uppercase tracking-widest text-[#BCA480] mt-1 block font-['Lato']">Experience</span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                <span className="block text-4xl font-['Playfair_Display'] text-[#1a1a1a]">2,600+</span>
                <span className="text-xs font-bold uppercase tracking-widest text-[#BCA480] mt-1 block font-['Lato']">Offices Delivered</span>
              </motion.div>
            </div>

            {/* The Refined CTA */}
            {/* Now a sleek text link that underlines on hover */}
            <motion.a 
              href="#specialities"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="group flex items-center gap-4 cursor-pointer"
            >
              <div className="text-right hidden sm:block">
                <span className="block text-xs font-bold uppercase tracking-widest text-[#1a1a1a]/60 group-hover:text-[#1a1a1a] transition-colors">
                  Next Step
                </span>
                <span className="block text-xl font-['Playfair_Display'] text-[#1a1a1a]">
                  Explore Specialities
                </span>
              </div>
              
              {/* Circular Button Interaction */}
              <div className="w-12 h-12 rounded-full border border-[#1a1a1a]/20 flex items-center justify-center group-hover:bg-[#1a1a1a] group-hover:border-[#1a1a1a] transition-all duration-300">
                <ArrowRight className="w-5 h-5 text-[#1a1a1a] group-hover:text-white transition-colors" />
              </div>
            </motion.a>

          </div>
        </div>

      </div>
    </section>
  );
}