import { useEffect, useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { FavoriteHeader } from '@/components/favorites/FavoriteHeader'
import { FavoriteSearch } from '@/components/favorites/FavoriteSearch'
import { FavoriteFilters } from '@/components/favorites/FavoriteFilters'
import { FavoriteGrid } from '@/components/favorites/FavoriteGrid'
import { FavoriteEmptyState } from '@/components/favorites/FavoriteEmptyState'
import { FavoriteSkeleton } from '@/components/favorites/FavoriteSkeleton'
import { FavoriteStats } from '@/components/favorites/FavoriteStats'
import type { FavoriteWatch } from '@/components/favorites/FavoriteCard'
import { luxuryWatch, relatedProducts } from '@/data/mockData'

function mapToFavorite(w: any, idx: number): FavoriteWatch {
  return {
    id: idx + 1,
    brand: w.collection || w.collection || 'Chronova',
    model: w.name || w.title || `Model ${idx + 1}`,
    category: w.collection || 'Luxury',
    price: w.price || w.basePrice || 12900,
    oldPrice: w.price ? Math.round(w.price * 1.18) : w.basePrice ? Math.round(w.basePrice * 1.12) : undefined,
    rating: w.rating || 4.7,
    reviews: w.reviewCount || 42,
    available: w.inStock ?? true,
    description: w.description ? (w.description as string).slice(0, 140) : 'A handcrafted timepiece engineered for lasting performance.',
    image: (w.images && w.images[0]) || w.image || 'https://images.unsplash.com/photo-1523170335684-f032aff67212?w=1200&h=1200&fit=crop',
    tag: w.isNew ? 'New' : (w.isBestseller ? 'Bestseller' : 'Limited')
  }
}

export default function FavoritesPage() {
  const [watches, setWatches] = useState<FavoriteWatch[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [sort, setSort] = useState('Newest')

  useEffect(() => {
    setLoading(true)
    setError(null)
    const t = setTimeout(() => {
      try {
        const seeds = [luxuryWatch, ...relatedProducts]
        const favs = seeds.map(mapToFavorite)
        setWatches(favs)
        setLoading(false)
      } catch (e) {
        setError('Failed to load favorites')
        setLoading(false)
      }
    }, 650)
    return () => clearTimeout(t)
  }, [])

  const filtered = useMemo(() => {
    let list = watches
    if (activeFilter && activeFilter !== 'All') {
      // naive filter by category/tag
      list = list.filter((w) => w.category?.toLowerCase().includes(activeFilter.toLowerCase()) || w.tag?.toLowerCase().includes(activeFilter.toLowerCase()) || w.model.toLowerCase().includes(activeFilter.toLowerCase()))
    }
    if (query) {
      const q = query.toLowerCase()
      list = list.filter((w) => `${w.brand} ${w.model}`.toLowerCase().includes(q) || w.description.toLowerCase().includes(q))
    }
    if (sort === 'Price ↑') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'Price ↓') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'Rating') list = [...list].sort((a, b) => b.rating - a.rating)
    if (sort === 'Newest') list = [...list].sort((a, b) => b.id - a.id)
    return list
  }, [watches, query, activeFilter, sort])

  function handleRemove(id: number) {
    setWatches((s) => s.filter((w) => w.id !== id))
  }

  function handleAddToCart(watch: FavoriteWatch) {
    // optimistic micro-interaction - in a real app wire to cart
    console.log('Add to cart', watch)
  }

  function handleClear() {
    setWatches([])
  }

  if (error) return <div className="p-8"> <p className="text-rose-300">{error}</p> <button onClick={() => window.location.reload()} className="mt-4 inline-block bg-luxury-gold px-4 py-2 text-black">Retry</button></div>

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-luxury-background text-white">
      <FavoriteHeader count={watches.length} onClear={handleClear} />
      <section className="mx-auto max-w-[1440px] px-6 pb-16 pt-8 sm:px-8 lg:px-12">
        <div className="sticky top-24 z-20 -mx-6 mb-6 flex flex-col gap-4 bg-transparent px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:-mx-12 lg:px-12">
          <div className="flex w-full max-w-3xl items-center gap-4"><FavoriteSearch value={query} onChange={setQuery} />
            <div className="ml-2 hidden items-center gap-3 sm:flex">
              <label className="sr-only">Sort</label>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-12 rounded-full border border-white/8 bg-white/[.02] px-4 text-sm text-white/80">
                <option>Newest</option>
                <option>Price ↑</option>
                <option>Price ↓</option>
                <option>Rating</option>
              </select>
            </div>
          </div>
          <div className="mt-3 flex w-full items-center gap-3 sm:mt-0 sm:w-auto">
            <FavoriteFilters active={activeFilter} onChange={setActiveFilter} />
          </div>
        </div>

        <FavoriteStats count={watches.length} />

        <div className="mt-8">
          {loading ? (
            <FavoriteSkeleton />
          ) : filtered.length === 0 ? (
            <FavoriteEmptyState onExplore={() => (window.location.hash = '#/watches')} />
          ) : (
            <FavoriteGrid watches={filtered} onRemove={handleRemove} onAddToCart={handleAddToCart} />
          )}
        </div>
      </section>
    </motion.main>
  )
}
