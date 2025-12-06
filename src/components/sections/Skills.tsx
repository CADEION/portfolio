'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Code, Database, Cloud, TestTube, GitBranch, 
  Layers, Server, Wrench, Terminal, Cpu
} from 'lucide-react'

const skillCategories = [
  {
    title: 'Core Fundamentals',
    icon: Cpu,
    color: 'from-violet-500 to-purple-600',
    skills: [
      { name: 'OOP', level: 90 },
      { name: 'DSA', level: 85 },
      { name: 'DBMS', level: 85 },
      { name: 'Operating Systems', level: 80 },
      { name: 'Computer Networks', level: 80 },
      { name: 'Agile/Scrum', level: 85 },
    ],
  },
  {
    title: 'Programming Languages',
    icon: Code,
    color: 'from-primary-500 to-teal-500',
    skills: [
      { name: 'JavaScript', level: 90 },
      { name: 'C++', level: 85 },
      { name: 'Python', level: 80 },
      { name: 'Java', level: 75 },
      { name: 'C', level: 80 },
    ],
  },
  {
    title: 'Web & Backend',
    icon: Server,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'JWT Auth', level: 85 },
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'from-emerald-500 to-green-600',
    skills: [
      { name: 'MongoDB', level: 88 },
      { name: 'MySQL', level: 85 },
      { name: 'MS SQL', level: 80 },
      { name: 'NoSQL', level: 85 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    color: 'from-orange-500 to-amber-500',
    skills: [
      { name: 'AWS EC2', level: 75 },
      { name: 'Azure DevOps', level: 80 },
      { name: 'Jenkins', level: 78 },
      { name: 'CI/CD', level: 82 },
    ],
  },
  {
    title: 'Testing & QA',
    icon: TestTube,
    color: 'from-pink-500 to-rose-500',
    skills: [
      { name: 'Playwright', level: 88 },
      { name: 'TestComplete', level: 85 },
      { name: 'Postman', level: 90 },
      { name: 'Unit Testing', level: 85 },
      { name: 'E2E Testing', level: 88 },
    ],
  },
]

const techLogos = [
  { name: 'React', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'TypeScript', icon: '📘' },
  { name: 'Git', icon: '🔀' },
  { name: 'AWS', icon: '☁️' },
  { name: 'Docker', icon: '🐳' },
  { name: 'Jenkins', icon: '🔧' },
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-white dark:bg-dark-950" />
      <div className="absolute inset-0 dots-pattern opacity-30 dark:opacity-10" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-primary-500" />
            <span className="text-primary-500 font-mono text-sm font-medium">My Arsenal</span>
            <div className="w-12 h-px bg-primary-500" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-2xl mx-auto">
            A comprehensive toolkit built through hands-on experience in development and testing
          </p>
        </motion.div>

        {/* Floating Tech Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {techLogos.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -4 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-dark-100 dark:bg-dark-800 border border-dark-200 dark:border-dark-700"
            >
              <span className="text-xl">{tech.icon}</span>
              <span className="text-sm font-medium text-dark-700 dark:text-dark-300">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + categoryIndex * 0.1 }}
              className="group"
            >
              <div className="h-full p-6 rounded-2xl bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-800 hover:border-primary-500/50 transition-all card-hover">
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white shadow-lg`}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-dark-700 dark:text-dark-300">
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono text-primary-500">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-dark-100 dark:bg-dark-800 overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ 
                            duration: 1, 
                            delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.05,
                            ease: 'easeOut'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-wrap justify-center gap-8 text-sm text-dark-500 dark:text-dark-400">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-primary-500" />
              <span>Version Control: Git & GitHub</span>
            </div>
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-primary-500" />
              <span>Debugging & Code Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-primary-500" />
              <span>Integration Testing</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

