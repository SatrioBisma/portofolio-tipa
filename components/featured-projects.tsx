'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import Link from 'next/link'

const projects = [
  {
    id: 1,
    title: 'Design System',
    description: 'Comprehensive component library and design guidelines for enterprise applications.',
    tags: ['React', 'TypeScript', 'Storybook'],
    link: '#',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with real-time inventory and payment integration.',
    tags: ['Next.js', 'Node.js', 'PostgreSQL'],
    link: '#',
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: 'Real-time data visualization dashboard with interactive charts and insights.',
    tags: ['React', 'D3.js', 'WebSocket'],
    link: '#',
  },
]

export function FeaturedProjects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center gradient-text">
          Featured Projects
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="glass-card glow-cyan p-8 group hover:border-accent/50 hover:bg-accent/5 transition-all duration-300"
            >
              <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-foreground/70 mb-6 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-primary/20 text-accent px-3 py-1 rounded-full border border-primary/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={project.link}
                className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all"
              >
                View Project
                <ExternalLink size={16} />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
