import React from 'react'

const experiences = [
  {
    id: 1,
    title: 'Senior Full-Stack Developer',
    company: 'Google (Contractor)',
    location: 'Mountain View, CA',
    period: '2022 - Present',
    type: 'Contract',
    description: 'Working on large-scale web applications and contributing to internal tools development.',
    achievements: [
      'Developed and maintained React-based web applications serving millions of users',
      'Optimized application performance resulting in 30% faster load times',
      'Collaborated with cross-functional teams to deliver high-quality features',
      'Implemented automated testing strategies improving code coverage to 95%',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'GCP'],
  },
  {
    id: 2,
    title: 'Frontend Developer',
    company: 'Pro-Tek Consulting',
    location: 'Seattle, WA',
    period: '2020 - 2022',
    type: 'Full-time',
    description: 'Led frontend development for client projects and internal applications.',
    achievements: [
      'Built responsive web applications for 15+ clients across various industries',
      'Implemented modern UI/UX designs using React and Vue.js',
      'Reduced development time by 40% through component reusability',
      'Mentored 3 junior developers and conducted code reviews',
    ],
    technologies: ['React', 'Vue.js', 'JavaScript', 'Sass', 'Webpack'],
  },
  {
    id: 3,
    title: 'Web Developer',
    company: 'IVIDIA Technologies',
    location: 'Bellevue, WA',
    period: '2019 - 2020',
    type: 'Full-time',
    description: 'Full-stack development of e-commerce and business applications.',
    achievements: [
      'Developed e-commerce platform handling $2M+ in annual transactions',
      'Built RESTful APIs and database schemas for multiple projects',
      'Integrated third-party services including payment gateways and analytics',
      'Maintained 99.9% uptime for production applications',
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'Bootstrap'],
  },
  {
    id: 4,
    title: 'Junior Developer',
    company: 'Zhengzhou Grain College',
    location: 'Zhengzhou, China',
    period: '2018 - 2019',
    type: 'Full-time',
    description: 'Silo engineering software development and data management systems.',
    achievements: [
      'Developed desktop applications for grain silo management',
      'Created data visualization tools for engineering analysis',
      'Automated manual processes saving 20+ hours per week',
      'Collaborated with engineering teams to translate requirements into software solutions',
    ],
    technologies: ['C#', '.NET', 'SQL Server', 'WPF', 'Excel'],
  },
]

export function ExperienceTimeline() {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600"></div>
      
      <div className="space-y-12">
        {experiences.map((experience) => (
          <div key={experience.id} className="relative pl-20">
            {/* Timeline dot */}
            <div className="absolute left-6 w-4 h-4 bg-primary-blue rounded-full border-4 border-white dark:border-gray-900 shadow-lg"></div>
            
            {/* Experience card */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-text-primary dark:text-white">
                    {experience.title}
                  </h3>
                  <p className="text-lg text-primary-blue font-medium">
                    {experience.company}
                  </p>
                  <p className="text-text-secondary dark:text-gray-300">
                    {experience.location}
                  </p>
                </div>
                <div className="flex flex-col md:items-end mt-2 md:mt-0">
                  <span className="text-text-secondary dark:text-gray-300 font-medium">
                    {experience.period}
                  </span>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm mt-1 ${
                    experience.type === 'Contract' 
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                      : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                  }`}>
                    {experience.type}
                  </span>
                </div>
              </div>
              
              <p className="text-text-secondary dark:text-gray-300 mb-4">
                {experience.description}
              </p>
              
              {/* Achievements */}
              <div className="mb-4">
                <h4 className="font-semibold text-text-primary dark:text-white mb-2">
                  Key Achievements:
                </h4>
                <ul className="space-y-1">
                  {experience.achievements.map((achievement, achievementIndex) => (
                    <li key={achievementIndex} className="flex items-start">
                      <span className="text-primary-blue mr-2">•</span>
                      <span className="text-text-secondary dark:text-gray-300 text-sm">
                        {achievement}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Technologies */}
              <div>
                <h4 className="font-semibold text-text-primary dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-primary-blue text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
