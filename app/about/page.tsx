import React from "react";
import { Button } from "@/components/ui/buttons/button";
import { Card } from "antd";

export const metadata = {
  title: "About - Lei Zhang",
  description:
    "Learn more about Lei Zhang, Full-Stack Developer based in Kirkland, WA.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Profile Image
          <div className="lg:col-span-1">
            <div className="relative">
              <div className="w-80 h-80 mx-auto rounded-2xl bg-gradient-to-br from-primary-blue to-primary-purple p-1">
                <div className="w-full h-full rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <div className="w-60 h-60 rounded-2xl bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center text-6xl font-bold text-text-primary dark:text-white">
                    LZ
                  </div>
                </div>
              </div>
            </div>
          </div> */}

          {/* Content */}
          <div className="col-span-full space-y-16">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mb-6">
                About Me
              </h1>
              <div className="prose prose-lg max-w-none text-text-secondary dark:text-gray-300 space-y-6">
                <p>
                  Hi, I’m Lei Zhang, a passionate Full-Stack Software Engineer
                  based in Kirkland, WA. I specialize in building efficient,
                  scalable, and intuitive web applications that empower users
                  and streamline development workflows.
                </p>

                <p>
                  My journey in software engineering began with a fascination
                  for solving complex problems through code. Over the years,
                  I’ve worked on a diverse range of projects—from enterprise
                  management platforms and user-facing applications to
                  infrastructure and developer productivity tools—each
                  reinforcing my belief that great engineering lies at the
                  intersection of innovation and craftsmanship.
                </p>

                <p>
                  I take pride in writing clean, maintainable, and
                  high-performance code, while staying current with the latest
                  frameworks and best practices in both frontend and backend
                  development. I thrive in collaborative environments, where
                  sharing ideas and learning from others lead to better
                  solutions and stronger teams.
                </p>

                <p>
                  Driven by curiosity and a strong work ethic, I’m constantly
                  exploring new ways to build technology that makes life
                  easier—for users, developers, and organizations alike.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="mt-20">
              <h2 className="text-2xl font-semibold text-text-primary dark:text-white mb-8">
                What I Value
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card
                  title={
                    <span className="font-semibold text-text-primary dark:text-white">
                      🎯 Quality First
                    </span>
                  }
                  className="shadow-md"
                >
                  <p className="text-text-secondary dark:text-gray-300 text-sm">
                    As an engineer, I see quality as the foundation of trust.
                    Every design and line of code should serve both users and
                    developers—functional, maintainable, and elegant. As a
                    leader, I advocate for engineering excellence through clear
                    standards, peer reviews, and technical mentorship, ensuring
                    quality becomes culture.
                  </p>
                </Card>
                <Card
                  title={
                    <span className="font-semibold text-text-primary dark:text-white">
                      🚀 Innovation
                    </span>
                  }
                  className="shadow-md"
                >
                  <p className="text-text-secondary dark:text-gray-300 text-sm">
                    Innovation isn’t just about new tools—it’s about solving
                    problems in smarter ways. I experiment, prototype, and
                    measure. I enjoy connecting ideas across disciplines to
                    design solutions that are both creative and practical.
                  </p>
                </Card>
                <Card
                  title={
                    <span className="font-semibold text-text-primary dark:text-white">
                      🤝 Collaboration
                    </span>
                  }
                  className="shadow-md"
                >
                  <p className="text-text-secondary dark:text-gray-300 text-sm">
                    True impact comes from teamwork. I thrive in
                    cross-functional environments where engineers, designers,
                    and product managers collaborate openly. As a team builder,
                    I focus on empathy, clarity, and shared ownership—creating
                    alignment and collective pride in delivering meaningful
                    outcomes.
                  </p>
                </Card>
                <Card
                  title={
                    <span className="font-semibold text-text-primary dark:text-white">
                      📚 Continuous Learning
                    </span>
                  }
                  className="shadow-md"
                >
                  <p className="text-text-secondary dark:text-gray-300 text-sm">
                    Technology evolves daily, and I embrace that evolution. I
                    stay current with frameworks, architectures, and best
                    practices while cultivating intellectual humility. Beyond
                    personal growth, I share knowledge through code reviews,
                    brown-bag sessions, and mentoring, helping others grow
                    alongside me.
                  </p>
                </Card>
                <Card
                  title={
                    <span className="font-semibold text-text-primary dark:text-white">
                      ⚙️ Execution Excellence
                    </span>
                  }
                  className="shadow-md"
                >
                  <p className="text-text-secondary dark:text-gray-300 text-sm">
                    Ideas mean little without execution. I believe in building
                    with intention, from planning to delivery. I drive projects
                    with clarity, breaking down complex goals into actionable
                    steps, balancing speed with sustainability.
                  </p>
                </Card>
                <Card
                  title={
                    <span className="font-semibold text-text-primary dark:text-white">
                      🌍 User-Centered Thinking
                    </span>
                  }
                  className="shadow-md"
                >
                  <p className="text-text-secondary dark:text-gray-300 text-sm">
                    Every line of code ultimately serves a human. I take time to
                    understand user behavior, pain points, and goals,
                    translating them into meaningful experiences. To me, great
                    engineering is invisible—it feels natural to the user and
                    empowers them effortlessly.
                  </p>
                </Card>
                <Card
                  title={
                    <span className="font-semibold text-text-primary dark:text-white">
                      🌍 Leadership Through Impact
                    </span>
                  }
                  className="shadow-md"
                >
                  <p className="text-text-secondary dark:text-gray-300 text-sm">
                    Leadership isn’t a title—it’s influence through action. I
                    lead by example: taking ownership, making decisions with
                    context, and inspiring others through clarity and trust.
                    Whether mentoring a junior engineer or driving a cross-team
                    initiative, I aim to elevate others while delivering
                    business impact.
                  </p>
                </Card>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-16 mt-16  border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact" variant="primary" size="large">
                  Get In Touch
                </Button>
                <Button href="/resume" variant="secondary" size="large">
                  View Resume
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
