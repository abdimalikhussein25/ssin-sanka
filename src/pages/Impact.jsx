import PageHeader from '../components/layout/PageHeader'
import ImpactStoryCard from '../components/shared/ImpactStoryCard'
import AnimatedNumber from '../components/shared/AnimatedNumber'
import { impactStats } from '../data/stats'
import { milestones } from '../data/milestones'
import { getRecentStories } from '../data/stories'
import i1Image from '../img/i1.jpg'

function Impact() {
  const stories = getRecentStories(3)

  return (
    <div>
      <PageHeader 
        title="Our Impact" 
        subtitle="Measuring change and celebrating transformation across Somali communities."
      />

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                Impact by the Numbers
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Creating Measurable Change
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Our collective efforts are creating measurable change across Somalia.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => {
              const colorClass = stat.color === 'primary' ? 'text-primary' : 'text-icon-color'
              const bgColorClass = stat.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-icon-color/10 text-icon-color'
              
              return (
                <div 
                  key={stat.id}
                  className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 text-center opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${bgColorClass} mb-4`}>
                    {stat.icon}
                  </div>
                  <div className={`text-3xl md:text-4xl font-bold ${colorClass} mb-2`}>
                    <AnimatedNumber value={stat.number} duration={2000} />
                  </div>
                  <div className="text-lg font-semibold text-slate-800 mb-2">{stat.label}</div>
                  <p className="text-sm text-slate-600 mb-2">{stat.description}</p>
                  {stat.trend && (
                    <div className="text-xs text-green-600 font-medium">
                      {stat.trend} from last year
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm">
                Our Journey
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Key Milestones
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Key milestones in SSIN's growth and impact.
            </p>
          </div>
          
          {/* Image Banner */}
          <div className="relative rounded-xl overflow-hidden shadow-lg mb-8 h-64">
            <img 
              src={i1Image} 
              alt="SSIN Impact" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl font-bold text-white mb-2">Building Impact Since 2022</h3>
              <p className="text-white/90 text-sm">Growing from strength to strength</p>
            </div>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {milestones.map((milestone, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-6 opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <div className="flex-shrink-0">
                    <div className="bg-primary text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-lg shadow-md">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-grow bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all duration-300 border border-gray-200">
                    <p className="text-sm text-slate-600">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                Stories of Impact
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Real Stories from Our Communities
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Real stories from communities and individuals whose lives have been transformed through SSIN's work.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((story, index) => (
              <ImpactStoryCard key={index} {...story} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Impact
