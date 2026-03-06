'use client'

import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'

interface CertificationEntry {
  title: string
  organization: string
  year: string
  credentialId?: string
  verifyUrl?: string
}

const certifications: CertificationEntry[] = [
  {
    title: 'AWS Certified Solutions Architect',
    organization: 'Amazon Web Services',
    year: '2024',
    credentialId: 'AWS-2024-001',
    verifyUrl: '#',
  },
  {
    title: 'Professional Cloud Architect',
    organization: 'Google Cloud',
    year: '2023',
    credentialId: 'GCP-2023-456',
    verifyUrl: '#',
  },
  {
    title: 'Certified Kubernetes Application Developer',
    organization: 'Cloud Native Computing Foundation',
    year: '2023',
    credentialId: 'CKAD-2023-789',
    verifyUrl: '#',
  },
  {
    title: 'Advanced React Development',
    organization: 'Zero to Mastery',
    year: '2023',
    credentialId: 'ZTM-React-2023',
    verifyUrl: '#',
  },
  {
    title: 'Full Stack JavaScript Developer',
    organization: 'The Complete JavaScript Course',
    year: '2022',
    credentialId: 'JS-2022-101',
    verifyUrl: '#',
  },
  {
    title: 'Web Development Specialist',
    organization: 'freeCodeCamp',
    year: '2022',
    credentialId: 'FCC-2022-Web',
    verifyUrl: '#',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export function Certification() {
  return (
    <section id="certification" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Certifications
          </h2>
          <p className="text-foreground/60 mb-12 text-lg">
            Professional certifications and credentials validating expertise in cloud platforms, development frameworks, and industry standards.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-6 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 group flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                  <Award size={24} className="text-accent" />
                </div>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-primary/10 transition-colors opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Verify credential"
                  >
                    <ExternalLink size={18} className="text-primary" />
                  </a>
                )}
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2 leading-snug">
                {cert.title}
              </h3>

              <p className="text-accent text-sm font-semibold mb-1">
                {cert.organization}
              </p>

              <p className="text-foreground/50 text-xs mb-4">
                {cert.year}
              </p>

              {cert.credentialId && (
                <p className="text-foreground/60 text-xs font-mono mt-auto pt-4 border-t border-primary/10">
                  ID: {cert.credentialId}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
