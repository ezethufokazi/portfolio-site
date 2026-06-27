# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a React portfolio site for Ezethu Fokazi at ezethufokazi.dev, hosted on AWS S3 + CloudFront with GitHub Actions CI/CD.

**Architecture:** Single-page React app with a fixed sidebar nav and scrollable main content area. No backend — contact section uses direct email and LinkedIn links. Deployed as a static build to S3, served via CloudFront with HTTPS, DNS via Route 53 (hosted zone already created).

**Tech Stack:** React 18, Vite 5, Tailwind CSS 3, Vitest + React Testing Library, AWS (S3, CloudFront, ACM, Route 53), GitHub Actions

## Global Constraints

- Node.js ≥ 18 required — run `node -v` to verify before starting
- Color palette: navy `#1e3a5f`, accent blue `#2563eb`, background `#f8fafc`, sidebar text `#93c5fd`
- All section headings: navy bold uppercase, 3px `#2563eb` left border
- Sidebar: fixed, `180px` wide on desktop, collapses to hamburger on mobile (breakpoint: `md` / 768px)
- CV file: `EzethuFokazi_CV.pdf` hosted in S3 at `/EzethuFokazi_CV.pdf`, linked from hero "Download CV" button
- Domain: `ezethufokazi.dev` (Route 53 hosted zone already active)
- No Lambda, API Gateway, SES, or any backend
- Every new source file has a corresponding test

---

## File Map

```
recruitment/
├── .github/
│   └── workflows/
│       └── deploy.yml                    # GitHub Actions: build + S3 sync + CF invalidation
├── public/
│   └── EzethuFokazi_CV.pdf               # CV served as static asset
├── src/
│   ├── main.jsx                          # React DOM root
│   ├── App.jsx                           # Layout: Sidebar + scrollable main
│   ├── index.css                         # Tailwind directives only
│   ├── test/
│   │   └── setup.js                      # jest-dom matcher registration
│   ├── data/
│   │   └── content.js                    # All site content as plain JS objects
│   ├── hooks/
│   │   └── useActiveSection.js           # Intersection Observer → active section id
│   ├── components/
│   │   ├── Sidebar.jsx                   # Logo, nav links (with active state), social icons
│   │   └── sections/
│   │       ├── Hero.jsx
│   │       ├── About.jsx
│   │       ├── Skills.jsx
│   │       ├── Projects.jsx
│   │       ├── Certifications.jsx
│   │       └── Contact.jsx
│   └── ui/
│       ├── SectionHeading.jsx            # Reusable heading with blue left border
│       ├── SkillTag.jsx                  # Tag with variant prop (testing|language|tool|knowledge)
│       └── ProjectCard.jsx              # Card with blue top border, name, stack, GitHub link
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

### Task 1: Project scaffolding and configuration

**Files:**
- Create: `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/test/setup.js`

**Interfaces:**
- Produces: running dev server at `http://localhost:5173`, passing `npm test` command

- [ ] **Step 1: Verify Node.js is installed**

```bash
node -v
npm -v
```
Expected: Node ≥ 18.x, npm ≥ 9.x. If not installed, download from nodejs.org.

- [ ] **Step 2: Initialise git repo and create Vite project**

Run from `C:\Users\ezeth\recruitment`:
```bash
git init
npm create vite@latest . -- --template react
```
When prompted "Current directory is not empty — remove existing files and continue?" select **Yes**.
When prompted for framework: **React**. Variant: **JavaScript**.

- [ ] **Step 3: Install Tailwind CSS and testing dependencies**

```bash
npm install
npm install -D tailwindcss@3 postcss autoprefixer
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
npx tailwindcss init -p
```

- [ ] **Step 4: Configure Tailwind**

Replace `tailwind.config.js` with:
```js
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1e3a5f',
          light: '#2d4f7a',
        },
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 5: Configure Vite for testing**

Replace `vite.config.js` with:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})
```

- [ ] **Step 6: Create test setup file**

Create `src/test/setup.js`:
```js
import '@testing-library/jest-dom'
```

- [ ] **Step 7: Replace index.css with Tailwind directives**

Replace entire `src/index.css` with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 8: Add test script to package.json**

In `package.json`, add to `"scripts"`:
```json
"test": "vitest",
"test:run": "vitest run"
```

- [ ] **Step 9: Replace App.jsx with layout shell**

Replace `src/App.jsx` with:
```jsx
export default function App() {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <aside className="w-[180px] bg-navy flex-shrink-0">
        {/* Sidebar goes here */}
      </aside>
      <main className="flex-1 overflow-y-auto">
        {/* Sections go here */}
      </main>
    </div>
  )
}
```

- [ ] **Step 10: Verify dev server starts**

```bash
npm run dev
```
Expected: `http://localhost:5173` loads with a blank navy sidebar on the left.

- [ ] **Step 11: Verify tests run**

```bash
npm run test:run
```
Expected: "No test files found" — that's fine, scaffold is working.

- [ ] **Step 12: Create .gitignore and commit**

Vite creates `.gitignore` automatically. Add to it:
```
.env
.env.local
```

```bash
git add .
git commit -m "feat: scaffold React + Vite + Tailwind + Vitest"
```

---

### Task 2: Content data layer

**Files:**
- Create: `src/data/content.js`
- Test: `src/data/content.test.js`

**Interfaces:**
- Produces: named exports `projects`, `skillGroups`, `certifications` consumed by section components

- [ ] **Step 1: Write the failing test**

