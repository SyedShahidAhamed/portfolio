import { BriefcaseBusiness, Code2, Database, ServerCog } from "lucide-react";

const strengths = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building responsive web applications with React, Java, Spring Boot, Node.js, and modern JavaScript tooling.",
  },
  {
    icon: ServerCog,
    title: "Backend & API Engineering",
    description:
      "Developing REST APIs, secure authentication flows, role-based access, and reliable application logic.",
  },
  {
    icon: Database,
    title: "Databases & Application Performance",
    description:
      "Working with MongoDB, MySQL, Firebase, and Redis to manage application data and improve data access.",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="relative px-4 py-24">
      <div className="container mx-auto max-w-5xl">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="space-y-6 text-center md:text-left">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Computer Science & Engineering · Class of 2027
              </p>
              <h3 className="text-2xl font-semibold leading-tight md:text-3xl">
                Full-Stack Developer focused on building practical software.
              </h3>
            </div>

            <p className="text-muted-foreground">
              I’m a Computer Science and Engineering student and Full-Stack
              Developer who enjoys turning ideas into reliable, user-friendly
              web applications. I work across the stack, building interactive
              React interfaces and developing backend services with Java,
              Spring Boot, Node.js, and Express.
            </p>

            <p className="text-muted-foreground">
              Through projects such as e-commerce platforms, event booking
              systems, a paper-trading application, and a personal finance
              tracker, I’ve gained hands-on experience with REST APIs,
              authentication, database design, caching, and deployment. I’m
              always looking to strengthen my engineering fundamentals, write
              maintainable code, and contribute to products that solve real
              problems.
            </p>

            <div className="flex flex-col justify-center gap-4 pt-2 sm:flex-row md:justify-start">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>
              <a
                href="https://drive.google.com/file/d/1gBX4ArJkXShdHwWn5ONn29yXzEHPBISR/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-primary px-6 py-2 text-primary transition-colors duration-300 hover:bg-primary/10"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {strengths.map(({ icon: Icon, title, description }) => (
              <div key={title} className="gradient-border card-hover p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-semibold">{title}</h4>
                    <p className="text-muted-foreground">{description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
