export const contactInfo = [
  {
    id: 1,
    type: 'general',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'General Enquiries',
    description: 'For general questions and information about SSIN',
    email: 'info@ssin.org',
    phone: '+252 61 123 4567',
    available: 'Mon-Fri, 9AM-5PM'
  },
  {
    id: 2,
    type: 'partnerships',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Partnerships & Donors',
    description: 'For partnership opportunities and donation inquiries',
    email: 'partnerships@ssin.org',
    phone: '+252 61 123 4568',
    available: 'Mon-Fri, 9AM-5PM'
  },
  {
    id: 3,
    type: 'media',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
      </svg>
    ),
    title: 'Media & Communications',
    description: 'For media inquiries and press requests',
    email: 'media@ssin.org',
    phone: '+252 61 123 4569',
    available: 'Mon-Fri, 9AM-5PM'
  }
]

export const officeLocations = [
  {
    id: 1,
    city: 'Mogadishu',
    address: 'Wadajir District, Mogadishu, Somalia',
    isHeadquarters: true
  },
  {
    id: 2,
    city: 'Galkayo',
    address: 'Galkayo, Mudug Region, Somalia',
    isHeadquarters: false
  },
  {
    id: 3,
    city: 'Hargeisa',
    address: 'Hargeisa, Woqooyi Galbeed, Somalia',
    isHeadquarters: false
  }
]

