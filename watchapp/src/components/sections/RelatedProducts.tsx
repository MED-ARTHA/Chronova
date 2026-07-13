import { motion } from 'motion/react'
import type { RelatedProduct } from '@/types'

interface RelatedProductsProps {
  products: RelatedProduct[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <motion.section
      className="py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2 className="font-heading text-3xl text-luxury-white mb-12">
        Explore More
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            className="group cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
          >
            <div className="rounded-lg overflow-hidden bg-luxury-graphite/50 border border-luxury-gold/20 mb-4">
              <motion.img
                src={product.image}
                alt={product.name}
                className="w-full aspect-square object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <p className="text-xs text-luxury-gold uppercase tracking-wider mb-2">
              {product.collection}
            </p>

            <h3 className="font-heading text-luxury-white font-semibold mb-2 group-hover:text-luxury-gold transition-colors">
              {product.name}
            </h3>

            <div className="flex items-center justify-between">
              <span className="text-luxury-gold font-bold">
                ${product.price.toLocaleString()}
              </span>
              <div className="flex items-center gap-1 text-xs">
                <span className="text-luxury-gold">★</span>
                <span className="text-luxury-light-gray">{product.rating}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
