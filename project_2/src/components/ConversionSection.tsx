import { motion } from 'framer-motion';
import { ArrowRight, Phone, Ruler, CalendarClock, ArrowUpRight } from 'lucide-react';

export default function ConversionSection() {
  return (
    <section className="relative bg-[#1F241D] py-24 lg:py-32 overflow-hidden">
      
      {/* Architectural Grid Background - The "Blueprint" Feel */}
      <div className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: 'linear-gradient(#F9FAF8 1px, transparent 1px), linear-gradient(90deg, #F9FAF8 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} 
      />
      
      {/* Gradient Overlay for Depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1F241D] via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: The "Why" */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 bg-[#2A3125] border border-[#3A4035] px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-[#8CAB5F] animate-pulse" />
                <span className="text-xs font-bold text-[#F9FAF8] uppercase tracking-widest font-['Inter']">
                  Accepting New Projects: Q1 2025
                </span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-['Manrope'] tracking-tight leading-[1.1]">
                Stop Working <br />
                <span className="text-[#6B7366]">Against Your Space.</span>
              </h2>
              
              <p className="text-lg text-[#DADFD8] max-w-lg font-['Inter'] leading-relaxed opacity-90">
                A poorly designed office costs you money every single hour. 
                Let's sketch a layout that maximizes your clinical efficiency and patient flow.
              </p>
            </motion.div>

            {/* The "What You Get" List */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-4 pt-4"
            >
              <div className="flex items-center space-x-4 text-[#DADFD8]">
                <div className="w-10 h-10 rounded-full bg-[#2A3125] flex items-center justify-center border border-[#3A4035]">
                  <Ruler className="w-5 h-5 text-[#8CAB5F]" />
                </div>
                <span className="font-['Manrope'] font-medium">Complimentary Floor Plan Analysis</span>
              </div>
              <div className="flex items-center space-x-4 text-[#DADFD8]">
                <div className="w-10 h-10 rounded-full bg-[#2A3125] flex items-center justify-center border border-[#3A4035]">
                  <CalendarClock className="w-5 h-5 text-[#1E86B8]" />
                </div>
                <span className="font-['Manrope'] font-medium">Timeline & ROI Projections</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: The "Executive Action" Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* The Card */}
            <div className="bg-[#F9FAF8] rounded-2xl p-8 lg:p-10 shadow-2xl relative overflow-hidden">
              
              <div className="space-y-8 relative z-10">
                <div>
                  <h3 className="text-2xl font-bold text-[#1F241D] font-['Manrope'] mb-2">
                    Start Your Transformation
                  </h3>
                  <p className="text-[#6B7366] font-['Inter'] text-sm">
                    Direct access to our principal architects. No sales teams.
                  </p>
                </div>

                <div className="space-y-4">
                  <button className="w-full group relative px-8 py-4 bg-[#1F241D] text-white rounded-lg font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 font-['Manrope'] overflow-hidden">
                    <div className="absolute inset-0 bg-[#2A3125] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <div className="relative flex items-center justify-center gap-3">
                      <span>Schedule Feasibility Call</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </button>

                  <a 
                    href="tel:5551234567"
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-white border border-[#EEF2EC] text-[#1F241D] rounded-lg font-semibold text-base hover:bg-[#EEF2EC] hover:border-[#DADFD8] transition-all duration-300 font-['Manrope'] group"
                  >
                    <Phone className="w-4 h-4 text-[#8CAB5F] group-hover:scale-110 transition-transform" />
                    <span>(555) 123-4567</span>
                  </a>
                </div>

                <div className="pt-6 border-t border-[#EEF2EC] flex items-center justify-between text-xs text-[#6B7366] font-['Inter']">
                  <span>Response time: &lt; 24 Hours</span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8CAB5F]" />
                    Online Now
                  </span>
                </div>
              </div>
              
              {/* Decorative Corner Accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#EEF2EC] to-transparent rounded-bl-full -mr-16 -mt-16 opacity-50 pointer-events-none" />
            </div>

            {/* Behind Element for depth */}
            <div className="absolute top-4 -right-4 w-full h-full border border-[#3A4035] rounded-2xl -z-10 hidden lg:block" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}