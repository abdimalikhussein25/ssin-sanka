import { useState, useMemo } from 'react'
import PageHeader from '../components/layout/PageHeader'
import { programs, getProgramsByCategory } from '../data/programs'
import { Link } from 'react-router-dom'
import ProgramCard from '../components/shared/ProgramCard'

function Programs() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = useMemo(() => {
    const cats = [...new Set(programs.map(p => p.category))]
    return cats
  }, [])

  const filteredPrograms = useMemo(() => {
    let filtered = programs

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.activities.some(a => a.toLowerCase().includes(query))
      )
    }

    return filtered
  }, [selectedCategory, searchQuery])

  // Get programs by ID for dedicated sections
  const socialWorkPrograms = getProgramsByCategory('Capacity Building').filter(p => p.id === 'social-work')
  const mentalHealthPrograms = getProgramsByCategory('Health & Wellness').filter(p => p.id === 'mental-health')
  const childProtectionPrograms = getProgramsByCategory('Child Protection').filter(p => p.id === 'child-protection')
  const gbvPrograms = getProgramsByCategory('Gender Equality').filter(p => p.id === 'gbv')
  const youthPrograms = programs.filter(p => p.id === 'youth')
  const communityPrograms = programs.filter(p => p.id === 'community')

  const ProgramSection = ({ id, title, description, programsList, icon }) => (
    <section id={id} className="py-12 scroll-mt-20" style={{ scrollMarginTop: '80px' }}>
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${id === 'social-work' || id === 'child-protection' || id === 'youth' ? 'bg-white' : 'bg-slate-50'}`}>
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary mb-4">
            {icon}
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
            {title}
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm">
            {description}
          </p>
        </div>
        
        {programsList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programsList.map((program, index) => (
              <ProgramCard key={program.id} program={program} index={index} />
            ))}
          </div>
        ) : (
          <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl shadow-sm p-8 border border-gray-200 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary mb-4">
              {icon}
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-3">{title} Programs</h3>
            <p className="text-sm text-slate-600 mb-4 max-w-md mx-auto">
              We are actively developing programs in this area. Our team is working with communities and partners to design and implement initiatives that address critical needs.
            </p>
            <p className="text-sm text-slate-600 mb-6">
              For more information about upcoming programs, please contact us.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 text-primary hover:text-[#0d6a9a] font-semibold text-sm transition-colors"
            >
              <span>Contact Us</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </section>
  )

  return (
    <div>
      <PageHeader 
        title="Our Programs" 
        subtitle="Comprehensive social impact programs addressing critical community needs."
      />

      {/* All Programs Overview */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search and Filters */}
          <div className="mb-8">
            <div className="relative max-w-md mx-auto mb-6">
              <input
                type="text"
                placeholder="Search programs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-slate-700">Category:</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                >
                  <option value="all">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {(selectedCategory !== 'all' || searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory('all')
                    setSearchQuery('')
                  }}
                  className="px-4 py-2 text-sm text-slate-600 hover:text-primary transition-colors"
                >
                  Clear Filters
                </button>
              )}
            </div>

            <div className="text-center mt-4">
              <p className="text-sm text-slate-600">
                Showing <span className="font-semibold text-primary">{filteredPrograms.length}</span> of {programs.length} programs
              </p>
            </div>
          </div>

          {/* Programs Grid */}
          {filteredPrograms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrograms.map((program, index) => (
                <ProgramCard key={program.id} program={program} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-600 mb-4">No programs found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all')
                  setSearchQuery('')
                }}
                className="text-primary hover:text-[#0d6a9a] font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Dedicated Sections for Each Mega Menu Item */}
      <ProgramSection
        id="social-work"
        title="Social Work Support"
        description="Comprehensive support and capacity building for social workers across Somalia."
        programsList={socialWorkPrograms}
        icon={
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        }
      />

      <ProgramSection
        id="mental-health"
        title="Mental Health & MHPSS"
        description="Delivering accessible mental health services and psychosocial support to communities."
        programsList={mentalHealthPrograms}
        icon={
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        }
      />

      <ProgramSection
        id="child-protection"
        title="Child Protection"
        description="Protecting vulnerable children through prevention, response, and advocacy."
        programsList={childProtectionPrograms}
        icon={
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        }
      />

      <ProgramSection
        id="gbv"
        title="GBV Prevention & Response"
        description="Comprehensive programs to prevent gender-based violence and provide support services."
        programsList={gbvPrograms}
        icon={
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        }
      />

      <ProgramSection
        id="youth"
        title="Youth & Innovation"
        description="Empowering young people through skills development, innovation, and leadership programs."
        programsList={youthPrograms}
        icon={
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        }
      />

      <ProgramSection
        id="community"
        title="Community Empowerment"
        description="Strengthening communities through capacity building, advocacy, and sustainable development."
        programsList={communityPrograms}
        icon={
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />
    </div>
  )
}

export default Programs
