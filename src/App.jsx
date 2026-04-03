import { useMemo, useState } from 'react'
import { messageThreads, monthlyTraffic, orderSeed, weeklyTraffic } from './data/dashboardData'
import Sidebar from './components/layout/Sidebar'
import TopBar from './components/layout/TopBar'
import OrdersTable from './components/dashboard/OrdersTable'
import OverviewSection from './components/sections/OverviewSection'
import AnalyticsSection from './components/sections/AnalyticsSection'
import CustomersSection from './components/sections/CustomersSection'
import ProductsSection from './components/sections/ProductsSection'
import MessagesSection from './components/sections/MessagesSection'

export default function App() {
  const [activeTab, setActiveTab] = useState('Overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [chartView, setChartView] = useState('Weekly')
  const [liveMode, setLiveMode] = useState(true)
  const [completedTasks, setCompletedTasks] = useState(['09:30'])
  const [orders] = useState(orderSeed)
  const [darkMode, setDarkMode] = useState(true)
  const [selectedThreadId, setSelectedThreadId] = useState(messageThreads[0].id)

  const chartData = chartView === 'Weekly' ? weeklyTraffic : monthlyTraffic

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter
      const query = searchTerm.trim().toLowerCase()
      const matchesSearch =
        !query ||
        order.name.toLowerCase().includes(query) ||
        order.item.toLowerCase().includes(query) ||
        order.status.toLowerCase().includes(query)

      return matchesStatus && matchesSearch
    })
  }, [orders, searchTerm, statusFilter])

  function toggleTask(time) {
    setCompletedTasks((current) =>
      current.includes(time) ? current.filter((item) => item !== time) : [...current, time],
    )
  }

  function renderActiveSection() {
    if (activeTab === 'Overview') {
      return (
        <OverviewSection
          chartData={chartData}
          chartView={chartView}
          setChartView={setChartView}
          liveMode={liveMode}
          setLiveMode={setLiveMode}
          completedTasks={completedTasks}
          toggleTask={toggleTask}
          orders={filteredOrders}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          darkMode={darkMode}
        />
      )
    }

    if (activeTab === 'Analytics') {
      return (
        <AnalyticsSection
          chartData={chartData}
          chartView={chartView}
          setChartView={setChartView}
          liveMode={liveMode}
          setLiveMode={setLiveMode}
          darkMode={darkMode}
        />
      )
    }

    if (activeTab === 'Orders') {
      return (
        <OrdersTable
          orders={filteredOrders}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          darkMode={darkMode}
        />
      )
    }

    if (activeTab === 'Customers') {
      return <CustomersSection darkMode={darkMode} />
    }

    if (activeTab === 'Products') {
      return <ProductsSection darkMode={darkMode} />
    }

    return (
      <MessagesSection
        darkMode={darkMode}
        selectedThreadId={selectedThreadId}
        setSelectedThreadId={setSelectedThreadId}
      />
    )
  }

  return (
    <div className={`min-h-screen px-4 py-4 md:px-6 lg:px-8 ${darkMode ? 'bg-slate-950 text-white' : 'bg-hero text-slate-900'}`}>
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          darkMode={darkMode}
        />

        <main className="space-y-4 lg:pl-0">
          <TopBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            setMobileOpen={setMobileOpen}
            activeTab={activeTab}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          {renderActiveSection()}
        </main>
      </div>
    </div>
  )
}
