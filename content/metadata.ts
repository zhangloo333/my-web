import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Lei Zhang - Software Engineer',
    description: 'Personal website of Lei Zhang, a Full-Stack Developer based in Kirkland, WA. Showcasing projects, experience, and skills in web development.',
    keywords: ['Lei Zhang', 'Full-Stack engineer', 'Frontend engineer', 'React', 'Next.js', 'TypeScript', 'Web Development'],
    authors: [{ name: 'Lei Zhang', url: 'https://leizhang.dev' }],
    creator: 'Lei Zhang',
    publisher: 'Lei Zhang',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    metadataBase: new URL('https://leizhang.dev'),
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title: 'Lei Zhang - Full-Stack Developer',
      description: 'Personal website of Lei Zhang, a Full-Stack Developer based in Kirkland, WA.',
      url: 'https://leizhang.dev',
      siteName: 'Lei Zhang Portfolio',
      type: 'website',
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Lei Zhang - Full-Stack Developer',
      description: 'Personal website of Lei Zhang, a Full-Stack Developer based in Kirkland, WA.',
      creator: '@leizhang',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }