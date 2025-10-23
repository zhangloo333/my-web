import React from "react";
import {
  SiReact,
  SiNodedotjs,
  SiGraphql,
  SiTypescript,
  SiNextdotjs,
  SiDocker,
  SiGo,
  SiKubernetes,
  SiAmazonwebservices,
  SiPython,
} from "react-icons/si";
import { Button } from "@/components/ui/buttons/button";

type Tech = {
  id: string;
  icon: React.ReactNode;
  size: number; // px
  orbitRadius: number; // px
  durationSec: number;
  reverse?: boolean;
  orbitColor: string;
};

// Convert hex color to rgba string with desired alpha for better visibility across browsers
function hexToRgba(hex: string, alpha: number): string {
  const normalized = hex.replace("#", "");
  if (normalized.length === 3) {
    const r = parseInt(normalized[0] + normalized[0], 16);
    const g = parseInt(normalized[1] + normalized[1], 16);
    const b = parseInt(normalized[2] + normalized[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  if (normalized.length === 6) {
    const r = parseInt(normalized.slice(0, 2), 16);
    const g = parseInt(normalized.slice(2, 4), 16);
    const b = parseInt(normalized.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  // Fallback to the original hex if format unexpected
  return hex;
}

const technologies: Tech[] = [
  {
    id: "react",
    icon: <SiReact className="text-[#61DAFB]" />,
    size: 28,
    orbitRadius: 160,
    durationSec: 14,
    orbitColor: "#61DAFB",
  },
  {
    id: "next",
    icon: <SiNextdotjs className="text-black dark:text-white" />,
    size: 26,
    orbitRadius: 130,
    durationSec: 18,
    reverse: true,
    orbitColor: "#666666",
  },
  {
    id: "ts",
    icon: <SiTypescript className="text-[#3178C6]" />,
    size: 24,
    orbitRadius: 110,
    durationSec: 12,
    orbitColor: "#3178C6",
  },
  {
    id: "node",
    icon: <SiNodedotjs className="text-[#5FA04E]" />,
    size: 26,
    orbitRadius: 180,
    durationSec: 22,
    orbitColor: "#5FA04E",
  },
  {
    id: "graphql",
    icon: <SiGraphql className="text-[#E10098]" />,
    size: 22,
    orbitRadius: 95,
    durationSec: 10,
    reverse: true,
    orbitColor: "#E10098",
  },
  {
    id: "docker",
    icon: <SiDocker className="text-[#2496ED]" />,
    size: 26,
    orbitRadius: 200,
    durationSec: 26,
    orbitColor: "#2496ED",
  },
  {
    id: "k8s",
    icon: <SiKubernetes className="text-[#326CE5]" />,
    size: 24,
    orbitRadius: 220,
    durationSec: 28,
    reverse: true,
    orbitColor: "#326CE5",
  },
  {
    id: "aws",
    icon: <SiAmazonwebservices className="text-[#FF9900]" />,
    size: 22,
    orbitRadius: 150,
    durationSec: 20,
    orbitColor: "#FF9900",
  },
  {
    id: "go",
    icon: <SiGo className="text-[#00ADD8]" />,
    size: 22,
    orbitRadius: 170,
    durationSec: 24,
    orbitColor: "#00ADD8",
  },
  {
    id: "py",
    icon: <SiPython className="text-[#3776AB]" />,
    size: 20,
    orbitRadius: 125,
    durationSec: 16,
    orbitColor: "#3776AB",
  },
];

function TechOrbit() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      {technologies.map((tech, index) => {
        const startRotation = (index / technologies.length) * 360;
        return (
          <div
            key={tech.id}
            className="orbit-wrapper"
            style={{
              width: tech.orbitRadius * 2,
              height: tech.orbitRadius * 2,
            }}
          >
            <div
              className={`orbit-rotate ${tech.reverse ? "reverse" : ""}`}
              style={{
                animationDuration: `${tech.durationSec}s`,
                transform: `rotate(${startRotation}deg)`,
              }}
            >
              <div className="planet-offset">
                <span className="planet" style={{ top: 0 }}>
                  <span
                    className="planet-inner flex items-center justify-center rounded-full bg-white text-gray-800 shadow-md dark:bg-gray-800 dark:text-white"
                    style={{ width: tech.size, height: tech.size }}
                  >
                    <span
                      style={{
                        width: tech.size * 0.72,
                        height: tech.size * 0.72,
                      }}
                      className="flex items-center justify-center"
                    >
                      {tech.icon}
                    </span>
                  </span>
                </span>
              </div>
              <span
                className="orbit-track"
                style={{
                  // Use rgba for clearer, consistent appearance across browsers
                  borderColor: hexToRgba(tech.orbitColor, 0.45),
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Hero() {
  return (
    <section className="min-h-[600px] flex items-center bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-text-primary dark:text-white leading-tight">
                Hi, I&apos;m <span className="gradient-text">Lei Zhang</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-text-secondary dark:text-gray-300 mt-4">
                Software Engineer
              </h2>
              <p className="text-lg text-text-secondary dark:text-gray-300 mt-6 max-w-2xl">
                I am an experienced software engineer with over{" "}
                <span className="text-2xl font-bold text-primary-blue">
                  10+
                </span>{" "}
                years of expertise in building scalable web and data
                applications, system design, and infrastructure architecture.
                Passionate about innovation and user experience, I deliver high-
                quality products that solve real-world problems and delight users.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-8 mt-24">
              {/* <Button
                href="/experience"
                variant="primary"
                size="large"
                className="btn-primary"
              >
                View My Experience
              </Button> */}
              <Button href="/contact" variant="secondary" size="large">
                Get In Touch
                <svg
                  className="w-5 h-5 ml-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                </svg>
              </Button>
            </div>

            {/* Quick Stats */}
            {/* <div className="flex flex-wrap gap-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div>
                <div className="text-2xl font-bold text-primary-blue">9+</div>
                <div className="text-sm text-text-secondary dark:text-gray-300">
                  Years Experience
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-blue">20+</div>
                <div className="text-sm text-text-secondary dark:text-gray-300">
                  Projects Completed
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-blue">10+</div>
                <div className="text-sm text-text-secondary dark:text-gray-300">
                  Technologies
                </div>
              </div>
            </div> */}
          </div>

          {/* Profile with Orbiting Tech Planets */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative" style={{ width: 580, height: 580 }}>
              {/* Central avatar as the sun */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="relative rounded-full p-[3px] bg-gradient-to-br from-primary-blue to-primary-purple"
                  style={{ width: 130, height: 130 }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <img
                      src="/images/lei-avatar.jpeg"
                      alt="Lei Zhang"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                </div>
              </div>

              {/* Orbiting tech icons */}
              <TechOrbit />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
