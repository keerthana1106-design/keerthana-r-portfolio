# Keerthana R — Portfolio

> Data Analyst | MBA Graduate | TAP Academy Student

A personal portfolio website showcasing data analysis projects, technical skills, leadership experience, and professional background.

**Live site:** `https://YOUR-SITE-URL/` *(update after deployment)*

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 (JSX) |
| Build tool | Vite |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion + AOS |
| Contact form | EmailJS |
| WebGL cursor | React Bits SplashCursor |

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (http://localhost:5173)
npm run dev

# 3. Production build
npm run build
```

---

## Environment Variables

Create a `.env.local` file in the project root (this file is git-ignored):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

If these are not set, the Contact form falls back to opening your default email client via `mailto:`.

---

## Project Structure

```
portfolio/
├── public/
│   ├── Resume.pdf
│   ├── og-image.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/          # Images and video
│   ├── components/      # One file per section
│   ├── data/
│   │   └── portfolioData.js   # All personal content lives here
│   └── index.css
└── index.html
```

---

## Credits

Built during the placement training program at [TAP Academy](https://thetapacademy.com/) (full-stack development, AI and augmented reality training).
