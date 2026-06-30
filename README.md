# PartnerHub

**Find the Right Person for Every Need.**

PartnerHub is a community platform where people can connect with others for sports, fitness, learning, travel, professional work, and more — badminton partners, gym buddies, tutors, mentors, freelancers, travel companions, and beyond.

## ✨ Features

- 🔍 Smart search & advanced filters (category, location, experience, gender, availability, rating)
- 🌗 Full Dark Mode / Light Mode with persisted preference (CSS variables + localStorage)
- 🔐 Mock Firebase-style authentication (Email/Password + Google)
- 💬 In-app messaging with typing indicators and conversation list
- 🔔 Notifications center with read/unread states
- 📝 Create, edit, and manage requests (draft/published/closed)
- 👤 Rich user & request profile pages with reviews and ratings
- 🛠️ Admin dashboard for managing users, categories, requests, and reports
- 🎨 Premium UI: glassmorphism, gradient buttons, soft shadows, micro-interactions (Framer Motion)
- 📱 Fully responsive: desktop, laptop, tablet, mobile
- ♿ Accessible: semantic HTML, keyboard navigation, ARIA labels
- ⚡ Loading skeletons, empty states, toasts, modals, pagination

## 🛠️ Tech Stack

- **React 18** + **Vite**
- **React Router DOM v6**
- **Context API** (Theme, Auth, Toast)
- **Tailwind CSS** (with CSS variables for theming)
- **Framer Motion** (animations)
- **React Hook Form** (forms & validation)
- **React Icons** (Feather icon set)
- **Axios** (HTTP client, used in the mock service layer)

## 📁 Project Structure

```
src/
├── assets/            # Static assets
├── components/
│   ├── layout/         # Navbar, Footer, Sidebar, ThemeToggle, Layout wrappers
│   ├── ui/              # Buttons, inputs, modals, loaders, pagination, primitives
│   └── common/          # Cards, search bar, filters, hero, accordion
├── pages/              # All route-level pages
├── context/             # ThemeContext, AuthContext, ToastContext
├── hooks/               # useDebounce, useLocalStorage, usePagination, useFilters...
├── services/            # Mock API service layer (axios-like)
├── data/                 # Sample JSON data (users, requests, categories, reviews...)
├── routes/               # React Router route definitions
├── utils/                # Helper functions (formatting, filtering)
└── styles/               # Global CSS with theme variables
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## 🔑 Demo Login

This project uses **mock authentication** — no real backend is required. On the Login or Register page, enter any email/password (or click "Continue with Google") to create a session and access the dashboard, messaging, and profile management features.

## 📄 Pages Included

Home · Browse Requests · Browse People · Categories · Category Detail · About · Contact · Login · Register · Forgot Password · Dashboard · My Profile · Edit Profile · Create Request · My Requests · Request Details · User Profile · Messages · Notifications · Saved Items · Settings · Privacy Policy · Terms & Conditions · 404 · Admin Dashboard

## 🎨 Design

Inspired by Apple, Airbnb, Discord, Linear, and Notion — rounded cards, glassmorphism, soft shadows, gradient buttons, and smooth Framer Motion micro-interactions, with full light/dark theming via CSS custom properties.

---

Made with ❤️ for people who find people.
