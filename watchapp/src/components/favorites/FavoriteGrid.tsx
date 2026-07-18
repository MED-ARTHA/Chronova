import { AnimatePresence, motion } from 'motion/react'
import { FavoriteCard, type FavoriteWatch } from './FavoriteCard'
export function FavoriteGrid({ watches, onRemove, onAddToCart }: { watches: FavoriteWatch[]; onRemove: (id: number) => void; onAddToCart: (watch: FavoriteWatch) => void }) { return <AnimatePresence mode="popLayout"><motion.div layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{watches.map((watch) => <FavoriteCard key={watch.id} watch={watch} onRemove={onRemove} onAddToCart={onAddToCart} />)}</motion.div></AnimatePresence> }
