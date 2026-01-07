import PageHeader from '../components/layout/PageHeader'
import AnimatedNumber from '../components/shared/AnimatedNumber'
import h1Image from '../img/h1.jpg'
import h2Image from '../img/h2.jpg'
import i1Image from '../img/i1.jpg'
import img1Image from '../img/img1.jpg'

function About() {
  return (
    <div>
      <PageHeader 
        title="About SSIN" 
        subtitle="Connecting Somali communities for lasting social impact."
      />

      {/* Who We Are - Hero Section */}
      <section id="who-we-are" className="py-12 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block mb-3">
                <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                  Who We Are
                </span>
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-4">
                Building a Stronger{' '}
                <span className="text-primary">Future Together</span>
              </h2>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                The Somali Social Impact Network (SSIN) is a dynamic platform that brings together social workers, 
                community organizations, NGOs, and institutions dedicated to creating positive change across Somalia.
              </p>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                Founded with a vision to strengthen the social work sector and amplify community-led initiatives, 
                SSIN serves as a bridge between local communities and international partners, ensuring that 
                interventions are contextually relevant and sustainable.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We believe in the power of collaboration, evidence-informed practice, and community ownership 
                to build a more just and resilient Somalia.
              </p>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                <img 
                  src={h1Image} 
                  alt="SSIN Community" 
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-200">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  <AnimatedNumber value="250+" duration={2000} />
                </div>
                <div className="text-sm text-slate-600">Social Workers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-icon-color mb-2">
                  <AnimatedNumber value="40+" duration={2000} />
                </div>
                <div className="text-sm text-slate-600">Partners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  <AnimatedNumber value={8} duration={1500} />
                </div>
                <div className="text-sm text-slate-600">Regions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-icon-color mb-2">
                  <AnimatedNumber value={10000} duration={2500} suffix="+" />
                </div>
                <div className="text-sm text-slate-600">People Reached</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission" className="py-12 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                Our Foundation
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Mission & Vision
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Our core values guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-primary/5 to-white rounded-xl shadow-sm p-8 border border-gray-200 hover:shadow-md transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To strengthen the social work sector in Somalia by connecting practitioners, building capacity, 
                and supporting community-led initiatives that address critical social challenges and promote 
                sustainable development.
              </p>
            </div>
            <div className="bg-gradient-to-br from-icon-color/5 to-white rounded-xl shadow-sm p-8 border border-gray-200 hover:shadow-md transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-icon-color/10 text-icon-color mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">Our Vision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                A resilient Somalia where communities are empowered, social workers are supported, and 
                collaborative networks drive lasting positive change for all, especially the most vulnerable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section id="approach" className="py-12 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm">
                Our Approach
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Core Principles
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Our work is guided by three core principles that ensure sustainable and meaningful impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-all duration-300 border border-gray-200">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-icon-color/10 text-icon-color mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Community-Led</h3>
              <p className="text-sm text-slate-600">
                We prioritize community ownership and leadership, ensuring that programs are designed 
                and implemented by those who understand local contexts best.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-all duration-300 border border-gray-200">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Evidence-Informed</h3>
              <p className="text-sm text-slate-600">
                Our interventions are grounded in research, data, and best practices, continuously 
                evaluated and adapted based on outcomes and learning.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-all duration-300 border border-gray-200">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-icon-color/10 text-icon-color mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Collaborative Partnerships</h3>
              <p className="text-sm text-slate-600">
                We believe in the power of partnerships—connecting local organizations, international 
                agencies, and communities to amplify impact and share resources.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Work */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                Our Reach
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Where We Work
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              SSIN operates across multiple regions of Somalia, working with local partners and communities.
            </p>
          </div>
          
          {/* Image Banner */}
          <div className="relative rounded-xl overflow-hidden shadow-lg mb-8 h-64">
            <img 
              src={i1Image} 
              alt="SSIN Regions" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl font-bold text-white mb-2">8 Regions Across Somalia</h3>
              <p className="text-white/90 text-sm">Connecting communities from coast to coast</p>
            </div>
          </div>

          {/* Cities Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Mogadishu', 'Galkayo', 'Hargeisa', 'Kismayo', 'Baidoa', 'Garowe', 'Bosaso', 'Beledweyne'].map((city, index) => (
              <div 
                key={city} 
                className="bg-gradient-to-br from-slate-50 to-white rounded-lg shadow-sm p-4 text-center hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-primary/40 opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
              >
                <div className="text-lg font-semibold text-primary">{city}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
