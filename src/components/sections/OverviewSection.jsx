import SummaryGrid from '../dashboard/SummaryGrid'
import RevenueChart from '../dashboard/RevenueChart'
import TeamCard from '../dashboard/TeamCard'
import ScheduleCard from '../dashboard/ScheduleCard'
import TrafficSourcesCard from '../dashboard/TrafficSourcesCard'
import OrdersTable from '../dashboard/OrdersTable'
import MessagesCard from '../dashboard/MessagesCard'

export default function OverviewSection(props) {
  const {
    chartData,
    chartView,
    setChartView,
    liveMode,
    setLiveMode,
    completedTasks,
    toggleTask,
    orders,
    statusFilter,
    setStatusFilter,
    darkMode,
  } = props

  return (
    <>
      <SummaryGrid darkMode={darkMode} />
      <section className="grid gap-4 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <RevenueChart dataset={chartData} chartView={chartView} setChartView={setChartView} />
        </div>

        <div className="xl:col-span-5">
          <TeamCard liveMode={liveMode} setLiveMode={setLiveMode} darkMode={darkMode} />
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-12">
        <div className="xl:col-span-4">
          <ScheduleCard completedTasks={completedTasks} toggleTask={toggleTask} darkMode={darkMode} />
        </div>

        <div className="xl:col-span-3">
          <TrafficSourcesCard darkMode={darkMode} />
        </div>

        <div className="md:col-span-2 xl:col-span-5">
          <MessagesCard darkMode={darkMode} />
        </div>
      </section>

      <section className="grid gap-4">
        <div>
          <OrdersTable
            orders={orders}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            darkMode={darkMode}
          />
        </div>
      </section>
    </>
  )
}
