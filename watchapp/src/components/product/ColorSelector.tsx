import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import type { WatchColor } from '@/types'

interface ColorSelectorProps {
  colors: WatchColor[]
  selected: string
  onSelect: (colorId: string) => void
}

export function ColorSelector({ colors, selected, onSelect }: ColorSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-heading text-luxury-white text-sm font-semibold uppercase tracking-wider">
        Choose Color
      </h3>
      <div className="grid grid-cols-5 gap-3">
        {colors.map((color) => (
          <motion.button
            key={color.id}
            onClick={() => onSelect(color.id)}
            className="relative group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Select ${color.name} color`}
            aria-pressed={selected === color.id}
          >
            {/* Color swatch */}
            <motion.div
              className={`w-full aspect-square rounded-lg border-2 transition-all relative overflow-hidden ${
                selected === color.id
                  ? 'border-luxury-gold'
                  : 'border-luxury-gold/30 hover:border-luxury-gold/60'
              }`}
              animate={{
                boxShadow:
                  selected === color.id
                    ? `0 0 20px ${color.hex}80`
                    : 'none',
              }}
            >
              <div
                className="w-full h-full"
                style={{ backgroundColor: color.hex }}
              />

              {/* Check icon */}
              {selected === color.id && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center bg-black/20"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <Check className="w-5 h-5 text-luxury-gold" />
                </motion.div>
              )}
            </motion.div>

            {/* Label tooltip */}
            <motion.span
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-luxury-light-gray whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              {color.name}
            </motion.span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
