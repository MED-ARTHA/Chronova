import { motion } from 'motion/react'
import { Mail } from 'lucide-react'

export function NewsletterSection() {
  return (
    <motion.section
      className="py-16 px-6 md:px-0"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="max-w-2xl mx-auto bg-gradient-to-r from-luxury-graphite/50 to-luxury-graphite/30 border border-luxury-gold/20 rounded-xl p-12">
        <motion.h2
          className="font-heading text-3xl text-luxury-white mb-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Exclusive Collections
        </motion.h2>

        <p className="text-luxury-light-gray text-center mb-8">
          Subscribe to receive exclusive previews of new collections and early access to limited editions.
        </p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 bg-luxury-black/50 border border-luxury-gold/30 rounded-lg text-luxury-light-gray placeholder:text-luxury-light-gray/50 focus:outline-none focus:border-luxury-gold transition-colors"
          />
          <motion.button
            className="px-8 py-3 bg-luxury-gold text-luxury-black font-heading font-semibold rounded-lg hover:bg-luxury-gold/90 transition-colors flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail className="w-4 h-4" />
            <span>Subscribe</span>
          </motion.button>
        </motion.div>

        <p className="text-xs text-luxury-light-gray/70 text-center mt-4">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </motion.section>
  )
}
