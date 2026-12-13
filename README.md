# Divyashwar Raj Gurung - Portfolio

A stunning, modern portfolio website showcasing my work as a Senior Software Engineer, built with cutting-edge web technologies and AI-powered features.

🔗 **Live Site:** [https://divyashwar.vercel.app/](https://divyashwar.vercel.app/)

## 🚀 Features

- **Light & Dark Mode** - Charcoal dark theme and soft off-white light theme (no pure black or white), toggled from the navbar and remembered per visitor
- **Interactive Animations** - Smooth 60fps animations powered by Framer Motion
- **Custom Cursor Tracker** - Hardware-accelerated custom cursor with spring physics
- **Interactive Background** - Canvas-based particle system that responds to mouse movement
- **Floating Navigation** - Auto-hiding navbar with scroll detection
- **Magic UI Components** - Beautiful glassmorphism cards with Bento Grid layout
- **Fully Responsive** - Optimized for mobile, tablet, and desktop
- **Performance First** - Optimized animations with RAF throttling and debouncing
- **AI-Focused Showcase** - Highlighting expertise in AI/ML technologies

## 🎨 Design Highlights

- Charcoal dark theme and off-white light theme driven by CSS design tokens
- Glassmorphism effects and backdrop blur
- Smooth scroll animations with viewport detection
- Brand-specific color schemes for each project
- Gradient text effects and animated sparkles

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - Latest React with server components
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **Lucide Icons** - Beautiful icon library

### UI Components
- **shadcn/ui** - Re-usable component library
- **Magic UI** - Custom animated components
  - Bento Grid
  - Animated Text
  - Sparkles Effect

### Performance
- Canvas optimization with device pixel ratio support
- RequestAnimationFrame throttling for event handlers
- Debounced resize events
- Passive event listeners
- Hardware-accelerated transforms

## 📂 Project Structure

```
ai-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx            # Main portfolio page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── hero-section.tsx         # Hero with name and intro
│   │   ├── skills-section.tsx       # Technical skills showcase
│   │   ├── projects-section.tsx     # Featured projects
│   │   ├── experience-section.tsx   # Work experience
│   │   ├── contact-section.tsx      # Contact information
│   │   ├── floating-navbar.tsx      # Navigation bar
│   │   ├── cursor-tracker.tsx       # Custom cursor
│   │   ├── interactive-background.tsx # Particle system
│   │   ├── magicui/
│   │   │   ├── animated-text.tsx    # Text animations
│   │   │   ├── bento-grid.tsx       # Grid layout
│   │   │   └── sparkles.tsx         # Sparkle effect
│   │   └── ui/                      # shadcn components
│   └── lib/
│       └── utils.ts            # Utility functions
├── public/                     # Static assets (incl. generated resume.pdf)
├── scripts/resume/             # Resume source (HTML) + Playwright PDF build
├── tailwind.config.ts         # Tailwind configuration
└── package.json               # Dependencies
```

## 🎯 Featured Projects

1. **PDF Q&A AI SaaS** - Claude AI-powered PDF analysis with RAG
2. **Astra Theme** - World's most popular WordPress theme (7M+ active)
3. **OttoKit** - No-code AI automation platform
4. **SureCart** - Next.js e-commerce with AI insights
5. **Sigmize** - AI-powered A/B testing platform
6. **ExtraHelper** - Multi-tenant restaurant management SaaS (Next.js + Supabase RLS)
7. **ExtraHelper Mobile** - Flutter staff app for the ExtraHelper platform, live on the App Store
8. **Redeemic** - WordPress plugin turning AppSumo codes into Lemon Squeezy licenses
9. **GymTrack Pro** - Native iOS workout tracker, live on the App Store
10. **Gym Tross** - Flutter front-desk app for gym staff on Supabase, live on the App Store
11. **LOG Fitness Nepal** - Flutter members' app in English and Nepali, live on the App Store
12. **Lord of Gyms** - Multi-branch gym management SaaS console (Next.js 16 + Supabase RLS)
13. **MultiStepForms** - Multi-step form builder for WordPress with payments and Google Sheets sync (AI Publish)
14. **Formgic** - Conversational chat-style form plugin for WordPress (AI Publish)
15. **LOG Fitness** - Brand and marketing site for Lord of Gyms & Fitness
16. **The Sekuwa Station** - Restaurant website for a sekuwa grill in Hetauda, Nepal

## 📄 Resume

The resume is generated, not hand-edited. Edit `scripts/resume/resume.html`, then either:

```bash
pnpm resume   # renders public/resume.pdf locally with headless Chromium
```

or just push the change: the **Build resume PDF** workflow (`.github/workflows/resume.yml`)
renders the PDF on GitHub Actions and commits `public/resume.pdf` back to the same branch.
It can also be run on demand from the Actions tab.

Share these stable links; they always point at the latest build:

- https://divyashwar.vercel.app/resume (short link, redirects to the PDF)
- https://divyashwar.vercel.app/resume.pdf
- https://github.com/D-Raj-Grg/ai-portfolio/raw/main/public/resume.pdf

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and pnpm installed

### Installation

```bash
# Clone the repository
git clone https://github.com/D-Raj-Grg/ai-portfolio.git

# Navigate to project directory
cd ai-portfolio

# Install dependencies
pnpm install

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

### Build for Production

```bash
# Create optimized production build
pnpm build

# Start production server
pnpm start
```

## 📊 Performance Optimizations

### Interactive Background
- Increased dot spacing from 40px to 50px (fewer particles)
- Removed expensive gradient fills
- Added RAF throttling for mousemove events
- Debounced resize events (150ms)
- Proper cleanup of animation frames

### Cursor Tracker
- Using Framer Motion `useMotionValue` and `useSpring`
- Hardware-accelerated CSS transforms
- RAF throttling for cursor updates
- Optimized clickable element detection

### Floating Navbar
- Ref-based scroll position (prevents re-renders)
- RAF-based scroll throttling
- Passive event listeners

## 🎨 Color Palette

- **Primary:** Emerald (#10b981) to Green (#22c55e) gradients
- **Secondary:** Teal (#14b8a6) and Lime (#84cc16) for gradient variation
- **Background:** Dark slate with emerald/green tint (#0f172a, #1e293b)
- **Text:** White/Slate variations
- **Accents:** Project-specific brand colors

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Add any environment variables here
NEXT_PUBLIC_SITE_URL=https://divyashwar.vercel.app
```

### Tailwind Config

The project uses Tailwind CSS 4 with custom configuration for animations, colors, and plugins.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 About Me

I'm Divyashwar Raj Gurung, a Senior Software Engineer with 6+ years of experience building high-performance web applications. I specialize in:

- Frontend Development (React, Next.js, TypeScript)
- AI/ML Integration (Claude AI, RAG systems)
- WordPress Development (Theme & Plugin)
- SaaS Product Development
- Performance Optimization

## 🔗 Links

- **Portfolio:** [https://divyashwar.vercel.app/](https://divyashwar.vercel.app/)
- **LinkedIn:** [linkedin.com/in/divyashwar](https://www.linkedin.com/in/divyashwar/)
- **GitHub:** [github.com/D-Raj-Grg](https://github.com/D-Raj-Grg/)
- **Email:** clixacom@gmail.com

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)
- Icons by [Lucide](https://lucide.dev/)
- Deployed on [Vercel](https://vercel.com/)

---

⭐ Star this repo if you found it helpful!
