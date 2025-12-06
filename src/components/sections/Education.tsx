'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react'

const education = [
  {
    id: 1,
    institution: 'Dayananda Sagar College of Engineering',
    degree: 'B.E – Computer Science Engineering',
    period: 'Nov 2023 – Apr 2026',
    grade: '9.0 CGPA',
    location: 'Bangalore, India',
    highlights: [
      'Specialization in Software Engineering',
      'Active member of coding clubs',
      'Participated in hackathons and CTF competitions',
    ],
    icon: '🎓',
    color: 'from-primary-500 to-teal-500',
  },
  {
    id: 2,
    institution: 'Pinegrove Intermediate Educational Institutions',
    degree: 'Intermediate – TSBIE',
    period: 'Apr 2021 – Apr 2023',
    grade: '9.9 CGPA',
    location: 'Telangana, India',
    highlights: [
      'Mathematics, Physics, Chemistry stream',
      'Outstanding academic performance',
      'Foundation in logical thinking and problem-solving',
    ],
    icon: '📚',
    color: 'from-violet-500 to-purple-600',
  },
]

export default function Education() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section
      id="education"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-dark-50 dark:bg-dark-900" />
      <div className="absolute inset-0 dots-pattern opacity-30 dark:opacity-10" />

      {/* Gradient Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-primary-500" />
            <span className="text-primary-500 font-mono text-sm font-medium">Academic Journey</span>
            <div className="w-12 h-px bg-primary-500" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-2xl mx-auto">
            Building a strong foundation in computer science and engineering
          </p>
        </motion.div>

        {/* Education Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.2, duration: 0.5 }}
            >
              <div className="relative p-1 rounded-3xl bg-gradient-to-r from-dark-200 dark:from-dark-700 via-transparent to-dark-200 dark:to-dark-700 hover:from-primary-500/30 hover:to-violet-500/30 transition-all duration-500">
                <div className="p-6 lg:p-8 rounded-[22px] bg-white dark:bg-dark-800">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center text-4xl shadow-lg`}>
                      {edu.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="font-display text-xl lg:text-2xl font-bold text-dark-900 dark:text-white mb-1">
                            {edu.institution}
                          </h3>
                          <p className="text-primary-500 font-medium">{edu.degree}</p>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-50 dark:bg-primary-900/20">
                          <Award className="w-5 h-5 text-primary-500" />
                          <span className="font-bold text-primary-600 dark:text-primary-400">{edu.grade}</span>
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-dark-500 dark:text-dark-400">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" />
                          <span>{edu.location}</span>
                        </div>
                      </div>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map((highlight, hIndex) => (
                          <motion.span
                            key={hIndex}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.4 + index * 0.2 + hIndex * 0.1 }}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-100 dark:bg-dark-700 text-sm text-dark-600 dark:text-dark-300"
                          >
                            <BookOpen className="w-3 h-3" />
                            {highlight}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'B.E. CGPA', value: '9.0', icon: '🎯' },
            { label: 'Intermediate', value: '9.9', icon: '⭐' },
            { label: 'LeetCode Problems', value: '100+', icon: '💻' },
            { label: 'Years Coding', value: '3+', icon: '🚀' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 text-center card-hover"
            >
              <span className="text-3xl mb-2 block">{stat.icon}</span>
              <p className="font-display text-3xl font-bold text-gradient mb-1">{stat.value}</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

