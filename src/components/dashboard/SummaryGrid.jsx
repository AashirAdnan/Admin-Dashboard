import { statCards } from '../../data/dashboardData'
import StatCard from './StatCard'

export default function SummaryGrid({ darkMode }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statCards.map((card) => (
        <StatCard key={card.title} card={card} darkMode={darkMode} />
      ))}
    </section>
  )
}
