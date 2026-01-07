import AnimatedNumber from './AnimatedNumber'

function StatCard({ number, label, description }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 p-6 text-center hover:border-primary/40">
      <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
        <AnimatedNumber value={number} />
      </div>
      <div className="text-lg font-semibold text-slate-800 mb-2">{label}</div>
      {description && <p className="text-sm text-slate-600">{description}</p>}
    </div>
  )
}

export default StatCard

