# Full-Stack Developer Portfolio

A modern, responsive, frontend-only developer portfolio built with **React.js**, **Vite**, and modular **CSS3**. Designed with a clean architectural aesthetic, dark/light theme support, accessible navigation, and data-driven content modules.

## Features

- **Sticky Responsive Navigation** with active section highlighting, smooth scrolling, mobile drawer menu, and dark/light theme toggle.
- **Hero & About Sections** featuring a developer architecture card, education details, career interests, and development journey timeline.
- **Categorized Technical Skills** powered by `src/data/skills.js` with `react-icons` and `lucide-react` badges (no misleading percentage bars).
- **Data-Driven Projects Section** powered by `src/data/projects.js`—add, edit, or remove projects without editing component code. Optional screenshots fall back cleanly to project-specific visual cards, and GitHub / Live Demo buttons automatically hide when URLs are empty.
- **Resume Section** configured for `public/resume.pdf`, with an honest placeholder state until a real PDF is added.
- **Contact Form** with client-side field validation and a separated `src/services/contactService.js` module ready for EmailJS or an API endpoint.

## Tech Stack

- **Frontend:** React.js 18, JavaScript (ES6+), HTML5, CSS3
- **Build Tool:** Vite
- **Icons:** `lucide-react`, `react-icons`

## Project Structure

```text
developer-portfolio/
├── public/
│   └── images/                # Optional project screenshots
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   ├── profile.js         # Name, bio, education, social links, contact info
│   │   ├── projects.js        # Data-driven projects list
│   │   └── skills.js          # Categorized technical skills
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   ├── useResumeAvailability.js
│   │   ├── useScrollReveal.js
│   │   └── useTheme.js
│   ├── services/
│   │   └── contactService.js  # Validation & future email integration (e.g., EmailJS)
│   ├── styles/
│   │   ├── About.css
│   │   ├── Contact.css
│   │   ├── Footer.css
│   │   ├── global.css
│   │   ├── Hero.css
│   │   ├── Navbar.css
│   │   ├── Projects.css
│   │   ├── Resume.css
│   │   └── Skills.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Customization Guide

1. **Name, Bio, Education, Social & Contact Info:** Edit `src/data/profile.js` and update the `<title>` in `index.html`.
2. **Skills:** Edit `src/data/skills.js` to add or update skill categories and badges.
3. **Projects:** Edit `src/data/projects.js` to add, modify, or remove project entries.
   - Set `githubUrl` or `liveUrl` to a valid URL to display the corresponding button; leave `""` to hide it.
   - Set `image` to `"/images/your-screenshot.png"` after placing the image in `public/images/`.
4. **Resume PDF:** Place your PDF file at `public/resume.pdf`.
5. **Email Delivery (Optional):** Connect EmailJS or a form endpoint inside `src/services/contactService.js` and set `EMAIL_PROVIDER_CONFIGURED = true`.

## Deployment

### Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Framework preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`.

### Netlify

1. Push this repository to GitHub.
2. Create a new site from Git in [Netlify](https://www.netlify.com).
3. Build Command: `npm run build`, Publish Directory: `dist`.
