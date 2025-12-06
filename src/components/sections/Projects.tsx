'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Layers, Server, Database, Sparkles } from 'lucide-react'

const categories = ['All', 'Full-Stack', 'Backend', 'Frontend']

const projects = [
  {
    id: 1,
    title: 'FlipTicket',
    subtitle: 'MERN Theatre Booking App',
    description: 'A full-stack movie/theatre booking platform with secure authentication, payment integration, and scalable architecture built using OOP principles.',
    image: '🎬',
    category: 'Full-Stack',
    date: 'Apr 2025',
    features: [
      'Full-stack booking platform using OOP, scalable MERN architecture',
      'Secure REST APIs with JWT, RBAC, payment gateway integration',
      'Optimized UI, implemented unit testing, debugging, and code reviews',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
    github: 'https://github.com/CADEION/',
    live: '#',
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 2,
    title: 'TripPlanner',
    subtitle: 'AI-based Travel Planner',
    description: 'An intelligent travel planning application that uses AI to generate personalized itineraries with real-time location suggestions.',
    image: '✈️',
    category: 'Full-Stack',
    date: 'Mar 2025',
    features: [
      'AI-powered itinerary generator with modular backend architecture',
      'Integrated OpenAI + Google Places for real-time suggestions',
      'Wrote API documentation & tests, improved performance and UX',
    ],
    technologies: ['MERN', 'OpenAI API', 'Google Places API', 'REST APIs'],
    github: 'https://github.com/CADEION/',
    live: '#',
    color: 'from-primary-500 to-teal-500',
  },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter)

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-white dark:bg-dark-950" />
      <div className="absolute inset-0 dots-pattern opacity-30 dark:opacity-10" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-primary-500" />
            <span className="text-primary-500 font-mono text-sm font-medium">Featured Work</span>
            <div className="w-12 h-px bg-primary-500" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-2xl mx-auto">
            Showcasing my best work in full-stack development and software engineering
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all ${
                activeFilter === category
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                  : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-dark-200 dark:hover:bg-dark-700'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.15 }}
                className="group"
              >
                <div className="h-full p-1 rounded-3xl bg-gradient-to-br from-dark-200 dark:from-dark-700 via-transparent to-dark-200 dark:to-dark-700 hover:from-primary-500/50 hover:to-teal-500/50 transition-all duration-500">
                  <div className="h-full p-6 lg:p-8 rounded-[22px] bg-white dark:bg-dark-900">
                    {/* Project Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-3xl shadow-lg`}>
                          {project.image}
                        </div>
                        <div>
                          <span className="text-xs font-mono text-primary-500">{project.date}</span>
                          <h3 className="font-display text-xl lg:text-2xl font-bold text-dark-900 dark:text-white">
                            {project.title}
                          </h3>
                          <p className="text-sm text-dark-500 dark:text-dark-400">{project.subtitle}</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400">
                        {project.category}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-dark-600 dark:text-dark-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3 mb-6">
                      {project.features.map((feature, fIndex) => (
                        <div key={fIndex} className="flex items-start gap-3">
                          <Sparkles className="w-4 h-4 mt-1 text-primary-500 flex-shrink-0" />
                          <span className="text-sm text-dark-600 dark:text-dark-300">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs font-mono rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 border border-dark-200 dark:border-dark-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-4 pt-4 border-t border-dark-100 dark:border-dark-800">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span className="text-sm font-medium">Code</span>
                      </motion.a>
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-500/30 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-sm font-medium">Live Demo</span>
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/CADEION/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white font-medium transition-all"
          >
            <Github className="w-5 h-5" />
            <span>View More on GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

