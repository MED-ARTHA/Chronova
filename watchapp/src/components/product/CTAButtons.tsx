import { motion } from 'motion/react'
import { ShoppingBag, Heart, Share2, Copy } from 'lucide-react'

interface CTAButtonsProps {
  inStock: boolean
  onAddToCart: () => void
  onBuyNow: () => void
  onWishlist: () => void
  onShare: () => void
  onCompare: () => void
}

export function CTAButtons({
  inStock,
  onAddToCart,
  onBuyNow,
  onWishlist,
  onShare,
  onCompare,
}: CTAButtonsProps) {
  const primaryButtonClass =
    'w-full px-6 py-4 rounded-lg font-heading font-semibold text-luxury-black bg-luxury-gold hover:bg-luxury-gold/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all'

  const secondaryButtonClass =
    'flex-1 px-4 py-3 rounded-lg border border-luxury-gold/30 hover:border-luxury-gold/80 hover:bg-luxury-gold/5 transition-all'

  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Primary Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <motion.button
          onClick={onAddToCart}
          disabled={!inStock}
          className={primaryButtonClass}
          whileHover={{ scale: inStock ? 1.02 : 1 }}
          whileTap={{ scale: inStock ? 0.98 : 1 }}
          aria-label="Add to cart"
        >
          <div className="flex items-center justify-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Add to Cart
          </div>
        </motion.button>

        <motion.button
          onClick={onBuyNow}
          disabled={!inStock}
          className={`${primaryButtonClass} bg-luxury-rose-gold hover:bg-luxury-rose-gold/90`}
          whileHover={{ scale: inStock ? 1.02 : 1 }}
          whileTap={{ scale: inStock ? 0.98 : 1 }}
          aria-label="Buy now"
        >
          <span>Buy Now</span>
        </motion.button>
      </div>

      {/* Secondary Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <motion.button
          onClick={onWishlist}
          className={`${secondaryButtonClass} flex items-center justify-center gap-2 text-luxury-light-gray hover:text-luxury-gold`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Add to wishlist"
        >
          <Heart className="w-5 h-5" />
          <span className="hidden sm:inline text-sm">Wishlist</span>
        </motion.button>

        <motion.button
          onClick={onShare}
          className={`${secondaryButtonClass} flex items-center justify-center gap-2 text-luxury-light-gray hover:text-luxury-gold`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Share product"
        >
          <Share2 className="w-5 h-5" />
          <span className="hidden sm:inline text-sm">Share</span>
        </motion.button>

        <motion.button
          onClick={onCompare}
          className={`${secondaryButtonClass} flex items-center justify-center gap-2 text-luxury-light-gray hover:text-luxury-gold`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Compare product"
        >
          <Copy className="w-5 h-5" />
          <span className="hidden sm:inline text-sm">Compare</span>
        </motion.button>

        <motion.button
          className={`${secondaryButtonClass} flex items-center justify-center gap-2 text-luxury-light-gray hover:text-luxury-gold text-sm`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="More options"
        >
          <span>More</span>
        </motion.button>
      </div>

      {/* Info Text */}
      <motion.p
        className="text-xs text-luxury-light-gray text-center py-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Free international shipping • 5-year warranty • 30-day return policy
      </motion.p>
    </motion.div>
  )
}
