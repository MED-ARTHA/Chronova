import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Menu, X, ShoppingBag, Heart, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Collections', href: '#' },
    { label: 'About', href: '#' },
    { label: 'Craftsmanship', href: '#' },
    { label: 'Contact', href: '#' },
  ]

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-luxury-black/80 backdrop-blur-luxury border-b border-luxury-gold/10'
          : 'bg-transparent'
      )}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 lg:py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-to-br from-luxury-gold to-luxury-rose-gold rounded-lg flex items-center justify-center">
                <span className="text-luxury-black font-bold text-lg">⌚</span>
              </div>
              <span className="font-heading text-luxury-white text-xl hidden sm:inline">
                Chronova
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="text-luxury-light-gray hover:text-luxury-gold transition-colors text-sm uppercase tracking-wider"
                whileHover={{ scale: 1.1 }}
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4 md:gap-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg hover:bg-luxury-graphite/50 transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-luxury-light-gray" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg hover:bg-luxury-graphite/50 transition-colors hidden sm:block"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 text-luxury-light-gray" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg hover:bg-luxury-graphite/50 transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingBag className="w-5 h-5 text-luxury-light-gray" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-luxury-gold text-luxury-black text-xs rounded-full flex items-center justify-center font-bold">
                1
              </span>
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-luxury-graphite/50 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-5 h-5 text-luxury-light-gray" />
              ) : (
                <Menu className="w-5 h-5 text-luxury-light-gray" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isOpen ? 1 : 0,
            height: isOpen ? 'auto' : 0,
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="pt-4 pb-2 border-t border-luxury-gold/10 flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-luxury-light-gray hover:text-luxury-gold transition-colors text-sm uppercase tracking-wider"
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      </nav>
    </motion.header>
  )
}
