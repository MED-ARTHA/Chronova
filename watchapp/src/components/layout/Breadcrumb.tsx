import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  href: string
  isActive?: boolean
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <motion.nav
      className="max-w-7xl mx-auto px-6 py-6 mt-20"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center gap-2 flex-wrap">
        {items.map((item, index) => (
          <motion.li
            key={index}
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <a
              href={item.href}
              className={`text-sm transition-colors ${
                item.isActive
                  ? 'text-luxury-gold font-medium'
                  : 'text-luxury-light-gray hover:text-luxury-gold'
              }`}
            >
              {item.label}
            </a>
            {index < items.length - 1 && (
              <ChevronRight className="w-4 h-4 text-luxury-gold/50" />
            )}
          </motion.li>
        ))}
      </ol>
    </motion.nav>
  )
}
