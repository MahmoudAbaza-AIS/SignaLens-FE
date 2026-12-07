import { useState } from 'react'
import './OverviewPage.css'
import Sidebar from './components/Sidebar'
import StatCard from './components/StatCard'
import ChartCard from './components/ChartCard'
import ChatPanel from './components/ChatPanel'
import TopBar from './components/TopBar'

import { stats, temperatureSeries, humiditySeries } from './mockData'

export default function OverviewPage() {
  const [range, setRange] = useState('24h')
  const [collapsed, setCollapsed] = useState(false)
  const userName = 'Mahmoud' // later: comes from your auth/login data

  return (
    <div className={collapsed ? 'overview overview--collapsed' : 'overview'}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <TopBar userName={userName} />

      <main className="overview__main">
        <header className="overview__header">
          <h1>Plant Overview</h1>
          <button className="btn">Switch dashboard ▾</button>

          <div className={collapsed ? 'overview overview--collapsed' : 'overview'}>
            <select className="btn" value={range} onChange={(e) => setRange(e.target.value)}>
              <option value="1h">Last hour</option>
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
            </select>
            <button className="btn">Edit layout</button>
            <button className="btn btn--primary">+ Add widget</button>
          </div>
        </header>

        <div className="overview__stats">
          {stats.map((s) => (
            <StatCard key={s.id} stat={s} />
          ))}
        </div>

        <ChartCard title="Temperature (pump)" subtitle="Pump 3 · °C" data={temperatureSeries} />
        <ChartCard title="Humidity" subtitle="Zone A · %" data={humiditySeries} />
      </main>

      <ChatPanel />
    </div>
  )
}
