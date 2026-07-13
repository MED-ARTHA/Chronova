import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus, X } from 'lucide-react'
import type { FAQ } from '@/types'

interface FAQProps {
  faqs: FAQ[]
}

export function FAQSection({ faqs }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <motion.section
      className="py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2 className="font-heading text-3xl text-luxury-white mb-12">
        Frequently Asked Questions
      </h2>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <motion.div
            key={faq.id}
            className="rounded-lg border border-luxury-gold/20 overflow-hidden"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            viewport={{ once: true }}
          >
            <button
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              className="w-full px-6 py-4 bg-luxury-graphite/50 hover:bg-luxury-graphite/70 transition-colors flex items-center justify-between"
            >
              <span className="font-heading text-luxury-white font-semibold text-left">
                {faq.question}
              </span>
              <motion.div animate={{ rotate: openId === faq.id ? 45 : 0 }}>
                {openId === faq.id ? (
                  <X className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                )}
              </motion.div>
            </button>

            <AnimatePresence>
              {openId === faq.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-luxury-gold/10"
                >
                  <div className="px-6 py-4 bg-luxury-black/30">
                    <p className="text-luxury-light-gray leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
