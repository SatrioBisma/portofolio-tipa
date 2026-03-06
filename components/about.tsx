'use client'

import { motion } from 'framer-motion'

export function About() {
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
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center gradient-text">
          About Me
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-foreground/80 leading-relaxed text-lg">
              I'm a passionate developer dedicated to crafting accessible, pixel-perfect user interfaces that blend thoughtful design with robust engineering.
            </p>

            <p className="text-foreground/80 leading-relaxed text-lg">
              My favorite work lies at the intersection of design and development, creating experiences that not only look great but are meticulously built for performance and usability.
            </p>

            <p className="text-foreground/80 leading-relaxed text-lg">
              In my spare time, I enjoy climbing, reading, spending time with family, and exploring new technologies.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card p-8 space-y-6">
            <div>
              <h3 className="text-accent font-semibold mb-2">What I Do</h3>
              <ul className="space-y-2 text-foreground/70 text-sm">
                <li>• Build performant frontend applications</li>
                <li>• Design accessible user interfaces</li>
                <li>• Develop full-stack web solutions</li>
                <li>• Create design systems and components</li>
              </ul>
            </div>

            <div>
              <h3 className="text-accent font-semibold mb-2">Specialties</h3>
              <ul className="space-y-2 text-foreground/70 text-sm">
                <li>• Web accessibility (WCAG)</li>
                <li>• Performance optimization</li>
                <li>• Responsive design</li>
                <li>• Component architecture</li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
