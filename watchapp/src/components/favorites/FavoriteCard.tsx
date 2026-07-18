import { motion } from 'motion/react'
import { ArrowRight, Heart, ShoppingBag, Star, Trash2 } from 'lucide-react'
import { useState } from 'react'

export type FavoriteWatch = {
  id: number
  brand: string
  model: string
  category: string
  price: number
  oldPrice?: number
  rating: number
  reviews: number
  available: boolean
  description: string
  image: string
  tag: string
}

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export function FavoriteCard({ watch, onRemove, onAddToCart }: { watch: FavoriteWatch; onRemove: (id: number) => void; onAddToCart: (watch: FavoriteWatch) => void }) {
  const discount = watch.oldPrice ? Math.round((1 - watch.price / watch.oldPrice) * 100) : 0
  const fallback = 'https://images.unsplash.com/photo-1523170335684-f032aff67212?w=1000&auto=format&fit=crop&q=85'
  const [saved, setSaved] = useState(true)

  function handleToggleSave() {
    // animated toggle; if toggling off, remove after small delay so animation can run
    const next = !saved
    setSaved(next)
    if (!next) {
      setTimeout(() => onRemove(watch.id), 280)
    }
  }

  return <motion.article layout initial={{ opacity: 0, y: 22, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: .95, y: 12 }} whileHover={{ y: -9 }} transition={{ type: 'spring', stiffness: 250, damping: 22 }} className="group overflow-hidden rounded-[10px] border border-white/8 bg-[linear-gradient(145deg,rgba(20,22,26,.92),rgba(6,8,10,.98))] shadow-[0_18px_60px_rgba(3,3,3,.45)] transition hover:border-luxury-gold/40">
    <div className="relative aspect-[5/4] overflow-hidden bg-[#0b0c0e]"><img loading="lazy" src={watch.image} onError={(event) => { event.currentTarget.src = fallback }} alt={`${watch.brand} ${watch.model}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" /><div className="absolute left-4 top-4 flex gap-2"><span className="border border-white/12 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[.15em] text-white/85 backdrop-blur">{watch.tag}</span>{discount > 0 && <span className="bg-luxury-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-black">−{discount}%</span>}</div>
      <motion.button onClick={handleToggleSave} aria-pressed={!saved ? true : false} aria-label={`${saved ? 'Saved' : 'Unsaved'} ${watch.model}`} initial={false} animate={saved ? { scale: 1 } : { scale: 1.05 }} whileTap={{ scale: 0.9 }} className={`absolute right-4 top-4 flex items-center justify-center rounded-full p-2.5 ${saved ? 'bg-black/30 text-rose-400 border border-white/10' : 'bg-luxury-gold text-black shadow-[0_6px_20px_rgba(212,175,55,.18)]'}` }>
        <motion.span initial={{ rotate: 0 }} animate={saved ? { rotate: 0 } : { rotate: -6 }} transition={{ type: 'spring', stiffness: 400, damping: 18 }}>
          <Heart className={`h-4 w-4 ${saved ? 'fill-current' : 'fill-current'}`} />
        </motion.span>
      </motion.button>

      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[11px] text-white/70"><span className={`h-2 w-2 rounded-full ${watch.available ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-amber-400'}`} />{watch.available ? 'Available now' : 'Available on request'}</div></div>
    <div className="p-6"><div className="flex items-start justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[.18em] text-luxury-gold">{watch.brand}</p><h2 className="mt-2 font-heading text-[24px] leading-none text-white">{watch.model}</h2></div><div className="flex items-center gap-1 pt-1 text-xs text-luxury-gold"><Star className="h-3.5 w-3.5 fill-current" />{watch.rating}<span className="ml-1 text-white/35">({watch.reviews})</span></div></div><p className="mt-4 min-h-10 text-sm leading-6 text-white/55">{watch.description}</p><div className="mt-6 flex items-end justify-between border-t border-white/8 pt-4"><div><p className="text-[10px] uppercase tracking-[.16em] text-white/35">Private price</p><p className="mt-1 text-xl font-medium text-white">{money.format(watch.price)}</p>{watch.oldPrice && <p className="mt-0.5 text-sm text-white/35 line-through">{money.format(watch.oldPrice)}</p>}</div><p className="text-right text-[11px] leading-4 text-white/45">Financing from<br /><span className="text-white/75">{money.format(Math.round(watch.price / 24))}/mo</span></p></div><div className="mt-5 grid grid-cols-[1fr_auto] gap-3"><button className="group/button inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/12 text-[11px] uppercase tracking-[.14em] text-white/75 transition hover:border-luxury-gold hover:text-luxury-gold">View details <ArrowRight className="h-3.5 w-3.5 transition group-hover/button:translate-x-1" /></button><button onClick={() => onAddToCart(watch)} className="grid h-11 w-11 place-items-center rounded-full bg-luxury-gold text-black transition hover:shadow-[0_0_22px_rgba(212,175,55,.5)]" aria-label={`Add ${watch.model} to cart`}><ShoppingBag className="h-4 w-4" /></button></div><button onClick={() => onRemove(watch.id)} className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[.14em] text-white/35 transition hover:text-rose-300"><Trash2 className="h-3.5 w-3.5" />Remove favorite</button></div>
  </motion.article>
}
