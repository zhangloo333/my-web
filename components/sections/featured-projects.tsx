"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/buttons/button";
import { Button as AntButton } from "antd";
import { LinkOutlined, GithubOutlined } from "@ant-design/icons";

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
    title: "Pure WaterCompany Website",
    description:
      "An website for a pure water company to sell their products and demonstrate their technologies.",
    image: "/images/water-company.png",
    technologies: ["Vue.js", "React", "TypeScript", "Next.js", "Tailwind CSS"],
    liveUrl: "https://water-company-homepage.vercel.app/",
    githubUrl:
      "https://github.com/zhangloo333/Water-Company-homepage?tab=readme-ov-file",
    slug: "pure-water-company-website",
  },
];

export function FeaturedProjects() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState<string>("");
  const [expandedProjects, setExpandedProjects] = useState<Set<number>>(
    new Set()
  );

  const openImagePopup = (image: string, title: string) => {
    setSelectedImage(image);
    setSelectedTitle(title);
  };

  const closeImagePopup = () => {
    setSelectedImage(null);
    setSelectedTitle("");
  };

  const toggleExpanded = (projectId: number) => {
    const newExpanded = new Set(expandedProjects);
    if (newExpanded.has(projectId)) {
      newExpanded.delete(projectId);
    } else {
      newExpanded.add(projectId);
    }
    setExpandedProjects(newExpanded);
  };

  const getRandomTechColor = (tech: string) => {
    const colors = [
      "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
      "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
      "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
      "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
      "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300",
      "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300",
      "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
      "bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300",
      "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
      "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300",
    ];
    // Use tech name to generate consistent color
    const hash = tech.split("").reduce((a, b) => {
      a = (a << 5) - a + b.charCodeAt(0);
      return a & a;
    }, 0);
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text-primary dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-text-secondary dark:text-gray-300 max-w-2xl mx-auto">
            Here are some of my projects that showcase my skills in
            Frontend / Full-Stack development, and modern web technologies.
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
              <div className="p-8">
                {/* Title Section */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-text-primary dark:text-white">
                    {project.title}
                  </h3>
                </div>

                {/* Description Section */}
                <div className="mb-6">
                  <div className="relative">
                    <p
                      className={`text-text-secondary dark:text-gray-300 leading-relaxed ${
                        expandedProjects.has(project.id) ? "" : "line-clamp-3"
                      }`}
                    >
                      {project.description}
                    </p>
                    {project.description.length > 150 && (
                      <button
                        onClick={() => toggleExpanded(project.id)}
                        className="mt-2 text-primary-blue hover:text-blue-700 text-sm font-medium transition-colors"
                      >
                        {expandedProjects.has(project.id)
                          ? "Show less"
                          : "Show more"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Technologies Section */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-2 text-sm font-medium rounded-full transition-all hover:scale-105 ${getRandomTechColor(
                          tech
                        )}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Links Section */}
                <div className="pt-4">
                  <div className="flex gap-4">
                    <AntButton
                      type="link"
                      icon={<LinkOutlined />}
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      Live Demo
                    </AntButton>
                    <AntButton
                      type="link"
                      icon={<GithubOutlined />}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center"
                    >
                      GitHub
                    </AntButton>
                  </div>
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
