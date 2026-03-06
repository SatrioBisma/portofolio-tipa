import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { TechStack } from '@/components/tech-stack'
import { FeaturedProjects } from '@/components/featured-projects'
import { Experience } from '@/components/experience'
import { Organization } from '@/components/organization'
import { Certification } from '@/components/certification'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <About />
      <TechStack />
      <FeaturedProjects />
      <Experience />
      <Organization />
      <Certification />
      <Contact />
      <Footer />
    </main>
  )
}
