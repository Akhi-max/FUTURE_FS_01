import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";

const socials = [
  { icon: FiGithub, href: "https://github.com/samrudhvkulkarni", label: "GitHub" },
  { icon: FiLinkedin, href: "https://linkedin.com/in/samrudhvkulkarni", label: "LinkedIn" },
  { icon: FiTwitter, href: "https://twitter.com/samrudhvkulkarni", label: "Twitter" },
  { icon: FiMail, href: "mailto:samrudh@example.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-accent rounded flex items-center justify-center">
              <span className="font-display font-black text-ink text-xs">S</span>
            </div>
            <span className="font-display font-bold text-cream text-sm">
              Samrudh V Kulkarni
            </span>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-muted hover:text-cream transition-colors"
              >
                <s.icon size={16} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} — Built with React & ❤️
          </p>
        </div>

        {/* Back to top */}
        <div className="flex justify-center mt-10">
          <motion.a
            href="#hero"
            whileHover={{ y: -3 }}
            className="flex flex-col items-center gap-2 text-muted hover:text-accent transition-colors"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-px h-8 bg-gradient-to-t from-accent to-transparent"
            />
            <span className="font-mono text-xs tracking-widest">BACK TO TOP</span>
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
