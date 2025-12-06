import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/ThemeProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tahir Shaik | Software Developer & QA Engineer',
  description: 'Portfolio of Tahir Shaik - Full Stack Developer, QA Automation Engineer specializing in MERN Stack, Playwright, and CI/CD. Open to opportunities at Google, Microsoft, Amazon, and top tech companies.',
  keywords: ['Tahir Shaik', 'Full Stack Developer', 'QA Engineer', 'MERN Stack', 'React', 'Node.js', 'Playwright', 'Software Engineer'],
  authors: [{ name: 'Tahir Shaik' }],
  openGraph: {
    title: 'Tahir Shaik | Software Developer & QA Engineer',
    description: 'Full Stack Developer & QA Automation Engineer specializing in MERN Stack and Test Automation',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tahir Shaik | Software Developer',
    description: 'Full Stack Developer & QA Automation Engineer',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider>
          <div className="min-h-screen bg-white dark:bg-dark-950 text-dark-900 dark:text-white transition-colors duration-300">
            <div className="noise" />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <ScrollToTop />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

