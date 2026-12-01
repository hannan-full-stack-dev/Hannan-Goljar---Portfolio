/* 
   PROJECTS DATA
    */

export const featuredProject = {
  id: "featured-1",
  title: "Aurora",
  scopeText: "Aurora is a fast, animated, and fully responsive React e-commerce storefront featuring a neo-editorial design system and 847 real products across fashion, tech, home, beauty, and grocery—running entirely in the browser with zero backend dependencies.",
  techText: "Engineered with React 18, Vite, React Router v6, Context API with useReducer, Lucide React, and custom CSS design tokens. Built with pure CSS and Web Animations API (no external animation libraries), URL-synced state filtering, Web Crypto SHA-256 demo authentication, and Node.js data ingestion scripts.",
  overview: "Aurora delivers a production-style storefront experience with kinetic typography, 3D tilt product cards, fly-to-cart arc animations, keyboard-accessible combobox search, and multi-facet URL filtering over 847 products. It also models real-world checkout rules including promo codes and advance delivery fees (Card, bKash, Nagad) for Cash on Delivery orders.",
  impact: "Demonstrates high-performance client-side state architecture, accessible UI engineering (ARIA combobox, reduced-motion support), and practical e-commerce business logic—such as non-refundable COD advance shipping fees designed to prevent fake order losses.",
  tags: ["React 18", "Vite", "React Router", "CSS Animations", "Context API"],
  image: "/images/Aurora-1.png",
  images: [
    "/images/Aurora-2.png",
    "/images/Aurora-3.png",
    "/images/Aurora-4.png",
    "/images/Aurora-5.png",
    "/images/Aurora-6.png",
    "/images/Aurora-7.png"
  ],
  githubLink: "https://github.com/hannan-full-stack-dev/aurora-shop",
  liveLink: "https://aurora-shop-e-commerce.vercel.app/"
};

export const archiveProjects = [
  {
    id: "featured-2",
    title: "Md. Moklasur Rahman Golap — Portfolio",
    scopeText: "A modern, responsive multi-page portfolio single-page application built for an Architectural Engineer & 3D Visualizer to showcase architectural designs, 3D visualizations, field-supervised civic projects, a categorized photo gallery, and a downloadable CV.",
    techText: "Engineered with React 18, Vite 5, React Router v6, custom CSS stylesheets, and custom React hooks (useSmoothScroll, useReveal, useDocumentTitle). Uses a data-driven architecture (site.js, projects.js, gallery.js) with accessible modals, focus management, scroll lock, and Vercel SPA rewrites and legacy .html URL redirects.",
    overview: "Built as a fast single-page application featuring Home, About, Projects, and Gallery routes with Prev/Next project navigation, detailed project popups (overview, location, year, role, materials, tools), full-screen gallery lightbox, custom smooth wheel scrolling without external libraries, and scroll-reveal animations in a dark/gold aesthetic.",
    impact: "Provides a clean, content-editable portfolio architecture that separates data from UI components, supports keyboard-friendly accessible modals and reduced-motion preferences, and ensures seamless SPA routing and legacy URL handling on Vercel.",
    tags: ["React 18", "Vite 5", "React Router v6", "Custom CSS", "Vercel"],
    image: "/images/Portfolio-1.png",
    githubLink: "https://github.com/hannan-full-stack-dev/portfolio-react",
    liveLink: "https://mdmoklasurrahmangolap.vercel.app/"
  },
  {
    id: "featured-3",
    title: "Jatra (যাত্রা)",
    scopeText: "Jatra is an interactive intercity bus and train ticket booking web application covering all 64 districts, 544 upazilas, and Bangladesh Railway stations—putting an interactive live seat map first with a 5-minute seat hold timer and printable ticket generation.",
    techText: "Engineered with React, Framer Motion (with reduced-motion support), a centralized pure-function reducer architecture, 26 unit tests for booking rules, custom transition handling, and Python geospatial scripts processing geoBoundaries ADM1/ADM3 and OpenStreetMap datasets.",
    overview: "Built around a complete five-step booking flow—Search, Trips filtering/sorting, interactive 2+2 bus and coach-based train Seat Map (up to 4 seats with a countdown ring), Checkout with promo code validation (JATRA10), and an animated printable ticket—paired with an animated SVG route map of Bangladesh.",
    impact: "Solves the frustration of opaque ticketing flows by surfacing real-time seat availability up front, backed by deterministic seeded trip data, timestamp-based hold accuracy across background tabs, ARIA-accessible seat controls, and 26 automated unit tests.",
    tags: ["React", "Framer Motion", "Unit Testing", "GeoJSON", "State Management"],
    image: "/images/Jatra-1.png",
    githubLink: "https://github.com/hannan-full-stack-dev/jatra-bangladesh-ticket-booking",
    liveLink: "https://jatra-bangladesh-ticket-booking.vercel.app/"
  },
  {
    id: "featured-4",
    title: "Analyze Pro",
     scopeText: "AnalyzePro is a responsive sales analytics dashboard for a Bangladeshi e-commerce business, turning 1,000 orders and 200 customers into KPI cards, interactive charts, and searchable data tables, with light and dark themes and no backend required.",
    techText: "Engineered with React 18, TypeScript, Vite 6, Tailwind CSS 3, TanStack Query for async data, TanStack Table for sorting, filtering and pagination, Recharts for data visualization, React Router v7, and date-fns. Uses a typed mock API layer with simulated network latency and a CSS-variable design token system that drives both themes.",
    overview: "Delivers an Overview page with period-over-period KPI cards, a daily/weekly revenue area chart, category, order-status and division breakdowns, and a date range filter; an Orders table with search, status filtering, column visibility, sorting, pagination and CSV export; and a Customers page with segments and a growth chart. Includes loading, empty and error states, a slide-in mobile menu, and taka (৳) currency formatting.",
    impact: "Demonstrates type-safe, data-heavy UI engineering and a backend-ready architecture, where the isolated API layer can be swapped for a real REST API without touching UI components. A single token file keeps charts and components consistent across light and dark mode, with keyboard-accessible controls, ARIA labels and reduced-motion support.",
    tags: ["React 18", "TypeScript", "Tailwind CSS", "TanStack Query", "Recharts"],
    image: "/images/analyzepro.png",
    githubLink: "https://github.com/hannan-full-stack-dev/Analytics-Dashboard",
    liveLink: "https://analyze-pro-sepia.vercel.app/"
  }
];
