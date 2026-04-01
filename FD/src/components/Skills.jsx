import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  FiLayers, FiServer, FiDatabase, FiTool,
} from "react-icons/fi";

const categories = [
  {
    icon: FiLayers,
    title: "Frontend",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Framer Motion", level: 78 },
      { name: "HTML5 / CSS3", level: 92 },
    ],
  },
  {
    icon: FiServer,
    title: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 83 },
      { name: "REST APIs", level: 88 },
      { name: "JWT Auth", level: 80 },
      { name: "Socket.io", level: 72 },
    ],
  },
  {
    icon: FiDatabase,
    title: "Database",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "Mongoose ODM", level: 78 },
      { name: "MySQL", level: 70 },
      { name: "Firebase", level: 75 },
    ],
  },
  {
    icon: FiTool,
    title: "Tools & DevOps",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "Vite / Webpack", level: 80 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 85 },
    ],
  },
];

function SkillBar({ name, level, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="font-display text-sm font-medium text-cream">{name}</span>
        <span className="font-mono text-xs text-muted">{level}%</span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="section-num">03</span>
          <div className="h-px w-8 bg-accent" />
          <span className="font-mono text-xs text-muted tracking-widest uppercase">Skills</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-display font-black text-cream mb-4"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
        >
          Tools I work with
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-muted mb-16 max-w-lg"
        >
          A curated stack built over real project experience — not just tutorials.
        </motion.p>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <cat.icon size={15} className="text-accent" />
                </div>
                <span className="font-display font-bold text-cream text-sm">{cat.title}</span>
              </div>
              {cat.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={ci * 0.1 + si * 0.08}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
