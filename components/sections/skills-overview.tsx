import React from 'react'
import Link from 'next/link'

const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vue.js'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Tools & DevOps',
    icon: '🛠️',
    skills: ['Git', 'Docker', 'AWS', 'Vercel', 'Linux'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Mobile & Other',
    icon: '📱',
    skills: ['React Native', 'Flutter', 'GraphQL', 'REST APIs', 'Testing'],
    color: 'from-orange-500 to-red-500',
  },
]

export function SkillsOverview() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-lg text-text-secondary dark:text-gray-300 max-w-2xl mx-auto">
            I work with a diverse set of technologies to build scalable, performant applications
            that deliver exceptional user experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 card-hover"
            >
              {/* Category Header */}
              <div className="text-center mb-6">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center text-2xl`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-text-primary dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-text-secondary dark:text-gray-300 text-center"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/skills"
            className="inline-flex items-center text-primary-blue hover:text-blue-700 font-semibold"
          >
            View Detailed Skills
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
