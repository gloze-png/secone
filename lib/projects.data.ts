export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  slug: string;
  image: string;
  tags: string[];
  status: "active" | "archived";
  links: {
    visit?: string;
    github?: string;
    pypi?: string;
    link?: string;
    youtube?: string;
    archive?: string;
    howIBuilt?: string;
  };
  author: string;
  authorAvatar: string;
  techStack: string[];
  features: string[];
  learningOutcomes: string[];
}

/**
 * Main projects array — update content here as required.
 * Ensure slug values are URL-safe and unique.
 */
export const projects: Project[] = [
  {
      id: "1",

      title: "AI-Powered Customer Rep",

      slug: "ai-customer-rep",

      description: "An AI-powered customer support SaaS that helps businesses automate customer conversations, provide instant responses, and manage support interactions intelligently.",

      detailedDescription: "An AI-powered Customer Representative SaaS designed to help businesses automate and streamline customer support. The platform uses modern AI capabilities to understand customer queries, generate contextual responses, and provide real-time assistance. Built with TypeScript and the AI SDK, with Convex powering the backend and real-time data layer, AWS for cloud infrastructure, and Vercel for deployment.",

      image: "/customer-rep.png",

      tags: ["AI", "SaaS", "TypeScript", "Customer Support", "Full-Stack"],

      status: "active",

      techStack: [
          "TypeScript",
          "React",
          "Next.js",
          "Convex",
          "AI SDK",
          "AWS",
          "Vercel",
          "Tailwind CSS"
      ],

      features: [
          "AI-powered customer conversations",
          "Context-aware responses to customer queries",
          "Real-time conversation and data synchronization with Convex",
          "AI SDK integration for intelligent response generation",
          "Customer support conversation management",
          "Scalable cloud infrastructure with AWS",
          "Modern responsive user interface",
          "Production deployment and hosting with Vercel"
      ],

      learningOutcomes: [
          "Building production-ready AI-powered SaaS applications",
          "Integrating AI capabilities using the AI SDK",
          "Developing full-stack applications with TypeScript",
          "Working with Convex for backend services and real-time data",
          "Designing AI-driven customer support workflows",
          "Deploying scalable applications with AWS and Vercel",
          "Building responsive interfaces with modern React and Tailwind CSS",
          "Structuring and managing real-time application data"
      ],
      links: {
          visit: undefined,
          github: undefined,
          pypi: undefined,
          link: undefined,
          youtube: undefined,
          archive: undefined,
          howIBuilt: undefined
      },
      author: "",
      authorAvatar: ""
  },

  {
  id: "2",
  title: "AI-Powered LMS",
  slug: "ai-powered-lms",

  description:
    "An AI-powered learning platform that allows students to interact with an intelligent conversational tutor using voice and natural language.",

  detailedDescription:
    "An AI-powered Learning Management System designed to create a more interactive and personalized learning experience. The platform allows learners to have real-time voice conversations with an AI tutor, ask questions naturally, and receive intelligent responses. Built with Next.js and Supabase, with Vapi powering the real-time voice AI conversation experience.",

  image: "/lms-cov.png",

  tags: ["AI", "Education", "Next.js", "Supabase", "Voice AI"],

  status: "active",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "Vapi",
    "Tailwind CSS"
  ],

  features: [
    "AI-powered conversational learning assistant",
    "Real-time voice conversations with an AI tutor",
    "Students can ask questions naturally using voice",
    "Intelligent AI responses during learning sessions",
    "User authentication and account management",
    "Learning data and user information stored with Supabase",
    "Responsive interface for desktop and mobile devices",
    "Interactive and personalized learning experience"
  ],

  learningOutcomes: [
    "Building AI-powered educational applications with Next.js",
    "Integrating real-time voice AI using Vapi",
    "Building conversational AI experiences",
    "Working with Supabase for authentication and data management",
    "Developing modern full-stack applications with TypeScript",
    "Designing interactive user experiences for AI applications",
    "Integrating third-party AI services into production applications",
    "Building scalable AI-powered learning platforms"
  ],

  links: {
    visit: "",
    github: "#",
    howIBuilt: "#",
  },

  author: "",
  authorAvatar: "",
},
  {
  id: "3",
  title: "Real-Time Chat Application",
  slug: "real-time-chat",

  description:
    "A real-time web-based chat application built with PHP and AJAX for seamless user-to-user communication.",

  detailedDescription:
    "A lightweight real-time chat application built with PHP and AJAX, designed to enable users to communicate through an interactive web-based messaging interface. AJAX enables messages and conversation data to be exchanged dynamically without requiring full page reloads, creating a smoother and more responsive chat experience.",

  image: "/second.png",

  tags: ["PHP", "AJAX", "JavaScript", "MySQL", "Web App"],

  status: "active",

  techStack: [
    "PHP",
    "JavaScript",
    "AJAX",
    "MySQL",
    "HTML",
    "CSS"
  ],

  features: [
    "User-to-user messaging",
    "Real-time message updates using AJAX",
    "Dynamic chat interface without full page reloads",
    "Message storage and retrieval",
    "User authentication and session management",
    "Responsive chat interface",
    "Database-backed conversation management"
  ],

  learningOutcomes: [
    "Building dynamic web applications with PHP",
    "Implementing asynchronous communication with AJAX",
    "Working with JavaScript for interactive interfaces",
    "Designing and querying relational databases with MySQL",
    "Implementing authentication and session management",
    "Building responsive real-time communication interfaces",
    "Understanding client-server communication in web applications"
  ],

  links: {
    visit: "YOUR_LIVE_LINK",
    github: "YOUR_GITHUB_LINK",
    howIBuilt: "YOUR_VIDEO_LINK",
  },

  author: "",
  authorAvatar: "/",
},
  {
  id: "4",
  title: "Company Website",
  slug: "company-website",

  description:
    "A modern, responsive company website built with Next.js and Framer Motion to deliver a polished and engaging digital experience.",

  detailedDescription:
    "A professional company website designed and developed with Next.js, featuring a modern user interface, responsive layouts, and smooth animations powered by Framer Motion. The website was built to effectively communicate the company's brand, services, and value proposition while providing visitors with a fast, engaging, and intuitive browsing experience.",

  image: "/business-web.png",

  tags: ["Next.js", "Framer Motion", "React", "Frontend", "Web Design"],

  status: "active",

  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Framer Motion",
    "Tailwind CSS"
  ],

  features: [
    "Modern and professional company website",
    "Responsive design across desktop, tablet, and mobile",
    "Smooth page and component animations with Framer Motion",
    "Interactive user interface and micro-interactions",
    "SEO-friendly Next.js architecture",
    "Fast and optimized page performance",
    "Clear presentation of company services and information",
    "Reusable and maintainable UI components"
  ],

  learningOutcomes: [
    "Building modern websites with Next.js",
    "Creating smooth animations with Framer Motion",
    "Developing responsive interfaces with Tailwind CSS",
    "Creating reusable React components",
    "Implementing modern UI/UX principles",
    "Optimizing frontend performance and user experience",
    "Building professional websites for business and corporate use"
  ],

  links: {
    visit: "YOUR_LIVE_LINK",
    github: "YOUR_GITHUB_LINK",
    howIBuilt: "YOUR_VIDEO_LINK",
  },

  author: "",
  authorAvatar: "/",
},
//   {
//     id: "5",
//     title: "Food Delivery App",
//     slug: "food-delivery-app",
//     description: "Full-stack food ordering platform with restaurant management",
//     detailedDescription:
//       "A complete Food Delivery Web Application built with the MERN Stack. This platform connects restaurants with customers, featuring menu management, order processing, payment integration, and real-time order tracking.",
//     image: "/food.jpg",
//     tags: ["E-commerce", "MERN", "Full-Stack", "Payments"],
//     status: "active",
//     techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Stripe", "WhatsApp API"],
//     features: [
//       "Restaurant and menu management",
//       "Shopping cart and checkout system",
//       "Stripe payment integration",
//       "Real-time order tracking",
//       "WhatsApp order notifications",
//       "Admin dashboard for order management",
//     ],
//     learningOutcomes: [
//       "Payment gateway integration (Stripe)",
//       "Third-party API integration (WhatsApp)",
//       "E-commerce platform development",
//       "Real-time data synchronization",
//       "Geolocation and mapping services",
//       "Multi-vendor platform architecture",
//     ],
//     links: {
//       visit: "https://frenzyfood-frontend.onrender.com",
//       github: "https://github.com/HexagonDigitalServices/Foodie-frenzy",
//       howIBuilt: "https://youtu.be/6CL4f8fPk9w?si=eo8gxXCjMmd1xRUz",
//     },
//     author: "Food Delivery App",
//     authorAvatar: "/Hexagon.png",
//   },
//   {
//     id: "6",
//     title: "Movie Ticket Booking",
//     slug: "movie-ticket-booking",
//     description: "Complete movie booking system with seat selection and payments",
//     detailedDescription:
//       "A professional Movie Ticket Booking Website built with the MERN Stack, similar to BookMyShow. This full-stack application features movie listings, seat selection, booking management, and payment processing with a modern user interface.",
//     image: "/movie.jpg",
//     tags: ["Booking", "MERN", "Full-Stack", "Entertainment"],
//     status: "active",
//     techStack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Razorpay", "JWT"],
//     features: [
//       "Movie listings with showtimes",
//       "Interactive seat selection layout",
//       "Secure booking and payment system",
//       "User authentication and booking history",
//       "Admin panel for theater management",
//       "Responsive design for all devices",
//     ],
//     learningOutcomes: [
//       "Complex booking system logic",
//       "Payment integration (Razorpay/Stripe)",
//       "JWT authentication implementation",
//       "Role-based access control",
//       "Database design for booking systems",
//       "Frontend animations and UX design",
//     ],
//     links: {
//       visit: "https://moviebooking-frontend-rrwx.onrender.com",
//       github: "https://github.com/HexagonDigitalServices/BOOKMOVIE",
//       howIBuilt: "https://youtu.be/KQ7srsb8cfc?si=3m4Uk4mvYGF25Ykf",
//     },
//     author: "Movie Ticket Booking",
//     authorAvatar: "/Hexagon.png",
//   },
];

/* -------------------------
   Helper utilities
   ------------------------- */

/** Return a project by slug or null */
export function getProjectBySlug(slug: string | undefined | null): Project | null {
  // defensive normalization: decode URI components, coerce to string, trim
  const normalized = decodeURIComponent(String(slug ?? "")).trim();
  if (!normalized) return null;
  return projects.find((p) => p.slug === normalized) ?? null;
}
/** Return all slugs (useful for generateStaticParams or getStaticPaths) */
export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

/** Compose the canonical URL for a project (useful in UIs) */
export function getProjectUrl(project: Project | { slug: string }) {
  return `/projects/${project.slug}`;
}

/** Return all projects (shallow copy) */
export function getAllProjects(): Project[] {
  return [...projects];
}