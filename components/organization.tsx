'use client'

import { motion } from 'framer-motion'
import { Building2 } from 'lucide-react'

interface OrganizationEntry {
  name: string
  role: string
  year: string
  description: string
}

const organizations: OrganizationEntry[] = [
  {
    name: 'Tech Community Leaders',
    role: 'Core Organizer',
    year: '2023 - Present',
    description: 'Organizing monthly meetups and workshops for developers, fostering knowledge sharing and community building in the tech ecosystem.',
  },
  {
    name: 'Open Source Initiative',
    role: 'Contributor & Maintainer',
    year: '2022 - Present',
    description: 'Active contributor to multiple open-source projects, reviewing pull requests and mentoring new contributors in the community.',
  },
  {
    name: 'Developer Advocacy Program',
    role: 'Ambassador',
    year: '2024 - Present',
    description: 'Speaking at conferences and creating educational content about modern web development practices and tools.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function Organization() {
  return (
    <section id="organization" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Organizations
          </h2>
          <p className="text-foreground/60 mb-12 text-lg">
            Leadership roles and community involvement where I've made meaningful contributions.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {organizations.map((org, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Building2 size={24} className="text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {org.name}
                  </h3>
                  <p className="text-primary text-sm font-semibold mb-2">
                    {org.role}
                  </p>
                  <p className="text-foreground/50 text-xs mb-3">
                    {org.year}
                  </p>
                </div>
              </div>
              <p className="text-foreground/70 text-sm leading-relaxed">
                {org.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
