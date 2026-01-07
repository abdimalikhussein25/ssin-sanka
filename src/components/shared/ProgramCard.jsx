import { Link } from 'react-router-dom'

function ProgramCard({ program, index }) {
  if (!program) return null

  return (
    <div 
      className="group bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full hover:border-primary/40 opacity-0 animate-fade-in"
      style={{ animationDelay: `${(index || 0) * 50}ms`, animationFillMode: 'forwards' }}
    >
      {/* Image */}
      {program.image && (
        <div className="relative w-full h-48 overflow-hidden">
          <img 
            src={program.image} 
            alt={program.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
          
          {/* Badge */}
          <div className="absolute top-4 left-4">
            <span className="inline-block bg-white/90 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-semibold">
              {program.category}
            </span>
          </div>

          {/* Icon Overlay */}
          {program.icon && (
            <div className="absolute top-4 right-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white/90 backdrop-blur-sm text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
              {program.icon}
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        {!program.image && program.icon && (
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-4">
            {program.icon}
          </div>
        )}
        <h3 className="text-lg font-semibold text-slate-800 mb-3 group-hover:text-primary transition-colors">
          {program.title}
        </h3>
        <p className="text-sm text-slate-600 mb-4 flex-grow leading-relaxed">
          {program.description}
        </p>
        
        {/* Stats */}
        {program.regions && (
          <div className="flex items-center gap-4 mb-4 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {program.regions.length} regions
            </span>
            {program.beneficiaries && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {program.beneficiaries.toLocaleString()}+ reached
              </span>
            )}
          </div>
        )}

        {/* Activities Preview */}
        {program.activities && (
          <ul className="space-y-2 mb-4">
            {program.activities.slice(0, 3).map((activity, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                <svg className="w-4 h-4 text-icon-color mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{activity}</span>
              </li>
            ))}
          </ul>
        )}
        
        <Link
          to={`/programs#${program.id}`}
          className="flex items-center text-icon-color font-semibold text-sm group-hover:text-primary transition-colors mt-auto"
        >
          <span>Learn more</span>
          <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  )
}

export default ProgramCard

