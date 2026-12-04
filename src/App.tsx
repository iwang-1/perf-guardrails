import { useState } from 'react'
import Analytics from './Analytics'
import Inbox from './Inbox'
export default function App() {
  const [tab, setTab] = useState<'inbox' | 'analytics'>('inbox')
  return (
    <main>
      <h1>Mail</h1>
      <nav><button onClick={() => setTab('inbox')}>Inbox</button> <button onClick={() => setTab('analytics')}>Analytics</button></nav>
      {tab === 'inbox' ? <Inbox /> : <Analytics />}
    </main>
  )
}
