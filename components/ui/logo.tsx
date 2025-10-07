import React from 'react'

export function Logo() {
  return (
    <div className="flex items-center">
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mr-3">
        <rect width="40" height="40" rx="8" fill="#2981E3"/>
        <path d="M12 10h3v16h8v3H12V10z" fill="white"/>
        <path d="M21 10h8v3h-5v3h5v3h-5v4h5v3h-8V10z" fill="white"/>
      </svg>
      <div className="flex flex-col">
        <span className="text-lg font-bold text-text-primary dark:text-white">
          Lei Zhang
        </span>
        <span className="text-xs text-text-secondary dark:text-gray-300">
          Software Engineer
        </span>
      </div>
    </div>
  )
}
