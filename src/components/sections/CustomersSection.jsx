import { customers } from '../../data/dashboardData'
import SimpleSection from './SimpleSection'

export default function CustomersSection({ darkMode }) {
  return (
    <SimpleSection
      eyebrow="Customers"
      title="Customer directory"
      description="A focused view of your customer list and value segments."
      darkMode={darkMode}
    >
      <div className="space-y-4">
        {customers.map((customer) => (
          <div key={customer.name} className={`grid gap-3 rounded-2xl p-4 md:grid-cols-3 ${darkMode ? 'border border-slate-800 bg-slate-800/80' : 'border border-slate-100 bg-slate-50/80'}`}>
            <p className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{customer.name}</p>
            <p className={`font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{customer.segment}</p>
            <p className={`font-bold md:text-right ${darkMode ? 'text-white' : 'text-slate-900'}`}>{customer.spend}</p>
          </div>
        ))}
      </div>
    </SimpleSection>
  )
}
