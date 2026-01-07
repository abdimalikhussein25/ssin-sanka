import { Link } from 'react-router-dom'
import AnimatedNumber from '../shared/AnimatedNumber'
import h1Image from '../../img/h1.jpg'
import h2Image from '../../img/h2.jpg'
import h3Image from '../../img/h3.jpg'

function HeroSection() {
  return (
    <div className="relative bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Poster Card */}
        <div className="relative bg-gradient-to-r from-primary via-[#1a8fd4] to-primary rounded-3xl shadow-2xl overflow-hidden">
          {/* Background Image Overlay */}
          <div className="absolute inset-0 opacity-20">
            <img 
              src={h1Image} 
              alt="Background" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Content Container */}
          <div className="relative z-10 p-6 md:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-center">
              {/* Left: Text Content */}
              <div className="lg:col-span-2">
                <div className="inline-block mb-3">
                  <span className="text-icon-color text-xs font-bold uppercase tracking-widest bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    Connecting Communities
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight text-white">
                  Building a stronger future for{' '}
                  <span className="text-icon-color">Somali communities</span>
                </h1>
                <p className="text-base md:text-lg text-white/90 mb-6 leading-relaxed max-w-2xl">
                  SSIN connects NGOs, community workers, youth, and institutions to create lasting positive change across Somalia.
                </p>
                
                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/get-involved"
                    className="group bg-white text-primary px-6 py-2.5 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 text-sm"
                  >
                    <span className="flex items-center gap-2">
                      Join Network
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </Link>
                  <Link
                    to="/programs"
                    className="bg-transparent border-2 border-white text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 text-sm"
                  >
                    Explore Programs
                  </Link>
                </div>
              </div>

              {/* Right: Image Collage */}
              <div className="lg:col-span-1">
                <div className="grid grid-cols-2 gap-3">
                  {/* Main Image - Larger */}
                  <div className="col-span-2 relative group overflow-hidden rounded-xl shadow-xl h-32 md:h-40">
                    <img 
                      src={h1Image} 
                      alt="Community engagement" 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                  </div>
                  
                  {/* Secondary Images */}
                  <div className="relative group overflow-hidden rounded-xl shadow-lg h-24 md:h-28">
                    <img 
                      src={h2Image} 
                      alt="Field work" 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent"></div>
                  </div>
                  
                  <div className="relative group overflow-hidden rounded-xl shadow-lg h-24 md:h-28">
                    <img 
                      src={h3Image} 
                      alt="Community support" 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Stats Bar */}
            <div className="mt-6 pt-6 border-t border-white/20">
              <div className="grid grid-cols-3 gap-4 md:gap-6">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                    <AnimatedNumber value={250} duration={2000} prefix="+" />
                  </div>
                  <div className="text-xs md:text-sm text-white/80">Social Workers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                    <AnimatedNumber value={40} duration={2000} prefix="+" />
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

          {/* Decorative Corner Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-icon-color/20 rounded-bl-full"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-tr-full"></div>
        </div>
      </div>
    </div>
  )
}

export default HeroSection

