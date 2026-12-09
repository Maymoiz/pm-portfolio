# Project Manager Portfolio

A glassmorphic React portfolio in navy, gold and white. Built with Vite + React.

## Run it

```bash
npm install
npm run dev      # local preview
npm run build    # production files in /dist
```

## Make it hers

All text lives in **`src/data/portfolio.js`**. Everything in it is sample content:
name, role, experience (dates drive the schedule chart), projects, skills,
education, certifications and contact details.

- Photo: put an image in `/public` and set `photo: './photo.jpg'` in the profile.
- Page title: edit `<title>` in `index.html`.
- Colours: change the variables at the top of `src/styles/global.css`.

## Deploy

Upload the `/dist` folder to Netlify, Vercel, GitHub Pages or any static host.

## Structure

```
src/
  App.jsx
  main.jsx
  data/portfolio.js        ← all content
  styles/global.css        ← theme + glass styles
  components/
    Background, Nav, Hero, About, Experience (schedule chart),
    Projects, Skills, Education, Contact, Footer,
    GlassCard, SectionHeading
```
