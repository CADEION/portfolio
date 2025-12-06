'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, Heart, ArrowUpRight, Code2 } from 'lucide-react'
import Link from 'next/link'

const socialLinks = [
  { icon: Github, href: 'https://github.com/CADEION/', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/tahirshaik', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:smdtahir99@gmail.com', label: 'Email' },
]

const quickLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-dark-50 dark:bg-dark-900 border-t border-dark-200 dark:border-dark-800">
      {/* Background Pattern */}
      <div className="absolute inset-0 dots-pattern opacity-30 dark:opacity-10" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-xl font-bold">
                Tahir<span className="text-primary-500">.</span>
              </span>
            </Link>
            <p className="text-dark-600 dark:text-dark-400 max-w-md mb-6 leading-relaxed">
              Full Stack Developer & QA Automation Engineer passionate about building 
              scalable applications and ensuring software quality through automation.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 flex items-center justify-center text-dark-600 dark:text-dark-400 hover:text-primary-500 hover:border-primary-500 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-dark-600 dark:text-dark-400 hover:text-primary-500 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:smdtahir99@gmail.com"
                  className="flex items-center gap-3 text-dark-600 dark:text-dark-400 hover:text-primary-500 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-sm">smdtahir99@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+917569400387"
                  className="flex items-center gap-3 text-dark-600 dark:text-dark-400 hover:text-primary-500 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className="text-sm">+91-7569400387</span>
                </a>
              </li>
            </ul>
            
            {/* LeetCode Link */}
            <a
              href="https://leetcode.com/u/smdtahir99/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors text-sm font-medium"
            >
              <span>LeetCode Profile</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-dark-200 dark:border-dark-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-dark-500 dark:text-dark-500 text-sm flex items-center gap-1">
              © {currentYear} Tahir Shaik. Built with
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              using Next.js & Tailwind
            </p>
            <div className="flex items-center gap-6 text-sm text-dark-500 dark:text-dark-500">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                Available for opportunities
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

