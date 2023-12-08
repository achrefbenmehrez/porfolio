import { t } from "i18next";
import {
  backend,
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
  freelance,
  medianet,
  cni,
  itbafa,
  itbafaScreenshot,
  dgtecScreenshot,
  estateably,
  ijatfarej,
  threejs,
  database,
  cloud,
  jquery,
  php,
  java,
  python,
  laravel,
  angularjs,
  springboot
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Frontend Developer",
    icon: web,
  },
  {
    title: "Database Architect",
    icon: database,
  },
  {
    title: "Cloud Developer",
    icon: cloud,
  }
];

const technologies = [
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "PHP",
    icon: php,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "Jquery",
    icon: jquery,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Angular JS",
    icon: angularjs,
  },
  {
    name: "Laravel",
    icon: laravel,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Spring boot",
    icon: springboot,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "docker",
    icon: docker,
  }
];

const experiences = [
  {
    title: "Engineer Internship",
    company_name: "Medianet",
    icon: medianet,
    iconBg: "#383E56",
    date: "June 2023 - August 2023",
    points: [
      "Developed a comprehensive ERP platform for managing human resources, projects, and tasks.",
      "Implemented features include employee tracking, project management, and customizable dashboards.",
      "Ensured seamless integration with Odoo for efficient data synchronization.",
      "Provided a centralized solution to optimize resource and project management",
    ],
  },
  {
    title: "Company Immersion Internship",
    company_name: "IT-BAFA",
    icon: itbafa,
    iconBg: "#E6DEDD",
    date: "July 2022 - October 2022",
    points: [
      "Designed and developed an advanced online platform dedicated to the sale of computer storage products.",
      "Established a seamless connection among clients, resellers, and sellers in the computer storage domain.",
      "Implemented features to simplify the purchasing process and enhance collaboration.",
    ],
  },
  {
    title: "End-of-Studies Internship",
    company_name: "Centre National de l'informatique (CNI)",
    icon: cni,
    iconBg: "#383E56",
    date: "February 2021 - July 2021",
    points: [
      "Designed and developed an online learning platform.",
      "Provide courses dedicated government officials and the general public.",
      "Integrated features for an enriching learning experience.",
    ],
  }
];

const testimonials = [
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

const projects = [
  {
    name: "DGTEC",
    description:
      "Web-based platform for NAS and SAN server sales with robust search and filtering, a seamless shopping cart and order features, personalized Customer Area.",
    tags: [
      {
        name: "Laravel",
        color: "blue-text-gradient",
      },
      {
        name: "MySQL",
        color: "green-text-gradient",
      },
      {
        name: "Javascript",
        color: "pink-text-gradient",
      },
      {
        name: "Jquery",
        color: "red-text-gradient",
      },
    ],
    image: dgtecScreenshot,
    preview_link: "http://dgtec2.digitalworld.tn",
  },
  {
    name: "Startup Showcase Website",
    description:
      "Web application showcasing a startup, its services and carreer opportunities, built on WordPress with custom JavaScript and CSS.",
    tags: [
      {
        name: "Wordpress",
        color: "blue-text-gradient",
      },
      {
        name: "Javascript",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: itbafaScreenshot,
    preview_link: "https://itbafa.com",
  },
  {
    name: "Estateably",
    description:
      "A comprehensive platform for professionals to digitize their estate administration practice.",
    tags: [
      {
        name: "NodeJs",
        color: "blue-text-gradient",
      },
      {
        name: "Js",
        color: "green-text-gradient",
      },
      {
        name: "Jquery",
        color: "pink-text-gradient",
      },
      {
        name: "Stripe",
        color: "yellow-text-gradient",
      },
      {
        name: "Webflow",
        color: "yellow-text-gradient",
      },
    ],
    image: estateably,
    preview_link: "https://www.estateably.com",
  },
  {
    name: "Ija Tfarej",
    description:
      "Developing a cutting-edge streaming platform that delivers an immersive and personalized entertainment experience with a vast library of movies and TV shows accessible anytime, anywhere.",
    tags: [
      {
        name: "ReactJs",
        color: "blue-text-gradient",
      },
      {
        name: "NestJs",
        color: "green-text-gradient",
      },
      {
        name: "MongoDB",
        color: "pink-text-gradient",
      },
      {
        name: "Tailwind",
        color: "yellow-text-gradient",
      }
    ],
    image: ijatfarej,
    preview_link: "https://ija-tfarej.netlify.app",
  }
];

export { services, technologies, experiences, testimonials, projects };
