'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, Download, Sparkles } from 'lucide-react'
import Link from 'next/link'

const socialLinks = [
  { icon: Github, href: 'https://github.com/CADEION/', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/tahirshaik', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:smdtahir99@gmail.com', label: 'Email' },
]

const floatingElements = [
  { icon: '⚛️', delay: 0, x: '10%', y: '20%' },
  { icon: '🚀', delay: 0.5, x: '85%', y: '15%' },
  { icon: '💻', delay: 1, x: '75%', y: '70%' },
  { icon: '🎯', delay: 1.5, x: '15%', y: '75%' },
  { icon: '✨', delay: 2, x: '90%', y: '45%' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 mesh-bg dark:mesh-bg mesh-bg-light" />
      <div className="absolute inset-0 dots-pattern opacity-50 dark:opacity-30" />

      {/* Floating Elements */}
      {floatingElements.map((el, index) => (
        <motion.div
          key={index}
          className="absolute text-4xl hidden lg:block"
          style={{ left: el.x, top: el.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: el.delay, duration: 0.5 }}
        >
          <motion.span
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: el.delay }}
            className="block"
          >
            {el.icon}
          </motion.span>
        </motion.div>
      ))}

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
              Open to Work
            </span>
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6"
          >
            Hi, I'm{' '}
            <span className="relative">
              <span className="text-gradient">Tahir Shaik</span>
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-3 bg-primary-500/20 -skew-x-12"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              />
            </span>
          </motion.h1>

          {/* Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-dark-600 dark:text-dark-300 font-medium">
              Full Stack Developer{' '}
              <span className="text-primary-500">&</span> QA Engineer
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-2xl mx-auto text-lg text-dark-500 dark:text-dark-400 mb-12 leading-relaxed"
          >
            I build scalable web applications with the{' '}
            <span className="text-primary-500 font-semibold">MERN Stack</span> and ensure 
            software quality through{' '}
            <span className="text-primary-500 font-semibold">automation testing</span>. 
            Currently working at{' '}
            <span className="font-semibold">SymphonyAI</span> as a QA Automation Intern.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <Link href="#contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Mail className="w-5 h-5" />
                Get in Touch
              </motion.button>
            </Link>
            <motion.a
              href="/resume.pdf"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary flex items-center gap-2 w-full sm:w-auto justify-center text-dark-700 dark:text-white"
            >
              <Download className="w-5 h-5" />
              Download Resume
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center justify-center gap-4"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.2, y: -4 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 flex items-center justify-center text-dark-600 dark:text-dark-400 hover:text-primary-500 hover:border-primary-500 transition-all shadow-lg shadow-dark-900/5"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <Link href="#about">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-dark-400 hover:text-primary-500 transition-colors cursor-pointer"
            >
              <span className="text-sm font-medium">Scroll Down</span>
              <ArrowDown className="w-5 h-5" />
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

