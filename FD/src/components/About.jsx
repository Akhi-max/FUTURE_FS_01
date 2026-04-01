import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FiDownload, FiMapPin, FiCode, FiCoffee } from "react-icons/fi";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "5+", label: "Projects Built" },
  { value: "10+", label: "Technologies" },
  { value: "5+", label: "Happy Clients" },
];

const facts = [
  { icon: FiMapPin, text: "Based in India" },
  { icon: FiCode, text: "Open to Remote" },
  { icon: FiCoffee, text: "Coffee-Powered" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative py-32 px-6">
      {/* Background accent */}
      <div
        className="orb"
        style={{
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(255,77,0,0.06) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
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
          <span className="section-num">02</span>
          <div className="h-px w-8 bg-accent" />
          <span className="font-mono text-xs text-muted tracking-widest uppercase">About Me</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-black text-cream leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", letterSpacing: "-0.02em" }}
            >
              Turning ideas into{" "}
              <span className="text-accent">real products</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4 text-muted leading-relaxed mb-8"
            >
              <p>
                I'm <strong className="text-cream font-medium">Samrudh V Kulkarni</strong>, a
                Full Stack Developer who loves building clean, purposeful web applications.
                I obsess over both the user experience and the code quality behind it.
              </p>
              <p>
                With a strong foundation in <strong className="text-cream font-medium">React</strong>,{" "}
                <strong className="text-cream font-medium">Node.js</strong>, and{" "}
                <strong className="text-cream font-medium">MongoDB</strong>, I build products
                from idea to deployment — handling everything from design systems to
                backend architecture and database design.
              </p>
              <p>
                When I'm not shipping features, I'm exploring new technologies,
                contributing to open source, and learning something new every day.
              </p>
            </motion.div>

            {/* Facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              {facts.map((f) => (
                <div
                  key={f.text}
                  className="flex items-center gap-2 border border-border rounded-full px-3 py-1.5"
                >
                  <f.icon size={13} className="text-accent" />
                  <span className="font-mono text-xs text-muted">{f.text}</span>
                </div>
              ))}
            </motion.div>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              href="/Sam_cv.pdf"
              download
              className="btn-primary inline-flex items-center gap-2"
            >
              <FiDownload size={15} />
              Download Resume
            </motion.a>
          </div>

          {/* Right — Stats Grid */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-6 cursor-grow"
                >
                  <div
                    className="font-display font-black text-accent mb-1"
                    style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em" }}
                  >
                    {s.value}
                  </div>
                  <div className="font-mono text-xs text-muted">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Quote card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-4 bg-card border border-border rounded-2xl p-6"
            >
              <div className="text-accent text-3xl font-display mb-2">"</div>
              <p className="text-cream font-display font-medium text-sm leading-relaxed">
                Great software is a balance of elegant engineering and intuitive design — I strive for both.
              </p>
              <div className="mt-3 font-mono text-xs text-muted">— Samrudh V Kulkarni</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
