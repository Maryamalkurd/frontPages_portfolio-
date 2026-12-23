import projImg1 from "../../assets/img/nearbyApp.png";
import projImg2 from "../../assets/img/ChirpApp.png";
import projImg3 from "../../assets/img/Landing page.png";
import projImg4 from "../../assets/img/HighnousDashboard.png";

// Tab keys must stay "first" | "second" | "third" (CSS targets them).
export const tabs = [
  { key: "first", label: "Front-End" },
  { key: "second", label: "Full-Stack" },
  { key: "third", label: "Freelance" },
];

/*
 HOW TO ADD A PROJECT:
 Copy one object, give it a new unique id, and set category to:
 "first"  = Front-End
 "second" = Full-Stack
 "third"  = Freelance

 description : short text shown on the card
 overview    : longer text shown on the details page
 tech        : list of technologies
 liveUrl     : live demo link (optional)
 repoUrl     : GitHub link (optional)
 clientName  : optional, shown for freelance work
*/

export const projects = [
  // 1. Nearby Application
  {
    id: 1,
    title: "Nearby Application",
    description:
      "Full-stack local marketplace with real-time messaging, secure payments, Google authentication, and an AI support chatbot.",
    overview:
      "Nearby is a user-to-user marketplace designed to make local buying and selling simpler and safer. Users can browse listings, post ads, chat in real time, and complete transactions through a secure Stripe checkout.To improve the experience, the platform includes Google OAuth for fast and secure sign-in, and an AI-powered chatbot that helps users get instant answers about orders, payments, posting ads, and platform rules which reducing the need for manual support and solving common user questions automatically.",
    tech: ["React Js", "Express Js", "PostgreSQL","RAG"],
    imgUrl: projImg1,
    repoUrl: "https://github.com/Maryamalkurd/kijijiCanda-copy",
    category: "second",
  },

  // 2. Chirp Application
  {
    id: 2,
    title: "Chirp Application",
    description:
      "Full-stack social media application with React.js + TypeScript + TanStack Router + Tailwind",
    overview:
      "A responsive social media platform inspired by Twitter, allowing users to create accounts, manage profiles, publish posts, like and repost content, and interact with other users through a familiar social networking experience.",
    tech: ["React.js", "TypeScript.js", "Tailwind", "TanStack Router"],
    imgUrl: projImg2,
    repoUrl: "https://github.com/Maryamalkurd/ChirpApp",
    category: "second",
  },

  // 3. Professional Landing Page – Aseer Government Authority
  {
    id: 3,
    title: "Professional Landing Page",
    description:
      "Professional landing page developed for Aseer Government Authority, Saudi Arabia, using HTML, CSS, Bootstrap, and JavaScript.",
    overview:
      "A responsive, professional landing page developed for Aseer Government Authority, a government entity in Saudi Arabia. The project features a clean layout, smooth animations, and a user-friendly interface, focusing on delivering a professional digital experience.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    imgUrl: projImg3,
    liveUrl: "https://maryamalkurd.github.io/Pro.-Landing-Page/",
    category: "first",
  },

  // 4. Highnous Dashboard
  {
    id: 4,
    title: "Highnous Dashboard",
    description:
      "Modern React dashboard featuring interactive analytics, multilingual support, and responsive layouts.",
    overview:
      "A React rebuild of the original Bootstrap and jQuery Highnous dashboard, preserving its original layout and sections while introducing a cleaner component-based architecture and extensive interactive functionality. The application uses React 18 and Vite, with React Router powering eight navigable sections. Key features include dark mode with system preference detection, English and Arabic language support with automatic RTL layout, global search, interactive task management, sales pipeline tracking, sortable customer tables, notifications, billing management, and dynamic data-driven components. The project also improves accessibility, keyboard navigation, responsive behavior, and performance through reusable components, React state management, and optimized libraries such as Recharts and Lucide React.",
    tech: [
      "React 18",
      "Vite",
      "React Router",
      "JavaScript",
      "CSS",
      "Recharts",
      "Lucide React",
    ],
    imgUrl: projImg4,
    liveUrl: "https://maryamalkurd.github.io/Dashboard/",
    category: "first",
  },

];
