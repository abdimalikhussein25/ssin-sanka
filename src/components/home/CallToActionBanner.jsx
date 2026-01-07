import { Link } from 'react-router-dom'
import AnimatedNumber from '../shared/AnimatedNumber'

function CallToActionBanner() {
  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Modern CTA Card */}
        <div className="relative bg-gradient-to-r from-primary via-[#1a8fd4] to-primary rounded-2xl shadow-2xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-icon-color/20 rounded-full blur-3xl"></div>

          {/* Content */}
          <div className="relative z-10 p-6 md:p-10 lg:p-12">
            <div className="max-w-3xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-block mb-4">
                <span className="text-white text-xs font-bold uppercase tracking-widest bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                  Join Us Today
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4 text-white leading-tight">
                Ready to create impact{' '}
                <span className="text-icon-color">with SSIN?</span>
              </h2>

              {/* Description */}
              <p className="text-sm text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                Join our network of changemakers and help build a stronger future for Somali communities.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link
                  to="/get-involved"
                  className="group bg-white text-primary px-8 py-3.5 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2 min-w-[180px] justify-center"
                >
                  <span>Become a Member</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  to="/contact"
                  className="group bg-transparent border-2 border-white text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 flex items-center gap-2 min-w-[180px] justify-center"
                >
                  <span>Contact Us</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </Link>
              </div>

              {/* Stats Row */}
              <div className="mt-10 pt-8 border-t border-white/20">
                <div className="grid grid-cols-3 gap-4 md:gap-6">
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                      <AnimatedNumber value="250+" duration={2000} />
                    </div>
                    <div className="text-xs md:text-sm text-white/80">Active Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                      <AnimatedNumber value="40+" duration={2000} />
                    </div>
                    <div className="text-xs md:text-sm text-white/80">Partners</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                      <AnimatedNumber value={8} duration={1500} />
                    </div>
                    <div className="text-xs md:text-sm text-white/80">Regions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Corner Accents */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-icon-color/20 rounded-bl-full"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-tr-full"></div>
        </div>
      </div>
    </section>
  )
}

export default CallToActionBanner