Create `src/data/content.test.js`:
```js
import { projects, skillGroups, certifications } from './content'

test('projects has 8 entries each with name, stack, and github', () => {
  expect(projects).toHaveLength(8)
  projects.forEach(p => {
    expect(p).toHaveProperty('name')
    expect(p).toHaveProperty('stack')
    expect(p).toHaveProperty('github')
  })
})

test('skillGroups has 4 groups each with label, variant, and skills array', () => {
  expect(skillGroups).toHaveLength(4)
  skillGroups.forEach(g => {
    expect(g).toHaveProperty('label')
    expect(g).toHaveProperty('variant')
    expect(Array.isArray(g.skills)).toBe(true)
  })
})

test('certifications has 2 entries each with name, issuer, and date', () => {
  expect(certifications).toHaveLength(2)
  certifications.forEach(c => {
    expect(c).toHaveProperty('name')
    expect(c).toHaveProperty('issuer')
    expect(c).toHaveProperty('date')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm run test:run -- src/data/content.test.js
```
Expected: FAIL — "Cannot find module './content'"

- [ ] **Step 3: Create content.js**

Create `src/data/content.js`:
```js
export const projects = [
  {
    name: 'OpenCart E-Commerce Automation',
    stack: 'Selenium · Java · TestNG · Maven · Docker · Jenkins',
    github: 'https://github.com/ezethufokazi/OpenCart-Automation',
  },
  {
    name: 'AutomationExercise E-Commerce Automation',
    stack: 'Selenium · Java · TestNG · Maven · Docker · Jenkins',
    github: 'https://github.com/ezethufokazi/AutomationExercise-E-Commerce-Automation',
  },
  {
    name: 'PetStore REST Assured API Automation',
    stack: 'Rest Assured · Java · TestNG · Maven · Extent Reports',
    github: 'https://github.com/ezethufokazi/PetStore-RestAssured-API-Testing',
  },
  {
    name: 'Restful Booker API Testing',
    stack: 'Postman · Newman · JavaScript',
    github: 'https://github.com/ezethufokazi/Restful-Booker-API-Testing',
  },
  {
    name: 'Trello API Testing',
    stack: 'Postman · Newman · JavaScript · Jira',
    github: 'https://github.com/ezethufokazi/Trello-API-Testing',
  },
  {
    name: 'NopCommerce Manual Testing',
    stack: 'Excel · Manual Testing · 257 test cases · 94.2% pass rate',
    github: 'https://github.com/ezethufokazi/NopCommerce-Testing',
  },
  {
    name: 'OrangeHRM Manual Testing',
    stack: 'Excel · Manual Testing · 117 test cases · 98.3% pass rate',
    github: 'https://github.com/ezethufokazi/OrangeHRM-Testing',
  },
  {
    name: 'SauceDemo Manual Testing',
    stack: 'Excel · Manual Testing · 68 test cases · 94.1% pass rate',
    github: 'https://github.com/ezethufokazi/SauceDemo-Testing',
  },
]

export const skillGroups = [
  {
    label: 'Testing',
    variant: 'testing',
    skills: [
      'Manual Testing',
      'API Testing',
      'Test Automation',
      'Cross-Browser Testing',
      'Boundary Value Testing',
      'Exploratory Testing',
      'Data-Driven Testing',
    ],
  },
  {
    label: 'Languages',
    variant: 'language',
    skills: ['Java', 'Python', 'JavaScript', 'SQL', 'HTML/CSS'],
  },
  {
    label: 'Tools',
    variant: 'tool',
    skills: [
      'Selenium WebDriver',
      'Rest Assured',
      'Postman',
      'Jenkins',
      'Docker',
      'Maven',
      'TestNG',
      'Jira',
      'GitHub',
    ],
  },
  {
    label: 'Dev Knowledge',
    variant: 'knowledge',
    skills: ['Agile / Scrum', 'SDLC', 'UML', 'Systems Analysis & Design'],
  },
]

export const certifications = [
  {
    name: 'Manual Software Testing',
    issuer: 'Udemy',
    date: 'Feb 2024',
  },
  {
    name: 'Selenium WebDriver with Java',
    issuer: 'Udemy',
    date: 'Jul 2023',
  },
]
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm run test:run -- src/data/content.test.js
```
Expected: 3 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/
git commit -m "feat: add site content data layer"
```

---

### Task 3: Shared UI components

**Files:**
- Create: `src/ui/SectionHeading.jsx`, `src/ui/SkillTag.jsx`, `src/ui/ProjectCard.jsx`
- Test: `src/ui/SectionHeading.test.jsx`, `src/ui/SkillTag.test.jsx`, `src/ui/ProjectCard.test.jsx`

**Interfaces:**
- `SectionHeading({ title })` — renders heading text
- `SkillTag({ label, variant })` — variant is one of `'testing' | 'language' | 'tool' | 'knowledge'`
- `ProjectCard({ name, stack, github })` — renders card with external GitHub link
- Consumed by: Skills.jsx, Projects.jsx, Certifications.jsx, and all section components

- [ ] **Step 1: Write failing tests**

Create `src/ui/SectionHeading.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import SectionHeading from './SectionHeading'

test('renders the title text', () => {
  render(<SectionHeading title="About Me" />)
  expect(screen.getByText('About Me')).toBeInTheDocument()
})
```

Create `src/ui/SkillTag.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import SkillTag from './SkillTag'

test('renders the label', () => {
  render(<SkillTag label="Selenium" variant="tool" />)
  expect(screen.getByText('Selenium')).toBeInTheDocument()
})
```

Create `src/ui/ProjectCard.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import ProjectCard from './ProjectCard'

