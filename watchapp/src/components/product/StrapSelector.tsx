import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import type { WatchStrap } from '@/types'

interface StrapSelectorProps {
  straps: WatchStrap[]
  selected: string
  onSelect: (strapId: string) => void
}

export function StrapSelector({ straps, selected, onSelect }: StrapSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-heading text-luxury-white text-sm font-semibold uppercase tracking-wider">
        Select Strap
      </h3>
      <div className="space-y-2">
        {straps.map((strap) => (
          <motion.button
            key={strap.id}
            onClick={() => onSelect(strap.id)}
            className={`w-full p-4 rounded-lg border-2 transition-all text-left group ${
              selected === strap.id
                ? 'border-luxury-gold bg-luxury-gold/5'
                : 'border-luxury-gold/20 hover:border-luxury-gold/50 bg-luxury-graphite/30'
            }`}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            aria-label={`Select ${strap.name}`}
            aria-pressed={selected === strap.id}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-luxury-gold/20">
                    <img
                      src={strap.image}
                      alt={strap.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-heading text-luxury-white font-semibold">
                      {strap.name}
                    </p>
                    <p className="text-xs text-luxury-light-gray">
                      {strap.material}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-luxury-gold font-semibold">
                  {strap.price > 0 ? `+$${strap.price.toLocaleString()}` : 'Included'}
                </span>
                {selected === strap.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <Check className="w-5 h-5 text-luxury-gold" />
                  </motion.div>
                )}
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
