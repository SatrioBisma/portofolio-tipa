'use client'

import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Twitter } from 'lucide-react'
import Link from 'next/link'

export function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: '#', color: 'hover:text-accent' },
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: 'hover:text-accent' },
    { icon: Twitter, label: 'Twitter', href: '#', color: 'hover:text-accent' },
    { icon: Mail, label: 'Email', href: 'mailto:hello@example.com', color: 'hover:text-accent' },
  ]

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold mb-6 gradient-text">
            Let's Connect
          </motion.h2>

          <motion.p variants={itemVariants} className="text-foreground/80 text-lg mb-12 max-w-2xl mx-auto">
            Whether you have a project in mind, want to collaborate, or just want to chat, I'd love to hear from you.
          </motion.p>

          <motion.div variants={itemVariants} className="mb-12">
            <Link
              href="mailto:hello@example.com"
              className="glass-card inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold hover:bg-primary/20 transition-all glow-accent group"
            >
              <Mail size={24} className="group-hover:scale-110 transition-transform" />
              Send me an email
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-6 justify-center flex-wrap">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`glass p-4 rounded-full ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-accent/30`}
                >
                  <Icon size={24} />
                </Link>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
