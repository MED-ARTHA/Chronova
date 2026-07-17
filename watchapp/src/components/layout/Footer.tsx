import { ArrowUpRight, CircleUserRound, Mail, MapPin } from 'lucide-react'
import fullLogo from '@/assets/brand/chronova-full.svg'

const columns = [
  { title: 'Discover', links: ['New arrivals', 'Collections', 'Pre-owned selection', 'Gift cards'] },
  { title: 'Client care', links: ['Concierge', 'Delivery & returns', 'Care & service', 'Authentication'] },
  { title: 'The Maison', links: ['Our story', 'Journal', 'Private appointments', 'Contact'] },
]

export function Footer() {
  return (
    <footer id="maison" className="border-t border-white/10 bg-[#08090b]">
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <a href="#top" aria-label="Chronova home"><img src={fullLogo} alt="Chronova" className="h-10 w-auto" /></a>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/50">A considered destination for exceptional timepieces, selected for their design, provenance, and enduring value.</p>
            <a href="mailto:concierge@chronova.com" className="mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-luxury-gold hover:text-white">Speak with a concierge <ArrowUpRight className="h-4 w-4" /></a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => <div key={column.title}><p className="mb-5 text-[11px] uppercase tracking-[0.18em] text-white/45">{column.title}</p><ul className="space-y-3">{column.links.map((link) => <li key={link}><a href="#" className="text-sm text-white/75 transition hover:text-luxury-gold">{link}</a></li>)}</ul></div>)}
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Chronova. All rights reserved.</p>
          <div className="flex items-center gap-4"><span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-luxury-gold" /> Geneva · Paris · New York</span><a href="#" aria-label="Social"><CircleUserRound className="h-4 w-4 hover:text-white" /></a><a href="#" aria-label="Community"><CircleUserRound className="h-4 w-4 hover:text-white" /></a><a href="mailto:concierge@chronova.com" aria-label="Email"><Mail className="h-4 w-4 hover:text-white" /></a></div>
        </div>
      </div>
    </footer>
  )
}
