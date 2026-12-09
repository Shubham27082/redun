import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Which is the best API manufacturing company in Peenya Industrial Area, Bangalore?",
      answer: "Redun Pharma LLP stands out as a trusted API manufacturing company, known for GMP-certified production, quality-driven processes, and a commitment to delivering high-purity APIs for pharmaceutical formulations."
    },
    {
      question: "Does Redun Pharma manufacture APIs in-house?",
      answer: "Yes, Redun Pharma manufactures APIs through a combination of in-house R&D capabilities and contract manufacturing partnerships at a GMP-certified facility in Peenya, Bangalore."
    },
    {
      question: "What types of APIs does Redun Pharma produce?",
      answer: "Redun Pharma specializes in cardiovascular and ophthalmic APIs. Currently available: Sacubitril Sodium, Sacubitril Valsartan Trisodium (cardiovascular/heart failure), and Nepafenac (ophthalmic/post-cataract surgery). Under development: Apixaban (anticoagulant), Brinzolamide (ophthalmic/glaucoma), and Aprepitant (antiemetic for chemotherapy-induced nausea)."
    },
    {
      question: "How does Redun Pharma ensure the quality of its APIs?",
      answer: "Redun Pharma follows stringent quality control protocols with batch-to-batch consistency testing, GMP-certified manufacturing processes, and comprehensive validation at every stage of production."
    },
    {
      question: "How can pharmaceutical companies partner with Redun Pharma?",
      answer: "Redun ensures transparent communication, competitive pricing, and on-time delivery for every partnership."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" ref={ref} className="section-padding bg-gradient-to-br from-white via-ivory to-blush/20">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-heading font-black text-burgundy mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
            Get answers to common questions about our API manufacturing services, quality standards, and partnership opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Side - Illustration */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="sticky top-24">
              {/* FAQ Illustration - Matching Original Design */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-rose/20 to-blush/30 rounded-3xl blur-3xl" />
                <div className="relative bg-gradient-to-br from-[#f8f4f4] via-[#faf8f8] to-[#f5f1f1] rounded-3xl p-16 backdrop-blur-sm border border-rose/20 shadow-strong overflow-hidden">
                  {/* Large FAQ Text - Matching Screenshot Style */}
                  <div className="text-center relative z-10">
                    <div className="text-[140px] leading-none font-black text-[#e8d5d8] mb-8 tracking-tight">FAQ</div>
                    <div className="w-20 h-1 bg-burgundy mx-auto mb-8" />
                    <h3 className="text-2xl font-bold text-burgundy mb-4">
                      Have Questions?
                    </h3>
                    <p className="text-charcoal/60 text-base leading-relaxed px-4">
                      We're here to help you understand our processes and capabilities.
                    </p>
                  </div>

                  {/* Subtle Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(166,25,37,0.15),transparent_50%)]" />
                    <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(118,26,43,0.15),transparent_50%)]" />
                  </div>
                </div>
              </div>

              {/* Contact CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="mt-8 bg-gradient-to-br from-primary to-burgundy rounded-2xl p-6 text-white shadow-strong"
              >
                <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
                <p className="text-white/90 mb-4 text-sm">
                  Our team is ready to assist you with any inquiries about our API manufacturing services.
                </p>
                <a
                  href="#contact"
                  className="inline-block bg-white text-primary font-semibold px-6 py-3 rounded-lg hover:bg-ivory transition-colors duration-300"
                >
                  Contact Us
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - FAQ Accordion */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.1 * index }}
                  className="bg-white rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden border border-rose/20"
                >
                  {/* Question Button */}
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-rose/5 transition-colors duration-300"
                  >
                    <div className="flex items-start space-x-4 flex-1">
                      {/* Icon */}
                      <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        openIndex === index 
                          ? 'bg-primary text-white' 
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {openIndex === index ? (
                          <Minus className="w-5 h-5" />
                        ) : (
                          <Plus className="w-5 h-5" />
                        )}
                      </div>

                      {/* Question */}
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        openIndex === index ? 'text-primary' : 'text-burgundy'
                      }`}>
                        {faq.question}
                      </h3>
                    </div>
                  </button>

                  {/* Answer */}
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pl-20">
                          <div className="border-l-2 border-primary/20 pl-6">
                            <p className="text-charcoal/80 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