test('renders name, stack and GitHub link', () => {
  render(
    <ProjectCard
      name="OpenCart Automation"
      stack="Selenium · Java"
      github="https://github.com/ezethufokazi/OpenCart-Automation"
    />
  )
  expect(screen.getByText('OpenCart Automation')).toBeInTheDocument()
  expect(screen.getByText('Selenium · Java')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
    'href',
    'https://github.com/ezethufokazi/OpenCart-Automation'
  )
})
```

- [ ] **Step 2: Run to verify they fail**

```bash
npm run test:run -- src/ui/
```
Expected: 3 FAILs — "Cannot find module"

- [ ] **Step 3: Implement SectionHeading**

Create `src/ui/SectionHeading.jsx`:
```jsx
export default function SectionHeading({ title }) {
  return (
    <div className="text-navy text-sm font-black uppercase tracking-wider border-l-[3px] border-blue-600 pl-2.5 mb-4">
      {title}
    </div>
  )
}
```

- [ ] **Step 4: Implement SkillTag**

Create `src/ui/SkillTag.jsx`:
```jsx
const variantClasses = {
  testing: 'bg-blue-50 border-blue-200 text-navy',
  language: 'bg-green-50 border-green-200 text-green-900',
  tool: 'bg-purple-50 border-purple-200 text-purple-900',
  knowledge: 'bg-slate-100 border-slate-200 text-slate-700',
}

export default function SkillTag({ label, variant }) {
  return (
    <span className={`border rounded px-2 py-0.5 text-xs ${variantClasses[variant]}`}>
      {label}
    </span>
  )
}
```

- [ ] **Step 5: Implement ProjectCard**

Create `src/ui/ProjectCard.jsx`:
```jsx
export default function ProjectCard({ name, stack, github }) {
  return (
    <div className="bg-white border border-slate-200 rounded-md p-3.5 border-t-2 border-t-blue-600">
      <h3 className="text-navy text-xs font-bold mb-1">{name}</h3>
      <p className="text-slate-500 text-xs mb-3 leading-relaxed">{stack}</p>
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 text-xs hover:underline"
      >
        ↗ GitHub
      </a>
    </div>
  )
}
```

- [ ] **Step 6: Run tests to verify they pass**

```bash
npm run test:run -- src/ui/
```
Expected: 3 tests PASS.

- [ ] **Step 7: Commit**

```bash
git add src/ui/
git commit -m "feat: add SectionHeading, SkillTag, ProjectCard components"
```

---

### Task 4: useActiveSection hook

**Files:**
- Create: `src/hooks/useActiveSection.js`
- Test: `src/hooks/useActiveSection.test.js`

**Interfaces:**
- `useActiveSection(sectionIds: string[]) → string` — returns the id of the section currently most visible in the viewport
- Consumed by: `Sidebar.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/hooks/useActiveSection.test.js`:
```js
import { renderHook } from '@testing-library/react'
import useActiveSection from './useActiveSection'

// Mock IntersectionObserver — jsdom doesn't implement it
const mockObserve = vi.fn()
const mockDisconnect = vi.fn()

beforeEach(() => {
  global.IntersectionObserver = vi.fn().mockImplementation((callback) => ({
    observe: mockObserve,
    disconnect: mockDisconnect,
  }))
})

test('returns the first sectionId as default active section', () => {
  const { result } = renderHook(() =>
    useActiveSection(['hero', 'about', 'skills'])
  )
  expect(result.current).toBe('hero')
})

test('calls observe for each section id', () => {
  renderHook(() => useActiveSection(['hero', 'about', 'skills']))
  expect(mockObserve).toHaveBeenCalledTimes(3)
})
```

- [ ] **Step 2: Run to verify it fails**

```bash
npm run test:run -- src/hooks/
```
Expected: FAIL — "Cannot find module './useActiveSection'"

- [ ] **Step 3: Implement the hook**

Create `src/hooks/useActiveSection.js`:
```js
import { useEffect, useRef, useState } from 'react'

export default function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0])
  const observerRef = useRef(null)

  useEffect(() => {
    const handleIntersect = (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible.length > 0) setActiveId(visible[0].target.id)
    }

    observerRef.current = new IntersectionObserver(handleIntersect, {
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    })

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observerRef.current.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [sectionIds])

  return activeId
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npm run test:run -- src/hooks/
```
Expected: 2 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/hooks/
git commit -m "feat: add useActiveSection Intersection Observer hook"
```

---

### Task 5: Sidebar component

**Files:**
- Create: `src/components/Sidebar.jsx`
- Test: `src/components/Sidebar.test.jsx`

**Interfaces:**
- `Sidebar({ activeSection })` — renders nav with active link highlighted. `activeSection` is a section id string.
- Consumed by: `App.jsx`

- [ ] **Step 1: Write the failing test**

Create `src/components/Sidebar.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import Sidebar from './Sidebar'

test('renders EF logo', () => {
  render(<Sidebar activeSection="hero" />)
  expect(screen.getByText('EF')).toBeInTheDocument()
})

test('renders all nav links', () => {
  render(<Sidebar activeSection="hero" />)
  expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /skills/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /projects/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /certifications/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument()
})

test('active nav link has highlighted background', () => {
  render(<Sidebar activeSection="skills" />)
  const activeLink = screen.getByRole('link', { name: /skills/i })
  expect(activeLink).toHaveClass('bg-white/10')
})
```

- [ ] **Step 2: Run to verify it fails**

