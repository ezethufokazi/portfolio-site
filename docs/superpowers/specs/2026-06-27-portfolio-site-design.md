# ezethufokazi.dev — Portfolio Site Design Spec

**Date:** 2026-06-27
**Canva doc:** https://www.canva.com/d/9CCg9lfKHVi3Nwe

---

## Overview

Personal portfolio site for Ezethu Fokazi, QA Engineer based in Cape Town, South Africa. Hosted on AWS as a static React app. Targets both local SA recruiters and international/remote hiring managers. Domain already registered: `ezethufokazi.dev` (Route 53 public hosted zone active).

---

## Design Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Layout | Fixed sidebar nav | App-like feel, signals tech sophistication. Collapses to hamburger on mobile. |
| Color palette | Clean Professional | #f8fafc background, #1e3a5f navy, #2563eb blue accent |
| Sidebar content | Minimal | EF initials, nav links, GitHub + LinkedIn icons. Content area carries identity weight. |
| Contact | Email + LinkedIn cards | No contact form — simpler, no backend needed, recruiter-friendly |

---

## Site Sections

Sections render in the main content area and are smooth-scrolled to via sidebar nav links.

### 1. Hero
- Background: `#1e3a5f` (navy)
- "Hello, I'm" label (small caps, blue)
- "Ezethu Fokazi" — large bold heading
- "QA Engineer | Software Tester" — pill badge
- Tagline: mentions 8 portfolio projects, 450+ test cases, AWS-hosted
- CTAs: **View Projects** (filled `#2563eb`) · **Download CV** (outlined)

### 2. About Me
- Short bio paragraph
- Mentions Stellenbosch BA in Socio-Informatics, Cape Town location, open to remote

### 3. Skills
Colour-coded tag groups:

| Group | Colour | Skills |
|---|---|---|
| Testing | Blue (`#eff6ff`) | Manual Testing, API Testing, Test Automation, Cross-Browser Testing, Boundary Value Testing, Exploratory Testing |
| Languages | Green (`#f0fdf4`) | Java, Python, JavaScript, SQL, HTML/CSS |
| Tools | Purple (`#faf5ff`) | Selenium, Rest Assured, Postman, Jenkins, Docker, Maven, TestNG, Jira, GitHub |
| Dev Knowledge | Grey | Agile/Scrum, SDLC, UML, Systems Analysis |

### 4. Projects
2-column card grid. Each card:
- Blue top border (`3px solid #2563eb`)
- Project name (bold)
- Tech stack (small grey text)
- ↗ GitHub link

Projects (8 total):
1. OpenCart E-Commerce Automation — Selenium, Java, TestNG, Docker, Jenkins
2. AutomationExercise E-Commerce Automation — Selenium, Java, TestNG, Docker, Jenkins
3. PetStore REST Assured API Automation — Rest Assured, Java, TestNG, Extent Reports
4. Restful Booker API Testing — Postman, Newman, JavaScript
5. Trello API Testing — Postman, Newman, JavaScript, Jira
6. NopCommerce Manual Testing — Excel, 257 test cases, 94.2% pass rate
7. OrangeHRM Manual Testing — Excel, 117 test cases, 98.3% pass rate
8. SauceDemo Manual Testing — Excel, 68 test cases, 94.1% pass rate

### 5. Certifications
Horizontal cards, each showing: Udemy badge, cert name, date.
- Manual Software Testing — Udemy, Feb 2024
- Selenium WebDriver with Java — Udemy, Jul 2023

### 6. Contact
Two clickable link cards (no form):
- **Email** → ezethuf@gmail.com
- **LinkedIn** → linkedin.com/in/ezethu-fokazi-1786283b6

---

## AWS Architecture

```
GitHub repo (main branch)
    │
    └─ GitHub Actions CI/CD
            ├─ npm run build  →  /dist
            ├─ aws s3 sync /dist → S3 bucket (private)
            └─ CloudFront invalidation

Browser → Route 53 (ezethufokazi.dev) → CloudFront → S3
                        │
                ACM certificate (HTTPS, us-east-1)
```

**Services used:**
- **S3** — private bucket, static file hosting via CloudFront OAC
- **CloudFront** — CDN, HTTPS termination, global distribution
- **ACM** — free SSL cert (must be in us-east-1 for CloudFront)
- **Route 53** — DNS (hosted zone already created)
- **GitHub Actions** — CI/CD on push to `main`

**No Lambda, API Gateway, or SES** — contact section uses direct links only.

**Estimated monthly cost:** ~$0.60/month (Route 53 $0.50 + CloudFront/S3 cents)

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS |
| Active nav state | Intersection Observer API (highlights sidebar link as user scrolls) |
| CV download | PDF hosted in S3, linked from hero CTA |
| Deployment | GitHub Actions → S3 sync + CloudFront invalidation |

---

## MVP Scope

This spec covers the MVP. The following are explicitly deferred:

- Blog / articles section
- Dark mode toggle
- Animations / scroll transitions (can add post-MVP)
- Any backend functionality

---

## Resolved Decisions

- **Sidebar identity** — EF initials (no headshot for MVP)
- **CV download** — `EzethuFokazi_CV.pdf` (from Downloads) hosted in S3, linked from the hero Download CV button
