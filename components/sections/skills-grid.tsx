"use client";

import React from "react";
import ReactWordcloud from "react-wordcloud";

interface Skill {
  name: string;
  level: number;
  description: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
  color: string;
  colorScheme: string[];
}

interface WordCloudWord {
  text: string;
  value: number;
  title: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Technologies",
    icon: "🎨",
    skills: [
      {
        name: "React",
        level: 99,
        description:
          "Advanced knowledge with hooks, context, and performance optimization",
      },
      {
        name: "Next.js",
        level: 99,
        description: "App Router, SSG, SSR, and API routes",
      },
      {
        name: "TypeScript",
        level: 99,
        description: "Strong typing, interfaces, and advanced features",
      },
      {
        name: "Tailwind CSS",
        level: 85,
        description: "Utility-first CSS framework and responsive design",
      },
      {
        name: "JavaScript",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "Zustand",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "Mobx",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "Redux",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "Jotai",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "Highcharts",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "D3.js",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "ECharts",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "React flow",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "AntV",
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      {
        name: "uPlot"
        ,
        level: 92,
        description: "Modern JavaScript features and best practices",
      },
      { name: "GraphQL", level: 92, description: "Query language for APIs" },
      {
        name: "REST APIs",
        level: 92,
        description: "RESTful API design and implementation",
      },
      {
        name: "Webpack",
        level: 92,
        description: "Module bundling and build optimization",
      },
      { name: "Rollup", level: 90, description: "JavaScript module bundler" },
      {
        name: "Vite",
        level: 88,
        description: "Fast build tool and dev server",
      },
      {
        name: "Cypress",
        level: 85,
        description: "End-to-end testing framework",
      },
      { name: "Jest", level: 87, description: "JavaScript testing framework" },
      {
        name: "Playwright",
        level: 83,
        description: "Cross-browser testing automation",
      },
      { name: "Checkly", level: 80, description: "API and browser monitoring" },
      { name: "Figma", level: 85, description: "UI/UX design and prototyping" },
    ],
    color: "from-blue-500 to-cyan-500",
    colorScheme: ["#3B82F6", "#06B6D4", "#0EA5E9", "#1D4ED8", "#0891B2"],
  },
  {
    title: "Backend Technologies",
    icon: "⚙️",
    skills: [
      {
        name: "Node.js",
        level: 85,
        description: "Express, APIs, middleware, and performance optimization",
      },
      {
        name: "Python",
        level: 80,
        description: "Django, Flask, and data processing",
      },
      {
        name: "Java",
        level: 78,
        description: "Spring Boot and enterprise applications",
      },
      {
        name: "Go",
        level: 75,
        description: "Concurrent programming and microservices",
      },
      {
        name: "PostgreSQL",
        level: 82,
        description: "Complex queries, optimization, and database design",
      },
      {
        name: "MySQL",
        level: 80,
        description: "Relational database management",
      },
      { name: "OLAP", level: 78, description: "Online analytical processing" },
      {
        name: "Kusto",
        level: 76,
        description: "Azure Data Explorer query language",
      },
      {
        name: "MongoDB",
        level: 78,
        description: "NoSQL design patterns and aggregation",
      },
      {
        name: "Neo4j",
        level: 72,
        description: "Graph database and Cypher queries",
      },
      { name: "Couchbase", level: 70, description: "NoSQL document database" },
      {
        name: "GraphQL",
        level: 75,
        description: "Schema design, resolvers, and Apollo",
      },
      {
        name: "REST APIs",
        level: 90,
        description: "RESTful design principles and documentation",
      },
    ],
    color: "from-green-500 to-emerald-500",
    colorScheme: ["#10B981", "#059669", "#047857", "#065F46", "#064E3B"],
  },
  {
    title: "Tools & DevOps",
    icon: "🛠️",
    skills: [
      {
        name: "Git",
        level: 90,
        description: "Version control and collaboration",
      },
      { name: "GitHub", level: 88, description: "Code hosting and CI/CD" },
      {
        name: "Docker",
        level: 75,
        description: "Containerization and multi-stage builds",
      },
      {
        name: "AWS",
        level: 70,
        description: "EC2, S3, Lambda, and basic cloud architecture",
      },
      {
        name: "Vercel",
        level: 85,
        description: "Deployment, serverless functions, and edge",
      },
      {
        name: "Linux",
        level: 80,
        description: "Command line and server management",
      },
      {
        name: "CI/CD",
        level: 75,
        description: "GitHub Actions, automated testing, and deployment",
      },
      { name: "Kubernetes", level: 65, description: "Container orchestration" },
      { name: "Terraform", level: 68, description: "Infrastructure as code" },
    ],
    color: "from-purple-500 to-pink-500",
    colorScheme: ["#8B5CF6", "#A855F7", "#9333EA", "#7C3AED", "#6D28D9"],
  },
  {
    title: "Data/ML/AI & Data Engineering",
    icon: "🧠",
    skills: [
      {
        name: "Python",
        level: 88,
        description: "Data science and machine learning",
      },
      { name: "Hive", level: 75, description: "Data warehouse software" },
      {
        name: "Spark",
        level: 82,
        description: "Big data processing framework",
      },
      {
        name: "TensorFlow",
        level: 78,
        description: "Machine learning framework",
      },
      { name: "PyTorch", level: 80, description: "Deep learning framework" },
      {
        name: "Power BI",
        level: 85,
        description: "Business intelligence and analytics",
      },
      {
        name: "Tableau",
        level: 88,
        description: "Data visualization platform",
      },
      {
        name: "Airflow",
        level: 82,
        description: "Workflow orchestration platform",
      },
      { name: "OpenCV", level: 75, description: "Computer vision library" },
      {
        name: "pandas",
        level: 90,
        description: "Data manipulation and analysis",
      },
      { name: "numpy", level: 88, description: "Numerical computing" },
      {
        name: "scikit-learn",
        level: 85,
        description: "Machine learning library",
      },
      { name: "scipy", level: 80, description: "Scientific computing" },
      { name: "matplotlib", level: 82, description: "Data visualization" },
      {
        name: "seaborn",
        level: 80,
        description: "Statistical data visualization",
      },
      { name: "plotly", level: 78, description: "Interactive visualizations" },
    ],
    color: "from-orange-500 to-red-500",
    colorScheme: ["#F97316", "#EA580C", "#DC2626", "#B91C1C", "#991B1B"],
  },
];

