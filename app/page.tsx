import React from 'react'
import { Hero } from '@/components/sections/hero'
import { FeaturedProjects } from '@/components/sections/featured-projects'
import { SkillsOverview } from '@/components/sections/skills-overview'
import { ContactCTA } from '@/components/sections/contact-cta'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedProjects />
      <SkillsOverview />
      <ContactCTA />
    </div>
  )
}
