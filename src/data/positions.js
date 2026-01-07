export const jobPositions = [
  {
    id: 1,
    title: 'Program Coordinator - Mental Health',
    location: 'Mogadishu',
    type: 'Full-time',
    department: 'Programs',
    category: 'Mental Health',
    postedDate: '2024-04-01',
    closingDate: '2024-05-01',
    description: 'We are seeking an experienced Program Coordinator to lead our Mental Health and Psychosocial Support (MHPSS) programs.',
    requirements: [
      'Bachelor\'s degree in Psychology, Social Work, or related field',
      'Minimum 3 years experience in MHPSS programming',
      'Strong project management skills',
      'Excellent communication skills'
    ],
    status: 'open'
  },
  {
    id: 2,
    title: 'Community Engagement Officer',
    location: 'Galkayo',
    type: 'Full-time',
    department: 'Programs',
    category: 'Community Development',
    postedDate: '2024-04-05',
    closingDate: '2024-05-05',
    description: 'Join our team as a Community Engagement Officer to strengthen relationships with local communities.',
    requirements: [
      'Degree in Social Work, Community Development, or related field',
      '2+ years experience in community engagement',
      'Fluency in Somali and English',
      'Strong interpersonal skills'
    ],
    status: 'open'
  },
  {
    id: 3,
    title: 'Youth Program Assistant',
    location: 'Hargeisa',
    type: 'Part-time',
    department: 'Programs',
    category: 'Youth Development',
    postedDate: '2024-04-10',
    closingDate: '2024-05-10',
    description: 'Support our Youth & Innovation programs by assisting with program implementation and youth engagement.',
    requirements: [
      'Diploma or degree in relevant field',
      'Experience working with youth',
      'Passion for innovation and entrepreneurship',
      'Good organizational skills'
    ],
    status: 'open'
  }
]

export const getOpenPositions = () => jobPositions.filter(p => p.status === 'open')
export const getPositionsByLocation = (location) => jobPositions.filter(p => p.location === location)
export const getPositionsByCategory = (category) => jobPositions.filter(p => p.category === category)

