
import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

// Navigation links
export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

// Services
export const services = [
  { title: "Web Developer", icon: web },
  { title: "React Native Developer", icon: mobile },
  { title: "Backend Developer", icon: backend },
  { title: "Content Creator", icon: creator },
];

// Technologies
export const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React JS", icon: reactjs },
  { name: "Redux Toolkit", icon: redux },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "MongoDB", icon: mongodb },
  { name: "Three JS", icon: threejs },
  { name: "Git", icon: git },
  { name: "Figma", icon: figma },
  { name: "Docker", icon: docker },
];

// Experiences
export const experiences = [

   {
    title: "Frontend Developer Intern",
    company_name: "CodSoft",
    icon: web,
    iconBg: "#383E56",
    date: "2025",
    points: [
      "Developed responsive and user-friendly web interfaces using HTML, CSS, JavaScript, and React.",
      "Translated UI designs into clean, reusable components optimized for different screen sizes.",
      "Improved page layout, interactivity, and overall user experience across frontend projects.",
      "Managed code versioning and project submissions using Git and GitHub.",
    ],
  },

  {
    title: "Full Stack Developer (MERN & Next.js)",
    company_name: "Personal & Academic Projects",
    icon: web,
    iconBg: "#383E56",
    date: "2025 - Present",
    points: [
      "Building full-stack web applications using MongoDB, Express.js, React, Node.js, and Next.js.",
      "Designing responsive, user-friendly interfaces with Tailwind CSS and modern React patterns.",
      "Developing RESTful APIs and integrating database solutions with MongoDB.",
    ],
  },
];


// Testimonials
export const testimonials = [
  // Add genuine testimonials here later.
];

// Projects
export const projects = [
  {
    name: "JobHunt",
    description:
      "A web-based job hunting platform for searching, applying to, and managing jobs.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "mongodb", color: "green-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
    ],
    image: carrent,
    source_code_link: "https://jobhunt-hqx5.onrender.com/",
  },
  {
    name: "Job IT",
    description:
      "A job search application for finding job openings and exploring opportunities.",
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "restapi", color: "green-text-gradient" },
      { name: "scss", color: "pink-text-gradient" },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A travel platform for exploring destinations and booking travel services.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "supabase", color: "green-text-gradient" },
      { name: "css", color: "pink-text-gradient" },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];
