import { motion } from 'motion/react'

interface ProductImageProps {
  image: string
  alt: string
  selectedColor?: string
}

export function ProductImage({ image, alt, selectedColor }: ProductImageProps) {
  return (
    <motion.div
      className="relative aspect-square w-full overflow-hidden rounded-2xl bg-luxury-charcoal/50 backdrop-blur-sm border border-luxury-gold/10"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-radial from-luxury-gold/20 to-transparent pointer-events-none"
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Floating animation container */}
      <motion.div
        className="relative w-full h-full flex items-center justify-center"
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img
          src={image}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Overlay shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-transparent pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.2, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Color indicator */}
      {selectedColor && (
        <motion.div
          className="absolute bottom-4 left-4 px-4 py-2 bg-luxury-black/80 backdrop-blur-sm rounded-full border border-luxury-gold/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-xs text-luxury-gold uppercase tracking-wider font-medium">
            {selectedColor}
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}
