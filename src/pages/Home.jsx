import HeroSection from '../components/home/HeroSection'
import ProgramHighlights from '../components/home/ProgramHighlights'
import ImpactHighlights from '../components/home/ImpactHighlights'
import ImpactStoryCard from '../components/shared/ImpactStoryCard'
import PartnersStrip from '../components/home/PartnersStrip'
import CallToActionBanner from '../components/home/CallToActionBanner'
import { getFeaturedStories } from '../data/stories'

function Home() {
  const stories = getFeaturedStories()

  return (
    <div>
      <HeroSection />
      <ProgramHighlights />
      <ImpactHighlights />
      
      {/* Stories & Testimonials */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm">
                Stories of Impact
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Real Stories from{' '}
              <span className="text-primary">Our Communities</span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Real stories from communities and individuals whose lives have been transformed.
            </p>
          </div>

          {/* Stories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stories.map((story, index) => (
              <ImpactStoryCard key={index} {...story} index={index} />
            ))}
          </div>
        </div>
      </section>

      <PartnersStrip />
      <CallToActionBanner />
    </div>
  )
}

export default Home

