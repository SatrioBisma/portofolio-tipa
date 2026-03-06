'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'Vercel',
    period: '2022 - Present',
    description:
      'Leading frontend architecture and design system development. Mentoring junior developers and establishing best practices for accessibility and performance.',
    skills: ['React', 'Next.js', 'TypeScript', 'A11y'],
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    company: 'Tech Startup',
    period: '2020 - 2022',
    description:
      'Built and maintained full-stack applications using modern web technologies. Collaborated with design team to implement pixel-perfect interfaces.',
    skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    id: 3,
    title: 'Junior Developer',
    company: 'Digital Agency',
    period: '2019 - 2020',
    description:
      'Started career building responsive websites and web applications. Learned best practices in code organization and team collaboration.',
    skills: ['JavaScript', 'HTML/CSS', 'React', 'WordPress'],
  },
]

export function Experience() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center gradient-text">
          Experience
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8"
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-8 top-2 w-4 h-4 bg-accent rounded-full border-2 border-background" />

              {/* Timeline line */}
              {index !== experiences.length - 1 && (
                <div className="absolute -left-6 top-8 w-0.5 h-24 bg-gradient-to-b from-accent to-accent/20" />
              )}

              <div className="glass-card p-8 ml-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-accent">{exp.title}</h3>
                    <p className="text-foreground/80">{exp.company}</p>
                  </div>
                  <p className="text-sm text-foreground/60 mt-2 md:mt-0">{exp.period}</p>
                </div>

                <p className="text-foreground/70 mb-4 text-sm leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-primary/20 text-accent px-2 py-1 rounded border border-primary/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
