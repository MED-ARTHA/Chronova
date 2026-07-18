import { useEffect, useState } from 'react'
import ChronovaMarketplace from '@/pages/ChronovaMarketplace'
import FavoritesPage from '@/pages/FavoritesPage'
import WatchCatalog from '@/pages/WatchCatalog'

function App() {
  const [path, setPath] = useState(window.location.hash)
  useEffect(() => {
    const syncPath = () => setPath(window.location.hash)
    window.addEventListener('hashchange', syncPath)
    return () => window.removeEventListener('hashchange', syncPath)
  }, [])

  if (path.startsWith('#/watches')) return <WatchCatalog />
  if (path.startsWith('#/favorites')) return <FavoritesPage />
  return <ChronovaMarketplace />
}

export default App
