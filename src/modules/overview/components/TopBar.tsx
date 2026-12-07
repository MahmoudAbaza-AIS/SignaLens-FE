interface TopBarProps {
  userName: string
}

export default function TopBar({ userName }: TopBarProps) {
  return (
    <header className="topbar">
      <input
        className="topbar__search"
        type="search"
        placeholder="Search assets, tags, dashboards..."
      />

      <div className="topbar__right">
        <select className="btn" defaultValue="qwen">
          <option value="qwen">LLM: Local · Qwen</option>
        </select>

        <select className="btn" defaultValue="30">
          <option value="10">Refresh: 10s</option>
          <option value="30">Refresh: 30s</option>
          <option value="60">Refresh: 1 min</option>
        </select>

        <button className="btn">☾ Dark mode</button>

        <div className="topbar__user">
          <span className="topbar__avatar">{userName.charAt(0).toUpperCase()}</span>
          <strong>{userName}</strong>
        </div>
      </div>
    </header>
  )
}