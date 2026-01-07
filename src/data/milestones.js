export const milestones = [
  {
    id: 1,
    year: '2022',
    event: 'SSIN launched with initial network of 50 social workers',
    quarter: 'Q1',
    achievements: ['Network established', '50 social workers onboarded', 'First programs launched']
  },
  {
    id: 2,
    year: '2023',
    event: 'Youth initiatives expanded, reaching 5,000+ young people',
    quarter: 'Q2',
    achievements: ['Youth Innovation Lab launched', '5,000+ youth reached', '10 youth-led projects']
  },
  {
    id: 3,
    year: '2023',
    event: 'Partnership with 20+ organizations established',
    quarter: 'Q3',
    achievements: ['20+ partnerships formed', 'Resource sharing network created', 'Collaborative programs launched']
  },
  {
    id: 4,
    year: '2024',
    event: 'Community empowerment programs launched in 8 regions',
    quarter: 'Q1',
    achievements: ['8 regions covered', 'Community committees established', 'Local capacity built']
  },
  {
    id: 5,
    year: '2024',
    event: 'Mental health services scaled to reach 3,000+ beneficiaries',
    quarter: 'Q2',
    achievements: ['MHPSS programs expanded', '3,000+ beneficiaries reached', 'Community health workers trained']
  }
]

export const getMilestonesByYear = (year) => milestones.filter(m => m.year === year)
export const getRecentMilestones = (limit = 5) => milestones.slice(-limit).reverse()

