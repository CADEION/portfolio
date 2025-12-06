'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, Calendar, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react'

const experiences = [
  {
    id: 1,
    role: 'QA Automation Intern',
    company: 'SymphonyAI',
    location: 'Remote / Hybrid',
    period: 'Nov 2025 – Present',
    type: 'Internship',
    description: 'Automating ITSM workflows for a multi-tenant SaaS platform, building scalable test frameworks.',
    highlights: [
      'Automated ITSM workflows (Incident, Change, Service Requests) using TestComplete (BDD), Playwright, REST APIs, and MS SQL',
      'Built a scalable data-driven modular regression framework; reduced manual regression effort by 60%',
      'Performed end-to-end validation (UI + API + DB) to maintain integrity in SLA & escalation workflows',
      'Integrated test suites into Jenkins CI/CD to improve release readiness and deployment reliability',
    ],
    technologies: ['TestComplete', 'Playwright', 'REST APIs', 'MS SQL', 'Jenkins', 'BDD'],
    color: 'primary',
  },
  {
    id: 2,
    role: 'Backend Developer Intern',
    company: 'Egg Bucket',
    location: 'Bangalore, India',
    period: 'Nov 2024 – Mar 2025',
    type: 'Internship',
    description: 'Developed scalable backend services using Node.js and MongoDB with OOP-based architecture.',
    highlights: [
      'Developed scalable backend services using Node.js, Express.js, MongoDB with OOP-based architecture',
      'Improved MongoDB aggregation performance by 40% and enhanced throughput',
      'Implemented Firebase Authentication & Realtime DB for geolocation-based logistics',
      'Worked in Agile sprints with unit testing, Git, and code reviews',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'Firebase', 'REST APIs', 'Git'],
    color: 'teal',
  },
]

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section
      id="experience"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-dark-50 dark:bg-dark-900" />
      <div className="absolute inset-0 dots-pattern opacity-30 dark:opacity-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-primary-500" />
            <span className="text-primary-500 font-mono text-sm font-medium">Career Path</span>
            <div className="w-12 h-px bg-primary-500" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-2xl mx-auto">
            My professional journey in software development and quality assurance
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-500 via-teal-500 to-primary-500 hidden md:block" />

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.2, duration: 0.5 }}
                className={`relative flex flex-col lg:flex-row gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 lg:left-1/2 -translate-x-1/2 hidden md:flex">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.4 + index * 0.2 }}
                    className={`w-4 h-4 rounded-full ${
                      exp.color === 'primary' 
                        ? 'bg-primary-500 ring-4 ring-primary-500/20' 
                        : 'bg-teal-500 ring-4 ring-teal-500/20'
                    }`}
                  />
                </div>

                {/* Content Card */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div className="ml-16 md:ml-0">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className={`p-6 lg:p-8 rounded-2xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 shadow-xl hover:shadow-2xl transition-all ${
                        exp.color === 'primary' 
                          ? 'hover:border-primary-500/50' 
                          : 'hover:border-teal-500/50'
                      }`}
                    >
                      {/* Header */}
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                              exp.color === 'primary'
                                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                                : 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400'
                            }`}>
                              {exp.type}
                            </span>
                          </div>
                          <h3 className="font-display text-xl lg:text-2xl font-bold text-dark-900 dark:text-white">
                            {exp.role}
                          </h3>
                          <p className={`font-semibold ${
                            exp.color === 'primary' ? 'text-primary-500' : 'text-teal-500'
                          }`}>
                            {exp.company}
                          </p>
                        </div>
                        <div className={`p-3 rounded-xl ${
                          exp.color === 'primary'
                            ? 'bg-primary-50 dark:bg-primary-900/20'
                            : 'bg-teal-50 dark:bg-teal-900/20'
                        }`}>
                          <Briefcase className={`w-6 h-6 ${
                            exp.color === 'primary' ? 'text-primary-500' : 'text-teal-500'
                          }`} />
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-dark-500 dark:text-dark-400">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-dark-600 dark:text-dark-300 mb-6">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <div className="space-y-3 mb-6">
                        {exp.highlights.map((highlight, hIndex) => (
                          <motion.div
                            key={hIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.5 + index * 0.2 + hIndex * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2 className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                              exp.color === 'primary' ? 'text-primary-500' : 'text-teal-500'
                            }`} />
                            <span className="text-sm text-dark-600 dark:text-dark-300">
                              {highlight}
                            </span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs font-mono rounded-lg bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden lg:block lg:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-16"
        >
          <a
            href="/resume.pdf"
            target="_blank"
            className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 font-medium transition-colors group"
          >
            <span>View Full Resume</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

