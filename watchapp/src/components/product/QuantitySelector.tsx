import { motion } from 'motion/react'
import { Plus, Minus } from 'lucide-react'

interface QuantitySelectorProps {
  value: number
  min?: number
  max?: number
  onChange: (quantity: number) => void
}

export function QuantitySelector({
  value,
  min = 1,
  max = 10,
  onChange,
}: QuantitySelectorProps) {
  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1)
    }
  }

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1)
    }
  }

  return (
    <div className="space-y-2">
      <label className="font-heading text-luxury-white text-sm font-semibold uppercase tracking-wider block">
        Quantity
      </label>
      <div className="flex items-center gap-3 w-fit">
        <motion.button
          onClick={handleDecrement}
          disabled={value <= min}
          className="p-2 rounded-lg bg-luxury-graphite/50 border border-luxury-gold/20 hover:border-luxury-gold/50 hover:bg-luxury-gold/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Decrease quantity"
        >
          <Minus className="w-5 h-5 text-luxury-light-gray" />
        </motion.button>

        <motion.div
          className="w-16 py-2 rounded-lg bg-luxury-graphite/50 border border-luxury-gold/20 flex items-center justify-center"
          key={value}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <span className="font-heading text-luxury-white font-bold text-lg">
            {value}
          </span>
        </motion.div>

        <motion.button
          onClick={handleIncrement}
          disabled={value >= max}
          className="p-2 rounded-lg bg-luxury-graphite/50 border border-luxury-gold/20 hover:border-luxury-gold/50 hover:bg-luxury-gold/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Increase quantity"
        >
          <Plus className="w-5 h-5 text-luxury-light-gray" />
        </motion.button>
      </div>
    </div>
  )
}
