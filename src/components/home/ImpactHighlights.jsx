import { impactStats } from '../../data/stats'
import AnimatedNumber from '../shared/AnimatedNumber'

function ImpactHighlights() {
  const stats = impactStats.slice(0, 3)

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block mb-3">
            <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
              Our Impact
            </span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
            Creating Measurable{' '}
            <span className="text-primary">Change</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm">
            Together, we're creating measurable change across Somali communities.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const colorClass = stat.color === 'primary' ? 'text-primary' : 'text-icon-color'
            const bgColorClass = stat.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-icon-color/10 text-icon-color'
            
            return (
              <div
                key={stat.id}
                className="group relative bg-white rounded-xl p-6 border border-gray-200 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-300 text-center opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${bgColorClass} mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300`}>
                  {stat.icon}
                </div>

                {/* Number */}
                <div className={`text-3xl md:text-4xl font-bold ${colorClass} mb-2 group-hover:text-icon-color transition-colors`}>
                  <AnimatedNumber value={stat.number} duration={2000} />
                </div>

                {/* Label */}
                <div className="text-lg font-semibold text-slate-800 mb-2">
                  {stat.label}
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600">
                  {stat.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ImpactHighlights

