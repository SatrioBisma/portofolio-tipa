'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-32 pb-20 px-4">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <div>
            <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Crafting Digital Experiences</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-foreground/80 mb-8">
              Building polished software and web experiences. Experimenting with magical details in user interfaces.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-foreground/60 mb-12 leading-relaxed">
              I specialize in accessibility and performant frontend architecture. Crafting solutions that are both beautiful and meticulously built.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#projects"
                className="glass-card px-8 py-3 inline-flex items-center justify-center gap-2 hover:bg-primary/20 group"
              >
                View Projects
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#contact"
                className="border border-primary/30 px-8 py-3 rounded-lg hover:bg-primary/10 transition-colors text-center"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>

          {/* Profile Image */}
          <motion.div variants={imageVariants} className="relative">
            <div className="glass-card glow-cyan p-1 rounded-2xl overflow-hidden">
              <Image
                src="/profile.jpg"
                alt="Developer Profile"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl object-cover"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
