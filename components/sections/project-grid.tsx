'use client'

import React from 'react'
import Link from 'next/link'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with user authentication, payment processing, and admin dashboard.',
    longDescription: 'Built with Next.js, TypeScript, Stripe, and PostgreSQL. Features include product catalog, shopping cart, order management, and real-time inventory tracking.',
    image: '/images/projects/ecommerce.jpg',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Tailwind CSS'],
    category: 'Full-Stack',
    liveUrl: 'https://ecommerce-demo.leizhang.dev',
    githubUrl: 'https://github.com/leizhang/ecommerce-platform',
    slug: 'ecommerce-platform',
    featured: true,
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates and team features.',
    longDescription: 'Real-time collaboration tool built with React, Node.js, and Socket.io. Includes project boards, task assignments, deadline tracking, and team chat.',
    image: '/images/projects/taskmanager.jpg',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
    category: 'Full-Stack',
    liveUrl: 'https://taskmanager.leizhang.dev',
    githubUrl: 'https://github.com/leizhang/task-manager',
    slug: 'task-management-app',
    featured: true,
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'An interactive weather dashboard with data visualization and location-based forecasts.',
    longDescription: 'Interactive weather application with beautiful data visualizations. Built with Vue.js, D3.js, and integrates with multiple weather APIs for accurate forecasting.',
    image: '/images/projects/weather.jpg',
    technologies: ['Vue.js', 'D3.js', 'Express', 'Weather API', 'Chart.js'],
    category: 'Frontend',
    liveUrl: 'https://weather.leizhang.dev',
    githubUrl: 'https://github.com/leizhang/weather-dashboard',
    slug: 'weather-dashboard',
    featured: true,
  },
  {
    id: 4,
    title: 'Blog Engine',
    description: 'A modern blog platform with markdown support and content management.',
    longDescription: 'Full-featured blog platform with markdown editor, comment system, and SEO optimization. Built with Next.js and includes admin dashboard for content management.',
    image: '/images/projects/blog.jpg',
    technologies: ['Next.js', 'MDX', 'Prisma', 'PostgreSQL', 'Vercel'],
    category: 'Full-Stack',
    liveUrl: 'https://blog.leizhang.dev',
    githubUrl: 'https://github.com/leizhang/blog-engine',
    slug: 'blog-engine',
    featured: false,
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description: 'A responsive portfolio website built with modern web technologies.',
    longDescription: 'This very website! Built with Next.js, TypeScript, and Tailwind CSS. Features dark mode, responsive design, and optimized performance.',
    image: '/images/projects/portfolio.jpg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    category: 'Frontend',
    liveUrl: 'https://leizhang.dev',
    githubUrl: 'https://github.com/leizhang/personal-website',
    slug: 'portfolio-website',
    featured: false,
  },
  {
    id: 6,
    title: 'Mobile App - Expense Tracker',
    description: 'A React Native app for tracking personal expenses with data visualization.',
    longDescription: 'Cross-platform mobile application for expense tracking. Features include receipt scanning, category management, budget alerts, and spending analytics.',
    image: '/images/projects/mobile-app.jpg',
    technologies: ['React Native', 'Expo', 'Firebase', 'Chart.js'],
    category: 'Mobile',
    liveUrl: 'https://apps.apple.com/app/expense-tracker',
    githubUrl: 'https://github.com/leizhang/expense-tracker',
    slug: 'expense-tracker-app',
    featured: false,
  },
]

interface ProjectGridProps {
  selectedCategory?: string
}

export function ProjectGrid({ selectedCategory = 'All' }: ProjectGridProps) {
  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {filteredProjects.map((project) => (
        <div
          key={project.id}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
        >
          {/* Project Image */}
          <div className="h-48 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center relative">
            <div className="text-6xl font-bold text-gray-400 dark:text-gray-500">
              {project.title.charAt(0)}
            </div>
            {project.featured && (
              <div className="absolute top-2 right-2 bg-primary-blue text-white px-2 py-1 rounded-full text-xs font-semibold">
                Featured
              </div>
            )}
          </div>

          {/* Project Content */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-semibold text-text-primary dark:text-white">
                {project.title}
              </h3>
              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs text-text-secondary dark:text-gray-300 rounded">
                {project.category}
              </span>
            </div>
            
            <p className="text-text-secondary dark:text-gray-300 mb-4 line-clamp-3">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-primary-blue text-xs rounded-full"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-text-secondary dark:text-gray-300 text-xs rounded-full">
                  +{project.technologies.length - 3} more
                </span>
              )}
            </div>

            {/* Project Links */}
            <div className="flex gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-primary-blue hover:text-blue-700 font-medium text-sm"
              >
                Live Demo
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
                </svg>
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-text-secondary dark:text-gray-300 hover:text-text-primary dark:hover:text-white font-medium text-sm"
              >
                GitHub
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <Link
                href={`/projects/${project.slug}`}
                className="flex items-center text-text-secondary dark:text-gray-300 hover:text-text-primary dark:hover:text-white font-medium text-sm"
              >
                Details
                <svg className="w-4 h-4 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
