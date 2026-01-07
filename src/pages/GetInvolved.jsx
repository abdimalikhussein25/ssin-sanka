import PageHeader from '../components/layout/PageHeader'
import { Link } from 'react-router-dom'
import { getOpenPositions } from '../data/positions'
import h2Image from '../img/h2.jpg'
import h3Image from '../img/h3.jpg'
import img1Image from '../img/img1.jpg'

function GetInvolved() {
  const positions = getOpenPositions()

  return (
    <div>
      <PageHeader 
        title="Get Involved" 
        subtitle="Join us in creating lasting social impact across Somalia."
      />

      {/* Intro */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm text-slate-600 leading-relaxed">
              SSIN thrives through the participation of dedicated individuals, organizations, and partners. 
              Whether you're a social worker, community organization, donor, or someone passionate about 
              social change, there are many ways to get involved and make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Volunteer */}
      <section id="volunteer" className="py-12 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block mb-3">
                <span className="text-primary text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm">
                  Volunteer
                </span>
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-4">
                Make a Difference{' '}
                <span className="text-primary">Through Service</span>
              </h2>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                Join our network of volunteers supporting social work initiatives, community programs, 
                and capacity-building activities. Volunteers play a crucial role in extending our reach 
                and impact across Somalia.
              </p>
              <p className="text-sm text-slate-600 mb-6">
                Whether you have expertise in social work, mental health, child protection, or community 
                development, your skills can make a difference.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0d6a9a] transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>Sign Up to Volunteer</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img 
                src={h2Image} 
                alt="Volunteers" 
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner With Us */}
      <section id="partner" className="py-12 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                Partnerships
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Partner With Us
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              We collaborate with a diverse range of partners to amplify our impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🏢', title: 'NGOs', desc: 'Local and international organizations working in Somalia' },
              { icon: '🌍', title: 'UN Agencies', desc: 'United Nations and multilateral organizations' },
              { icon: '💰', title: 'Donors', desc: 'Foundations, trusts, and funding organizations' },
              { icon: '🎓', title: 'Universities', desc: 'Academic institutions and research partners' }
            ].map((partner, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-slate-50 to-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-primary/40 opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <div className="text-4xl mb-4">{partner.icon}</div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{partner.title}</h3>
                <p className="text-sm text-slate-600">{partner.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0d6a9a] transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <span>Contact Us About Partnerships</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Donate */}
      <section id="donate" className="py-12 bg-slate-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-lg order-2 lg:order-1">
              <img 
                src={h3Image} 
                alt="Support SSIN" 
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-block mb-3">
                <span className="text-primary text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm">
                  Support Our Work
                </span>
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-4">
                Donate to{' '}
                <span className="text-primary">Create Impact</span>
              </h2>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Your support enables us to expand our programs, train more social workers, and reach 
                more communities across Somalia. Every contribution makes a difference.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {[
                  { title: 'Support Training', desc: 'Help us train social workers and build professional capacity' },
                  { title: 'Support Youth Innovation', desc: 'Empower young Somalis through innovation labs and entrepreneurship' },
                  { title: 'Support Community Programs', desc: 'Fund community-led initiatives and empowerment programs' },
                  { title: 'General Support', desc: 'Contribute to our overall mission and operations' }
                ].map((item, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm">
                    <h4 className="font-semibold text-slate-800 mb-2 text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#E8961F] transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>Contact for Donation Details</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="py-12 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                Careers
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Join Our Team
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              Join our team and help build a stronger future for Somali communities.
            </p>
          </div>
          {positions.length > 0 ? (
            <div className="max-w-3xl mx-auto space-y-4">
              {positions.map((position, index) => (
                <div 
                  key={position.id} 
                  className="bg-gradient-to-br from-slate-50 to-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-primary/40 opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-grow">
                      <h3 className="text-lg font-semibold text-slate-800 mb-2">{position.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-2">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {position.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {position.type}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          {position.department}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">Posted: {new Date(position.postedDate).toLocaleDateString()}</p>
                    </div>
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#0d6a9a] transition-all duration-300 shadow-sm hover:shadow-md text-sm whitespace-nowrap"
                    >
                      <span>Apply Now</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto bg-gradient-to-br from-slate-50 to-white rounded-xl shadow-sm p-8 border border-gray-200 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 text-primary mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-3">No Open Positions</h3>
              <p className="text-sm text-slate-600 mb-4">
                We don't have any open positions at the moment, but we're always looking for passionate individuals to join our team.
              </p>
              <p className="text-sm text-slate-600 mb-6">
                Check back regularly for new opportunities, or send us your resume for future consideration.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#0d6a9a] transition-all duration-300 shadow-sm hover:shadow-md"
              >
                <span>Send Your Resume</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default GetInvolved
