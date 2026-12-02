
import projImg1 from "../../assets/img/nearbyApp.png";
import projImg2 from "../../assets/img/ChirpApp.jpg";
import projImg3 from "../../assets/img/Landing page.png";
import projImg4 from "../../assets/img/HighnousDashboard.png";
import projImg5 from "../../assets/img/project-img3.png";
import projImg6 from "../../assets/img/project-img4.png";
import projImg7 from "../../assets/img/projectImg5.png";
import projImg8 from "../../assets/img/MEMCRM.png";
import projImg9 from "../../assets/img/amazona1.png";


// Add the Highnous Dashboard image import here
// after confirming its image filename and location.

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
      "Full-stack marketplace with real-time chat + secure payment checkout",
    overview:
      "A user-to-user marketplace that connects buyers and sellers, allowing them to browse listings, publish ads, communicate in real time, exchange products or services, and complete transactions through an integrated payment checkout.",
    tech: ["React Js", "Express Js", "PostgreSQL"],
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
      imgUrl: projImg4,
    liveUrl: "https://github.com/Maryamalkurd/Dashboard/tree/main",
    category: "first",
    ],
    // Add the correct Highnous Dashboard image here.
    // imgUrl: highnousDashboardImg,
    category: "first",
  },

  // 5. Front-End Dashboard
  {
    id: 5,
    title: "Front-End Dashboard",
    description: "HTML + CSS + Bootstrap + JavaScript",
    overview:
      "An admin dashboard UI with cards, charts and a responsive sidebar layout.",
    tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    imgUrl: projImg5,
    liveUrl: "https://maryamalkurd.github.io/Dashboard/",
    category: "first",
  },

  // 6. Control Panel Dashboard
  {
    id: 6,
    title: "Control Panel Dashboard",
    description: "HTML + CSS + JS + Bootstrap",
    overview:
      "A control panel style dashboard focused on clear information layout and responsive design.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    imgUrl: projImg6,
    liveUrl: "https://maryamalkurd.github.io/Control-Panel/",
    category: "first",
  },

  // 7. CRM System
  {
    id: 7,
    title: "CRM System",
    description: "Full-stack CRM website with PHP + MySQL",
    overview:
      "A full-stack customer relationship management system for managing customers and records, built with PHP and MySQL.",
    tech: ["PHP", "MySQL"],
    imgUrl: projImg7,
    repoUrl: "https://github.com/Maryamalkurd/MEM_CRM",
    category: "second",
  },

  // 8. E-commerce Website
  {
    id: 6,
    title: "E-commerce Website",
    description: "MERN stack e-commerce website, similar to Amazon",
    overview:
      "A fully-functional e-commerce website built with the MERN stack: product listing, cart, checkout and an admin side.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    imgUrl: projImg8,
    repoUrl:
      "https://github.com/Maryamalkurd/Ecommerce-website-with-nodejs",
    category: "second",
  },

  // 9. Real-Time Live Chat
  {
    id: 9,
    title: "Real-Time Live Chat",
    description: "Real-time chat with socket.io + Node.js",
    overview:
      "A simple real-time chat application where messages are delivered instantly using WebSockets.",
    tech: ["Node.js", "socket.io"],
    imgUrl: projImg9,
    repoUrl: "https://github.com/Maryamalkurd/RealTime_simple_chatApp",
    category: "second",
  },
];
