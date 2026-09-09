import React from "react";
import Link from "next/link";
import { DynamicIcon } from "./icons";
import { EmailLink } from "./email-link";
import { siteProfile, socialLinks, footerLinks } from "@/content/site-data";

export function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <svg
                width="32"
                height="32"
                viewBox="0 0 40 40"
                fill="none"
                className="mr-3"
              >
                <rect width="40" height="40" rx="8" fill="#2981E3" />
                <path d="M12 10h3v16h8v3H12V10z" fill="white" />
                <path d="M21 10h8v3h-5v3h5v3h-5v4h5v3h-8V10z" fill="white" />
              </svg>
              <div>
                <h3 className="text-lg font-bold text-text-primary dark:text-white">
                  {siteProfile.name}
                </h3>
                <p className="text-sm text-text-secondary dark:text-gray-300">
                  {siteProfile.role}
                </p>
              </div>
            </div>
            <p className="text-text-secondary dark:text-gray-300 mb-4 max-w-md">
              {siteProfile.blurb}
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) =>
                social.key === "email" ? (
                  <EmailLink
                    key={social.key}
                    className="group p-3 rounded-lg bg-white dark:bg-gray-800 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    <DynamicIcon
                      name={social.icon}
                      className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-current transition-colors duration-300"
                      size={20}
                      colored
                    />
                  </EmailLink>
                ) : (
                  <a
                    key={social.key}
                    href={social.href}
                    className="group p-3 rounded-lg bg-white dark:bg-gray-800 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105"
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <DynamicIcon
                      name={social.icon}
                      className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-current transition-colors duration-300"
                      size={20}
                      colored
                    />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-semibold text-text-primary dark:text-white mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-text-secondary dark:text-gray-300 hover:text-primary-blue dark:hover:text-primary-blue transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-text-secondary dark:text-gray-300 text-sm">
              © {new Date().getFullYear()} {siteProfile.name}. All rights
              reserved.
            </p>
            <p className="text-text-secondary dark:text-gray-300 text-sm mt-2 md:mt-0">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
