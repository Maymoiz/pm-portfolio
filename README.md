# Nozipho Ncube | Project Management Portfolio

A personal portfolio website for Nozipho Ncube, a project manager and MSc candidate in the Science of Project and Program Management at Cavendish University. It presents her career, projects, skills and qualifications in a glassmorphic design built around navy, gold and white.

![Portfolio screenshot](./docs/screenshot.png)
<!-- Add a screenshot of the site at docs/screenshot.png -->

## Highlights

- **Career as a project schedule.** The experience section is a Gantt-style chart. Each role is a bar on a timeline, and selecting one opens the summary and achievements for that role. The bars are drawn from the start and end dates in the content file, so updating a date updates the chart.
- **Glassmorphic design.** Frosted-glass panels sit over a navy background lit with gold and white, in a bright gold, deep navy and white palette.
- **Complete portfolio structure.** Sections cover About, Experience, Selected projects, Skills, Education and certifications, and Contact.
- **Responsive and accessible.** The layout adapts from phones to wide desktops, keyboard focus is clearly visible, and animation is turned off for visitors who prefer reduced motion.
- **Content separated from code.** All text lives in one file, so updating the portfolio never means touching components.

## Built with

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- Plain CSS with custom properties (no UI framework)
- Fraunces and Figtree typefaces from Google Fonts

## Getting started

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/Maymoiz/pm-portfolio.git
cd pm-portfolio
npm install
npm run dev
```

Vite prints a local address, usually `http://localhost:5173`. Open it in a browser to see the site, which reloads as you edit files.

To create the production version:

```bash
npm run build
npm run preview
```

The finished site is written to the `dist` folder.

## Updating the content

Everything shown on the site comes from `src/data/portfolio.js`:

| Export | What it controls |
| --- | --- |
| `profile` | Name, title, tagline, location, contact details, LinkedIn link and photo |
| `currentStudy` | The current degree shown in the hero card and in Education |
| `about` | The two introduction paragraphs and the three working principles |
| `experience` | Roles, dates, summaries and achievements. Dates use `YYYY-MM`, and `end: null` marks a current role |
| `projects` | Project cards with sector, role, budget, duration, outcome and tags |
| `skills` | Skill groups and the skills in each |
| `education` and `certifications` | Qualifications and professional certifications |

To add a profile photo, place an image in the `public` folder and set `photo: './photo.jpg'` in `profile`. Without a photo, the site shows her initials in a gold ring.

To change the colours, edit the variables at the top of `src/styles/global.css`.

## Project structure

```
pm-portfolio/
├── index.html
├── vite.config.js
├── package.json
├── public/                     Static files such as the profile photo
└── src/
    ├── main.jsx                App entry point
    ├── App.jsx                 Page layout and section order
    ├── data/
    │   └── portfolio.js        All portfolio content
    ├── styles/
    │   └── global.css          Theme, glass effect and responsive rules
    └── components/
        ├── Background.jsx      Navy field with gold and white light
        ├── Nav.jsx             Sticky glass navigation bar
        ├── Hero.jsx            Introduction and current studies
        ├── About.jsx           Summary and working principles
        ├── Experience.jsx      Gantt-style career timeline
        ├── Projects.jsx        Selected project cards
        ├── Skills.jsx          Grouped skills
        ├── Education.jsx       Education and certifications
        ├── Contact.jsx         Contact details
        ├── Footer.jsx          Footer and back-to-top link
        ├── GlassCard.jsx       Reusable frosted-glass panel
        └── SectionHeading.jsx  Reusable section title
```

## Deployment

The site builds to static files, so any static host works. The build uses relative paths, so it also works from a sub-path such as a GitHub Pages project URL.

**Netlify or Vercel:** import the GitHub repository, set the build command to `npm run build` and the output folder to `dist`.

**GitHub Pages:**

```bash
npm install --save-dev gh-pages
```

Add this line to the `scripts` section of `package.json`:

```json
"deploy": "gh-pages -d dist"
```

Then run:

```bash
npm run build
npm run deploy
```

In the repository's **Settings → Pages**, choose the `gh-pages` branch as the source.

## Contact

Contact details are on the portfolio site itself, in the Contact section.