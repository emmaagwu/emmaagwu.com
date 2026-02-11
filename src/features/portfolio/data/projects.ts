import type { Project } from "../types/projects";

export const PROJECTS: Project[] = [
  {
    id: "tailor-pro",
    title: "TailorPro – E-commerce for Tailors",
    period: {
      start: "08.2024",
    },
    link: "https://chrisingscollection-n7xy.vercel.app/",
    skills: ["React.js", "Next.js", "Tailwind CSS", "ShadCN UI", "PostgreSQL"],
    description: `Built a fully responsive, modern storefront and admin dashboard that empowers tailors and small-scale retailers to showcase products, manage inventory, and receive customer inquiries.
- 🛍️ Dynamic product listings and category filters
- 📱 Mobile-first performance and responsive design
- 🛠️ Comprehensive admin dashboard for inventory management
- 💬 Integrated customer inquiry system`,
    isExpanded: true,
  },
  {
    id: "personal-development-app",
    title: "Self-Growth Hub",
    period: {
      start: "06.2024",
    },
    link: "https://mylife-nu.vercel.app/",
    skills: ["React.js", "Next.js", "Tailwind CSS", "ShadCN UI", "PostgreSQL"],
    description: `Developed a modular productivity platform for users to set goals, manage vision boards, and visualize progress.
- 🎯 Goal setting and vision board management
- 📚 Integrated book tracking and reading logs
- 📅 Interactive calendar for progress visualization
- ⚡ Optimized queries and scalable architecture`,
  },
  {
    id: "ecommerce-api",
    title: "Ecommerce API (Django)",
    period: {
      start: "03.2024",
    },
    link: "https://ecommerce-api-gf3g.onrender.com/api/docs/",
    skills: [
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "JWT",
      "Swagger",
      "Redis",
      "Celery",
    ],
    description: `A robust e-commerce backend API built with Django, designed for scalability and security.
- 🔐 Secure authentication using JWT and role-based access control
- 📦 Advanced product management and order processing
- 📖 Automated API documentation with Swagger/OpenAPI
- 🚀 Background task processing with Redis and Celery`,
  },
  {
    id: "ecommerce-pro",
    title: "Ecommerce Pro (Full-stack)",
    period: {
      start: "01.2024",
    },
    link: "https://ecommerce-pro-five.vercel.app/",
    skills: [
      "Django",
      "Next.js 15",
      "Tailwind CSS",
      "PostgreSQL",
      "TypeScript",
      "Redux Toolkit",
    ],
    description: `A high-performance full-stack e-commerce application combining a modern frontend with a powerful backend.
- ⚛️ Next.js 15 frontend for optimal performance and SEO
- 🐍 Django backend providing a reliable and secure API
- 🛒 Seamless shopping experience with real-time inventory
- 💳 Secure checkout and payment integration`,
  },
  {
    id: "d18-studio",
    title: "D18Studio – Business Website",
    period: {
      start: "11.2023",
    },
    link: "https://d18studio.com/",
    skills: ["React.js", "Next.js", "Tailwind CSS", "ShadCN UI", "TypeScript"],
    description: `Developed a clean, responsive frontend to showcase services and portfolio for a product design company.
- 🎨 Modern, minimalist design focused on visual storytelling
- 🚀 Static Site Generation (SSG) for lightning-fast performance
- 🧩 Reusable component architecture for easy maintenance
- 📱 Fully responsive across all device sizes`,
  },
  {
    id: "herjoymovement",
    title: "HerJoy Movement",
    period: {
      start: "09.2023",
    },
    link: "https://herjoymovement.com/",
    skills: ["React.js", "Next.js", "Tailwind CSS", "ShadCN UI", "TypeScript"],
    description: `A community-focused platform where women return to their bodies and their joy through rhythm and sisterhood.
- 🌍 Global reach connecting women from Leicester to Lagos
- ✨ Focus on community, wellness, and shared experiences
- 🛠️ Built with a modern tech stack for reliability and speed
- 📱 Mobile-first approach for accessibility on the go`,
  },
  {
    id: "nodejs-express-starter-kit",
    title: "Node.js/Express API Starter Kit",
    period: {
      start: "05.2023",
    },
    link: "https://github.com/",
    skills: ["Node.js", "Express.js", "PostgreSQL", "JWT", "Swagger", "Docker"],
    description: `A production-ready backend starter kit designed to accelerate development with best practices.
- 🏗️ Scalable architecture with role-based authorization
- 🔐 Integrated security best practices and JWT authentication
- 📝 Comprehensive logging and Swagger documentation
- 🐳 Fully containerized with Docker for easy cloud deployment`,
  },
];
