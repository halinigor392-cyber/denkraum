
type StatCardProps = {
  title: string
  value: string | number
  description: string
  icon: string
}

export default function StatCard({
  title,
  value,
  description,
  icon,
}: StatCardProps) {
  return (
    <article
      className="stat-card"
      aria-label={`${title}: ${value}. ${description}`}
    >
      <div className="stat-card-top">
        <span className="stat-card-title">
          {title}
        </span>

        <span
          className="stat-card-icon"
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>

      <strong className="stat-card-value">
        {value}
      </strong>

      <p className="stat-card-description">
        {description}
      </p>
    </article>
  )
}
