import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
const data = Array.from({ length: 30 }, (_, i) => ({ day: i + 1, sent: 20 + ((i * 7) % 13), opened: 10 + ((i * 5) % 9) }))
export default function Analytics() {
  return (
    <LineChart width={600} height={240} data={data}>
      <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="day" /><YAxis /><Tooltip />
      <Line dataKey="sent" stroke="#3b82f6" isAnimationActive={false} /><Line dataKey="opened" stroke="#10b981" isAnimationActive={false} />
    </LineChart>
  )
}
