'use client'

import React, { useState } from 'react'

const categories = ['All', 'Full-Stack', 'Frontend', 'Mobile', 'Backend']

export function ProjectFilter() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  return (
    <div className="flex flex-wrap justify-center gap-2 mb-12">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            selectedCategory === category
              ? 'bg-primary-blue text-white shadow-md'
              : 'bg-white dark:bg-gray-800 text-text-secondary dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
