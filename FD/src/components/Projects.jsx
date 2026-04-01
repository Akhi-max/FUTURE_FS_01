import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { FiGithub, FiExternalLink, FiArrowRight } from "react-icons/fi";

const projects = [
  {
    id: "01",
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce web app with cart, payments via Razorpay, user auth with JWT, and admin dashboard for product management.",
    tech: ["React", "Node.js", "MongoDB", "Razorpay"],
    github: "https://github.com/samrudhvkulkarni/ecommerce",
    live: "#",
    featured: true,
    color: "#FF4D00",
  },
  {
    id: "02",
    title: "Real-Time Chat App",
    description:
      "Socket.io-powered chat application with rooms, typing indicators, online status, and message history stored in MongoDB.",
    tech: ["React", "Socket.io", "Express", "MongoDB"],
    github: "https://github.com/samrudhvkulkarni/chatapp",
    live: "#",
    featured: true,
    color: "#FF8C00",
  },
  {
    id: "03",
    title: "Task Manager API",
    description:
      "RESTful API built with Express and MongoDB featuring CRUD operations, JWT authentication, role-based access, and full test coverage.",
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/samrudhvkulkarni/taskapi",
    live: "#",
    featured: false,
    color: "#FF4D00",
  },
  {
    id: "04",
    title: "Portfolio Website",
    description:
      "This portfolio — designed and built from scratch with React, Framer Motion animations, a working contact form, and Node.js backend.",
    tech: ["React", "Framer Motion", "Node.js", "Tailwind"],
    github: "https://github.com/samrudhvkulkarni/portfolio",
    live: "#",
    featured: false,
    color: "#FF8C00",
  },
  {
    id: "05",
    title: "Weather Dashboard",
    description:
      "React weather app using OpenWeatherMap API with 7-day forecast, location search, dynamic backgrounds, and local storage caching.",
    tech: ["React", "OpenWeather API", "Tailwind"],
    github: "https://github.com/samrudhvkulkarni/weather",
    live: "#",
    featured: false,
    color: "#FF4D00",
  },
  {
    id: "06",
    title: "Blog CMS",
    description:
      "Markdown-based blog platform with a React frontend and Node.js backend, supporting draft/publish workflow and admin panel.",
    tech: ["React", "Node.js", "MongoDB", "Marked.js"],
    github: "https://github.com/samrudhvkulkarni/blog-cms",
    live: "#",
    featured: false,
    color: "#FF8C00",
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="project-card bg-card rounded-2xl p-6 flex flex-col h-full"
    >
      <div className="flex items-start justify-between mb-4">
        <span
          className="font-mono text-xs"
          style={{ color: project.color }}
        >
          {project.id}
        </span>
        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-cream transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={16} />
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-cream transition-colors"
            aria-label="Live Demo"
          >
            <FiExternalLink size={16} />
          </a>
        </div>
      </div>

      <h3
        className="font-display font-bold text-cream text-lg mb-3 flex items-center gap-2"
      >
        {project.title}
        <motion.span
          animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <FiArrowRight size={16} className="text-accent" />
        </motion.span>
      </h3>

      <p className="text-muted text-sm leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-xs border border-border text-muted rounded-full px-3 py-1"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6">
      <div
        className="orb"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(255,77,0,0.05) 0%, transparent 70%)",
          top: "20%",
          right: "-15%",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="section-num">04</span>
          <div className="h-px w-8 bg-accent" />
          <span className="font-mono text-xs text-muted tracking-widest uppercase">Projects</span>
        </motion.div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display font-black text-cream"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
          >
            Things I've built
          </motion.h2>

          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            href="https://github.com/samrudhvkulkarni"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted hover:text-cream transition-colors font-mono text-xs hover-line shrink-0"
          >
            <FiGithub size={14} />
            View all on GitHub
            <FiArrowRight size={12} />
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
