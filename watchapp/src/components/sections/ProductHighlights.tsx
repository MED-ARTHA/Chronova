import { motion } from 'motion/react'

interface HighlightsProps {
  highlights: string[]
}

export function ProductHighlights({ highlights }: HighlightsProps) {
  const icons: { [key: string]: string } = {
    'Swiss Made': '🇨🇭',
    'Automatic Movement': '⚙️',
    '100m Water Resistant': '💧',
    'Sapphire Crystal': '💎',
    '5 Years Warranty': '🛡️',
    'Co-Axial Escapement': '⏱️',
    'Chronometer Certified': '✓',
    'Shock Resistant': '⚡',
  }

  return (
    <motion.section
      className="py-16 border-y border-luxury-gold/10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2 className="font-heading text-3xl text-luxury-white mb-12 text-center">
        Premium Highlights
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {highlights.map((highlight, index) => (
          <motion.div
            key={highlight}
            className="p-6 rounded-lg bg-luxury-graphite/50 border border-luxury-gold/20 hover:border-luxury-gold/50 transition-colors text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, borderColor: 'rgba(212, 175, 55, 1)' }}
          >
            <div className="text-3xl mb-3">{icons[highlight] || '✨'}</div>
            <p className="text-sm text-luxury-light-gray font-semibold">
              {highlight}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
