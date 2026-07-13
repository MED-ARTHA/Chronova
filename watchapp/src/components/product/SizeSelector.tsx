import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import type { WatchSize } from '@/types'

interface SizeSelectorProps {
  sizes: WatchSize[]
  selected: string
  onSelect: (sizeId: string) => void
}

export function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-heading text-luxury-white text-sm font-semibold uppercase tracking-wider">
        Case Size
      </h3>
      <div className="grid grid-cols-3 gap-3">
        {sizes.map((size) => (
          <motion.button
            key={size.id}
            onClick={() => onSelect(size.id)}
            className={`relative p-4 rounded-lg border-2 transition-all ${
              selected === size.id
                ? 'border-luxury-gold bg-luxury-gold/5'
                : 'border-luxury-gold/20 hover:border-luxury-gold/50 bg-luxury-graphite/30'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Select ${size.diameter}mm case size`}
            aria-pressed={selected === size.id}
          >
            <div className="space-y-2">
              <p className="font-heading text-luxury-white font-bold text-lg">
                {size.diameter}mm
              </p>
              <p className="text-xs text-luxury-light-gray">
                {size.lug}mm Lug
              </p>
            </div>

            {selected === size.id && (
              <motion.div
                className="absolute inset-0 rounded-lg border-2 border-luxury-gold pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
            )}

            {selected === size.id && (
              <motion.div
                className="absolute top-2 right-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <Check className="w-5 h-5 text-luxury-gold" />
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
