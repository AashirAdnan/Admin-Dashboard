import { products } from '../../data/dashboardData'
import SimpleSection from './SimpleSection'

export default function ProductsSection({ darkMode }) {
  return (
    <SimpleSection
      eyebrow="Products"
      title="Product performance"
      description="A dedicated product view with current inventory signals."
      darkMode={darkMode}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <div key={product.name} className={`rounded-2xl p-5 ${darkMode ? 'border border-slate-800 bg-slate-800/80' : 'border border-slate-100 bg-slate-50/80'}`}>
            <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{product.name}</p>
            <p className={`mt-2 text-sm font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{product.category}</p>
            <p className={`mt-4 text-2xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-950'}`}>{product.price}</p>
            <p className="mt-3 text-sm font-semibold text-teal-700">{product.stock}</p>
            <p className={`mt-2 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{product.sales}</p>
          </div>
        ))}
      </div>
    </SimpleSection>
  )
}
