import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import type { WatchSpecification } from '@/types'

interface SpecificationsProps {
  specifications: WatchSpecification
}

export function SpecificationsAccordion({
  specifications,
}: SpecificationsProps) {
  const [openIndex, setOpenIndex] = useState(0)

  const specs = [
    {
      title: 'Movement',
      items: {
        Type: specifications.movement,
        Caliber: specifications.caliber,
        Frequency: specifications.frequency,
        'Power Reserve': specifications.powerReserve,
      },
    },
    {
      title: 'Case & Dimensions',
      items: {
        'Case Material': specifications.caseMaterial,
        Diameter: specifications.caseDiameter,
        Thickness: specifications.caseThickness,
        'Lug Width': specifications.lugWidth,
      },
    },
    {
      title: 'Details',
      items: {
        Crystal: specifications.crystal,
        Dial: specifications.dial,
        'Water Resistance': specifications.waterResistance,
        Weight: specifications.weight,
      },
    },
    {
      title: 'Functions',
      items: {
        'Main Functions': specifications.functions.join(', '),
      },
    },
  ]

  return (
    <motion.section
      className="py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2 className="font-heading text-3xl text-luxury-white mb-8">
        Specifications
      </h2>

      <div className="space-y-3">
        {specs.map((spec, index) => (
          <motion.div
            key={spec.title}
            className="rounded-lg border border-luxury-gold/20 overflow-hidden"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              className="w-full px-6 py-4 bg-luxury-graphite/50 hover:bg-luxury-graphite/70 transition-colors flex items-center justify-between"
            >
              <span className="font-heading text-luxury-white font-semibold">
                {spec.title}
              </span>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-5 h-5 text-luxury-gold" />
              </motion.div>
            </button>

            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-luxury-gold/10"
                >
                  <div className="px-6 py-4 space-y-3 bg-luxury-black/30">
                    {Object.entries(spec.items).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex justify-between items-start gap-4"
                      >
                        <span className="text-luxury-light-gray text-sm">
                          {key}
                        </span>
                        <span className="text-luxury-gold font-semibold text-sm text-right">
                          {value}
                        </span>
                      </div>
                    ))}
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
