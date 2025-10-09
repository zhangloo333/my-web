import React from 'react'

const skillCategories = [
  {
    title: 'Frontend Technologies',
    icon: '🎨',
    skills: [
      { name: 'React', level: 95, description: 'Advanced knowledge with hooks, context, and performance optimization' },
      { name: 'Next.js', level: 90, description: 'App Router, SSG, SSR, and API routes' },
      { name: 'TypeScript', level: 88, description: 'Strong typing, interfaces, and advanced features' },
      { name: 'Tailwind CSS', level: 85, description: 'Utility-first CSS framework and responsive design' },
      { name: 'JavaScript (ES6+)', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'GraphQL', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'REST APIs', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Webpack', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Rollup', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Vite', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Webpack', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Rollup', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Vite', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Cypress', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Jest', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Playwright', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Checkly', level: 92, description: 'Modern JavaScript features and best practices' },
      { name: 'Figma', level: 92, description: 'Modern JavaScript features and best practices' },
    ],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Backend Technologies',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 85, description: 'Express, APIs, middleware, and performance optimization' },
      { name: 'Python', level: 80, description: 'Django, Flask, and data processing' },
      { name: 'Java', level: 80, description: 'Django, Flask, and data processing' },
      { name: 'Go', level: 80, description: 'Django, Flask, and data processing' },
      { name: 'PostgreSQL', level: 82, description: 'Complex queries, optimization, and database design' },
      { name: 'MySQL', level: 82, description: 'Complex queries, optimization, and database design' },
      { name: 'OLAP', level: 82, description: 'Complex queries, optimization, and database design' },
      { name: 'Kusto', level: 82, description: 'Complex queries, optimization, and database design' },
      { name: 'MongoDB', level: 78, description: 'NoSQL design patterns and aggregation' },
      { name: 'Neo4j', level: 78, description: 'NoSQL design patterns and aggregation' },
      { name: 'Couchbase', level: 78, description: 'NoSQL design patterns and aggregation' },
      { name: 'GraphQL', level: 75, description: 'Schema design, resolvers, and Apollo' },
      { name: 'REST APIs', level: 90, description: 'RESTful design principles and documentation' },
    ],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Tools & DevOps',
    icon: '🛠️',
    skills: [
      { name: 'Git & GitHub', level: 90, description: 'Version control, branching strategies, and collaboration' },
      { name: 'Docker', level: 75, description: 'Containerization and multi-stage builds' },
      { name: 'AWS', level: 70, description: 'EC2, S3, Lambda, and basic cloud architecture' },
      { name: 'Vercel', level: 85, description: 'Deployment, serverless functions, and edge' },
      { name: 'Linux/Unix', level: 80, description: 'Command line, scripting, and server management' },
      { name: 'CI/CD', level: 75, description: 'GitHub Actions, automated testing, and deployment' },
    ],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Data/ML/AI & Data Engineering',
    icon: '📱',
    skills: [
      { name: 'Python', level: 70, description: 'Cross-platform mobile development' },
      { name: 'Hive', level: 65, description: 'Dart language and widget-based UI' },
      { name: 'Spark', level: 82, description: 'Jest, Cypress, unit and integration testing' },
      { name: 'TensorFlow', level: 75, description: 'Module bundling and build optimization' },
      { name: 'Power BI', level: 80, description: 'UI/UX design and prototyping' },
      { name: 'Tableau', level: 85, description: 'Project management and team collaboration' },
      { name: 'Tableau', level: 85, description: 'Project management and team collaboration' },
      { name: 'Airflow', level: 85, description: 'Project management and team collaboration' },
      { name: 'Pytorch', level: 85, description: 'Project management and team collaboration' },
      { name: 'Opencv', level: 85, description: 'Project management and team collaboration' },
      { name: 'pandas', level: 85, description: 'Project management and team collaboration' },
      { name: 'numpy', level: 85, description: 'Project management and team collaboration' },
      { name: 'scikit-learn', level: 85, description: 'Project management and team collaboration' },
      { name: 'scipy', level: 85, description: 'Project management and team collaboration' },
      { name: 'matplotlib', level: 85, description: 'Project management and team collaboration' },
      { name: 'seaborn', level: 85, description: 'Project management and team collaboration' },
      { name: 'plotly', level: 85, description: 'Project management and team collaboration' },
    ],
    color: 'from-orange-500 to-red-500',
  },
]

export function SkillsGrid() {
  return (
    <div className="space-y-12">
      {skillCategories.map((category) => (
        <div key={category.title} className="space-y-6">
          {/* Category Header */}
          <div className="text-center">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center text-2xl`}>
              {category.icon}
            </div>
            <h2 className="text-2xl font-semibold text-text-primary dark:text-white">
              {category.title}
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.skills.map((skill) => (
              <div
                key={skill.name}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-text-primary dark:text-white">
                    {skill.name}
                  </h3>
                  <span className="text-sm font-medium text-primary-blue">
                    {skill.level}%
                  </span>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-3">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                
                <p className="text-text-secondary dark:text-gray-300 text-sm">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
