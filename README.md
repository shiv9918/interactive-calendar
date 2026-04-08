# 📅 Premium Wall Calendar

A beautiful, premium wall calendar web application built with **Next.js**, **React**, **Tailwind CSS**, and **Framer Motion**. 

Designed to mimic a physical hanging wall calendar, this app features seasonal Ken Burns effect images, dynamic color extraction theme syncing, and a beautifully crafted lined notepad for your daily, monthly, and range-based notes.

---

## 📸 Interface Preview

*(Please place your screenshots in the `public/screenshots/` folder to display them here)*

| Monthly View | Daily Note View | Date Range View |
|:---:|:---:|:---:|
| <img src="/screenshots/screenshot-1.png" alt="Monthly Notes View" width="300"/> | <img src="/screenshots/screenshot-2.png" alt="Daily Notes View" width="300"/> | <img src="/screenshots/screenshot-3.png" alt="Date Range View" width="300"/> |

---

## ✨ Features

- 🌸 **Beautiful Seasonal Themes:** The app changes its vivid hero image based on the current month, extracting colors to dynamically update the UI theme using `colorthief`.
- 📅 **Dynamic Calendar Grid:** Full monthly grid with smooth animated page-flip transitions powered by Framer Motion.
- 🗓️ **Smart Note Panel:** Write notes for the entire month, a specific single day, or a date range. The panel is designed to look exactly like a real physical lined notepad!
- 🎨 **Attention to Detail:** Clear visual indicators for weekends (red dots), holidays (amber dots), current day (hollow ring), and beautiful hanging pin SVG decorations.
- ⚡ **Highly Responsive:** Looks stunning on large desktop monitors and completely adapts to mobile screens.

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Directory)
- **Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Date Utilities:** [date-fns](https://date-fns.org/)

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js (v20 or newer) installed. 

### Installation

1. Clone this repository and navigate into the project directory:
   ```bash
   cd wall-calendar
   ```

2. Install dependencies:
   ```bash
   npm install
   ```
   *(or use `yarn install` / `pnpm install`)*

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:3000/`.

## 📁 Project Structure

```text
src/
├── app/                  # Next.js App router (page.tsx, layout.tsx, etc.)
├── components/           # UI Components
│   ├── CalendarGrid.tsx  # Core rendering for days in the month
│   ├── DayCell.tsx       # Individual day container & styles
│   ├── Header.tsx        # Month navigation and drop-down picker
│   ├── ImageSection.tsx  # Top image banner with dynamic color extraction
│   └── NotesPanel.tsx    # Lined notepad section
├── hooks/                # Custom React hooks (useCalendar, useDateRange, useNotes)
└── lib/                  # Helper utilities (dateUtils.ts, holidays.ts)
```

## 📝 License

This project is open-source and free to use.
