import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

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
  meta,
  starbucks,
  carrent,
  jobit,
  tripguide,
  threejs,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Laravel & PHP Expert",
    icon: backend,
  },
  {
    title: "React & Node.js",
    icon: mobile,
  },
  {
    title: "Digital Marketing Lead",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences: TExperience[] = [
  {
    title: "Full-Stack Developer",
    companyName: "Code Comma Tech",
    icon: starbucks,
    iconBg: "#383E56",
    date: "2024 - 2026",
    points: [
      "Architect and delivered 30+ full-stack production projects — e-commerce, SaaS, consultancy, restaurant, portfolio and service platforms — over a 2-year tenure.",
      "Built a complete e-commerce platform (catalog, cart, checkout, payment gateway, admin dashboard) deployed live on Vercel.",
      "Acquired 10+ clients via cold outreach — restaurants, consultancies, small businesses — managing the full lifecycle from lead to delivery.",
      "Full stack: Laravel / PHP and Node.js / Express.js backends, React.js frontends, MySQL, PostgreSQL and MongoDB.",
      "Integrated third-party APIs (payments, maps, social auth, CMS) and optimised codebases for performance.",
      "Collaborated with designers, PMs and clients in an agile team, consistently delivering on time.",
    ],
  },
  {
    title: "Digital Marketing Lead",
    companyName: "San Marina Education Consultancy",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "2023 - 2024",
    points: [
      "Rebuilt company website in Next.js + Sanity CMS, reducing page load by ~40% — www.sanmarina.edu.np.",
      "Implemented SEO, AEO & GEO strategy that grew organic sessions by 35% within 3 months.",
      "Managed Meta & Google Ads at Rs.10,000/mo; CPA of Rs.18, generating 122 qualified leads/month.",
      "Built automated ad-reporting dashboards via Google Sheets API — cut reporting from 4 hrs to 20 min.",
      "Coordinated data-driven content calendars with branch managers across 4 offices.",
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "E-Commerce Platform",
    description:
      "Full e-commerce platform with product catalog, cart, checkout flow, payment gateway integration, and a complete admin dashboard. Deployed live on Vercel.",
    tags: [
      {
        name: "laravel",
        color: "blue-text-gradient",
      },
      {
        name: "react",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    sourceCodeLink: "https://github.com/shusilchaudhary",
  },
  {
    name: "SaaS Web Application",
    description:
      "Multi-tenant SaaS platform with user authentication, subscription billing, and REST API backend. Built with Node.js / Express.js and React.js frontend.",
    tags: [
      {
        name: "nodejs",
        color: "blue-text-gradient",
      },
      {
        name: "postgresql",
        color: "green-text-gradient",
      },
      {
        name: "typescript",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/shusilchaudhary",
  },
  {
    name: "Consultancy & Business Sites",
    description:
      "Collection of production websites for consultancies, restaurants and small businesses — built in Next.js and Laravel with CMS integration, SEO optimization and third-party APIs.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "sanity-cms",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    sourceCodeLink: "https://github.com/shusilchaudhary",
  },
];

export { services, technologies, experiences, testimonials, projects };
