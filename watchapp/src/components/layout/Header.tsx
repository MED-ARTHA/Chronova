import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, ShoppingBag, Heart, Search, UserRound } from 'lucide-react'
import { cn } from '@/lib/utils'
import fullLogo from '@/assets/brand/chronova-full.svg'
import iconLogo from '@/assets/brand/chronova-icon.svg'

const navItems = [
  { label: 'Watches', href: '#/watches' },
  { label: 'Collections', href: '#collections' },
  { label: 'The Journal', href: '#journal' },
  { label: 'Our Maison', href: '#maison' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 32)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-all duration-500',
        isScrolled ? 'border-white/10 bg-[#08090b]/85 shadow-2xl backdrop-blur-xl' : 'border-transparent bg-transparent',
      )}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" className="group flex items-center" aria-label="Chronova home">
          <img src={fullLogo} alt="Chronova" className="hidden h-9 w-auto transition-transform duration-500 group-hover:scale-[1.03] sm:block" />
          <img src={iconLogo} alt="" className="h-10 w-10 transition-transform duration-500 group-hover:rotate-6 sm:hidden" />
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/65 transition-colors hover:text-luxury-gold">
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <button className="hidden rounded-full p-2.5 text-white/70 transition hover:bg-white/10 hover:text-white sm:block" aria-label="Search"><Search className="h-[18px] w-[18px]" /></button>
          <button className="hidden rounded-full p-2.5 text-white/70 transition hover:bg-white/10 hover:text-white md:block" aria-label="Account"><UserRound className="h-[18px] w-[18px]" /></button>
          <a href="#/favorites" className="hidden rounded-full p-2.5 text-white/70 transition hover:bg-white/10 hover:text-white sm:block" aria-label="Wishlist">
            <Heart className="h-[18px] w-[18px]" />
          </a>
          <button className="relative rounded-full p-2.5 text-white/80 transition hover:bg-white/10 hover:text-white" aria-label="Shopping bag">
            <ShoppingBag className="h-[18px] w-[18px]" />
            <span className="absolute right-1 top-1 grid h-3.5 w-3.5 place-items-center rounded-full bg-luxury-gold text-[8px] font-bold text-black">1</span>
          </button>
          <button onClick={() => setIsOpen((open) => !open)} className="ml-1 rounded-full p-2.5 text-white lg:hidden" aria-label="Toggle navigation">
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-white/10 bg-[#0a0b0d] lg:hidden">
            <div className="space-y-1 px-6 py-5">
              {navItems.map((item) => <a onClick={() => setIsOpen(false)} key={item.label} href={item.href} className="block rounded-xl px-4 py-3 text-xs uppercase tracking-[0.18em] text-white/75 hover:bg-white/5 hover:text-luxury-gold">{item.label}</a>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
