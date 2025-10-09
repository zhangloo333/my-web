import React from "react";
import { Button } from "@/components/ui/buttons/button";

export const metadata = {
  title: "Resume - Lei Zhang",
  description:
    "Download or view the resume of Lei Zhang, Full-Stack Developer.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-white mb-6">
            Resume
          </h1>
          <p className="text-lg text-text-secondary dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Download my latest resume or view it below. Always open to new
            opportunities and interesting projects.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href="/resume/Lei_Zhang_Resume.pdf"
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

        {/* Resume Preview */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="h-[800px] flex items-center justify-center bg-gray-100 dark:bg-gray-700">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-primary-blue rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text-primary dark:text-white mb-2">
                Resume Preview
              </h3>
              <p className="text-text-secondary dark:text-gray-300 mb-4">
                Click the download button above to view the full PDF resume.
              </p>
              <div className="text-sm text-text-secondary dark:text-gray-300">
                <p>📄 PDF Format</p>
                <p>📅 Last updated: September 2025</p>
                <p>💼 Professional experience included</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Summary */}
        {/* <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="text-3xl font-bold text-primary-blue mb-2">5+</div>
            <div className="text-text-secondary dark:text-gray-300">Years Experience</div>
          </div>
          
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="text-3xl font-bold text-primary-blue mb-2">20+</div>
            <div className="text-text-secondary dark:text-gray-300">Projects Completed</div>
          </div>
          
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <div className="text-3xl font-bold text-primary-blue mb-2">10+</div>
            <div className="text-text-secondary dark:text-gray-300">Technologies</div>
          </div>
        </div> */}

        {/* Contact CTA */}
        <div className="mt-12 text-center p-8 bg-gradient-to-r from-primary-blue to-primary-purple rounded-xl">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to work together?
          </h2>
          <p className="text-blue-100 mb-6">
            I&apos;m always interested in discussing new opportunities and
            projects.
          </p>
          <Button
            href="/contact"
            variant="secondary"
            size="large"
            className="bg-white text-primary-blue hover:bg-gray-100"
          >
            Let&apos;s Connect
          </Button>
        </div>
      </div>
    </div>
  );
}
