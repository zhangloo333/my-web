import React from 'react'
import { SkillsGrid } from '@/components/sections/skills-grid'

export const metadata = {
  title: 'Skills - Lei Zhang',
  description: 'Technical skills and expertise of Lei Zhang in full-stack web development.',
}

export default function SkillsPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mb-6">
            Skills & Technologies
          </h1>
          <p className="text-lg text-text-secondary dark:text-gray-300 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills, tools, and technologies 
            I use to build modern web applications.
          </p>
        </div>
        
        <SkillsGrid />
      </div>
    </div>
  )
}
