import p1Image from '../img/p1.jpg'
import p2Image from '../img/p2.jpg'
import p3Image from '../img/p3.jpg'
import p4Image from '../img/p4.jpg'
import p5Image from '../img/p5.jpg'
import p6Image from '../img/p6.jpg'

export const programs = [
  {
    id: 'social-work',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Social Work Support Services',
    description: 'Comprehensive support and capacity building for social workers across Somalia, including training, mentorship, and professional development opportunities.',
    activities: [
      'Professional development workshops',
      'Peer support networks',
      'Resource sharing and best practices',
      'Advocacy for social work recognition'
    ],
    image: p1Image,
    category: 'Capacity Building',
    status: 'active',
    regions: ['Mogadishu', 'Galkayo', 'Hargeisa', 'Kismayo'],
    beneficiaries: 2500
  },
  {
    id: 'mental-health',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Mental Health & Psychosocial Support (MHPSS)',
    description: 'Delivering accessible mental health services and psychosocial support to communities affected by conflict, displacement, and trauma.',
    activities: [
      'Community-based counseling services',
      'Mental health awareness campaigns',
      'Training for community health workers',
      'Support groups and peer networks'
    ],
    image: p2Image,
    category: 'Health & Wellness',
    status: 'active',
    regions: ['Mogadishu', 'Baidoa', 'Garowe', 'Bosaso'],
    beneficiaries: 3000
  },
  {
    id: 'child-protection',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: 'Child Protection Programs',
    description: 'Protecting vulnerable children through prevention, response, and advocacy, ensuring their rights and safety are prioritized.',
    activities: [
      'Child protection committees',
      'Safe spaces for children',
      'Education and awareness programs',
      'Case management and referral systems'
    ],
    image: p3Image,
    category: 'Child Protection',
    status: 'active',
    regions: ['Mogadishu', 'Galkayo', 'Hargeisa', 'Kismayo', 'Baidoa'],
    beneficiaries: 2000
  },
  {
    id: 'gbv',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    title: 'GBV Prevention and Response',
    description: 'Comprehensive programs to prevent gender-based violence and provide support services to survivors, including legal aid and psychosocial support.',
    activities: [
      'GBV awareness and prevention',
      'Survivor support services',
      'Legal aid and advocacy',
      'Community engagement initiatives'
    ],
    image: p4Image,
    category: 'Gender Equality',
    status: 'active',
    regions: ['Mogadishu', 'Galkayo', 'Hargeisa', 'Garowe'],
    beneficiaries: 1500
  },
  {
    id: 'community',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Community Empowerment',
    description: 'Building resilient communities through economic empowerment, skills development, and sustainable livelihood programs.',
    activities: [
      'Vocational training programs',
      'Microfinance and savings groups',
      'Community-led development projects',
      'Leadership and governance training'
    ],
    image: p5Image,
    category: 'Economic Development',
    status: 'active',
    regions: ['Mogadishu', 'Galkayo', 'Hargeisa', 'Kismayo', 'Baidoa', 'Garowe', 'Bosaso', 'Beledweyne'],
    beneficiaries: 4000
  },
  {
    id: 'youth',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Youth & Innovation',
    description: 'Empowering young Somalis through innovation labs, entrepreneurship training, and opportunities to lead change in their communities.',
    activities: [
      'Innovation and entrepreneurship labs',
      'Digital skills training',
      'Youth leadership programs',
      'Startup incubation and support'
    ],
    image: p6Image,
    category: 'Youth Development',
    status: 'active',
    regions: ['Mogadishu', 'Hargeisa', 'Galkayo'],
    beneficiaries: 5000
  }
]

export const getProgramById = (id) => programs.find(p => p.id === id)
export const getProgramsByCategory = (category) => programs.filter(p => p.category === category)
export const getProgramsByRegion = (region) => programs.filter(p => p.regions.includes(region))
export const getActivePrograms = () => programs.filter(p => p.status === 'active')

