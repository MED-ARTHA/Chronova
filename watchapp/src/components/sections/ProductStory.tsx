import { motion } from 'motion/react'

interface ProductStoryProps {
  story: string
  productName: string
}

export function ProductStory({ story, productName }: ProductStoryProps) {
  return (
    <motion.section
      className="py-20 px-6 md:px-0"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="max-w-3xl mx-auto">
        <motion.h2
          className="font-heading text-4xl md:text-5xl text-luxury-white mb-8 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          The Story of {productName}
        </motion.h2>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
        >
          {/* Decorative line */}
          <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-luxury-gold to-transparent" />

          <p className="text-luxury-light-gray text-lg leading-relaxed pl-6">
            {story}
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="mt-12 h-px bg-gradient-to-r from-luxury-gold via-luxury-gold/50 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        />
      </div>
    </motion.section>
  )
}
