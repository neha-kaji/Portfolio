# Neha Kaji, portfolio

My personal portfolio: a single scrolling page that looks like a sketchbook at dusk. The sky moves from golden hour to night as you scroll, and each section is a sheet of paper taped to it.

**Live site:** https://neha-kaji.vercel.app

## What's on it

- **About and approach:** who I am and how I build software
- **Work:** a production ERP, a UPI-style payment app (PayFlow), a finance tracker, a farmer assistance app and a client website
- **Experience:** internships and my Android developer role
- **Community:** GDG, Microsoft Learn Student Ambassador and hackathon organizing
- **Freelance:** how to reach me about projects

## Built with

- [React 18](https://react.dev) for the UI
- [Vite](https://vitejs.dev) for the dev server and build
- Plain CSS, with no UI framework or animation library
- Hosted on [Vercel](https://vercel.com)

## Design notes

- **Scroll-driven sunset:** a small hook (`useSkyProgress`) writes scroll progress to a CSS variable. The sky gradient, the sun's position and the stars all read that variable, so React doesn't re-render while you scroll.
- **Hand-drawn doodles:** the project icons are inline SVG. An SVG turbulence filter wobbles their lines slightly so they look drawn by hand.
- **Menu highlighting:** an `IntersectionObserver` marks the section in the middle of the screen.
- **Accessibility:** semantic sections, visible keyboard focus, and reduced motion is respected. The text sits on solid paper, so it stays readable whatever the sky colour is.

## Run it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/neha-kaji/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open the address it prints, usually `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Creates the production build in `dist/` |
| `npm run preview` | Serves the production build locally |

## Project structure

```
src/
  data.js              All the text: projects, jobs, community, contact
  hooks.js             Scroll progress and active-section hooks
  styles.css           All styling
  App.jsx              Page layout
  main.jsx             Entry point
  components/
    Sky.jsx            Sky, sun, stars and hills
    Header.jsx         Sticky menu
    Hero.jsx           Top of the page
    Sheet.jsx          Paper sheet wrapper used by every section
    Sections.jsx       About, Approach, Work, Experience, Community, Freelance, Contact
    icons.jsx          Hand-drawn project doodles
```

## Editing the content

Almost everything you read on the site comes from `src/data.js`.

- **Add a project:** add an object to the `projects` array with a `title`, `text`, `stack` and an `icon` (`cup`, `phone`, `wallet`, `sprout` or `browser`). To add a new icon, add it to `src/components/icons.jsx`.
- **Add a job or community item:** add an entry to `jobs` or `community`.
- **Change the colours:** the main ones are CSS variables at the top of `src/styles.css`. The sky gradient is the `.sky` rule.

## Deploying

The repo is connected to Vercel, so every push to `main` deploys automatically. Other branches get a preview link.

If you set it up from scratch, use these settings:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

## Contact

I'm open to software engineering roles and freelance projects.

- Email: nehakaji1606@gmail.com
- LinkedIn: https://linkedin.com/in/neha-kaji
- GitHub: https://github.com/neha-kaji