// Transform skills data for word cloud
const transformSkillsToWordCloud = (skills: Skill[]): WordCloudWord[] => {
  return skills.map((skill) => ({
    text: skill.name,
    value: skill.level,
    title: skill.description,
  }));
};

// Word cloud options with responsive font sizes
const getWordCloudOptions = (colorScheme: string[]) => ({
  colors: colorScheme,
  enableTooltip: false,
  deterministic: true,
  fontFamily: "Inter, system-ui, sans-serif",
  fontSizes: [14, 50] as [number, number],
  fontStyle: "normal",
  fontWeight: "normal",
  padding: 3,
  rotations: 2,
  rotationAngles: [0, 0] as [number, number],
  scale: "sqrt" as const,
  spiral: "archimedean" as const,
  transitionDuration: 1000,
});

export function SkillsGrid() {
  return (
    <div className="space-y-16">
      {skillCategories.map((category) => (
        <div key={category.title} className="space-y-8">
          {/* Category Header */}
          <div className="text-center">
            <div
              className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center text-3xl shadow-lg`}
            >
              {category.icon}
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {category.title}
            </h2>
            <div
              className={`w-24 h-1 mx-auto bg-gradient-to-r ${category.color} rounded-full`}
            ></div>
          </div>

          {/* Word Cloud Container */}
          <div className="relative">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div
                  className={`w-full h-full bg-gradient-to-br ${category.color}`}
                ></div>
              </div>

              {/* Word Cloud */}
              <div className="relative z-10 h-64 sm:h-80 lg:h-96 w-full">
                <ReactWordcloud
                  words={transformSkillsToWordCloud(category.skills)}
                  options={getWordCloudOptions(category.colorScheme)}
                />
              </div>

              {/* Skills Legend */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
                  Skills Overview
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
                      title={skill.description}
                    >
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                        {skill.name}
                      </span>
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded-full bg-gradient-to-r ${category.color} text-white`}
                      >
                        {skill.level}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
