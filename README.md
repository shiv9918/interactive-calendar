# 📅 Premium Wall Calendar

<p align="center">
  A cinematic, tactile calendar experience crafted with modern frontend tooling.
</p>

<p align="center">
  Built with <strong>Next.js</strong>, <strong>React</strong>, <strong>Tailwind CSS</strong>, and <strong>Framer Motion</strong>.
</p>

<p align="center">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" />
  <img alt="React" src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=for-the-badge&logo=tailwindcss" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-Animation-black?style=for-the-badge&logo=framer" />
</p>

---

## Overview

**Premium Wall Calendar** is a visually rich calendar interface inspired by the charm of a real hanging wall calendar, paired with the smoothness of a modern web app. It combines seasonal imagery, animated transitions, dynamic theme adaptation, and a tactile note-taking surface to create an experience that feels elegant, immersive, and alive. [page:2]

Instead of feeling like a generic date picker, the interface is designed to feel editorial and physical, with subtle motion, warm details, and a layout that gives each interaction more presence. Your current README already highlights seasonal visuals, dynamic color extraction, and a lined notepad concept, which are strong premium differentiators worth emphasizing up front. [page:2]

---

## Experience Highlights

- 🎞️ **Cinematic seasonal visuals** — Hero imagery changes with the month and uses a Ken Burns-style motion treatment for a more ambient, living interface. [page:2]
- 🎨 **Dynamic theme syncing** — Extracted image colors influence the UI theme, helping the application feel cohesive rather than statically styled. [page:2]
- 📆 **Animated calendar navigation** — Monthly transitions are powered by Framer Motion to make date navigation feel smooth and deliberate. [page:2]
- 📝 **Tactile notepad panel** — Notes can be attached to a full month, a single date, or a custom date range in a panel designed to resemble a real lined pad. [page:2]
- 🔍 **Detail-first UI** — Weekend markers, holiday indicators, current-day focus states, and decorative hanging-pin elements reinforce the handcrafted feel. [page:2]
- 📱 **Responsive by design** — The interface adapts across desktop and mobile while preserving its visual identity. [page:2]

---

## Preview

> Add screenshots to `public/screenshots/` to showcase the interface in this section. [page:2]

<table>
  <tr>
    <td align="center"><strong>Monthly View</strong></td>
    <td align="center"><strong>Daily Note View</strong></td>
    <td align="center"><strong>Date Range View</strong></td>
  </tr>
  <tr>
    <td><img src="./public/screenshots/screenshot-1.png" alt="Monthly calendar view" width="300" /></td>
    <td><img src="./public/screenshots/screenshot-2.png" alt="Daily note panel view" width="300" /></td>
    <td><img src="./public/screenshots/screenshot-3.png" alt="Date range note selection view" width="300" /></td>
  </tr>
</table>

---

## Why it feels premium

This project stands out because it is not only functional, but also heavily experience-driven. The combination of motion, seasonal art direction, visual theming, and tactile note design gives it the feel of a refined product concept rather than a standard frontend assignment. [page:2]

If you are presenting this in a portfolio or challenge submission, this section helps reviewers immediately understand that the value is in both engineering and interface craftsmanship. That framing matches the design goals already described in your current content. [page:2]

---

## Feature Breakdown

### Seasonal visual storytelling
The app updates its hero image based on the current month, creating a stronger sense of time and atmosphere. This seasonal behavior is paired with color extraction so the surrounding interface feels synchronized with the active visual theme. [page:2]

### Motion-driven interactions
Page transitions are enhanced with Framer Motion, giving month changes and interface updates a smoother, more intentional feel. This supports the premium direction by making movement part of the product identity instead of a decorative afterthought. [page:2]

### Smart note workflows
Users can create notes for an entire month, a single day, or a custom date range. Presenting those workflows inside a notepad-inspired panel adds personality while keeping the interaction model intuitive. [page:2]

### Fine-grained UI detailing
Small touches such as weekend dots, holiday indicators, current-day styling, and hanging-pin accents help the interface feel thoughtfully designed. These details are already part of your current README and are worth surfacing as part of the product story. [page:2]

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) [page:2] |
| UI Library | [React 19](https://react.dev/) [page:2] |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) [page:2] |
| Animation | [Framer Motion](https://www.framer.com/motion/) [page:2] |
| Icons | [Lucide React](https://lucide.dev/) [page:2] |
| Date Utilities | [date-fns](https://date-fns.org/) [page:2] |

---

## Getting Started

### Prerequisites

Make sure you have **Node.js 20+** installed before running the project locally. Your current README already sets the expectation for a modern Node environment. [page:2]

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shiv9918/interactive-calendar.git
   ```

2. Move into the project folder:
   ```bash
   cd interactive-calendar
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open:
   ```bash
   http://localhost:3000
   ```

---

## Project Structure

```text
src/
├── app/                  # Next.js App Router entry points
├── components/           # Reusable UI building blocks
│   ├── CalendarGrid.tsx  # Calendar month rendering
│   ├── DayCell.tsx       # Individual date cell
│   ├── Header.tsx        # Navigation and month controls
│   ├── ImageSection.tsx  # Seasonal hero image and theme sync
│   └── NotesPanel.tsx    # Daily, monthly, and range notes UI
├── hooks/                # Custom hooks for state and calendar logic
└── lib/                  # Utility functions and helpers
```

This structure reflects a clean separation between routing, reusable components, hooks, and supporting utilities. It also reinforces that the project is organized like a maintainable product rather than a one-file prototype. [page:2]

---

## Best showcase tips

To make this README feel even more premium on GitHub, add: [page:2]

- A hero screenshot or animated GIF at the top.
- A live demo link if deployed.
- A short “Design Decisions” section explaining the physical calendar inspiration.
- A “Future Enhancements” section for drag-and-drop notes, reminders, or calendar sync. [page:2]

---

## License

This project is open source and free to use, based on the license statement in your current README draft. [page:2]
