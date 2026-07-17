import { useEffect, useState } from 'react'
import ChronovaMarketplace from '@/pages/ChronovaMarketplace'
import WatchCatalog from '@/pages/WatchCatalog'

function App() {
  const [path, setPath] = useState(window.location.hash)
  useEffect(() => {
    const syncPath = () => setPath(window.location.hash)
    window.addEventListener('hashchange', syncPath)
    return () => window.removeEventListener('hashchange', syncPath)
  }, [])
  return path.startsWith('#/watches') ? <WatchCatalog /> : <ChronovaMarketplace />
}

export default App
