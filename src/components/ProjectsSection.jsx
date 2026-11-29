
import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
      id: 2,
      title: "ShopSphere – MERN E-commerce",
      description:
        "A full-stack MERN e-commerce platform featuring React 19, Node.js, Express, and MongoDB. Includes email OTP authentication and password reset, product and category management, cart, wishlist, reviews, order tracking, admin controls, Redis caching, Docker support, email notifications, and manual UPI payment verification.",
      image: "/projects/shopsphere-mern.png",
      tags: ["React 19", "Node.js", "Express.js", "MongoDB", "Redis", "Docker", "JWT", "Nodemailer"],
      demoUrl: "https://shopsphere-frontend-smoky.vercel.app/",
      githubUrl: "https://github.com/SyedShahidAhamed/shopsphere-ecommerce-Web",
    },
  {
      id: 3,
      title: "Eventora",
      description:
        "A MERN event-booking platform with email OTP verification, role-based admin controls, free and paid booking requests, UPI payment proof uploads, seat validation, booking management, analytics, and email notifications.",
      image: "/projects/eventora.png",
      tags: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "Nodemailer", "Tailwind CSS"],
      demoUrl: "https://eventora-event-booking.vercel.app/",
      githubUrl: "https://github.com/SyedShahidAhamed/Eventora-eventBooking",
    },
  {
      id: 4,
      title: "SB Stocks Trading",
      description:
        "A MERN-based paper-trading platform where users can explore stock quotes and historical data, place simulated buy/sell orders, manage virtual funds and portfolios, and track profit/loss. Includes a role-protected admin dashboard.",
      image: "/projects/sb-stocks.png",
      tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Yahoo Finance API", "Recharts"],
      demoUrl: "https://stock-trading-app-one-phi.vercel.app/",
      githubUrl: "https://github.com/SyedShahidAhamed/SB-STOCKS-TRADING-APP",
    },
  {
      id: 5,
      title: "SmartSpend",
      description:
        "A personal finance and expense tracker built with React and Firebase. Users can manage monthly income, allocate category budgets, record expenses, review transaction history, export CSV reports, and explore spending analytics.",
      image: "/projects/smartspend.png",
      tags: ["React", "Vite", "Firebase Auth", "Cloud Firestore", "Tailwind CSS", "Recharts"],
      demoUrl: "https://smart-spend-sand.vercel.app/",
      githubUrl: "https://github.com/SyedShahidAhamed/SmartSpend/",
    },
  {
      id: 1,
      title: "ShopSphere – Java Full Stack",
      description:
        "A full-stack e-commerce application built with Java Spring Boot and React. Includes secure JWT authentication, Spring Security, product and order APIs, Redis caching, MySQL persistence, and Docker-based services.",
      image: "/projects/project4.png",
      tags: ["Java", "Spring Boot", "React", "MySQL", "Redis", "Docker", "JWT"],
      demoUrl: "#",
      githubUrl: "https://github.com/SyedShahidAhamed/ShopSphere",
    },
  {
      id: 6,
      title: "StayNest",
      description:
        "Developed a full-stack rental platform featuring property listings, user interactions, listing management, and role-based admin controls.",
      image: "/projects/Project(1).png",
      tags: ["React", "Node.js", "Express.js", "MongoDB"],
      demoUrl: "#",
      githubUrl: "https://github.com/SyedShahidAhamed/StayNest",
    },
  {
      id: 7,
      title: "Forever",
      description:
        "Built a full-stack e-commerce application with product listings, shopping cart functionality, and secure user authentication.",
      image: "/projects/Project(2).png",
      tags: ["React", "Node.js", "Express.js", "MongoDB"],
      demoUrl: "#",
      githubUrl: "#",
    },
  {
      id: 8,
      title: "Postify",
      description:
        "Developed a full-stack blogging platform supporting blog management, user interactions, and role-based administrative controls.",
      image: "/projects/Project(3).png",
      tags: ["React", "Node.js", "Express.js", "MongoDB"],
      demoUrl: "#",
      githubUrl: "https://github.com/SyedShahidAhamed/postify",
    },
  {
      id: 9,
      title: "Task Manager",
      description:
        "Developed a full-stack task management application with CRUD REST APIs, a React frontend, server-side validation, and exception handling.",
      image: "/projects/project6.png",
      tags: ["Java", "Spring Boot", "React", "MySQL"],
      demoUrl: "#",
      githubUrl: "https://github.com/SyedShahidAhamed/task-manager-fullstack",
    },
  {
      id: 10,
      title: "Shatify - Music Player",
      description:
        "Built a responsive music player with reusable React components, music browsing, playback, playlists, and Firebase Firestore integration.",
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
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-primary">
                  {project.title}
                </h3>

                <p className="mb-6 flex-1 text-sm leading-6 text-muted-foreground">
                  {project.description}
                </p>

                {/* Project Links */}
                <div className="flex items-center gap-4 border-t border-border/60 pt-4">
                  {project.demoUrl && project.demoUrl !== "#" ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live demo`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      title="Live demo link not provided"
                      className="inline-flex cursor-not-allowed items-center gap-2 text-sm font-medium text-muted-foreground/50"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                    </span>
                  )}

                  {project.githubUrl && project.githubUrl !== "#" ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                    >
                      <Github size={17} />
                      GitHub
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      title="GitHub repository link not provided"
                      className="inline-flex cursor-not-allowed items-center gap-2 text-sm font-medium text-muted-foreground/50"
                    >
                      <Github size={17} />
                      GitHub
                    </span>
                  )}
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
