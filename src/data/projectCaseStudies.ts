import type { CaseStudyProject } from "@/components/sections/ProjectCaseStudy";

export const projectCaseStudies: CaseStudyProject[] = [
  {
    title: "FixFlow",
    category: "Flagship Project · SaaS",
    description:
      "A full-stack multi-tenant SaaS platform for maintenance operations and business workflows.",

    overview:
      "FixFlow is designed to help organizations manage service tickets, work orders, employees, assets, inventory, purchasing and maintenance operations through a centralized workspace.",

    challenge:
      "The platform requires different organizations to securely manage their own data, users and operational workflows while supporting role-based access and subscription-based features.",

    solution:
      "Built a full-stack architecture using Next.js, TypeScript, Node.js, Express and MongoDB. Implemented session-based authentication, company membership roles, permission-based access and modular API workflows.",

    features: [
      "Multi-tenant company architecture",
      "Role-based access control",
      "Session-based authentication",
      "Service ticket management",
      "Inventory and purchasing workflows",
      "Maintenance and work order management",
      "Subscription management",
      "Team collaboration",
    ],

    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Redux Toolkit",
    ],
  },

  {
    title: "The Wild Oasis",
    category: "Web Development Project",
    description:
      "A modern hospitality web experience built with Next.js and responsive UI components.",

    overview:
      "The Wild Oasis is a web development project focused on presenting a polished hospitality experience with modern page layouts and reusable frontend components.",

    challenge:
      "Creating a consistent, responsive user experience while organizing pages and reusable components into a maintainable frontend structure.",

    solution:
      "Developed the website using Next.js, React and Tailwind CSS, focusing on responsive layouts, component reuse and a clean user interface.",

    features: [
      "Responsive page layouts",
      "Reusable UI components",
      "Modern navigation experience",
      "Structured Next.js application",
    ],

    technologies: ["Next.js", "React", "Tailwind CSS"],

    liveUrl: "https://the-wild-oasis-web-five.vercel.app/",
  },
];
