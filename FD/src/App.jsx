import { useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    const moveCursor = (e) => {
      if (cursor) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
      }
      if (follower) {
        follower.style.left = e.clientX + "px";
        follower.style.top = e.clientY + "px";
      }
    };

    const growCursor = () => {
      if (follower) {
        follower.style.width = "60px";
        follower.style.height = "60px";
        follower.style.borderColor = "rgba(255,77,0,0.6)";
      }
    };

    const shrinkCursor = () => {
      if (follower) {
        follower.style.width = "36px";
        follower.style.height = "36px";
        follower.style.borderColor = "rgba(255,77,0,0.4)";
      }
    };

    window.addEventListener("mousemove", moveCursor);
    const links = document.querySelectorAll("a, button, .cursor-grow");
    links.forEach((el) => {
      el.addEventListener("mouseenter", growCursor);
      el.addEventListener("mouseleave", shrinkCursor);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <div className="relative bg-ink text-cream min-h-screen overflow-x-hidden">
      {/* Custom cursor */}
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />
      {/* Noise overlay */}
      <div className="noise-overlay" />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
