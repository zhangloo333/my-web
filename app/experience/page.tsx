import React from 'react'
import { ExperienceTimeline } from '@/components/sections/experience-timeline'

export const metadata = {
  title: 'Experience - Lei Zhang',
  description: 'Professional experience and work history of Lei Zhang, Full-Stack Developer.',
}

export default function ExperiencePage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mb-6">
            Professional Experience
          </h1>
          <p className="text-lg text-text-secondary dark:text-gray-300 max-w-2xl mx-auto">
            My journey as a developer, from early career to current roles, 
            showcasing growth and achievements in web development.
          </p>
        </div>
        
        <ExperienceTimeline />
      </div>
    </div>
  )
}
