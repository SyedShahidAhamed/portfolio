
import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
      id: 2,
      title: "ShopSphere – MERN E-commerce",
      description:
        "A full-stack online shopping platform with secure OTP-based authentication, product discovery, cart and wishlist management, customer reviews, order tracking, and admin tools. Built with React, Node.js, Express, MongoDB, Redis, and Docker.",
      image: "/projects/shopsphere-mern.png",
      tags: ["React 19", "Node.js", "Express.js", "MongoDB", "Redis", "Docker", "JWT", "Nodemailer"],
      demoUrl: "https://shopsphere-frontend-smoky.vercel.app/",
      githubUrl: "https://github.com/SyedShahidAhamed/shopsphere-ecommerce-Web",
    },
  {
      id: 3,
      title: "Eventora",
      description:
        "A full-stack event booking platform where users discover events and submit verified booking requests. Includes email OTP security, admin event management, seat validation, UPI payment-proof review, booking analytics, and email notifications.",
      image: "/projects/eventora.png",
      tags: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "Nodemailer", "Tailwind CSS"],
      demoUrl: "https://eventora-event-booking.vercel.app/",
      githubUrl: "https://github.com/SyedShahidAhamed/Eventora-eventBooking",
    },
  {
      id: 4,
      title: "SB Stocks Trading",
      description:
        "A paper-trading platform for exploring market data and practicing simulated stock trades without financial risk. Features virtual portfolios, buy and sell orders, profit/loss tracking, transaction history, and admin analytics.",
      image: "/projects/sb-stocks.png",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Yahoo Finance API", "Recharts"],
      demoUrl: "https://stock-trading-app-one-phi.vercel.app/",
      githubUrl: "https://github.com/SyedShahidAhamed/SB-STOCKS-TRADING-APP",
    },
  {
      id: 5,
      title: "SmartSpend",
      description:
        "A personal finance dashboard for managing monthly income, category budgets, and daily expenses. Includes transaction history, spending analytics, CSV exports, Firebase authentication, and secure per-user data storage.",
      image: "/projects/smartspend.png",
      tags: ["React", "Vite", "Firebase Auth", "Cloud Firestore", "Tailwind CSS", "Recharts"],
      demoUrl: "https://smart-spend-tracker-phi.vercel.app/",
      githubUrl: "https://github.com/SyedShahidAhamed/SmartSpend-Tracker",
    },
  {
      id: 1,
      title: "ShopSphere – Java Full Stack",
      description:
        "A full-stack e-commerce application built with Java Spring Boot and React. Features secure JWT authentication, Spring Security, product and order APIs, Redis caching, MySQL persistence, and Docker-based services.",
      image: "/projects/project4.png",
      tags: ["Java", "Spring Boot", "React", "MySQL", "Redis", "Docker", "JWT"],
      demoUrl: "#",
      githubUrl: "https://github.com/SyedShahidAhamed/ShopSphere",
    },
  {
      id: 6,
      title: "StayNest",
      description:
        "A full-stack rental and property-listing application designed to help users explore and manage accommodation listings. Includes listing workflows, user interactions, and role-based management features.",
      image: "/projects/Project(1).png",
      tags: ["React", "Node.js", "Express.js", "MongoDB"],
      demoUrl: "#",
      githubUrl: "https://github.com/SyedShahidAhamed/StayNest",
    },
  {
      id: 7,
      title: "Forever",
      description:
        "A responsive e-commerce application for browsing products and managing online purchases. Includes product listings, shopping cart functionality, and secure user authentication across a modern web interface.",
      image: "/projects/Project(2).png",
      tags: ["React", "Node.js", "Express.js", "MongoDB"],
      demoUrl: "#",
      githubUrl: "#",
    },
  {
      id: 8,
      title: "Postify",
      description:
        "A full-stack blogging platform for creating, managing, and interacting with posts. Supports user engagement and role-based administrative controls through a React frontend and Node.js backend.",
      image: "/projects/Project(3).png",
      tags: ["React", "Node.js", "Express.js", "MongoDB"],
      demoUrl: "#",
      githubUrl: "https://github.com/SyedShahidAhamed/postify",
    },
  {
      id: 9,
      title: "Task Manager",
      description:
        "A full-stack task management application for organizing and tracking work. Includes CRUD operations through REST APIs, a React frontend, server-side validation, and structured exception handling.",
      image: "/projects/project6.png",
      tags: ["Java", "Spring Boot", "React", "MySQL"],
      demoUrl: "#",
      githubUrl: "https://github.com/SyedShahidAhamed/task-manager-fullstack",
    },
  {
      id: 10,
      title: "Shatify - Music Player",
      description:
        "A responsive music player for browsing and listening to tracks through a clean interface. Built with reusable React components and Firebase integration for music data and application features.",
      image: "/projects/project7.png",
      tags: ["React", "JavaScript", "Firebase", "CSS"],
      demoUrl: "#",
      githubUrl: "#",
    }
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="relative px-4 py-20 sm:py-24">
      <div className="container mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            My Work
          </p>

          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Featured <span className="text-primary">Projects</span>
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Explore my full-stack applications built with Java,
            Spring Boot, React, Node.js, and modern database technologies.
            Each project demonstrates practical development,
            API integration, and problem-solving skills.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
            >
              {/* Project Image */}
              <div className="h-48 overflow-hidden bg-secondary sm:h-52">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                />
              </div>

              {/* Project Content */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                {/* Technology Tags */}
                <div className="mb-4 flex min-h-16 flex-wrap content-start gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mb-3 min-h-14 text-xl font-semibold transition-colors group-hover:text-primary">
                  {project.title}
                </h3>

                <p className="mb-6 min-h-[120px] flex-1 text-sm leading-6 text-muted-foreground">
                  {project.description}
                </p>

                {/* Project Links */}
                <div className="mt-auto grid grid-cols-2 gap-3 border-t border-border/60 pt-4">
                  <a
                    href={project.demoUrl || "#"}
                    target={project.demoUrl && project.demoUrl !== "#" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} live demo`}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm font-semibold text-foreground/85 transition-all duration-200 hover:border-primary/50 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>

                  <a
                    href={project.githubUrl || "#"}
                    target={project.githubUrl && project.githubUrl !== "#" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code on GitHub`}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm font-semibold text-foreground/85 transition-all duration-200 hover:border-primary/50 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub Button */}
        <div className="mt-12 text-center">
          <a
            className="cosmic-button mx-auto inline-flex w-fit items-center gap-2"
            href="https://github.com/SyedShahidAhamed"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore My GitHub
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
