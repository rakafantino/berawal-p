# VOID ARCHIVE - Dark Art Portfolio & Commission Platform

An immersive, brutalist-inspired portfolio website for a dark art illustrator and designer. Built with modern web technologies to deliver a cinematic and interactive experience.

## 🌟 Overview

VOID ARCHIVE is a showcase of dark, occult, and heavy metal-inspired artwork. The platform serves as both a portfolio gallery and a commission request portal. It features a unique "void" aesthetic with smooth animations, interactive elements, and a seamless browsing experience.

## ✨ Features

- **Immersive Hero Section**: Cinematic introduction with scroll-triggered animations.
- **Interactive Manifesto & Process**: Storytelling sections that explain the artist's philosophy and workflow.
- **Dynamic Archive**: A bento-grid style gallery showcasing selected works (Album covers, Merch, etc.).
- **Artwork Detail View**: Modal-based deep dive into each artwork with navigation and detailed metadata.
- **Commission System**: Integrated commission request form with modal interface.
- **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile devices.
- **Performance Optimized**: Smooth transitions using GSAP and optimized asset loading.

## 🛠️ Tech Stack

- **Framework**: [React](https://react.dev/) (v19)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [GSAP](https://gsap.com/) (GreenSock Animation Platform)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) & [Lucide React](https://lucide.dev/)
- **Routing**: [React Router DOM](https://reactrouter.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or pnpm

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/void-archive.git
    cd void-archive
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    pnpm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    # or
    pnpm dev
    ```

4.  **Open your browser**
    Navigate to `http://localhost:5173` to view the project.

## 📜 Scripts

- `npm run dev`: Starts the development server with HMR.
- `npm run build`: Type-checks and builds the project for production.
- `npm run preview`: Locally preview the production build.
- `npm run lint`: Runs ESLint to check for code quality issues.

## 📂 Project Structure

```
src/
├── components/         # Reusable UI components (Navigation, Footer, Modals)
│   ├── modals/         # Complex modal components (Artwork, Commission)
│   └── ui/             # Radix UI primitives
├── pages/              # Main page views (Home, ArtworkDetail, etc.)
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
└── main.tsx            # Entry point
```

## 🎨 Design System

The project uses a custom "Void" theme defined in `tailwind.config.js`, featuring:
- **Colors**: Void (Black), Bone (Off-white), Ash (Gray), Crimson (Accent).
- **Typography**: Custom Gothic and Monospace fonts for a brutalist aesthetic.

## 📄 License

This project is proprietary and intended for personal portfolio use. All artwork displayed is copyright of the respective artist.

---

*Built with darkness and code.*