```bash
npm run test:run -- src/components/Sidebar.test.jsx
```
Expected: FAIL — "Cannot find module './Sidebar'"

- [ ] **Step 3: Implement Sidebar**

Create `src/components/Sidebar.jsx`:
```jsx
const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function Sidebar({ activeSection }) {
  return (
    <aside className="w-[180px] bg-navy flex flex-col px-4 py-7 gap-0 sticky top-0 h-screen flex-shrink-0">
      {/* Logo */}
      <div className="text-white text-xl font-black tracking-[3px] mb-8">EF</div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {navLinks.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`text-blue-300 text-xs px-2.5 py-2 rounded-md transition-colors hover:bg-white/10 ${
              activeSection === id ? 'bg-white/10 font-semibold text-white' : ''
            }`}
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Social icons */}
      <div className="flex gap-2.5 pt-5 border-t border-navy-light">
        <a
          href="https://github.com/ezethufokazi"
          target="_blank"
          rel="noopener noreferrer"
          className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-[8px] font-bold hover:bg-blue-500"
          aria-label="GitHub"
        >
          GH
        </a>
        <a
          href="https://www.linkedin.com/in/ezethu-fokazi-1786283b6/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-[8px] font-bold hover:bg-blue-500"
          aria-label="LinkedIn"
        >
          LI
        </a>
      </div>
    </aside>
  )
}
```

- [ ] **Step 4: Wire Sidebar into App.jsx**

Replace `src/App.jsx`:
```jsx
import Sidebar from './components/Sidebar'
import useActiveSection from './hooks/useActiveSection'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'certifications', 'contact']

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar activeSection={activeSection} />
      <main className="flex-1 overflow-y-auto">
        {/* Sections rendered here in subsequent tasks */}
      </main>
    </div>
  )
}
```

- [ ] **Step 5: Run tests to verify they pass**

```bash
npm run test:run -- src/components/Sidebar.test.jsx
```
Expected: 3 tests PASS.

- [ ] **Step 6: Verify visually**

```bash
npm run dev
```
Open `http://localhost:5173`. Expected: navy sidebar with "EF" logo, nav links, GH + LI icons at bottom.

- [ ] **Step 7: Commit**

```bash
git add src/components/Sidebar.jsx src/App.jsx
git commit -m "feat: add Sidebar with active section highlighting"
```

---

### Task 6: Hero section

**Files:**
- Create: `src/components/sections/Hero.jsx`
- Test: `src/components/sections/Hero.test.jsx`

**Interfaces:**
- `Hero()` — no props, renders with `id="hero"`
- CV download link points to `/EzethuFokazi_CV.pdf`

- [ ] **Step 1: Write the failing test**

Create `src/components/sections/Hero.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import Hero from './Hero'

test('renders name and title', () => {
  render(<Hero />)
  expect(screen.getByText('Ezethu Fokazi')).toBeInTheDocument()
  expect(screen.getByText(/QA Engineer/)).toBeInTheDocument()
})

test('Download CV link points to PDF', () => {
  render(<Hero />)
  const link = screen.getByRole('link', { name: /download cv/i })
  expect(link).toHaveAttribute('href', '/EzethuFokazi_CV.pdf')
})

test('View Projects link scrolls to projects section', () => {
  render(<Hero />)
  const link = screen.getByRole('link', { name: /view projects/i })
  expect(link).toHaveAttribute('href', '#projects')
})
```

- [ ] **Step 2: Run to verify it fails**

```bash
npm run test:run -- src/components/sections/Hero.test.jsx
```
Expected: FAIL — "Cannot find module './Hero'"

- [ ] **Step 3: Implement Hero**

Create `src/components/sections/Hero.jsx`:
```jsx
export default function Hero() {
  return (
    <section id="hero" className="bg-navy px-10 py-12 border-b-[3px] border-blue-600">
      <p className="text-blue-300 text-xs tracking-[2px] uppercase mb-2">Hello, I'm</p>
      <h1 className="text-white text-4xl font-black leading-tight mb-3">Ezethu Fokazi</h1>
      <span className="inline-block bg-white/10 text-blue-600 text-sm font-semibold px-3 py-1 rounded-full mb-4">
        QA Engineer | Software Tester
      </span>
      <p className="text-slate-300 text-sm max-w-md leading-relaxed mb-6">
        Specialising in manual, API and automation testing — 8 portfolio projects,
        450+ test cases, hosted on AWS.
      </p>
      <div className="flex gap-3">
        <a
          href="#projects"
          className="bg-blue-600 text-white text-xs font-semibold px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          View Projects
        </a>
        <a
          href="/EzethuFokazi_CV.pdf"
          download
          className="border border-blue-300 text-blue-300 text-xs px-4 py-2 rounded-md hover:bg-white/10 transition-colors"
        >
          Download CV
        </a>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Add Hero to App.jsx**

In `src/App.jsx`, import and render Hero inside `<main>`:
```jsx
import Sidebar from './components/Sidebar'
import useActiveSection from './hooks/useActiveSection'
import Hero from './components/sections/Hero'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'certifications', 'contact']

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar activeSection={activeSection} />
      <main className="flex-1">
        <Hero />
      </main>
    </div>
  )
}
```

- [ ] **Step 5: Run tests to verify they pass**

```bash
npm run test:run -- src/components/sections/Hero.test.jsx
```
Expected: 3 tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/Hero.jsx src/App.jsx
git commit -m "feat: add Hero section"
```

---

### Task 7: About and Skills sections

