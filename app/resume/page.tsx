import React from "react";
import { Button } from "@/components/ui/buttons/button";
import Image from "next/image";
import { DynamicIcon } from "@/components/common/icons";
import { Avatar } from "antd";
import { IoRocketOutline } from "react-icons/io5";

export const metadata = {
  title: "Resume - Lei Zhang",
  description:
    "Download or view the resume of Lei Zhang, Full-Stack Developer.",
};

export default function ResumePage() {
  const resumeData = {
    meta: {
      name: "Lei Zhang",
      title: "FrontEnd/Full-Stack Software Engineer",
      contact: {
        email: "zhanglee666@gmail.com",
        location: "Kirkland, WA",
        phone: "(650)880-7599",
      },
      links: {
        pdf: "/images/" + encodeURIComponent("LeiZhang'resume .pdf"),
      },
      objectiveHtml:
        "Seeking for <b>Front-end</b>/<b>Full-stack</b> Software Engineer Position.",
    },
    avatarSrc: "/images/lei-avatar.jpeg",
    sections: {
      objective: { icon: "target" },
      skills: { icon: "tools" },
      experience: { icon: "briefcase" },
      projects: { icon: "folder" },
      education: { icon: "education" },
    },
    skills: {
      columns: [
        [
          "JavaScript/TypeScript",
          "React/Next.js",
          "CSS/Sass/Tailwind CSS/CSS Modules",
          "Zustand/MobX/Redux/Jotai",
          "Storybook",
          "Vitest/Cypress/Playwright/Jest",
          "Highlight/Echarts/uPlot/ReactFlow",
          "Ant Design/Flutter",
          "Figma",
          "Webpack/Vite",
        ],
        [
          "Node.js/Python/Java",
          "GraphQL/RESTFUL",
          "Fastify/Django/Go",
          "MySQL/PostgreSQL",
          "MongoDB/Redis/Neo4j/Kusto/OLAP",
          "Power BI/Tableau",
          "Spark/AirFlow",
        ],
      ],
    },
    experience: [
      {
        company: "LinkedIn (Senior Software Engineer)",
        dates: "Oct. 2024-current Bellevue WA",
        title: "Web developer",
        bullets: [
          "Maintenance Google Advertise Product AMP (Accelerated Mobile Pages Project).",
          "Collaborate closely with GCM (Google Could Messaging) engineer to ensure GCM stable running",
          "Support developer for Firebase (web) debugging and troubleshooting bugs and coding issue from developer",
        ],
      },
      {
        company: "Pro-Tek Consulting (intern)",
        dates: "August 2015 - Jan 2016",
        title: "Front-End / Fulrl-Stack Developer",
        bullets: [
          "Working on creating Controllers, Factories for optimizing the AngularJS application code and also to manage the shared service.",
          "Developed JQuery methods to support the dynamic nature of the web-site elements like navigation, animation button and customize icon.",
          "Full life-cycle of projects including requirements, design, implementation, testing, debugging and deployment.",
        ],
      },
      {
        company: "IVIDIA Laboratory (University of Dayton)",
        dates: "May 2014 - July 2015",
        title: "Research Assistant",
        bullets: [
          "Designed dynamic and browser compatible pages by using HTML5, CSS3, Jquery, and JavaScript, AngularJS",
          "Research the background substraction algorithm to realize the foreground extraction technology for interactive media or vision gaming with Kinect(XBox)",
          "Create 3D modeling and adopt illumination and shading technology to display object more realistic",
        ],
      },
      {
        company:
          "Zhengzhou Grain College Silo Engineering Techniques Ltd,China",
        dates: "Sep 2007 - Oct 2018",
        title: "Web Frontend developer",
        bullets: [
          "Worked the System Analyst and Project team to understand the requirements",
          "Wrote code in HTML 4.01, CSS2, and JavaScript to develop UI screens in JAVA web application",
          "Developed UI components such as accordions by using pure CSS",
          "Designed web materials, such as picture, video, animation by using Photoshop, Flash.",
          "Involved in fixing Front-End issues with current layouts",
        ],
      },
    ],
    projects: [
      {
        name: "OneRoadTrip.com",
        year: "2016",
        link: "http://www.oneroadtrip.com",
        bullets: [
          "As a team member to build the highly customized itineraries and recommendation tours/guiders platform.",
          "Implemented the UI part using Angular/Flexbox, with automation tools (gulp/Browserify).",
          "Constructed the Backend using Nodejs, with restful api/session (redis)/oauth2/payment (wechat, stripe)/s3 image server.",
        ],
      },
      {
        name: "Static Website",
        year: "2009-2014",
        bullets: [
          "My personal page (HTML5/CSS3/Bootstrap): Link",
          "Company Website for HaiTian Technology Link | Code",
        ],
      },
      {
        name: "Java Circuit Nodal Analysis Application (Object Oriented Programing & MVC Model )",
        year: "2014",
        bullets: [
          "Developed an circuit analysis application,which supported to draw circuits, to edit elements(wires,resistors, voltage,and current sources), to read and write text file operations; This software can support user to generated circuit diagram and properties of elements by moving mouse to move,add,delete,and simulate real circuits. This application is based on MVC design model and implement 80%functions of LTspice IV(circuit design software) , this application is for free.",
        ],
      },
      {
        name: "Java Circuit Nodal Analysis Application (Object Oriented Programing & MVC Model )",
        year: "2014-current",
        bullets: [
          "Developed an circuit analysis application,which supported to draw circuits, to edit elements (wires,resistors, voltage, and current sources), to read and write text file operations; This software can support user to generated circuit diagram and properties of elements by moving mouse to move,add,delete,and simulate real circuits. This application is based on MVC design model and implement 80% functions of LTspice IV(circuit design software) , this application is for free.",
        ],
      },
    ],
    education: [
      {
        school: "University of Dayton",
        dates: "Aug. 2012-Aug 2014",
        degree:
          "Master of Science (MS), Electrical and Computer Engineering, 3.5",
      },
    ],
  } as const;
  const pdfPath = resumeData.meta.links.pdf;
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="shrink-0">
              <Avatar
                size={180}
                src={resumeData.avatarSrc}
                alt={resumeData.meta.name}
              />
            </div>
            <div className="text-center sm:text-left w-full">
              <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mb-2">
                {resumeData.meta.name}
              </h1>
              <div className="flex flex-row justify-between">
                <div className="left-side flex flex-col">
                  <p className="text-lg text-text-secondary dark:text-gray-300">
                    {resumeData.meta.title}
                  </p>
                  {/* <p className="mt-4 text-text-secondary dark:text-gray-300">
                    Here is for download:{" "}
                    <a className="text-primary-blue underline" href={pdfPath}>
                      PDF
                    </a>
                    {" / "}
                    <span className="text-gray-400">Word</span>
                  </p> */}
                  <div className="mt-5 flex flex-col sm:flex-row sm:justify-start justify-center gap-4">
                    <Button
                      href={pdfPath}
                      variant="primary"
                      size="large"
                      className="btn-primary"
                    >
                      Download PDF
                      <svg
                        className="w-5 h-5 ml-2"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
                      </svg>
                    </Button>
                    <Button href="/contact" variant="secondary" size="large">
                      Get In Touch
                      <svg
                        className="w-5 h-5 ml-2"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                      </svg>
                    </Button>
                  </div>
                </div>
                <div className="right-side flex flex-col gap-1 text-right">
                  <p className="mt-4 text-text-secondary dark:text-gray-300">
                    {resumeData.meta.contact.email}
                  </p>
                  <p className="mt-4 text-text-secondary dark:text-gray-300">
                    {resumeData.meta.contact.location}
                  </p>
                  <p className="mt-4 text-text-secondary dark:text-gray-300">
                    {resumeData.meta.contact.phone}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <main className="space-y-10">
          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-text-primary dark:text-white">
              <IoRocketOutline size={30} />
              Objective
            </h2>
            <hr className="my-3 border-gray-200 dark:border-gray-700" />
            <p className="text-text-secondary dark:text-gray-300">
              <span
                dangerouslySetInnerHTML={{
                  __html: resumeData.meta.objectiveHtml,
                }}
              />
            </p>
          </section>
          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-text-primary dark:text-white">
              <IoRocketOutline size={30} />
              Skills
            </h2>
            <hr className="my-3 border-gray-200 dark:border-gray-700" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {resumeData.skills.columns.map((col, colIdx) => (
                <ul
                  key={colIdx}
                  className="list-disc list-inside space-y-1 text-text-secondary"
                >
                  {col.map((skill) => (
                    <li key={skill}>
                      <b>{skill}</b>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </section>
          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-text-primary dark:text-white">
              <DynamicIcon
                name={resumeData.sections.experience.icon as any}
                size={30}
              />
              Working Experience
            </h2>
            <hr className="my-3 border-gray-200 dark:border-gray-700" />
            <div className="space-y-6">
              {resumeData.experience.map((job) => (
                <div key={`${job.company}-${job.dates}`}>
                  <ul className="list-none space-y-1 text-text-secondary dark:text-gray-300">
                    <li className="font-semibold text-text-primary dark:text-white">
                      {job.company}
                    </li>
                    <li>{job.dates}</li>
                    <li>{job.title}</li>
                    {job.bullets.map((b) => (
                      <li key={b}>- {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-text-primary dark:text-white">
              <DynamicIcon
                name={resumeData.sections.projects.icon as any}
                size={30}
              />{" "}
              Projects
            </h2>
            <hr className="my-3 border-gray-200 dark:border-gray-700" />
            <div className="space-y-6 text-text-secondary dark:text-gray-300">
              <div>
                <ul className="list-none space-y-1">
                  <li>
                    OneRoadTrip.com:{" "}
                    <a
                      className="text-primary-blue underline"
                      href="http://www.oneroadtrip.com"
                    >
                      Link
                    </a>
                  </li>
                  <li>2016</li>
                  <li>
                    - As a team member to build the highly customized
                    itineraries and recommendation tours/guiders platform.
                  </li>
                  <li>
                    - Implemented the UI part using Angular/Flexbox, with
                    automation tools (gulp/Browserify).
                  </li>
                  <li>
                    - Constructed the Backend using Nodejs, with restful
                    api/session (redis)/oauth2/payment (wechat, stripe)/s3 image
                    server.
                  </li>
                </ul>
              </div>
              <div>
                <ul className="list-none space-y-1">
                  <li>Static Website</li>
                  <li>2009-2014</li>
                  <li>
                    - My personal page (HTML5/CSS3/Bootstrap):{" "}
                    <span className="text-gray-400">Link</span>
                  </li>
                  <li>
                    - Company Website for HaiTian Technology{" "}
                    <span className="text-gray-400">Link</span> |{" "}
                    <span className="text-gray-400">Code</span>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="list-none space-y-1">
                  <li className="font-semibold text-text-primary dark:text-white">
                    Java Circuit Nodal Analysis Application (Object Oriented
                    Programing & MVC Model )
                  </li>
                  <li>2014</li>
                  <li>
                    - Developed an circuit analysis application,which supported
                    to draw circuits, to edit elements(wires,resistors,
                    voltage,and current sources), to read and write text file
                    operations; This software can support user to generated
                    circuit diagram and properties of elements by moving mouse
                    to move,add,delete,and simulate real circuits. This
                    application is based on MVC design model and implement
                    80%functions of LTspice IV(circuit design software) , this
                    application is for free.
                  </li>
                </ul>
              </div>
              <div>
                <ul className="list-none space-y-1">
                  <li className="font-semibold text-text-primary dark:text-white">
                    Java Circuit Nodal Analysis Application (Object Oriented
                    Programing & MVC Model )
                  </li>
                  <li>2014-current</li>
                  <li>
                    - Developed an circuit analysis application,which supported
                    to draw circuits, to edit elements (wires,resistors,
                    voltage, and current sources), to read and write text file
                    operations; This software can support user to generated
                    circuit diagram and properties of elements by moving mouse
                    to move,add,delete,and simulate real circuits. This
                    application is based on MVC design model and implement 80%
                    functions of LTspice IV(circuit design software) , this
                    application is for free.
                  </li>
                </ul>
              </div>
            </div>
          </section>
          <section>
            <h2 className="flex items-center gap-2 text-2xl font-semibold text-text-primary dark:text-white">
              <DynamicIcon
                name={resumeData.sections.education.icon as any}
                size={30}
              />
              Education
            </h2>
            <hr className="my-3 border-gray-200 dark:border-gray-700" />
            <ul className="list-none space-y-1 text-text-secondary dark:text-gray-300">
              {resumeData.education.map((edu) => (
                <li key={`${edu.school}-${edu.dates}`} className="mb-2">
                  <div className="font-semibold text-text-primary dark:text-white">
                    {edu.school}
                  </div>
                  <div>{edu.dates}</div>
                  <div>{edu.degree}</div>
                </li>
              ))}
            </ul>
          </section>
          <p className="text-sm text-text-secondary dark:text-gray-300">
            Here is for the download:{" "}
            <a className="text-primary-blue underline" href={pdfPath}>
              PDF
            </a>{" "}
            <span className="text-gray-400">/ Word</span>
          </p>
        </main>
      </div>
    </div>
  );
}
