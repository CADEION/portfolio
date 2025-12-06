# 🚀 Tahir Shaik - Portfolio Website

A modern, responsive portfolio website built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

![Portfolio Preview](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

## ✨ Features

- 🎨 **Modern Design** - Clean, professional UI with glassmorphism effects
- 🌙 **Dark/Light Mode** - Seamless theme switching
- 📱 **Fully Responsive** - Works on all devices
- ⚡ **Fast Performance** - Optimized with Next.js
- 🎬 **Smooth Animations** - Powered by Framer Motion
- 📧 **Contact Form** - Ready for integration with EmailJS/Formspree
- 🔍 **SEO Optimized** - Meta tags and structured data

## 📋 Sections

1. **Hero** - Eye-catching introduction with CTA buttons
2. **About** - Personal information and highlights
3. **Skills** - Technical skills with animated progress bars
4. **Experience** - Work history timeline
5. **Projects** - Featured projects with filtering
6. **Education** - Academic background
7. **Achievements** - Certifications and awards
8. **Contact** - Contact form and social links

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Theme:** next-themes
- **TypeScript:** Full type safety

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/CADEION/portfolio.git
cd portfolio
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server:**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## 📦 Build for Production

```bash
npm run build
npm run start
```

## 🌐 Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy your portfolio is using [Vercel](https://vercel.com):

1. **Push your code to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

2. **Deploy with Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"

3. **Done!** Your site will be live at `https://your-project.vercel.app`

### Deploy to GitHub Pages

1. **Install gh-pages:**
```bash
npm install --save-dev gh-pages
```

2. **Add to package.json:**
```json
{
  "scripts": {
    "deploy": "next build && next export && gh-pages -d out"
  }
}
```

3. **Update next.config.js:**
```js
const nextConfig = {
  output: 'export',
  basePath: '/portfolio',
  images: { unoptimized: true }
}
```

4. **Deploy:**
```bash
npm run deploy
```

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect your GitHub repository
5. Build command: `npm run build`
6. Publish directory: `.next`
7. Deploy!

## 📝 Configuration

### Update Personal Information

Edit the content in these files:
- `src/components/sections/Hero.tsx` - Name, title, description
- `src/components/sections/About.tsx` - Bio and highlights
- `src/components/sections/Experience.tsx` - Work experience
- `src/components/sections/Projects.tsx` - Your projects
- `src/components/sections/Education.tsx` - Education history
- `src/components/sections/Achievements.tsx` - Awards and certs
- `src/components/sections/Contact.tsx` - Contact info

### Add Your Resume

1. Place your resume PDF in `public/resume.pdf`
2. The download button will automatically work

### Contact Form Integration

To make the contact form functional, integrate with:

**Option 1: EmailJS**
```bash
npm install @emailjs/browser
```

**Option 2: Formspree**
- Sign up at [formspree.io](https://formspree.io)
- Update form action URL

**Option 3: Custom Backend**
- Create an API route at `src/app/api/contact/route.ts`

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to change the color scheme:

```ts
colors: {
  primary: {
    500: '#22c55e', // Main green color
    // ... other shades
  },
}
```

### Fonts

The site uses:
- **Clash Display** - Headings
- **Satoshi** - Body text
- **JetBrains Mono** - Code

Update in `src/app/globals.css`:
```css
@import url('https://api.fontshare.com/v2/css?f[]=clash-display@...');
```

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   └── components/
│       ├── Navbar.tsx       # Navigation
│       ├── Footer.tsx       # Footer
│       ├── ScrollToTop.tsx  # Scroll button
│       ├── ThemeProvider.tsx # Theme context
│       └── sections/
│           ├── Hero.tsx
│           ├── About.tsx
│           ├── Skills.tsx
│           ├── Experience.tsx
│           ├── Projects.tsx
│           ├── Education.tsx
│           ├── Achievements.tsx
│           └── Contact.tsx
├── public/
│   ├── favicon.ico
│   └── resume.pdf          # Your resume
├── tailwind.config.ts
├── next.config.js
├── package.json
└── README.md
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Connect

- **GitHub:** [github.com/CADEION](https://github.com/CADEION/)
- **LeetCode:** [leetcode.com/u/smdtahir99](https://leetcode.com/u/smdtahir99/)
- **Email:** smdtahir99@gmail.com

---

Built with ❤️ by **Tahir Shaik**

⭐ Star this repo if you found it helpful!

