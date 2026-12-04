import { lazy, Suspense, useState } from 'react'
import Inbox from './Inbox'
const Analytics = lazy(() => import('./Analytics')) // recharts only loads when the tab opens
export default function App() {
  const [tab, setTab] = useState<'inbox' | 'analytics'>('inbox')
  return (
    <main>
      <h1>Mail</h1>
      <nav><button onClick={() => setTab('inbox')}>Inbox</button> <button onClick={() => setTab('analytics')}>Analytics</button></nav>
      {tab === 'inbox' ? <Inbox /> : <Suspense fallback={<p>Loading…</p>}><Analytics /></Suspense>}
    </main>
  )
}
