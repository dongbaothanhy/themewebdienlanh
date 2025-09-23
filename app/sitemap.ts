import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://dienlanhthanhtu.com'
  const currentDate = new Date()
  
  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/may-lanh`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tu-lanh`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/may-giat`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/nuoc-nong-nang-luong-mat-troi`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/dien-dan-dung`,
      lastModified: currentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
  ]

  // Service area pages (for local SEO)
  const serviceAreas = [
    'binh-phuoc',
    'dong-xoai', 
    'dong-phu',
    'thuan-phu',
    'dong-tien'
  ]

  const serviceAreaPages = serviceAreas.map(area => ({
    url: `${baseUrl}/khu-vuc/${area}`,
    lastModified: currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  // Service combination pages for SEO
  const services = ['may-lanh', 'tu-lanh', 'may-giat']
  const serviceCombinations = []
  
  for (const service of services) {
    for (const area of serviceAreas) {
      serviceCombinations.push({
        url: `${baseUrl}/${service}/${area}`,
        lastModified: currentDate,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })
    }
  }

  return [
    ...staticPages,
    ...serviceAreaPages,
    ...serviceCombinations
  ]
}