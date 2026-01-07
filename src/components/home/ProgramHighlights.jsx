import { Link } from 'react-router-dom'
import { getActivePrograms } from '../../data/programs'

function ProgramHighlights() {
  const programs = getActivePrograms().slice(0, 6)

  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-block mb-3">
            <span className="text-primary text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm">
              Our Programs
            </span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
            Comprehensive Social Impact{' '}
            <span className="text-primary">Programs</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm">
            Evidence-based programs addressing critical social challenges across Somalia.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <Link
                key={program.id}
                to={`/programs#${program.id}`}
                className="group relative bg-white rounded-xl border border-gray-200 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full overflow-hidden opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                {/* Image */}
                <div className="relative w-full h-40 overflow-hidden rounded-t-xl">
                  <img 
                    src={program.image} 
                    alt={program.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/90 backdrop-blur-sm text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {program.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Title */}
                  <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {program.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2 flex-grow">
                    {program.description}
                  </p>
                  
                  {/* Learn More */}
                  <div className="flex items-center text-icon-color font-semibold text-sm group-hover:text-primary transition-colors mt-auto">
                    <span>Learn more</span>
                    <svg className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center mt-8">
            <Link
              to="/programs"
              className="group inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0d6a9a] transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <span>View All Programs</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
      </div>
    </section>
  )
}

export default ProgramHighlights

