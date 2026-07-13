import { motion } from 'motion/react'
import type { TimelineEvent } from '@/types'

interface TimelineProps {
  events: TimelineEvent[]
}

export function ProductTimeline({ events }: TimelineProps) {
  return (
    <motion.section
      className="py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <h2 className="font-heading text-3xl text-luxury-white mb-12 text-center">
        Heritage & Craftsmanship
      </h2>

      <div className="relative max-w-4xl mx-auto">
        {/* Timeline line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-luxury-gold via-luxury-gold/50 to-transparent" />

        <div className="space-y-12">
          {events.map((event, index) => (
            <motion.div
              key={event.year}
              className={`relative flex gap-6 md:gap-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {/* Timeline dot */}
              <motion.div
                className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-luxury-gold border-4 border-luxury-black mt-8"
                whileInView={{ scale: [1, 1.2, 1] }}
                viewport={{ once: true }}
              />

              {/* Content */}
              <div className="flex-1 md:w-1/2 md:px-8">
                <div className="p-6 rounded-lg bg-luxury-graphite/50 border border-luxury-gold/20">
                  <div className="text-2xl mb-3">{event.icon}</div>
                  <p className="text-luxury-gold text-sm font-bold mb-2">
                    {event.year}
                  </p>
                  <h3 className="font-heading text-luxury-white font-semibold mb-3">
                    {event.title}
                  </h3>
                  <p className="text-luxury-light-gray text-sm leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
