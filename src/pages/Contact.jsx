import { useState } from 'react'
import PageHeader from '../components/layout/PageHeader'
import { contactInfo, officeLocations } from '../data/contact'
import img1Image from '../img/img1.jpg'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
    contactType: 'general'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({
      name: '',
      email: '',
      organization: '',
      subject: '',
      message: '',
      contactType: 'general'
    })
    alert('Thank you for your message! We will get back to you soon.')
  }

  return (
    <div>
      <PageHeader 
        title="Get in Touch" 
        subtitle="We'd love to hear from you. Reach out for collaboration, support, or partnerships."
      />

      {/* Contact Intro */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <p className="text-sm text-slate-600 leading-relaxed">
              Whether you're interested in partnering with us, volunteering, making a donation, 
              or simply want to learn more about our work, we're here to help. Get in touch through 
              any of the channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactInfo.map((contact, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-all duration-300 border border-gray-200 hover:border-primary/40 opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                  {contact.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{contact.title}</h3>
                <p className="text-sm text-slate-600 mb-4">
                  {contact.description}
                </p>
                <div className="space-y-2">
                  <a href={`mailto:${contact.email}`} className="block text-icon-color hover:text-primary font-medium text-sm">
                    {contact.email}
                  </a>
                  {contact.phone && (
                    <a href={`tel:${contact.phone}`} className="block text-slate-600 hover:text-primary text-sm">
                      {contact.phone}
                    </a>
                  )}
                  {contact.available && (
                    <p className="text-xs text-slate-500">{contact.available}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="inline-block mb-3">
              <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
                Our Offices
              </span>
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-800 mb-3">
              Visit Us
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-sm">
              We have offices across Somalia to serve communities better.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {officeLocations.map((office, index) => (
              <div 
                key={office.id}
                className="bg-gradient-to-br from-slate-50 to-white rounded-xl shadow-sm p-6 border border-gray-200 hover:border-primary/40 hover:shadow-md transition-all duration-300 opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-slate-800">{office.city}</h3>
                      {office.isHeadquarters && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-semibold">
                          HQ
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600">{office.address}</p>
                    <a 
                      href={`https://maps.google.com/?q=${encodeURIComponent(office.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-icon-color hover:text-primary text-sm font-medium mt-3 transition-colors"
                    >
                      <span>View on Map</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Image Side */}
            <div className="relative rounded-xl overflow-hidden shadow-lg h-full min-h-[500px] hidden lg:block">
              <img 
                src={img1Image} 
                alt="Contact SSIN" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2">Let's Work Together</h3>
                <p className="text-white/90 text-sm">Join us in creating lasting social impact</p>
              </div>
            </div>

            {/* Form Side */}
            <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl shadow-sm p-8 border border-gray-200">
              <div className="mb-6">
                <div className="inline-block mb-3">
                  <span className="text-primary text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm">
                    Send Us a Message
                  </span>
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-800 mb-2">
                  Get in Touch
                </h2>
                <p className="text-sm text-slate-600">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-800 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-800 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="organization" className="block text-sm font-medium text-slate-800 mb-2">
                    Organization (Optional)
                  </label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                    placeholder="Your organization"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-800 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                    placeholder="What is this regarding?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-800 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0d6a9a] transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
