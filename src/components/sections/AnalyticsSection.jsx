import SummaryGrid from '../dashboard/SummaryGrid'
import RevenueChart from '../dashboard/RevenueChart'
import TeamCard from '../dashboard/TeamCard'

export default function AnalyticsSection({ chartData, chartView, setChartView, liveMode, setLiveMode, darkMode }) {
  return (
    <>
      <SummaryGrid darkMode={darkMode} />
      <section className="grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.9fr)]">
        <RevenueChart dataset={chartData} chartView={chartView} setChartView={setChartView} />
        <TeamCard liveMode={liveMode} setLiveMode={setLiveMode} darkMode={darkMode} />
      </section>
    </>
  )
}
