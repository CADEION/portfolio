'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Server, TestTube, Cloud, MapPin, Building2, GraduationCap } from 'lucide-react'

const highlights = [
  { icon: Code2, label: 'Full Stack', value: 'MERN Stack' },
  { icon: TestTube, label: 'Testing', value: 'Playwright & TestComplete' },
  { icon: Server, label: 'Backend', value: 'Node.js & Express' },
  { icon: Cloud, label: 'Cloud', value: 'AWS & Azure' },
]

const quickFacts = [
  { icon: MapPin, label: 'Location', value: 'Bangalore, India' },
  { icon: Building2, label: 'Company', value: 'SymphonyAI' },
  { icon: GraduationCap, label: 'Education', value: 'B.E. CSE' },
]

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-dark-50 dark:bg-dark-900" />
      <div className="absolute inset-0 dots-pattern opacity-30 dark:opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left - Image/Visual */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-l-4 border-t-4 border-primary-500 rounded-tl-3xl" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-4 border-b-4 border-primary-500 rounded-br-3xl" />
              
              {/* Main Card */}
              <div className="relative bg-white dark:bg-dark-800 rounded-3xl p-8 shadow-xl">
                {/* Profile Avatar */}
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary-500 to-teal-500 p-1">
                      <div className="w-full h-full rounded-full bg-white dark:bg-dark-800 flex items-center justify-center">
                        <span className="text-6xl font-display font-bold text-gradient">TS</span>
                      </div>
                    </div>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white shadow-lg"
                    >
                      <span className="text-lg">👋</span>
                    </motion.div>
                  </div>
                </div>

                {/* Quick Facts */}
                <div className="space-y-4">
                  {quickFacts.map((fact, index) => (
                    <motion.div
                      key={fact.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-4 p-3 rounded-xl bg-dark-50 dark:bg-dark-900"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-500">
                        <fact.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-dark-500 dark:text-dark-400">{fact.label}</p>
                        <p className="font-semibold text-dark-800 dark:text-white">{fact.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div variants={itemVariants}>
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-primary-500" />
              <span className="text-primary-500 font-mono text-sm font-medium">About Me</span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6">
              Passionate about building{' '}
              <span className="text-gradient">quality software</span>
            </h2>

            {/* Description */}
            <div className="space-y-4 text-dark-600 dark:text-dark-300 leading-relaxed mb-8">
              <p>
                I'm a <strong className="text-dark-800 dark:text-white">Full Stack Developer</strong> and{' '}
                <strong className="text-dark-800 dark:text-white">QA Automation Engineer</strong> with a 
                passion for creating robust, scalable web applications and ensuring software quality 
                through comprehensive automation.
              </p>
              <p>
                Currently working at <strong className="text-primary-500">SymphonyAI</strong> where I 
                automate ITSM workflows and build scalable test frameworks. Previously, I developed 
                backend services at <strong className="text-primary-500">Egg Bucket</strong>, improving 
                database performance by 40%.
              </p>
              <p>
                I'm proficient in the <strong className="text-dark-800 dark:text-white">MERN Stack</strong>, 
                test automation tools like <strong className="text-dark-800 dark:text-white">Playwright</strong> and{' '}
                <strong className="text-dark-800 dark:text-white">TestComplete</strong>, and have experience 
                with cloud platforms including <strong className="text-dark-800 dark:text-white">AWS</strong> and{' '}
                <strong className="text-dark-800 dark:text-white">Azure DevOps</strong>.
              </p>
            </div>

            {/* Highlight Cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-4 rounded-2xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 hover:border-primary-500 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center text-primary-500 mb-3 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-dark-500 dark:text-dark-400">{item.label}</p>
                  <p className="font-semibold text-dark-800 dark:text-white">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

