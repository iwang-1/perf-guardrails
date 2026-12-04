import { useState } from 'react'
declare global { interface Window { __rowRenders: number } }
window.__rowRenders = 0
const items = Array.from({ length: 500 }, (_, i) => ({ id: i, subject: `Message ${i}`, from: `user${i % 37}@example.com` }))

function Row({ item }: { item: { id: number; subject: string; from: string } }) {
  window.__rowRenders++
  return <li>{item.subject} <small>{item.from}</small></li>
}

export default function Inbox() {
  const [note, setNote] = useState('')
  return (
    <section>
      <input aria-label="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Quick note" />
      <ul>{items.map((it) => <Row key={it.id} item={it} />)}</ul>
    </section>
  )
}
