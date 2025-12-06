'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Trophy, Target, Flag, Users, Code, Medal, Award, Star } from 'lucide-react'

const achievements = [
  {
    id: 1,
    title: 'LeetCode Problem Solver',
    description: 'Solved 100+ DSA problems on LeetCode, demonstrating strong algorithmic thinking and problem-solving skills.',
    icon: Code,
    color: 'from-amber-500 to-orange-500',
    stat: '100+',
    statLabel: 'Problems Solved',
    link: 'https://leetcode.com/u/smdtahir99/',
  },
  {
    id: 2,
    title: 'CTF Champion',
    description: 'Secured 1st place among 150+ teams in Capture The Flag (CTF) competition, showcasing cybersecurity and analytical skills.',
    icon: Flag,
    color: 'from-primary-500 to-teal-500',
    stat: '1st',
    statLabel: 'Place / 150+ Teams',
  },
  {
    id: 3,
    title: 'Codewars Runner-up',
    description: 'Achieved 2nd place in Codewars Hackathon, demonstrating competitive coding abilities under pressure.',
    icon: Trophy,
    color: 'from-violet-500 to-purple-600',
    stat: '2nd',
    statLabel: 'Place',
  },
  {
    id: 4,
    title: 'NSS Volunteer Leader',
    description: 'Led and organized student engagement activities as an NSS Volunteer, developing leadership and community service skills.',
    icon: Users,
    color: 'from-pink-500 to-rose-500',
    stat: 'NSS',
    statLabel: 'Volunteer',
  },
]

const certifications = [
  { name: 'Data Structures & Algorithms', issuer: 'Online Platform', icon: '📊' },
  { name: 'Full Stack Development', issuer: 'MERN Stack', icon: '💻' },
  { name: 'Test Automation', issuer: 'Playwright & TestComplete', icon: '🧪' },
  { name: 'Cloud Fundamentals', issuer: 'AWS & Azure', icon: '☁️' },
]

export default function Achievements() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-white dark:bg-dark-950" />
      <div className="absolute inset-0 dots-pattern opacity-30 dark:opacity-10" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-primary-500" />
            <span className="text-primary-500 font-mono text-sm font-medium">Recognition</span>
            <div className="w-12 h-px bg-primary-500" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Achievements & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-2xl mx-auto">
            Milestones and recognition earned through dedication and continuous learning
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="h-full p-6 lg:p-8 rounded-2xl bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-800 hover:border-primary-500/50 transition-all">
                <div className="flex items-start gap-6">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${achievement.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <achievement.icon className="w-8 h-8" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="font-display text-lg lg:text-xl font-bold text-dark-900 dark:text-white">
                        {achievement.title}
                      </h3>
                      <div className="text-right">
                        <p className={`font-display text-2xl font-bold bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent`}>
                          {achievement.stat}
                        </p>
                        <p className="text-xs text-dark-500 dark:text-dark-400">{achievement.statLabel}</p>
                      </div>
                    </div>
                    <p className="text-dark-600 dark:text-dark-300 text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                    {achievement.link && (
                      <a
                        href={achievement.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 text-sm text-primary-500 hover:text-primary-600 font-medium"
                      >
                        <span>View Profile</span>
                        <Target className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl font-bold mb-2">
              Skills & <span className="text-gradient">Certifications</span>
            </h3>
            <p className="text-dark-500 dark:text-dark-400 text-sm">
              Continuous learning and professional development
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-4 rounded-xl bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-800 hover:border-primary-500/50 transition-all text-center"
              >
                <span className="text-3xl mb-3 block">{cert.icon}</span>
                <p className="font-semibold text-dark-800 dark:text-white text-sm mb-1">{cert.name}</p>
                <p className="text-xs text-dark-500 dark:text-dark-400">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {[
            { icon: Star, label: 'Top Performer', color: 'text-amber-500' },
            { icon: Medal, label: 'Competition Winner', color: 'text-primary-500' },
            { icon: Award, label: 'Academic Excellence', color: 'text-violet-500' },
            { icon: Users, label: 'Team Leader', color: 'text-pink-500' },
          ].map((badge, index) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.1 + index * 0.1 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-dark-100 dark:bg-dark-800 border border-dark-200 dark:border-dark-700"
            >
              <badge.icon className={`w-4 h-4 ${badge.color}`} />
              <span className="text-sm font-medium text-dark-700 dark:text-dark-300">{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

