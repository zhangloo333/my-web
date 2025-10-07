import React from 'react'
import Link from 'next/link'

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/leizhang',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/leizhang',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    href: 'mailto:zhanglee666@gmail.com',
    icon: 'email',
  },
]

const footerLinks = [
  {
    title: 'Navigation',
    links: [
      { name: 'Home', href: '/' },
      { name: 'Projects', href: '/projects' },
      { name: 'Experience', href: '/experience' },
      { name: 'About', href: '/about' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Resume', href: '/resume' },
      { name: 'Contact', href: '/contact' },
      { name: 'Skills', href: '/skills' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <svg width="32" height="32" viewBox="0 0 40 40" fill="none" className="mr-3">
                <rect width="40" height="40" rx="8" fill="#2981E3"/>
                <path d="M12 10h3v16h8v3H12V10z" fill="white"/>
                <path d="M21 10h8v3h-5v3h5v3h-5v4h5v3h-8V10z" fill="white"/>
              </svg>
              <div>
                <h3 className="text-lg font-bold text-text-primary dark:text-white">
                  Lei Zhang
                </h3>
                <p className="text-sm text-text-secondary dark:text-gray-300">
                  Full-Stack Developer
                </p>
              </div>
            </div>
            <p className="text-text-secondary dark:text-gray-300 mb-4 max-w-md">
              Passionate about creating efficient, scalable web applications with modern technologies. 
              Based in Kirkland, WA.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-sm hover:shadow-md transition-shadow duration-200"
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 text-text-secondary dark:text-gray-300" fill="currentColor">
                    <use href={`/design-assets/icons.svg#${social.icon}`} />
                  </svg>
                </a>
              ))}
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
              © {new Date().getFullYear()} Lei Zhang. All rights reserved.
            </p>
            <p className="text-text-secondary dark:text-gray-300 text-sm mt-2 md:mt-0">
              Built with Next.js, TypeScript, and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
