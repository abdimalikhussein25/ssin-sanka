import img1Image from '../img/img1.jpg'
import img2Image from '../img/img2.jpg'
import img3Image from '../img/img3.jpg'
import p5Image from '../img/p5.jpg'
import p6Image from '../img/p6.jpg'
import s4Image from '../img/s4.jpg'

export const resources = {
  stories: [
    {
      id: 1,
      title: 'Community Resilience in Times of Crisis',
      description: 'How SSIN-supported communities adapted and thrived during challenging periods.',
      category: 'Stories & Blogs',
      date: '2024-03-15',
      image: img1Image,
      slug: 'community-resilience-crisis',
      tags: ['Community', 'Resilience', 'Crisis Response']
    },
    {
      id: 2,
      title: 'Youth Innovation: Success Stories from the Lab',
      description: 'Inspiring stories of young entrepreneurs who launched successful initiatives.',
      category: 'Stories & Blogs',
      date: '2024-02-20',
      image: img2Image,
      slug: 'youth-innovation-success',
      tags: ['Youth', 'Innovation', 'Entrepreneurship']
    },
    {
      id: 3,
      title: 'Mental Health Support: Breaking the Stigma',
      description: 'A look at how community-based mental health programs are transforming lives.',
      category: 'Stories & Blogs',
      date: '2024-01-10',
      image: img3Image,
      slug: 'mental-health-stigma',
      tags: ['Mental Health', 'Community', 'Awareness']
    }
  ],
  reports: [
    {
      id: 1,
      title: 'Annual Impact Report 2023',
      description: 'Comprehensive overview of SSIN\'s programs, impact, and achievements in 2023.',
      category: 'Reports & Publications',
      date: '2023-12-01',
      image: img1Image,
      slug: 'annual-impact-report-2023',
      tags: ['Annual Report', 'Impact', '2023'],
      downloadUrl: '#'
    },
    {
      id: 2,
      title: 'Social Work Capacity Building: Lessons Learned',
      description: 'Research findings and recommendations from our social work training programs.',
      category: 'Reports & Publications',
      date: '2023-11-15',
      image: img2Image,
      slug: 'social-work-capacity-building',
      tags: ['Research', 'Capacity Building', 'Social Work'],
      downloadUrl: '#'
    },
    {
      id: 3,
      title: 'Community Empowerment Best Practices',
      description: 'A guide to effective community-led development approaches.',
      category: 'Reports & Publications',
      date: '2023-10-20',
      image: img3Image,
      slug: 'community-empowerment-best-practices',
      tags: ['Best Practices', 'Community', 'Empowerment'],
      downloadUrl: '#'
    }
  ],
  news: [
    {
      id: 1,
      title: 'SSIN Launches New Youth Innovation Hub',
      description: 'New facility opens in Mogadishu to support young entrepreneurs and innovators.',
      category: 'News & Events',
      date: '2024-04-10',
      image: p5Image,
      slug: 'youth-innovation-hub-launch',
      tags: ['Launch', 'Youth', 'Innovation'],
      location: 'Mogadishu'
    },
    {
      id: 2,
      title: 'Partnership Agreement Signed with UN Agency',
      description: 'SSIN partners with UN to expand mental health services across Somalia.',
      category: 'News & Events',
      date: '2024-03-20',
      image: p6Image,
      slug: 'un-partnership-agreement',
      tags: ['Partnership', 'UN', 'Mental Health'],
      location: 'Mogadishu'
    },
    {
      id: 3,
      title: 'Community Leaders Training Program Graduation',
      description: '50 community leaders complete intensive training program on child protection.',
      category: 'News & Events',
      date: '2024-02-15',
      image: s4Image,
      slug: 'community-leaders-graduation',
      tags: ['Training', 'Graduation', 'Child Protection'],
      location: 'Galkayo'
    }
  ]
}

export const getAllResources = () => {
  return [
    ...resources.stories,
    ...resources.reports,
    ...resources.news
  ]
}

export const getResourcesByCategory = (category) => {
  return getAllResources().filter(r => r.category === category)
}

export const getResourceBySlug = (slug) => {
  return getAllResources().find(r => r.slug === slug)
}

export const searchResources = (query) => {
  const lowerQuery = query.toLowerCase()
  return getAllResources().filter(r => 
    r.title.toLowerCase().includes(lowerQuery) ||
    r.description.toLowerCase().includes(lowerQuery) ||
    r.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}

