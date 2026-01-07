import { useState, useMemo } from 'react'
import PageHeader from '../components/layout/PageHeader'
import { resources, getAllResources, searchResources } from '../data/resources'
import p1Image from '../img/p1.jpg'
import p2Image from '../img/p2.jpg'
import p3Image from '../img/p3.jpg'
import p4Image from '../img/p4.jpg'
import p5Image from '../img/p5.jpg'
import p6Image from '../img/p6.jpg'
import s1Image from '../img/s1.jpg'
import s2Image from '../img/s2.jpg'

function Resources() {
  const [activeTab, setActiveTab] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const galleryImages = [p1Image, p2Image, p3Image, p4Image, p5Image, p6Image, s1Image, s2Image]

  const filteredStories = useMemo(() => {
    if (searchQuery) {
      return searchResources(searchQuery).filter(r => r.category === 'Stories & Blogs')
    }
    return resources.stories
  }, [searchQuery])

  const filteredReports = useMemo(() => {
    if (searchQuery) {
      return searchResources(searchQuery).filter(r => r.category === 'Reports & Publications')
    }
    return resources.reports
  }, [searchQuery])

  const filteredNews = useMemo(() => {
    if (searchQuery) {
      return searchResources(searchQuery).filter(r => r.category === 'News & Events')
    }
    return resources.news
  }, [searchQuery])

  const ResourceCard = ({ title, description, category, date, image, index, tags, slug }) => (
    <div 
      className="group bg-white rounded-xl border border-gray-200 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col h-full opacity-0 animate-fade-in"
      style={{ animationDelay: `${(index || 0) * 100}ms`, animationFillMode: 'forwards' }}
    >
      {image && (
        <div className="relative w-full h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
          <div className="absolute top-4 left-4">
            <span className="inline-block bg-white/90 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-semibold">
              {category}
            </span>
          </div>
        </div>
      )}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-sm text-slate-600 mb-4 flex-grow">{description}</p>
        
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-auto">
          <span className="text-xs text-slate-500">{new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <button className="text-icon-color hover:text-primary font-medium text-sm flex items-center gap-1">
            <span>Read more</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div>
      <PageHeader 
        title="Resources" 
        subtitle="Stories, reports, publications, and updates from SSIN."
      />

      {/* Search Bar */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
            />
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </section>

      {/* Stories & Blogs */}
      <section id="stories" className="py-12 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                Stories & Blogs
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Inspiring Stories
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Real stories from our communities and programs
            </p>
          </div>
          {filteredStories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStories.map((story, index) => (
                <ResourceCard key={story.id} {...story} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
              <p className="text-slate-600 mb-2">No stories found matching your search.</p>
              <p className="text-sm text-slate-500">Try adjusting your search terms or browse all resources.</p>
            </div>
          )}
        </div>
      </section>

      {/* Reports & Publications */}
      <section id="reports" className="py-12 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm">
                Reports & Publications
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Research & Insights
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Comprehensive reports and publications on our work
            </p>
          </div>
          {filteredReports.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReports.map((report, index) => (
                <ResourceCard key={report.id} {...report} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
              <p className="text-slate-600 mb-2">No reports found matching your search.</p>
              <p className="text-sm text-slate-500">Check back soon for new publications.</p>
            </div>
          )}
        </div>
      </section>

      {/* News & Events */}
      <section id="news" className="py-12 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                News & Events
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Latest Updates
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Stay updated with our latest news and events
            </p>
          </div>
          {filteredNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map((item, index) => (
                <ResourceCard key={item.id} {...item} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
              <p className="text-slate-600 mb-2">No news items found matching your search.</p>
              <p className="text-sm text-slate-500">Stay tuned for upcoming events and announcements.</p>
            </div>
          )}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-12 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm">
                Gallery
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Visual Stories
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              A glimpse into our work and impact
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="group relative aspect-square rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
              >
                <img 
                  src={img} 
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Resources
