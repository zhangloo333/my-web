import React from 'react'
import { Button } from '@/components/ui/buttons/button'

export function ContactCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary-blue to-primary-purple">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          Let&apos;s Work Together
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          I&apos;m always interested in new opportunities and exciting projects. 
          Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            href="/contact"
            variant="secondary"
            size="large"
            className="bg-white text-primary-blue hover:bg-gray-100"
          >
            Get In Touch
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
          </Button>
          <Button
            href="/resume"
            variant="ghost"
            size="large"
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-blue"
          >
            Download Resume
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
          </Button>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-blue-400">
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-blue-100">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <a href="mailto:zhanglee666@gmail.com" className="hover:text-white transition-colors">
                zhanglee666@gmail.com
              </a>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span>Kirkland, WA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
