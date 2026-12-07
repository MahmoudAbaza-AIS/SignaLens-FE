import type { Stat } from '../mockData'

interface StatCardProps {
  stat: Stat
}

// Map each trend to a symbol
const trendSymbol = { up: '▲', down: '▼', flat: '●' }

export default function StatCard({ stat }: StatCardProps) {
  return (
    <div className="card stat-card">
      <span className="stat-card__label">{stat.label}</span>
      <span className="stat-card__value">{stat.value}</span>
      <span className="stat-card__note">
        {trendSymbol[stat.trend]} {stat.note}
      </span>
    </div>
  )
}