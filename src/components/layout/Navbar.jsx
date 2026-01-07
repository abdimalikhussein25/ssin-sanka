import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import mainLogo from '../../img/Main Logo.png'

function Navbar() {
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [aboutDropdown, setAboutDropdown] = useState(false)
  const [programsDropdown, setProgramsDropdown] = useState(false)
  const [getInvolvedDropdown, setGetInvolvedDropdown] = useState(false)
  const [resourcesDropdown, setResourcesDropdown] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  
  const aboutRef = useRef(null)
  const programsRef = useRef(null)
  const getInvolvedRef = useRef(null)
  const resourcesRef = useRef(null)

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeAllDropdowns = () => {
    setAboutDropdown(false)
    setProgramsDropdown(false)
    setGetInvolvedDropdown(false)
    setResourcesDropdown(false)
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if click is inside any dropdown container
      const isInsideAbout = aboutRef.current && aboutRef.current.contains(event.target)
      const isInsidePrograms = programsRef.current && programsRef.current.contains(event.target)
      const isInsideGetInvolved = getInvolvedRef.current && getInvolvedRef.current.contains(event.target)
      const isInsideResources = resourcesRef.current && resourcesRef.current.contains(event.target)
      
      // If click is inside any dropdown, don't close
      if (isInsideAbout || isInsidePrograms || isInsideGetInvolved || isInsideResources) {
        return
      }
      
      // Otherwise, close all dropdowns
      closeAllDropdowns()
    }

    // Use a slight delay to allow button clicks to process first
    const timeoutId = setTimeout(() => {
      document.addEventListener('click', handleClickOutside)
    }, 0)
    
    return () => {
      clearTimeout(timeoutId)
      document.removeEventListener('click', handleClickOutside)
    }
  }, [])

  const isActive = (path) => location.pathname === path

  const navLinkClass = (path) => 
    `relative px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-200 ${
      isActive(path) 
        ? 'text-primary' 
        : 'text-slate-700 hover:text-primary'
    }`


  const DropdownItem = ({ to, icon, children, onClick }) => (
    <Link 
      to={to} 
      className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-primary/5 hover:text-primary transition-all duration-200 group"
      onClick={onClick}
    >
      <div className="text-icon-color group-hover:text-primary transition-colors">
        {icon}
      </div>
      <span>{children}</span>
    </Link>
  )

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100' 
        : 'bg-white shadow-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center group transition-transform duration-200 hover:scale-105" 
            onClick={closeAllDropdowns}
          >
            <img 
              src={mainLogo} 
              alt="SSIN - Somali Social Impact Network" 
              className="h-10 md:h-12 object-contain transition-all duration-200"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            <Link 
              to="/" 
              className={navLinkClass('/')}
              onClick={closeAllDropdowns}
            >
              Home
              {isActive('/') && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"></span>
              )}
            </Link>

            {/* About Dropdown */}
            <div 
              ref={aboutRef}
              className="relative"
              onMouseEnter={() => setAboutDropdown(true)}
              onMouseLeave={() => {
                setTimeout(() => {
                  if (!aboutRef.current?.matches(':hover')) {
                    setAboutDropdown(false)
                  }
                }, 150)
              }}
            >
              <button 
                className={`relative px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  aboutDropdown ? 'text-primary' : 'text-slate-700 hover:text-primary'
                }`}
                onClick={(e) => {
                  e.stopPropagation()
                  setAboutDropdown(!aboutDropdown)
                  // Close other dropdowns
                  setProgramsDropdown(false)
                  setGetInvolvedDropdown(false)
                  setResourcesDropdown(false)
                }}
                onTouchStart={(e) => {
                  e.stopPropagation()
                  setAboutDropdown(!aboutDropdown)
                  setProgramsDropdown(false)
                  setGetInvolvedDropdown(false)
                  setResourcesDropdown(false)
                }}
              >
                <span>About Us</span>
                <svg 
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${aboutDropdown ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {aboutDropdown && (
                <div 
                  className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 backdrop-blur-sm bg-white/95 animate-fade-in"
                  onClick={(e) => e.stopPropagation()}
                  onMouseEnter={() => setAboutDropdown(true)}
                  onMouseLeave={() => {
                    setTimeout(() => {
                      if (!aboutRef.current?.matches(':hover')) {
                        setAboutDropdown(false)
                      }
                    }, 150)
                  }}
                >
                <DropdownItem 
                  to="/about#who-we-are" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Who We Are
                </DropdownItem>
                <DropdownItem 
                  to="/about#mission" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Mission & Vision
                </DropdownItem>
                <DropdownItem 
                  to="/about#approach" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Our Approach
                </DropdownItem>
                </div>
              )}
            </div>

            {/* Programs Dropdown */}
            <div 
              ref={programsRef}
              className="relative"
              onMouseEnter={() => setProgramsDropdown(true)}
              onMouseLeave={() => {
                setTimeout(() => {
                  if (!programsRef.current?.matches(':hover')) {
                    setProgramsDropdown(false)
                  }
                }, 150)
              }}
            >
              <button 
                className={`relative px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  programsDropdown ? 'text-primary' : 'text-slate-700 hover:text-primary'
                }`}
                onClick={(e) => {
                  e.stopPropagation()
                  setProgramsDropdown(!programsDropdown)
                  setAboutDropdown(false)
                  setGetInvolvedDropdown(false)
                  setResourcesDropdown(false)
                }}
                onTouchStart={(e) => {
                  e.stopPropagation()
                  setProgramsDropdown(!programsDropdown)
                  setAboutDropdown(false)
                  setGetInvolvedDropdown(false)
                  setResourcesDropdown(false)
                }}
              >
                <span>Programs</span>
                <svg 
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${programsDropdown ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {programsDropdown && (
                <div 
                  className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 backdrop-blur-sm bg-white/95 animate-fade-in"
                  onClick={(e) => e.stopPropagation()}
                  onMouseEnter={() => setProgramsDropdown(true)}
                  onMouseLeave={() => {
                    setTimeout(() => {
                      if (!programsRef.current?.matches(':hover')) {
                        setProgramsDropdown(false)
                      }
                    }, 150)
                  }}
                >
                <DropdownItem 
                  to="/programs#social-work" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Social Work Support
                </DropdownItem>
                <DropdownItem 
                  to="/programs#mental-health" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Mental Health & MHPSS
                </DropdownItem>
                <DropdownItem 
                  to="/programs#child-protection" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Child Protection
                </DropdownItem>
                <DropdownItem 
                  to="/programs#gbv" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  GBV Prevention & Response
                </DropdownItem>
                <DropdownItem 
                  to="/programs#youth" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Youth & Innovation
                </DropdownItem>
                <DropdownItem 
                  to="/programs#community" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Community Empowerment
                </DropdownItem>
                </div>
              )}
            </div>

            <Link 
              to="/impact" 
              className={navLinkClass('/impact')}
              onClick={closeAllDropdowns}
            >
              Impact
              {isActive('/impact') && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"></span>
              )}
            </Link>

            {/* Get Involved Dropdown */}
            <div 
              ref={getInvolvedRef}
              className="relative"
              onMouseEnter={() => setGetInvolvedDropdown(true)}
              onMouseLeave={() => {
                setTimeout(() => {
                  if (!getInvolvedRef.current?.matches(':hover')) {
                    setGetInvolvedDropdown(false)
                  }
                }, 150)
              }}
            >
              <button 
                className={`relative px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  getInvolvedDropdown ? 'text-primary' : 'text-slate-700 hover:text-primary'
                }`}
                onClick={(e) => {
                  e.stopPropagation()
                  setGetInvolvedDropdown(!getInvolvedDropdown)
                  setAboutDropdown(false)
                  setProgramsDropdown(false)
                  setResourcesDropdown(false)
                }}
                onTouchStart={(e) => {
                  e.stopPropagation()
                  setGetInvolvedDropdown(!getInvolvedDropdown)
                  setAboutDropdown(false)
                  setProgramsDropdown(false)
                  setResourcesDropdown(false)
                }}
              >
                <span>Get Involved</span>
                <svg 
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${getInvolvedDropdown ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {getInvolvedDropdown && (
                <div 
                  className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 backdrop-blur-sm bg-white/95 animate-fade-in"
                  onClick={(e) => e.stopPropagation()}
                  onMouseEnter={() => setGetInvolvedDropdown(true)}
                  onMouseLeave={() => {
                    setTimeout(() => {
                      if (!getInvolvedRef.current?.matches(':hover')) {
                        setGetInvolvedDropdown(false)
                      }
                    }, 150)
                  }}
                >
                <DropdownItem 
                  to="/get-involved#volunteer" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Volunteer
                </DropdownItem>
                <DropdownItem 
                  to="/get-involved#partner" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Partner With Us
                </DropdownItem>
                <DropdownItem 
                  to="/get-involved#donate" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Donate
                </DropdownItem>
                <DropdownItem 
                  to="/get-involved#careers" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Careers
                </DropdownItem>
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div 
              ref={resourcesRef}
              className="relative"
              onMouseEnter={() => setResourcesDropdown(true)}
              onMouseLeave={() => {
                setTimeout(() => {
                  if (!resourcesRef.current?.matches(':hover')) {
                    setResourcesDropdown(false)
                  }
                }, 150)
              }}
            >
              <button 
                className={`relative px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                  resourcesDropdown ? 'text-primary' : 'text-slate-700 hover:text-primary'
                }`}
                onClick={(e) => {
                  e.stopPropagation()
                  setResourcesDropdown(!resourcesDropdown)
                  setAboutDropdown(false)
                  setProgramsDropdown(false)
                  setGetInvolvedDropdown(false)
                }}
                onTouchStart={(e) => {
                  e.stopPropagation()
                  setResourcesDropdown(!resourcesDropdown)
                  setAboutDropdown(false)
                  setProgramsDropdown(false)
                  setGetInvolvedDropdown(false)
                }}
              >
                <span>Resources</span>
                <svg 
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${resourcesDropdown ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {resourcesDropdown && (
                <div 
                  className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 backdrop-blur-sm bg-white/95 animate-fade-in"
                  onClick={(e) => e.stopPropagation()}
                  onMouseEnter={() => setResourcesDropdown(true)}
                  onMouseLeave={() => {
                    setTimeout(() => {
                      if (!resourcesRef.current?.matches(':hover')) {
                        setResourcesDropdown(false)
                      }
                    }, 150)
                  }}
                >
                <DropdownItem 
                  to="/resources#stories" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Stories & Blogs
                </DropdownItem>
                <DropdownItem 
                  to="/resources#reports" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Reports & Publications
                </DropdownItem>
                <DropdownItem 
                  to="/resources#news" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  News & Events
                </DropdownItem>
                <DropdownItem 
                  to="/resources#gallery" 
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  }
                  onClick={closeAllDropdowns}
                >
                  Gallery
                </DropdownItem>
                </div>
              )}
            </div>

            <Link 
              to="/contact" 
              className={navLinkClass('/contact')}
              onClick={closeAllDropdowns}
            >
              Contact
              {isActive('/contact') && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"></span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 hover:text-primary transition-all duration-200"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-6 border-t border-gray-100 mt-4 pt-4 animate-fade-in">
            <Link 
              to="/" 
              className={`block py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200 ${
                isActive('/') 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
              }`}
              onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
            >
              Home
            </Link>
            
            <div className="py-1">
              <button 
                className={`flex items-center justify-between w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  aboutDropdown 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
                }`}
                onClick={() => setAboutDropdown(!aboutDropdown)}
              >
                <span>About Us</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${aboutDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {aboutDropdown && (
                <div className="pl-6 space-y-1 mt-1">
                  <Link 
                    to="/about#who-we-are" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Who We Are
                  </Link>
                  <Link 
                    to="/about#mission" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Mission & Vision
                  </Link>
                  <Link 
                    to="/about#approach" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Our Approach
                  </Link>
                </div>
              )}
            </div>

            <div className="py-1">
              <button 
                className={`flex items-center justify-between w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  programsDropdown 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
                }`}
                onClick={() => setProgramsDropdown(!programsDropdown)}
              >
                <span>Programs</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${programsDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {programsDropdown && (
                <div className="pl-6 space-y-1 mt-1">
                  <Link 
                    to="/programs#social-work" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Social Work Support
                  </Link>
                  <Link 
                    to="/programs#mental-health" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Mental Health & MHPSS
                  </Link>
                  <Link 
                    to="/programs#child-protection" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Child Protection
                  </Link>
                  <Link 
                    to="/programs#gbv" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    GBV Prevention & Response
                  </Link>
                  <Link 
                    to="/programs#youth" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Youth & Innovation
                  </Link>
                  <Link 
                    to="/programs#community" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Community Empowerment
                  </Link>
                </div>
              )}
            </div>

            <Link 
              to="/impact" 
              className={`block py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200 ${
                isActive('/impact') 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
              }`}
              onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
            >
              Impact
            </Link>

            <div className="py-1">
              <button 
                className={`flex items-center justify-between w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  getInvolvedDropdown 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
                }`}
                onClick={() => setGetInvolvedDropdown(!getInvolvedDropdown)}
              >
                <span>Get Involved</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${getInvolvedDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {getInvolvedDropdown && (
                <div className="pl-6 space-y-1 mt-1">
                  <Link 
                    to="/get-involved#volunteer" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Volunteer
                  </Link>
                  <Link 
                    to="/get-involved#partner" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Partner With Us
                  </Link>
                  <Link 
                    to="/get-involved#donate" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Donate
                  </Link>
                  <Link 
                    to="/get-involved#careers" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Careers
                  </Link>
                </div>
              )}
            </div>

            <div className="py-1">
              <button 
                className={`flex items-center justify-between w-full py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  resourcesDropdown 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
                }`}
                onClick={() => setResourcesDropdown(!resourcesDropdown)}
              >
                <span>Resources</span>
                <svg className={`w-4 h-4 transition-transform duration-200 ${resourcesDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {resourcesDropdown && (
                <div className="pl-6 space-y-1 mt-1">
                  <Link 
                    to="/resources#stories" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Stories & Blogs
                  </Link>
                  <Link 
                    to="/resources#reports" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Reports & Publications
                  </Link>
                  <Link 
                    to="/resources#news" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    News & Events
                  </Link>
                  <Link 
                    to="/resources#gallery" 
                    className="block py-2 px-4 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-200" 
                    onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
                  >
                    Gallery
                  </Link>
                </div>
              )}
            </div>

            <Link 
              to="/contact" 
              className={`block py-3 px-4 rounded-lg font-semibold text-sm transition-all duration-200 ${
                isActive('/contact') 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
              }`}
              onClick={() => { setMobileMenuOpen(false); closeAllDropdowns(); }}
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