**Files:**
- Create: `src/components/sections/About.jsx`, `src/components/sections/Skills.jsx`
- Test: `src/components/sections/About.test.jsx`, `src/components/sections/Skills.test.jsx`

**Interfaces:**
- `About()` — no props, renders with `id="about"`
- `Skills()` — no props, renders with `id="skills"`, imports `skillGroups` from `content.js` and `SkillTag` from `ui/`

- [ ] **Step 1: Write failing tests**

Create `src/components/sections/About.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import About from './About'

test('renders About Me heading', () => {
  render(<About />)
  expect(screen.getByText('About Me')).toBeInTheDocument()
})

test('section has id="about"', () => {
  const { container } = render(<About />)
  expect(container.querySelector('#about')).toBeInTheDocument()
})
```

Create `src/components/sections/Skills.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import Skills from './Skills'

test('renders Skills heading', () => {
  render(<Skills />)
  expect(screen.getByText('Skills')).toBeInTheDocument()
})

test('renders all skill group labels', () => {
  render(<Skills />)
  expect(screen.getByText('Testing')).toBeInTheDocument()
  expect(screen.getByText('Languages')).toBeInTheDocument()
  expect(screen.getByText('Tools')).toBeInTheDocument()
  expect(screen.getByText('Dev Knowledge')).toBeInTheDocument()
})

test('renders Java skill tag', () => {
  render(<Skills />)
  expect(screen.getByText('Java')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to verify they fail**

```bash
npm run test:run -- src/components/sections/About.test.jsx src/components/sections/Skills.test.jsx
```
Expected: 2 FAILs

- [ ] **Step 3: Implement About**

Create `src/components/sections/About.jsx`:
```jsx
import SectionHeading from '../../ui/SectionHeading'

export default function About() {
  return (
    <section id="about" className="px-10 py-8 border-b border-slate-200">
      <SectionHeading title="About Me" />
      <p className="text-slate-600 text-xs leading-relaxed max-w-lg">
        QA Engineer with a solid foundation in manual, API and automation testing, backed by a
        hands-on portfolio of 8 real-world projects on GitHub. BA in Socio-Informatics,
        Stellenbosch University. Based in Cape Town — open to remote opportunities.
      </p>
    </section>
  )
}
```

- [ ] **Step 4: Implement Skills**

Create `src/components/sections/Skills.jsx`:
```jsx
import SectionHeading from '../../ui/SectionHeading'
import SkillTag from '../../ui/SkillTag'
import { skillGroups } from '../../data/content'

