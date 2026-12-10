import Icon from './Icon.jsx'

function StatCard({ label, value, note, icon, color = '' }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <span className={`stat-icon ${color}`}><Icon name={icon} /></span>
      </div>
      <strong className="stat-value">{value}</strong>
      <span className="stat-note">{note}</span>
    </article>
  )
}

export default StatCard
