# 📅 Interactive Calendar

A polished and responsive calendar experience built with **Next.js**, **React**, **Tailwind CSS**, and **Framer Motion**.

Designed with a premium wall-calendar feel, the app combines seasonal visuals, smooth month transitions, and a clean notes experience for daily, monthly, and date-range planning.

<p align="left">
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" />
  <img alt="React" src="https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-v4-0F172A?style=flat-square&logo=tailwindcss" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-Animation-black?style=flat-square&logo=framer" />
</p>

---

## Preview

| Monthly View | Notes View | Range Selection |
|:---:|:---:|:---:|
| <img src="./public/screenshots/screenshot-1.png" alt="Monthly view" width="280" /> | <img src="./public/screenshots/screenshot-2.png" alt="Notes view" width="280" /> | <img src="./public/screenshots/screenshot-3.png" alt="Range selection view" width="280" /> |

---

## Features

- 🌤️ Seasonal banner that changes with the current month
- 🎨 Dynamic theme syncing based on extracted image colors
- 🎞️ Smooth animated month transitions with Framer Motion
- 📝 Notes support for a full month, single day, or custom date range
- 📍 Clear indicators for weekends, holidays, and the current day
- 📱 Responsive layout for desktop and mobile screens

---

## Tech Stack

- **Framework:** Next.js 16
- **Library:** React 19
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Utilities:** date-fns

---

## Getting Started

### Prerequisites

- Node.js 20 or later

### Installation

```bash
git clone https://github.com/shiv9918/interactive-calendar.git
cd interactive-calendar
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Project Structure

```text
src/
├── app/
├── components/
│   ├── CalendarGrid.tsx
│   ├── DayCell.tsx
│   ├── Header.tsx
│   ├── ImageSection.tsx
│   └── NotesPanel.tsx
├── hooks/
└── lib/
```

---

## License

This project is open source and free to use.
