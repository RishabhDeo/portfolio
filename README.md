# DevOps Portfolio — React

A dark, terminal-aesthetic portfolio site for DevOps / Cloud engineers.
Built with React (no backend needed for now).

## Stack
- **React 18** — UI
- **Lucide React** — icons
- **Google Fonts** — JetBrains Mono + Inter
- No backend (static frontend only)

---

## Getting started

### Prerequisites
- Node.js 18+ (check: `node --version`)
- npm (comes with Node)

### Install & run locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm start
```

Your site will open at **http://localhost:3000** and hot-reloads on save.

---

## Customise your portfolio

All content lives in one file:

```
src/data/portfolio.js
```

Edit these sections:

| Export | What it controls |
|---|---|
| `profile` | Your name, title, bio, links |
| `skills` | Skill categories + items |
| `projects` | Project cards |
| `experience` | Work history |

### Add a project

```js
// In src/data/portfolio.js
{
  id: 4,
  title: "Your Project Title",
  description: "What you built and why it matters.",
  tags: ["Azure", "Terraform"],
  highlights: ["Key metric", "Another stat"],
  github: "https://github.com/you/project",
}
```

---

## Project structure

```
devops-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolio.js        ← edit your content here
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── index.js
└── package.json
```

---

## Build for production

```bash
npm run build
```

Outputs a `build/` folder with static files ready to serve.

---

## Deployment options

### Azure Static Web Apps (recommended — free tier)
```bash
# Install Azure Static Web Apps CLI
npm install -g @azure/static-web-apps-cli

# Deploy
swa deploy ./build --app-name your-portfolio
```

Or use the GitHub Actions workflow Azure provides — it builds and deploys on every push to `main`.

### Other options
- **GitHub Pages** — `npm run build` + push `build/` to a `gh-pages` branch
- **Vercel / Netlify** — connect your repo, set build command to `npm run build`, publish directory to `build`
- **Azure Blob Storage + CDN** — serve the `build/` folder as a static website

---

## Next steps (when you're ready)

- [ ] Add a blog section (Markdown files → rendered posts)
- [ ] Add an Express.js backend for a contact form
- [ ] Wire up Azure Application Insights for visitor analytics
- [ ] Add a resume/CV download button (link a PDF in `public/`)
