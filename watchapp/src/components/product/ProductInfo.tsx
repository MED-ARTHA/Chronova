import { motion } from 'motion/react'
import { Star, Award, Shield, Zap } from 'lucide-react'
import type { WatchProduct } from '@/types'

interface ProductInfoProps {
  product: WatchProduct
  selectedStrapPrice: number
}

export function ProductInfo({ product, selectedStrapPrice }: ProductInfoProps) {
  const totalPrice = product.basePrice + selectedStrapPrice

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {/* Header */}
      <div className="space-y-2">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-luxury-gold text-xs uppercase tracking-widest font-semibold">
            {product.collection}
          </span>
          {product.isNew && (
            <span className="px-2 py-1 bg-luxury-gold/20 border border-luxury-gold/50 rounded text-luxury-gold text-xs uppercase tracking-widest font-semibold">
              New
            </span>
          )}
          {product.isBestseller && (
            <span className="px-2 py-1 bg-luxury-rose-gold/20 border border-luxury-rose-gold/50 rounded text-luxury-rose-gold text-xs uppercase tracking-widest font-semibold">
              Bestseller
            </span>
          )}
        </motion.div>

        <h1 className="font-heading text-4xl md:text-5xl text-luxury-white leading-tight">
          {product.name}
        </h1>

        <p className="text-luxury-light-gray text-sm">
          Reference: <span className="text-luxury-gold font-semibold">{product.referenceNumber}</span>
        </p>
      </div>

      {/* Rating */}
      <motion.div
        className="flex items-center gap-3 pt-2 border-t border-luxury-gold/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating)
                  ? 'fill-luxury-gold text-luxury-gold'
                  : 'text-luxury-gold/30'
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-luxury-light-gray">
          {product.rating} ({product.reviewCount} reviews)
        </span>
      </motion.div>

      {/* Description */}
      <p className="text-luxury-light-gray leading-relaxed text-base">
        {product.description}
      </p>

      {/* Key Features */}
      <motion.div
        className="grid grid-cols-2 gap-3 py-4 border-t border-b border-luxury-gold/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-1" />
          <div>
            <p className="text-xs text-luxury-light-gray uppercase tracking-wider">
              Power Reserve
            </p>
            <p className="font-heading text-luxury-white font-semibold">
              {product.specifications.powerReserve}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-1" />
          <div>
            <p className="text-xs text-luxury-light-gray uppercase tracking-wider">
              Water Resistant
            </p>
            <p className="font-heading text-luxury-white font-semibold">
              {product.specifications.waterResistance}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Award className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-1" />
          <div>
            <p className="text-xs text-luxury-light-gray uppercase tracking-wider">
              Case Material
            </p>
            <p className="font-heading text-luxury-white font-semibold">
              {product.specifications.caseMaterial}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-luxury-gold flex-shrink-0 mt-1" />
          <div>
            <p className="text-xs text-luxury-light-gray uppercase tracking-wider">
              Movement
            </p>
            <p className="font-heading text-luxury-white font-semibold">
              {product.specifications.movement}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Availability */}
      <motion.div
        className="flex items-center gap-2 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div
          className={`w-3 h-3 rounded-full ${
            product.inStock ? 'bg-green-500' : 'bg-red-500'
          }`}
        />
        <span className={product.inStock ? 'text-luxury-light-gray' : 'text-red-400'}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </span>
      </motion.div>

      {/* Price */}
      <motion.div
        className="space-y-2 py-4 border-t border-luxury-gold/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-xs text-luxury-light-gray uppercase tracking-wider font-semibold">
          Starting Price
        </p>
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-3xl text-luxury-white font-bold">
            ${totalPrice.toLocaleString()}
          </span>
          {selectedStrapPrice > 0 && (
            <span className="text-luxury-light-gray text-sm">
              (includes +${selectedStrapPrice.toLocaleString()} strap)
            </span>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
