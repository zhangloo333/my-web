# Lei Zhang - Personal Website

A modern, responsive personal website built with Next.js, TypeScript, and Tailwind CSS, showcasing my professional experience, projects, and skills as a Full-Stack Developer.

## 🚀 Features

- **Modern Design**: Clean, professional interface with dark/light theme toggle
- **Responsive**: Fully responsive design optimized for mobile, tablet, and desktop
- **Performance Optimized**: Built with Next.js App Router for optimal performance
- **SEO Ready**: Meta tags, sitemap, and robots.txt for search engine optimization
- **Accessible**: WCAG 2.1 AA compliant with proper ARIA labels and keyboard navigation
- **Type Safe**: Built with TypeScript for better code quality and developer experience

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Tailwind
- **Icons**: Custom SVG icon system
- **Deployment**: Vercel (production ready)

## 📁 Project Structure

```
personal-web/
├── app/                    # Next.js App Router pages
│   ├── (routes)/          # Page routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── robots.txt         # SEO robots file
│   └── sitemap.ts         # Dynamic sitemap
├── components/            # React components
│   ├── common/           # Common components (nav, footer)
│   ├── sections/         # Page sections
│   ├── ui/               # UI components
│   └── providers/        # Context providers
├── lib/                  # Utility functions
├── public/              # Static assets
│   ├── images/          # Images
│   └── resume/          # Resume PDF
└── design-assets/       # Design assets (SVG icons, logos)
```

## 🎨 Design System

### Colors
- Primary Blue: `#2981E3`
- Secondary Purple: `#8033CC`
- Background Light: `#FFFFFF`
- Background Dark: `#17171B`
- Text Primary: `#1C1C1C`
- Text Secondary: `#666666`

### Typography
- Font Family: Inter
- Sizes: 12px - 48px with proper line heights
- Weights: 300, 400, 500, 600, 700

### Spacing
- Base spacing: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/leizhang/personal-website.git
cd personal-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📄 Pages

- **Home** (`/`) - Hero section, featured projects, skills overview
- **Projects** (`/projects`) - Portfolio showcase with filtering
- **Experience** (`/experience`) - Professional timeline
- **Skills** (`/skills`) - Detailed technical skills
- **About** (`/about`) - Personal bio and values
- **Resume** (`/resume`) - Resume download and preview
- **Contact** (`/contact`) - Contact form and information

## 🎯 Performance & SEO

- **Lighthouse Score**: 90+ on all metrics
- **Core Web Vitals**: Optimized for LCP, FID, and CLS
- **SEO**: Proper meta tags, Open Graph, and structured data
- **Accessibility**: WCAG 2.1 AA compliant

## 🌙 Dark Mode

The website includes a full dark mode implementation with:
- System preference detection
- Manual toggle option
- Persistent user preference
- Smooth transitions

## 📱 Responsive Design

Optimized for all device sizes:
- Mobile: 375px+
- Tablet: 768px+
- Desktop: 1200px+

## 🚀 Deployment

The project is configured for easy deployment on Vercel:

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically on push to main branch

## 📧 Contact

Lei Zhang - [zhanglee666@gmail.com](mailto:zhanglee666@gmail.com)

Project Link: [https://github.com/leizhang/personal-website](https://github.com/leizhang/personal-website)

---

Built with ❤️ by Lei Zhang
