import React from 'react'
import { ProjectGrid } from '@/components/sections/project-grid'
import { ProjectFilter } from '@/components/sections/project-filter'

export const metadata = {
  title: 'Projects - Lei Zhang',
  description: 'Explore my portfolio of web development projects, featuring full-stack applications built with modern technologies.',
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mb-6">
            My Projects
          </h1>
          <p className="text-lg text-text-secondary dark:text-gray-300 max-w-2xl mx-auto">
            A collection of projects I&apos;ve worked on, ranging from full-stack web applications 
            to mobile apps and open-source contributions.
          </p>
        </div>
        
        <ProjectFilter />
        <ProjectGrid />
      </div>
    </div>
  )
}
