import { stats } from '@/lib/data'

export default function Stats() {
  return (
    <section className="stats-section">
      {stats.map((stat) => (
        <div key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </section>
  )
}