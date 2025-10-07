## Personal Website Rebuild Plan (2025)

### References
- Resume site: `https://test3-142722.firebaseapp.com/resume.html`
- React/Vercel site: `https://me-react-bo.vercel.app/`

### Objectives
- Build a modern, fast, accessible personal website showcasing resume, work experience, portfolio(projects), and contact.
- Preserve the content and structure of the resume site (Home, Portfolio, About, Experience, Contact, Resume) while modernizing UX and codebase.
- Optimize for performance (Lighthouse 90+), accessibility (WCAG AA), and SEO with clean URLs and metadata.
- Make content easy to update with content-as-code (Markdown/MDX) and automated deploymen.

### Audience & Tone
- Audience: recruiters, engineering managers, collaborators.
- Tone: professional, concise, technical, personable.

### Information Architecture (Routes)
- Home (`/`): hero, summary, latest projects, CTA to resume/contact.
- Portfolio (`/projects`): project cards with tech tags, links, case studies.
- Project detail (`/projects/[slug]`): writeups with images, code links, outcomes.
- Experience (`/experience`): timeline and highlights (Google contractor, Pro-Tek, IVIDIA, Zhengzhou Grain College Silo Eng.).
- Skills (`/skills`): categorized skills grid (Frontend, Backend, Infra/Tools, Data).
- About (`/about`): short bio, photo, values, interests.
- Resume (`/resume`): embedded PDF preview + download button; link from nav.
- Contact (`/contact`): email form + direct email; social links.
- Blog (`/blog`): blog support markdown render files

### Content Inventory (from legacy resume)
- Header: Name (Lei Zhang), title (FrontEnd/Full-Stack Developer), location (Kirkland, WA), email (zhanglee666@gmail.com)
- Objective: Seeking Software Engineer Position (FrontEnd/Full stack).
- Skills: it's template or JSON file, can be update by later
- Experience:  it's template or JSON file, can be update by later
- Projects:  it's template or JSON file, can be update by later
- Education:  it's template or JSON file, can be update by later

### Visual Design & UX
- Layout: clean, grid-based, generous whitespace; responsive from mobile first.
- Theme: light/dark toggle; accent color consistent with brand.
- Components: sticky nav, hero section with CTA, skills grid, experience timeline, project cards, footer with contact and social.
- Interactions: subtle transitions, reduced motion preference respected.
- Media: optimized images (next/image), SVG icons, lazy loading.
- need the animation effect, such as code

### Technical Architecture
- Framework: Next.js (App Router) + React + TypeScript for SSG/ISR, routing, and performance.
- Styling: Tailwind CSS; utility-first with small component primitives; optional shadcn/ui for accessible components.
- Content: Markdown/MDX for projects, experience bullets, and blog posts; JSON/YAML for metadata.
- Assets: `/public` for images and resume PDF; use `next/image` for optimization.
- Forms: Contact via server action or API route; deliver via Resend/Email or Formspree if no backend.
- Analytics: Vercel Analytics (or Plausible/GTM as needed).
- SEO: next-seo or custom metadata; OpenGraph/Twitter cards; sitemap.xml and robots.txt.
- CI/CD: GitHub → Vercel for preview and production deployments; PR previews.

### Performance, Accessibility, and Quality Targets
- Performance: Lighthouse 90+ on mobile/desktop; TTI < 2.5s; CLS < 0.1.
- Accessibility: WCAG 2.1 AA; semantic HTML, focus states, color contrast, ARIA where needed.
- i18n: En-US initially; add locales later if needed.
- Testing: Playwright for critical flows (nav, project page, contact form); ESLint + TypeScript strict.

### Project Structure
```text
personal-web/
  app/
    (marketing)/
      page.tsx            # Home
      about/page.tsx
      contact/page.tsx
      resume/page.tsx     # PDF embed + download
      skills/page.tsx
      experience/page.tsx
      projects/page.tsx
      projects/[slug]/page.tsx
    api/
      contact/route.ts    # email submit handler (optional)
    layout.tsx
    globals.css
  components/
    common/               # Nav, Footer, ThemeToggle
    ui/                   # Reusable UI primitives
  content/
    projects/*.mdx
    experience/*.md
    resume/LeiZhang.pdf
  public/
    images/
  lib/
    seo.ts
    mdx.ts
  styles/
    tailwind.css
  package.json
  tsconfig.json
  tailwind.config.ts
  next.config.ts
  README.md
```

### Implementation Steps
1) Initialize project
   - Create Next.js + TypeScript app; add Tailwind CSS.
   - Configure base metadata, fonts, and color theme.

2) Global shell and navigation
   - Implement `layout.tsx`, header/nav, footer, theme toggle, skip-to-content link.

3) Home page
   - Hero with name, title, short blurb, CTA buttons (View Resume, Contact).
   - Highlight 3–6 featured projects.

4) Projects
   - Content model for projects in MDX with fields: title, year, description, tech, links, images.
   - List page with filters by tag; detail pages statically generated.

5) Experience & Skills
   - Timeline component for positions; collapsible details; highlight key outcomes.
   - Skills grid grouped (Frontend, Backend, Tools, Cloud/Data).

6) Resume
   - Add `public/resume/LeiZhang.pdf`; build `resume/page.tsx` with inline viewer + download.
   - Ensure canonical URL and shareable OpenGraph image.

7) About & Contact
   - About with photo, brief story, values; link to social profiles.
   - Contact form posting to API route; send email via Resend or use Formspree.

8) SEO & Analytics
   - Implement `robots.txt`, `sitemap.xml`, semantic headings, structured data (Person, Project).
   - Configure analytics and consent (if required).

9) Performance & a11y pass
   - Optimize images, reduce JS on marketing pages, check color contrast, keyboard nav, screen reader labels.

10) Deployment
   - Hook GitHub repo to Vercel; set up preview deployments; production domain.

### Acceptance Criteria
- Pages: Home, Projects (list/detail), Experience, Skills, About, Resume, Contact exist and render on mobile and desktop.
- Resume PDF is downloadable and embeddable; all nav links work.
- Lighthouse scores 90+; no critical a11y violations; CI build passes.
- Deployed to Vercel with custom domain; analytics collecting page views.



### Notes on References
- The existing resume site informs IA and content: `https://test3-142722.firebaseapp.com/resume.html`.
- The React/Vercel site validates Vercel hosting and a React-based setup: `https://me-react-bo.vercel.app/`.


