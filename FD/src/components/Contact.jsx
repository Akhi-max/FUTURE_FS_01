import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import axios from "axios";
import { FiSend, FiCheckCircle, FiAlertCircle, FiMail, FiLinkedin, FiGithub } from "react-icons/fi";

const socials = [
  { icon: FiMail, label: "Email", value: "samrudhkulkarni7@gmail.com", href: "mailto:samrudhkulkarni7@gmail.com" },
  { icon: FiLinkedin, label: "LinkedIn", value: "Samrudh V Kulkarni", href: "https://www.linkedin.com/in/samrudh-kulkarni-97bb5133b" },
  { icon: FiGithub, label: "GitHub", value: "samrudhvkulkarni", href: "https://github.com/Akhi-max" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStatus("loading");
    try {
      await axios.post(
        import.meta.env.VITE_API_URL
          ? `${import.meta.env.VITE_API_URL}/api/contact`
          : "http://localhost:5000/api/contact",
        form
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6">
      <div
        className="orb"
        style={{
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(255,77,0,0.07) 0%, transparent 70%)",
          bottom: "10%",
          left: "50%",
          transform: "translateX(-50%)",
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
          <span className="section-num">05</span>
          <div className="h-px w-8 bg-accent" />
          <span className="font-mono text-xs text-muted tracking-widest uppercase">Contact</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="font-display font-black text-cream mb-4"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}
            >
              Let's work
              <br />
              <span className="text-accent">together.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-muted leading-relaxed mb-10"
            >
              Whether you have a project in mind, want to collaborate, or just
              want to say hi — my inbox is always open.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4"
            >
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-all">
                    <s.icon size={16} className="text-muted group-hover:text-accent transition-colors" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-muted">{s.label}</div>
                    <div className="font-display text-sm font-medium text-cream group-hover:text-accent transition-colors">
                      {s.value}
                    </div>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <FiCheckCircle size={48} className="text-green-400" />
                </motion.div>
                <h3 className="font-display font-bold text-cream text-xl">Message Sent!</h3>
                <p className="text-muted text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                <button
                  className="btn-outline mt-4 text-xs"
                  onClick={() => setStatus("idle")}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label className="font-mono text-xs text-muted block mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Samrudh Kulkarni"
                    value={form.name}
                    onChange={handleChange("name")}
                    className={`form-input ${errors.name ? "border-red-500" : ""}`}
                  />
                  {errors.name && (
                    <p className="font-mono text-xs text-red-400 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="font-mono text-xs text-muted block mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="hello@example.com"
                    value={form.email}
                    onChange={handleChange("email")}
                    className={`form-input ${errors.email ? "border-red-500" : ""}`}
                  />
                  {errors.email && (
                    <p className="font-mono text-xs text-red-400 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="font-mono text-xs text-muted block mb-2">Message</label>
                  <textarea
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={form.message}
                    onChange={handleChange("message")}
                    className={`form-input resize-none ${errors.message ? "border-red-500" : ""}`}
                  />
                  {errors.message && (
                    <p className="font-mono text-xs text-red-400 mt-1">{errors.message}</p>
                  )}
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
                    <FiAlertCircle size={14} />
                    <span className="font-mono text-xs">Something went wrong. Try again.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="w-4 h-4 border-2 border-ink border-t-transparent rounded-full"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={14} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
