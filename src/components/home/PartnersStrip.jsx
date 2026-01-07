function PartnersStrip() {
  const partners = [
    { name: 'UN Agencies', type: 'International' },
    { name: 'Local NGOs', type: 'Community' },
    { name: 'Government', type: 'Public Sector' },
    { name: 'Donors', type: 'Funding' },
    { name: 'Universities', type: 'Academic' },
    { name: 'Community Groups', type: 'Grassroots' }
  ]

  return (
    <section className="py-12 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-block mb-3">
            <span className="text-primary text-xs font-bold uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-full shadow-sm">
              Our Partners
            </span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-800 mb-2">
            Trusted by Local and International Partners
          </h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto">
            We collaborate with a diverse network of organizations committed to creating positive social impact across Somalia.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-white rounded-xl border border-gray-200 p-6 h-24 flex flex-col items-center justify-center hover:border-primary/40 hover:shadow-sm transition-all duration-300 opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'forwards' }}
            >
              <div className="text-center">
                <div className="text-xs font-semibold text-slate-800 mb-1">{partner.name}</div>
                <div className="text-xs text-slate-500">{partner.type}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <p className="text-sm text-slate-600">
            Interested in partnering with us?{' '}
            <a href="/contact" className="text-primary hover:text-[#0d6a9a] font-semibold transition-colors">
              Get in touch
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default PartnersStrip

