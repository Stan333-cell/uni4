import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

 const faqs = [
  {
    question: 'Do you handle permits and local building codes?',
    answer: 'Yes. We manage zoning, permits, inspections, and all code requirements. Our experience with city planning ensures your office gets approved smoothly and avoids costly surprises.',
  },
  {
    question: 'How long does a typical build-out take?',
    answer: 'Timelines vary depending on the scope. Small updates can be completed in weeks, while a full office build may take several months. We guide you through each phase so there are no unexpected delays.',
  },
  {
    question: 'Do you work nationwide?',
    answer: 'Yes. We’ve designed dental offices across the country, from major cities to smaller towns, providing the same level of guidance and expertise for every client.',
  },
  {
    question: 'What is the typical investment range?',
    answer: 'Costs depend on office size, specialty, and finishes. During the feasibility phase, we provide a clear breakdown so you can make informed decisions and avoid budget surprises.',
  },
  {
    question: 'Can you work with my contractor?',
    answer: 'Absolutely. We coordinate closely with your contractor and equipment vendors, making sure your design is executed accurately and efficiently while you stay in control.',
  },
  {
    question: 'Will I see the design before construction begins?',
    answer: 'Yes. We provide detailed plans and renderings so you can visualize your space, confirm workflow, and ensure every detail meets your expectations before construction starts.',
  },
];


  return (
    // BG: White (#FDFCFB) - The Palate Cleanser
    <section className="bg-[#FDFCFB] py-24 lg:py-40 relative">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* LEFT COLUMN: Sticky Header */}
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <div className="flex items-center gap-3 mb-4">
                {/* DECOR: Gold Line */}
                <span className="h-[1px] w-8 bg-[#BCA480]" />
                <span className="text-xs font-bold text-[#BCA480] uppercase tracking-[0.2em] font-['Lato']">
                  FAQ
                </span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-['Playfair_Display'] text-[#1a1a1a] mb-6 leading-[1.1]">
                Clarifying <br /> the complex.
              </h2>
              <p className="text-[#595959] font-['Lato'] leading-relaxed mb-8 text-lg">
                We believe transparency is the foundation of a successful build.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: The List */}
          <div className="lg:col-span-8">
            <div className="border-t border-[#1a1a1a]/10">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-[#1a1a1a]/10">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full py-8 flex items-start justify-between text-left group transition-all duration-300 hover:pl-4"
                  >
                    {/* INTERACTION: Hover turns text Green (#8CAB5F) */}
                    <span className={`text-xl lg:text-2xl font-['Playfair_Display'] pr-8 transition-colors duration-300 ${
                      openIndex === index ? 'text-[#1a1a1a]' : 'text-[#1a1a1a]/60 group-hover:text-[#8CAB5F]'
                    }`}>
                      {faq.question}
                    </span>
                    
                    {/* DECOR: Icon stays Gold (#BCA480) */}
                    <span className="flex-shrink-0 pt-1 text-[#BCA480]">
                      {openIndex === index ? <Minus className="w-6 h-6" strokeWidth={1} /> : <Plus className="w-6 h-6" strokeWidth={1} />}
                    </span>
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pr-8">
                          {/* STRUCTURE: Gold Border Line on the left */}
                          <p className="text-lg text-[#595959] leading-relaxed font-['Lato'] pl-6 border-l-2 border-[#BCA480] ml-1">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}