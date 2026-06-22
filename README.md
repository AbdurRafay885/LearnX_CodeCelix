<div align="center">

<h1>⚡ LearnX</h1>

<p><strong>A modern, full-featured e-learning platform built with React, Vite, and Tailwind CSS.</strong></p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/React_Router-7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white" alt="React Router" />
</p>

<p>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/status-active-brightgreen?style=flat-square" alt="Status" />
  <img src="https://img.shields.io/badge/PRs-welcome-blue?style=flat-square" alt="PRs Welcome" />
</p>

</div>

---

## 📖 About

**LearnX** is a collaborative team project — a full-stack-inspired, single-page application (SPA) that simulates a real-world online learning platform. It was designed and developed by a 6-member team, with each member owning a dedicated slice of the product, then integrated into a single cohesive application.

The platform covers the complete learner journey: discovering courses on the home page, browsing and filtering the course catalog, viewing detailed course information, following along in a lesson player, managing learning progress in a personal dashboard, and reaching out via a contact page.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 **Home Page** | Hero section with animated terminal widget, featured courses, instructor profiles, testimonials, and CTA |
| 📚 **Course Catalog** | Filterable and searchable course listing with skeleton loaders, empty states, and bookmark support |
| 📄 **Course Detail** | Full course overview with curriculum, instructor info, ratings, and enroll CTA |
| 🎬 **Lesson Player** | Focused lesson view with progress tracking |
| 📊 **Student Dashboard** | Sidebar navigation with enrolled courses, progress tracking, and certificates panel |
| 📬 **Contact Page** | Contact form with FAQ accordion and office info cards |
| 🔐 **Login Page** | Clean authentication entry point |
| 🔀 **Client-side Routing** | Full SPA routing with React Router v7, including a custom 404 page |
| 📱 **Responsive Design** | Mobile-first layouts across all pages using Tailwind CSS utilities |

---

## 🖥️ Screenshots

> The app runs locally at `http://localhost:5173` after setup.

| Page | Route |
|---|---|
| Home | `/` |
| Courses | `/courses` |
| Course Detail | `/courses/:id` |
| Lesson | `/lesson` |
| Dashboard | `/dashboard` |
| Contact | `/contact` |
| Login | `/login` |

---

## 🛠️ Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 6](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Routing:** [React Router DOM v7](https://reactrouter.com/)
- **Icons:** [Lucide React](https://lucide.dev/) · [React Icons](https://react-icons.github.io/react-icons/)
- **Typography:** [Google Fonts — Poppins & Inter](https://fonts.google.com/)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/learn-x.git
cd learn-x

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

The production-ready files will be output to the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
learn-x/
├── public/
├── src/
│   ├── components/
│   │   ├── dashboard/          # Dashboard-specific components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── EnrolledCourses.jsx
│   │   │   └── RecentlyViewed.jsx
│   │   ├── layout/             # Global layout wrappers
│   │   │   ├── Layout.jsx
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── MobileNav.jsx
│   │   └── ui/                 # Reusable UI components
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       ├── CourseCard.jsx
│   │       ├── CategoryCard.jsx
│   │       ├── InstructorCard.jsx
│   │       ├── TestimonialCard.jsx
│   │       ├── RatingStars.jsx
│   │       ├── ProgressBar.jsx
│   │       ├── FAQAccordion.jsx
│   │       └── ContactInfoCard.jsx
│   ├── data/
│   │   ├── courses.js          # Course catalog data
│   │   └── dummyData.js        # Contact / FAQ / misc data
│   ├── hooks/
│   │   ├── useCourseFilters.js # Search & filter logic
│   │   └── useBookmarks.js     # Bookmark persistence
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Dashboard.jsx
│   │   ├── CourseDetail.jsx
│   │   ├── LessonPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── courses/
│   │       ├── CoursesPage.jsx
│   │       ├── CourseCard.jsx
│   │       ├── SearchBar.jsx
│   │       ├── FilterBar.jsx
│   │       ├── CourseSkeleton.jsx
│   │       ├── EmptyState.jsx
│   │       └── StarRating.jsx
│   ├── App.jsx                 # Route definitions
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles & Tailwind theme
├── index.html
├── vite.config.js
└── package.json
```

---

## 👥 Team

This project was built collaboratively. Each member was responsible for a distinct domain:

| Member | Responsibility |
|---|---|
| **Member 2** | Global layout system (Navbar, Footer, Layout), Home page structure, shared UI component library |
| **Member 3** | Home page hero terminal animation widget |
| **Member 4** | Course catalog page, search & filter hooks, course data, skeleton loaders |
| **Member 5** | Course Detail page and Lesson Player page |
| **Member 6** | Student Dashboard with sidebar, enrolled courses, progress, and certificates panels |
| **Member 7** | Contact page with FAQ accordion, contact form, and office info cards |
| **Member 8** | Ensure responsiveness, cross-browser testing, verification of all bonus featues implementation, and submit QA Report |

> **Integration** — All individual components were unified into a single Vite + React Router SPA with shared routing, layouts, and a consistent design system.

---

## 🎨 Design System

The app uses a curated design language defined in `src/index.css`:

- **Primary palette:** Blue (`#2563eb` — Tailwind `blue-600`) for interactive elements
- **Backgrounds:** White and `slate-50` for clean, airy layouts
- **Text:** `slate-800` (headings) · `slate-500` (secondary)
- **Accents:** `emerald-500` (progress/success) · `purple-600` (certificates/icons)
- **Fonts:** `Poppins` (headings) · `Inter` (body)
- **Radius:** Rounded-xl / Rounded-2xl for a modern, soft feel

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">
  <p>Built with ❤️ as a collaborative team project</p>
</div>
