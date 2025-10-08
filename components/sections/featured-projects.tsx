"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/buttons/button";

const featuredProjects = [
  {
    id: 1,
    title: "Root Cause Analysis Application",
    description:
      "A React-based dashboard for root cause analysis (RCA), featuring automated analytics algorithms and interactive visualizations to diagnose and understand business metric changes.",
    image: "/images/RCA.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "SWR",
      "Tailwind CSS",
      "D3.js",
      "Ant Design",
      "Vite",
    ],
    liveUrl: "https://root-cause-analysis-ui-hgie.vercel.app/",
    githubUrl:
      "https://github.com/zhangloo333/root-cause-analysis-ui?tab=readme-ov-file",
    slug: "root-cause-analysis-application",
  },
  {
    id: 2,
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates and team features.",
    image: "/images/projects/taskmanager.jpg",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
    liveUrl: "https://taskmanager.leizhang.dev",
    githubUrl: "https://github.com/leizhang/task-manager",
    slug: "task-management-app",
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description:
      "An interactive weather dashboard with data visualization and location-based forecasts.",
    image: "/images/projects/weather.jpg",
    technologies: ["Vue.js", "D3.js", "Express", "Weather API"],
    liveUrl: "https://weather.leizhang.dev",
    githubUrl: "https://github.com/leizhang/weather-dashboard",
    slug: "weather-dashboard",
  },
];

export function FeaturedProjects() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState<string>("");

  const openImagePopup = (image: string, title: string) => {
    setSelectedImage(image);
    setSelectedTitle(title);
  };

  const closeImagePopup = () => {
    setSelectedImage(null);
    setSelectedTitle("");
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-text-secondary dark:text-gray-300 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in
            full-stack development, UI/UX design, and modern web technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
            >
              {/* Project Image */}
              <div className="h-80 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => openImagePopup(project.image, project.title)}
                  />
                ) : (
                  <div className="text-6xl font-bold text-gray-400 dark:text-gray-500">
                    {project.title.charAt(0)}
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-text-primary dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-text-secondary dark:text-gray-300 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-primary-blue text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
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
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
                    </svg>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-text-secondary dark:text-gray-300 hover:text-text-primary dark:hover:text-white font-medium text-sm"
                  >
                    GitHub
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button href="/projects" variant="secondary" size="large">
            View All Projects
            <svg
              className="w-5 h-5 ml-2"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Image Popup Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-2"
          onClick={closeImagePopup}
        >
          <div className="relative max-w-7xl w-full max-h-full">
            <button
              onClick={closeImagePopup}
              className="absolute top-2 right-2 text-white hover:text-gray-300 text-3xl font-bold z-10"
            >
              ✕
            </button>
            <img
              src={selectedImage}
              alt={selectedTitle}
              className="w-full max-h-[95vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-4 rounded-b-lg">
              <h3 className="text-lg font-semibold">{selectedTitle}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
