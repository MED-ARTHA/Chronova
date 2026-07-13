import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ProductGalleryProps {
  images: string[]
  onImageChange?: (index: number) => void
}

export function ProductGallery({ images, onImageChange }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const handleSelect = (index: number) => {
    setSelectedIndex(index)
    onImageChange?.(index)
  }

  const handlePrevious = () => {
    const newIndex = selectedIndex === 0 ? images.length - 1 : selectedIndex - 1
    handleSelect(newIndex)
  }

  const handleNext = () => {
    const newIndex = selectedIndex === images.length - 1 ? 0 : selectedIndex + 1
    handleSelect(newIndex)
  }

  return (
    <div className="w-full space-y-4">
      {/* Main Image */}
      <motion.div
        className="relative aspect-square overflow-hidden rounded-lg bg-luxury-charcoal/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={selectedIndex}
            src={images[selectedIndex]}
            alt={`Product view ${selectedIndex + 1}`}
            className="w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>

        {/* Navigation Buttons */}
        <motion.button
          onClick={handlePrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-luxury-black/50 backdrop-blur-sm border border-luxury-gold/20 hover:bg-luxury-black/80 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Previous image"
        >
          <ChevronLeft className="w-5 h-5 text-luxury-gold" />
        </motion.button>

        <motion.button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-luxury-black/50 backdrop-blur-sm border border-luxury-gold/20 hover:bg-luxury-black/80 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Next image"
        >
          <ChevronRight className="w-5 h-5 text-luxury-gold" />
        </motion.button>

        {/* Image Counter */}
        <motion.div
          className="absolute bottom-4 right-4 px-3 py-1 bg-luxury-black/70 backdrop-blur-sm rounded-full text-xs text-luxury-gold border border-luxury-gold/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {selectedIndex + 1} / {images.length}
        </motion.div>
      </motion.div>

      {/* Thumbnail Gallery */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {images.map((image, index) => (
          <motion.button
            key={index}
            onClick={() => handleSelect(index)}
            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
              selectedIndex === index
                ? 'border-luxury-gold'
                : 'border-luxury-gold/20 hover:border-luxury-gold/50'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`View image ${index + 1}`}
            aria-current={selectedIndex === index}
          >
            <img
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </motion.button>
        ))}
      </div>
    </div>
  )
}
