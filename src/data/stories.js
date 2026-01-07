import s1Image from '../img/s1.jpg'
import s2Image from '../img/s2.jpg'
import s3Image from '../img/s3.jpg'
import s4Image from '../img/s4.jpg'

export const impactStories = [
  {
    id: 1,
    title: 'Youth Innovation Hub Success',
    quote: 'The SSIN Youth Innovation Lab gave me the skills and confidence to start my own business. Today, I employ five other young people.',
    tag: 'Youth Empowerment',
    author: 'Ahmed M., Mogadishu',
    image: s1Image,
    category: 'Youth Development',
    date: '2024-03-15',
    featured: true
  },
  {
    id: 2,
    title: 'Mental Health Support Transformation',
    quote: 'Through SSIN\'s MHPSS program, our community now has access to mental health services. The impact on families has been profound.',
    tag: 'Mental Health',
    author: 'Amina H., Social Worker',
    image: s2Image,
    category: 'Health & Wellness',
    date: '2024-02-20',
    featured: true
  },
  {
    id: 3,
    title: 'Community-Led Child Protection',
    quote: 'With SSIN\'s support, we established a community child protection committee that has helped over 200 children access education and safety.',
    tag: 'Child Protection',
    author: 'Fatima K., Community Leader',
    image: s3Image,
    category: 'Child Protection',
    date: '2024-01-10',
    featured: true
  },
  {
    id: 4,
    title: 'Training Program Graduates',
    quote: 'SSIN\'s comprehensive training programs have empowered us with new skills and knowledge. We are now better equipped to serve our communities.',
    tag: 'Capacity Building',
    author: 'Training Program Graduates',
    image: s4Image,
    category: 'Capacity Building',
    date: '2024-04-05',
    featured: false
  },
  {
    id: 5,
    title: 'Transforming Lives Through Social Work',
    quote: 'SSIN\'s training programs transformed my practice. I now have the tools and network to serve my community more effectively.',
    tag: 'Capacity Building',
    author: 'Hassan A., Social Worker',
    image: s1Image,
    category: 'Capacity Building',
    date: '2024-03-01',
    featured: false
  },
  {
    id: 6,
    title: 'Youth Leading Change',
    quote: 'The Youth Innovation Lab didn\'t just teach us skills—it gave us a platform to create real solutions for our communities.',
    tag: 'Youth Empowerment',
    author: 'Khadija M., Youth Leader',
    image: s2Image,
    category: 'Youth Development',
    date: '2024-02-15',
    featured: false
  }
]

export const getStoryById = (id) => impactStories.find(s => s.id === id)
export const getFeaturedStories = () => impactStories.filter(s => s.featured)
export const getStoriesByCategory = (category) => impactStories.filter(s => s.category === category)
export const getRecentStories = (limit = 3) => impactStories.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, limit)