export default function Skills() {
  return (
    <section id="skills" className="px-10 py-8 border-b border-slate-200 bg-white">
      <SectionHeading title="Skills" />
      <div className="flex flex-col gap-4">
        {skillGroups.map(({ label, variant, skills }) => (
          <div key={label}>
            <p className="text-slate-400 text-[9px] uppercase tracking-widest mb-2">{label}</p>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <SkillTag key={skill} label={skill} variant={variant} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 5: Add both sections to App.jsx**

```jsx
import Sidebar from './components/Sidebar'
import useActiveSection from './hooks/useActiveSection'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'certifications', 'contact']

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar activeSection={activeSection} />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
      </main>
    </div>
  )
}
```

- [ ] **Step 6: Run tests to verify they pass**

```bash
npm run test:run -- src/components/sections/About.test.jsx src/components/sections/Skills.test.jsx
```
Expected: 4 tests PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/About.jsx src/components/sections/Skills.jsx src/App.jsx
git commit -m "feat: add About and Skills sections"
```

---

### Task 8: Projects and Certifications sections

**Files:**
- Create: `src/components/sections/Projects.jsx`, `src/components/sections/Certifications.jsx`
- Test: `src/components/sections/Projects.test.jsx`, `src/components/sections/Certifications.test.jsx`

**Interfaces:**
- `Projects()` — no props, renders with `id="projects"`, imports `projects` from `content.js`
- `Certifications()` — no props, renders with `id="certifications"`, imports `certifications` from `content.js`

- [ ] **Step 1: Write failing tests**

Create `src/components/sections/Projects.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import Projects from './Projects'

test('renders Projects heading', () => {
  render(<Projects />)
  expect(screen.getByText('Projects')).toBeInTheDocument()
})

test('renders all 8 project cards', () => {
  render(<Projects />)
  expect(screen.getAllByRole('link', { name: /github/i })).toHaveLength(8)
})

test('renders OpenCart project', () => {
  render(<Projects />)
  expect(screen.getByText('OpenCart E-Commerce Automation')).toBeInTheDocument()
})
```

Create `src/components/sections/Certifications.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import Certifications from './Certifications'

test('renders Certifications heading', () => {
  render(<Certifications />)
  expect(screen.getByText('Certifications')).toBeInTheDocument()
})

test('renders both certifications', () => {
  render(<Certifications />)
  expect(screen.getByText('Manual Software Testing')).toBeInTheDocument()
  expect(screen.getByText('Selenium WebDriver with Java')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to verify they fail**

```bash
npm run test:run -- src/components/sections/Projects.test.jsx src/components/sections/Certifications.test.jsx
```
Expected: 2 FAILs

- [ ] **Step 3: Implement Projects**

Create `src/components/sections/Projects.jsx`:
```jsx
import SectionHeading from '../../ui/SectionHeading'
import ProjectCard from '../../ui/ProjectCard'
import { projects } from '../../data/content'

export default function Projects() {
  return (
    <section id="projects" className="px-10 py-8 border-b border-slate-200">
      <SectionHeading title="Projects" />
      <div className="grid grid-cols-2 gap-3">
        {projects.map((project) => (
          <ProjectCard key={project.github} {...project} />
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Implement Certifications**

Create `src/components/sections/Certifications.jsx`:
```jsx
import SectionHeading from '../../ui/SectionHeading'
import { certifications } from '../../data/content'

export default function Certifications() {
  return (
    <section id="certifications" className="px-10 py-8 border-b border-slate-200 bg-white">
      <SectionHeading title="Certifications" />
      <div className="flex flex-wrap gap-3">
        {certifications.map((cert) => (
          <div
            key={cert.name}
            className="flex items-center gap-3 border border-slate-200 rounded-md px-4 py-3"
          >
            <div className="w-7 h-7 bg-blue-50 rounded flex items-center justify-center text-blue-600 text-[9px] font-bold flex-shrink-0">
              U
            </div>
            <div>
              <p className="text-navy text-xs font-semibold">{cert.name}</p>
              <p className="text-slate-400 text-[9px]">
                {cert.issuer} · {cert.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 5: Add both to App.jsx**

```jsx
import Sidebar from './components/Sidebar'
import useActiveSection from './hooks/useActiveSection'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Certifications from './components/sections/Certifications'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'certifications', 'contact']

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar activeSection={activeSection} />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
      </main>
    </div>
  )
}
```

- [ ] **Step 6: Run tests to verify they pass**

```bash
npm run test:run -- src/components/sections/Projects.test.jsx src/components/sections/Certifications.test.jsx
```
Expected: 5 tests PASS.

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/Projects.jsx src/components/sections/Certifications.jsx src/App.jsx
git commit -m "feat: add Projects and Certifications sections"
```

---

### Task 9: Contact section and CV PDF

**Files:**
- Create: `src/components/sections/Contact.jsx`, `public/EzethuFokazi_CV.pdf`
- Test: `src/components/sections/Contact.test.jsx`

**Interfaces:**
- `Contact()` — no props, renders with `id="contact"`. Email and LinkedIn as clickable `<a>` tags.

- [ ] **Step 1: Write the failing test**

Create `src/components/sections/Contact.test.jsx`:
```jsx
import { render, screen } from '@testing-library/react'
import Contact from './Contact'

test('renders Contact heading', () => {
  render(<Contact />)
  expect(screen.getByText('Contact')).toBeInTheDocument()
})

test('renders email link', () => {
  render(<Contact />)
  const emailLink = screen.getByRole('link', { name: /email/i })
  expect(emailLink).toHaveAttribute('href', 'mailto:ezethuf@gmail.com')
})

test('renders LinkedIn link', () => {
  render(<Contact />)
  const linkedinLink = screen.getByRole('link', { name: /linkedin/i })
  expect(linkedinLink).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/ezethu-fokazi-1786283b6/'
  )
})
```

- [ ] **Step 2: Run to verify it fails**

```bash
npm run test:run -- src/components/sections/Contact.test.jsx
```
Expected: FAIL

- [ ] **Step 3: Implement Contact**

Create `src/components/sections/Contact.jsx`:
```jsx
import SectionHeading from '../../ui/SectionHeading'

const contactLinks = [
  {
    label: 'Email',
    value: 'ezethuf@gmail.com',
    href: 'mailto:ezethuf@gmail.com',
    icon: '✉',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/ezethu-fokazi',
    href: 'https://www.linkedin.com/in/ezethu-fokazi-1786283b6/',
    icon: 'in',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="px-10 py-8">
      <SectionHeading title="Contact" />
      <p className="text-slate-500 text-xs mb-5">Open to opportunities — reach out directly.</p>
      <div className="flex flex-col gap-3 max-w-sm">
        {contactLinks.map(({ label, value, href, icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
            aria-label={label}
            className="flex items-center gap-3.5 px-4 py-3.5 bg-white border border-slate-200 border-l-[3px] border-l-blue-600 rounded-lg hover:shadow-sm transition-shadow"
          >
            <div className="w-8 h-8 bg-blue-50 rounded-md flex items-center justify-center text-blue-600 text-xs font-bold flex-shrink-0">
              {icon}
            </div>
            <div>
              <p className="text-navy text-xs font-bold">{label}</p>
              <p className="text-blue-600 text-xs">{value}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Copy CV PDF to public/**

Copy `C:\Users\ezeth\Downloads\EzethuFokazi_CV.pdf` to `C:\Users\ezeth\recruitment\public\EzethuFokazi_CV.pdf`.

Verify it's accessible at `http://localhost:5173/EzethuFokazi_CV.pdf` after starting dev server.

- [ ] **Step 5: Add Contact to App.jsx**

```jsx
import Sidebar from './components/Sidebar'
import useActiveSection from './hooks/useActiveSection'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Certifications from './components/sections/Certifications'
import Contact from './components/sections/Contact'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'certifications', 'contact']

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar activeSection={activeSection} />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
    </div>
  )
}
```

- [ ] **Step 6: Run tests to verify they pass**

```bash
npm run test:run -- src/components/sections/Contact.test.jsx
```
Expected: 3 tests PASS.

- [ ] **Step 7: Full test suite check**

```bash
npm run test:run
```
Expected: All tests PASS.

- [ ] **Step 8: Commit**

```bash
git add src/components/sections/Contact.jsx public/EzethuFokazi_CV.pdf src/App.jsx
git commit -m "feat: add Contact section and CV PDF download"
```

---

### Task 10: Mobile responsive sidebar

**Files:**
- Modify: `src/components/Sidebar.jsx`, `src/App.jsx`
- Create: `src/components/MobileNav.jsx`
- Test: `src/components/MobileNav.test.jsx`

**Interfaces:**
- `MobileNav({ activeSection })` — hamburger button + slide-in nav overlay for screens < 768px

- [ ] **Step 1: Write the failing test**

Create `src/components/MobileNav.test.jsx`:
```jsx
import { render, screen, fireEvent } from '@testing-library/react'
import MobileNav from './MobileNav'

test('renders hamburger button', () => {
  render(<MobileNav activeSection="hero" />)
  expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument()
})

test('nav is hidden by default', () => {
  render(<MobileNav activeSection="hero" />)
  expect(screen.queryByRole('link', { name: /about/i })).not.toBeInTheDocument()
})

test('clicking hamburger shows nav links', () => {
  render(<MobileNav activeSection="hero" />)
  fireEvent.click(screen.getByRole('button', { name: /open menu/i }))
  expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to verify it fails**

```bash
npm run test:run -- src/components/MobileNav.test.jsx
```
Expected: FAIL

- [ ] **Step 3: Implement MobileNav**

Create `src/components/MobileNav.jsx`:
```jsx
import { useState } from 'react'

const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function MobileNav({ activeSection }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      <div className="flex items-center justify-between bg-navy px-5 py-4">
        <span className="text-white text-lg font-black tracking-widest">EF</span>
        <button
          onClick={() => setOpen(!open)}
          aria-label="open menu"
          className="text-white text-xl leading-none"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <nav className="bg-navy border-t border-navy-light flex flex-col">
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`text-blue-300 text-sm px-5 py-3 border-b border-navy-light hover:bg-white/10 ${
                activeSection === id ? 'bg-white/10 font-semibold text-white' : ''
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </div>
  )
}
```

- [ ] **Step 4: Update App.jsx to include MobileNav and hide desktop sidebar on mobile**

```jsx
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import useActiveSection from './hooks/useActiveSection'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Certifications from './components/sections/Certifications'
import Contact from './components/sections/Contact'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'certifications', 'contact']

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS)
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Desktop sidebar — hidden on mobile */}
      <div className="hidden md:flex">
        <Sidebar activeSection={activeSection} />
      </div>

      <div className="flex-1 flex flex-col">
        {/* Mobile nav — hidden on desktop */}
        <MobileNav activeSection={activeSection} />

        <main className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Update Projects section for mobile (single column on small screens)**

In `src/components/sections/Projects.jsx`, change grid class:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
```

- [ ] **Step 6: Run tests**

```bash
npm run test:run
```
Expected: All tests PASS.

- [ ] **Step 7: Verify on mobile viewport**

In browser dev tools, set viewport to 375px wide. Expected: hamburger button visible, sidebar hidden, single-column project grid.

- [ ] **Step 8: Commit**

```bash
git add src/components/MobileNav.jsx src/components/sections/Projects.jsx src/App.jsx
git commit -m "feat: add mobile responsive sidebar with hamburger menu"
```

---

### Task 11: AWS infrastructure setup

**Prerequisites:** AWS CLI installed (`aws --version`). AWS account with appropriate permissions. Route 53 hosted zone for `ezethufokazi.dev` already created.

**Files:**
- No code files — all AWS console / CLI steps

- [ ] **Step 1: Create S3 bucket**

```bash
aws s3 mb s3://ezethufokazi-dev --region us-east-1
```

Block all public access (CloudFront will serve it):
```bash
aws s3api put-public-access-block \
  --bucket ezethufokazi-dev \
  --public-access-block-configuration "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"
```

- [ ] **Step 2: Request ACM certificate (must be in us-east-1 for CloudFront)**

```bash
aws acm request-certificate \
  --domain-name ezethufokazi.dev \
  --subject-alternative-names www.ezethufokazi.dev \
  --validation-method DNS \
  --region us-east-1
```

Copy the returned `CertificateArn`. Then:
```bash
aws acm describe-certificate --certificate-arn <ARN> --region us-east-1
```
Add the `ResourceRecord` CNAME records shown in the output to Route 53 to validate. Wait ~5 minutes for status to become `ISSUED`.

- [ ] **Step 3: Create CloudFront distribution**

In AWS Console → CloudFront → Create distribution:
- **Origin domain:** Select the S3 bucket (`ezethufokazi-dev.s3.amazonaws.com`)
- **Origin access:** Origin access control (OAC) — create new OAC
- **Default root object:** `index.html`
- **Alternate domain names (CNAMEs):** `ezethufokazi.dev`, `www.ezethufokazi.dev`
- **Custom SSL certificate:** Select the ACM cert from Step 2
- **Error pages:** Add custom error response: 403 → `/index.html` (status 200) — needed for React SPA routing

Copy the resulting **Distribution ID** and **Distribution domain name** (e.g. `d1abc123.cloudfront.net`).

- [ ] **Step 4: Attach S3 bucket policy for CloudFront OAC**

After creating the distribution, CloudFront will prompt you to copy a bucket policy. Apply it:
```bash
aws s3api put-bucket-policy --bucket ezethufokazi-dev --policy '{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "AllowCloudFrontServicePrincipal",
    "Effect": "Allow",
    "Principal": {
      "Service": "cloudfront.amazonaws.com"
    },
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::ezethufokazi-dev/*",
    "Condition": {
      "StringEquals": {
        "AWS:SourceArn": "arn:aws:cloudfront::<ACCOUNT_ID>:distribution/<DISTRIBUTION_ID>"
      }
    }
  }]
}'
```
Replace `<ACCOUNT_ID>` and `<DISTRIBUTION_ID>` with your values.

- [ ] **Step 5: Create Route 53 DNS records**

Get your hosted zone ID:
```bash
aws route53 list-hosted-zones-by-name --dns-name ezethufokazi.dev
```

Create an A record aliasing to CloudFront:
```bash
aws route53 change-resource-record-sets \
  --hosted-zone-id <ZONE_ID> \
  --change-batch '{
    "Changes": [{
      "Action": "UPSERT",
      "ResourceRecordSet": {
        "Name": "ezethufokazi.dev",
        "Type": "A",
        "AliasTarget": {
          "HostedZoneId": "Z2FDTNDATAQYW2",
          "DNSName": "<DISTRIBUTION_DOMAIN>.cloudfront.net",
          "EvaluateTargetHealth": false
        }
      }
    }]
  }'
```
Note: `Z2FDTNDATAQYW2` is CloudFront's fixed hosted zone ID — use it as-is.

- [ ] **Step 6: Upload CV PDF directly to S3**

```bash
aws s3 cp "C:\Users\ezeth\Downloads\EzethuFokazi_CV.pdf" s3://ezethufokazi-dev/EzethuFokazi_CV.pdf
```

- [ ] **Step 7: Do a manual test deploy**

```bash
npm run build
aws s3 sync dist/ s3://ezethufokazi-dev --delete
aws cloudfront create-invalidation --distribution-id <DISTRIBUTION_ID> --paths "/*"
```

Open `https://ezethufokazi.dev` in browser. Expected: site loads with HTTPS.

- [ ] **Step 8: Commit infrastructure notes**

Create `docs/aws-setup.md` with the Distribution ID, bucket name, and Zone ID noted for CI/CD reference. Commit it.

```bash
git add docs/aws-setup.md
git commit -m "docs: add AWS infrastructure notes"
```

---

### Task 12: GitHub Actions CI/CD

**Files:**
- Create: `.github/workflows/deploy.yml`

**Prerequisites:** Task 11 complete. GitHub repo created and code pushed. Three GitHub Actions secrets set:
- `AWS_ACCESS_KEY_ID` — IAM user key with S3 write + CloudFront invalidation permissions
- `AWS_SECRET_ACCESS_KEY` — IAM user secret
- `AWS_CLOUDFRONT_DISTRIBUTION_ID` — the distribution ID from Task 11

- [ ] **Step 1: Create IAM user for GitHub Actions**

In AWS Console → IAM → Users → Create user (`github-actions-deploy`). Attach this inline policy:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::ezethufokazi-dev",
        "arn:aws:s3:::ezethufokazi-dev/*"
      ]
    },
    {
      "Effect": "Allow",
      "Action": "cloudfront:CreateInvalidation",
      "Resource": "arn:aws:cloudfront::<ACCOUNT_ID>:distribution/<DISTRIBUTION_ID>"
    }
  ]
}
```
Create access key → copy Key ID and Secret.

- [ ] **Step 2: Add secrets to GitHub repo**

In GitHub repo → Settings → Secrets and variables → Actions → New repository secret. Add:
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_CLOUDFRONT_DISTRIBUTION_ID`

- [ ] **Step 3: Create the workflow file**

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to AWS

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run tests
        run: npm run test:run

      - name: Build
        run: npm run build

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1

      - name: Sync to S3
        run: aws s3 sync dist/ s3://ezethufokazi-dev --delete

      - name: Invalidate CloudFront cache
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ secrets.AWS_CLOUDFRONT_DISTRIBUTION_ID }} \
            --paths "/*"
```

- [ ] **Step 4: Push to GitHub and verify deployment**

```bash
git add .github/workflows/deploy.yml
git commit -m "feat: add GitHub Actions CI/CD deploy workflow"
git push origin main
```

Go to GitHub repo → Actions tab. Watch the workflow run. Expected: all steps green, site updated at `https://ezethufokazi.dev`.

- [ ] **Step 5: Verify the live site**

Open `https://ezethufokazi.dev`. Check:
- Site loads with HTTPS (padlock in browser)
- Sidebar navigation works, active section highlights as you scroll
- "Download CV" downloads the PDF
- GitHub and LinkedIn sidebar links open in new tabs
- Contact section email and LinkedIn links work
- Site looks correct on mobile (hamburger menu works)

---

## Self-Review

**Spec coverage check:**
- ✅ React 18 + Vite — Task 1
- ✅ Tailwind CSS — Task 1
- ✅ Fixed sidebar, collapses to hamburger on mobile — Tasks 5, 10
- ✅ Color palette navy/blue/slate — Task 1 (tailwind config) + all components
- ✅ Hero section with two CTAs — Task 6
- ✅ About section — Task 7
- ✅ Skills with colour-coded tags — Task 7
- ✅ Projects 2-column grid, 8 projects — Task 8
- ✅ Certifications — Task 8
- ✅ Contact with email + LinkedIn cards (no form) — Task 9
- ✅ CV PDF hosted in S3 and downloadable — Tasks 9, 11
- ✅ S3 + CloudFront + ACM + Route 53 — Task 11
- ✅ GitHub Actions CI/CD with test gate — Task 12
- ✅ EF initials (not headshot) — Task 5 (Sidebar)
- ✅ Intersection Observer active nav — Task 4

**All tasks produce independently testable deliverables. No placeholders. Types and exports are consistent across tasks.**
