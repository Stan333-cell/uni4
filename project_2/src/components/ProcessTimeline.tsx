import { motion } from 'framer-motion';

const steps = [
  {
    id: '01',
    phase: 'Week 1-2',
    title: 'Feasibility',
    description: 'We evaluate potential spaces, zoning, and workflow to identify any risks and ensure your office will function efficiently before you commit.',
  },
  {
    id: '02',
    phase: 'Week 3-5',
    title: 'Schematic Design',
    description: 'Layouts are created around staff movement and patient flow, establishing a practical foundation for a smooth and efficient office.',
  },
  {
    id: '03',
    phase: 'Week 6-9',
    title: 'Development',
    description: 'We finalize materials, lighting, and finishes while producing detailed renderings so you can see your space before construction begins.',
  },
  {
    id: '04',
    phase: 'Week 10+',
    title: 'Construction',
    description: 'We act as your advocate on-site, coordinating contractors and ensuring every detail is executed according to plan.',
  },
];


export default function ProcessTimeline() {
  return (
    <section className="bg-[#FDFCFB] py-24 lg:py-40 relative border-t border-[#1a1a1a]/5">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        
        {/* Header - Left Aligned for speed */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1px] w-8 bg-[#BCA480]" />
              <span className="text-xs font-bold text-[#BCA480] uppercase tracking-[0.2em] font-['Lato']">
                Our Process
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-['Playfair_Display'] text-[#1a1a1a] leading-[1.1]">
              From concept to opening day, <br />
              <span className="italic text-[#5A6C57]">without surprises</span>
            </h2>
          </div>
          
          {/* Timeline Summary Badge */}
          <div className="hidden md:block">
            <div className="inline-flex items-center gap-3 px-5 py-3 bg-[#F4F2ED] border border-[#1a1a1a]/5 rounded-sm">
              <div className="w-2 h-2 rounded-full bg-[#5A6C57] animate-pulse" />
              <span className="text-xs font-bold text-[#1a1a1a] uppercase tracking-widest font-['Lato']">
                Avg. Project: 12-16 Weeks
              </span>
            </div>
          </div>
        </div>

        {/* THE STATIC TIMELINE STRIP */}
        <div className="relative">
          
          {/* The Connecting Line (Desktop Only) */}
          <div className="hidden lg:block absolute top-[24px] left-0 w-full h-[1px] bg-[#1a1a1a]/10" />

          <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative group"
              >
                {/* Mobile Vertical Line */}
                <div className="lg:hidden absolute top-0 left-[11px] h-full w-[1px] bg-[#1a1a1a]/10" />

                <div className="flex lg:block gap-6">
                  
                  {/* The Node */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-6 h-6 rounded-full bg-[#1a1a1a] border-4 border-[#FDFCFB] shadow-sm group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  {/* Content */}
                  <div className="pt-0 lg:pt-8 pb-8 lg:pb-0">
                    
                    {/* Duration Label */}
                    <div className="text-xs font-bold text-[#BCA480] uppercase tracking-widest mb-2 font-['Lato']">
                      {step.phase}
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-2xl font-['Playfair_Display'] text-[#1a1a1a] mb-3 group-hover:text-[#5A6C57] transition-colors">
                      {step.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-[#595959] font-['Lato'] text-sm leading-relaxed border-l-2 border-[#1a1a1a]/5 pl-4 lg:border-none lg:pl-0">
                      {step.description}
                    </p>

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}