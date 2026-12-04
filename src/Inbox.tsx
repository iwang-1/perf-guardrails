import { memo, useState } from 'react'
declare global { interface Window { __rowRenders: number } }
window.__rowRenders = 0
const items = Array.from({ length: 500 }, (_, i) => ({ id: i, subject: `Message ${i}`, from: `user${i % 37}@example.com` }))

// memo: rows only re-render when their own item changes
const Row = memo(function Row({ item }: { item: { id: number; subject: string; from: string } }) {
  window.__rowRenders++
  return <li>{item.subject} <small>{item.from}</small></li>
})

// note state lives in its own component so typing never re-renders the list
function Note() {
  const [note, setNote] = useState('')
  return <input aria-label="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Quick note" />
}

export default function Inbox() {
  return <section><Note /><ul>{items.map((it) => <Row key={it.id} item={it} />)}</ul></section>
}
