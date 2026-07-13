import { motion } from 'motion/react'
import { Star } from 'lucide-react'
import type { Review } from '@/types'

interface ReviewsProps {
  reviews: Review[]
}

export function CustomerReviews({ reviews }: ReviewsProps) {
  return (
    <motion.section
      className="py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2 className="font-heading text-3xl text-luxury-white mb-12">
        Customer Reviews
      </h2>

      <div className="space-y-4">
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            className="p-6 rounded-lg bg-luxury-graphite/50 border border-luxury-gold/20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-heading text-luxury-white font-semibold">
                  {review.author}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < review.rating
                            ? 'fill-luxury-gold text-luxury-gold'
                            : 'text-luxury-gold/30'
                        }`}
                      />
                    ))}
                  </div>
                  {review.verified && (
                    <span className="text-xs text-luxury-gold px-2 py-0.5 bg-luxury-gold/10 rounded">
                      Verified
                    </span>
                  )}
                </div>
              </div>
              <span className="text-xs text-luxury-light-gray">
                {new Date(review.date).toLocaleDateString()}
              </span>
            </div>

            <p className="font-heading text-luxury-gold font-semibold mb-2">
              {review.title}
            </p>
            <p className="text-luxury-light-gray text-sm leading-relaxed mb-3">
              {review.content}
            </p>

            <button className="text-xs text-luxury-gold hover:text-luxury-rose-gold transition-colors">
              Helpful ({review.helpful})
            </button>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
