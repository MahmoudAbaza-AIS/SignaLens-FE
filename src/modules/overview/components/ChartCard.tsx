import LineChart from './LineChart'
import { timeLabels } from '../mockData'

interface ChartCardProps {
  title: string
  subtitle: string
  data: number[]
}

export default function ChartCard({ title, subtitle, data }: ChartCardProps) {
  return (
    <section className="card chart-card">
      <header className="chart-card__header">
        <h3>
          {title} <span className="muted">{subtitle}</span>
        </h3>
        <div className="chart-card__actions">
          <select className="btn" defaultValue="avg-5">
            <option value="avg-5">avg · 5 min</option>
            <option value="avg-15">avg · 15 min</option>
            <option value="max-5">max · 5 min</option>
          </select>
          <button className="btn" aria-label="More options">···</button>
        </div>
      </header>

      <LineChart data={data} />

      <div className="chart-card__axis">
        {timeLabels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </section>
  )
}