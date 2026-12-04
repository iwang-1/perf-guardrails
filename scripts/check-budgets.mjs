// Fails CI when a built asset group exceeds its gzip budget. usage: node scripts/check-budgets.mjs [dist] [budgets.json]
import { readFileSync, readdirSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { join } from 'node:path'
const dist = process.argv[2] ?? 'dist', budgets = JSON.parse(readFileSync(process.argv[3] ?? 'budgets.json', 'utf8'))
const html = readFileSync(join(dist, 'index.html'), 'utf8')
const initial = new Set([...html.matchAll(/(?:src|href)="\/(assets\/[^"]+\.js)"/g)].map((m) => m[1]))
const files = readdirSync(join(dist, 'assets')).filter((f) => f.endsWith('.js'))
const gz = (f) => gzipSync(readFileSync(join(dist, 'assets', f))).length
const initialJs = [...initial].reduce((n, f) => n + gz(f.replace('assets/', '')), 0)
const largestChunk = Math.max(...files.map(gz))
const report = { initialJsGz: initialJs, largestChunkGz: largestChunk, totalJsGz: files.reduce((n, f) => n + gz(f), 0) }
let failed = false
for (const [k, max] of Object.entries(budgets)) {
  const over = report[k] > max
  failed ||= over
  console.log(`${over ? 'FAIL' : 'ok  '} ${k}: ${report[k]} B (budget ${max} B)`)
}
process.exit(failed ? 1 : 0)
