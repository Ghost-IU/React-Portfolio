import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaGithub } from "react-icons/fa";
import { Link } from "react-scroll";

const navLinks = ["home", "about", "skills", "work", "contact"];

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed w-full z-50 transition-all duration-300"
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        background: scrolled ? "rgba(10,25,47,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        height: "70px",
        display: "flex",
        alignItems: "center",
        padding: "0 2rem",
        justifyContent: "space-between",
      }}
    >
      {/* Logo / wordmark */}
      <Link to="home" smooth duration={500} className="cursor-pointer">
        <span style={{ color: "#00ff80", fontSize: "14px", letterSpacing: "0.05em" }}>
          lkp
        </span>
        <span style={{ color: "#4a9eff", fontSize: "14px" }}>://</span>
        <span style={{ color: "#8892b0", fontSize: "14px" }}>portfolio</span>
      </Link>

      {/* Desktop nav links */}
      <ul className="hidden md:flex items-center gap-8">
        {navLinks.map((item, i) => (
          <li key={item}>
            <Link
              to={item}
              smooth
              duration={500}
              className="cursor-pointer text-[#8892b0] hover:text-[#00ff80] transition-colors duration-200 text-[12px] tracking-[0.08em] uppercase"
              activeClass="text-[#00ff80]"
              spy={true}
            >
              <span style={{ color: "#4a9eff" }}>{String(i).padStart(2, "0")}.</span>{" "}
              {item}
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop right: GitHub + Resume */}
      <div className="hidden md:flex items-center gap-4">
        <a
          href="https://github.com/likhithkp"
          target="_blank"
          rel="noreferrer"
          className="text-[#8892b0] hover:text-[#00ff80] transition-colors duration-200"
        >
          <FaGithub size={18} />
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="text-[12px] text-[#00ff80] border border-[rgba(0,255,128,0.4)] px-4 py-2 hover:bg-[rgba(0,255,128,0.08)] hover:border-[#00ff80] transition-all duration-200"
          style={{ borderRadius: "2px", letterSpacing: "0.05em" }}
        >
          resume
        </a>
      </div>

      {/* Hamburger */}
      <div
        onClick={() => setNav(!nav)}
        className="md:hidden cursor-pointer text-[#8892b0] hover:text-[#00ff80] transition-colors z-50"
      >
        {nav ? <FaTimes size={20} /> : <FaBars size={20} />}
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 bg-[#0a192f] flex flex-col justify-center items-center gap-8 transition-all duration-300 md:hidden ${
          nav ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ zIndex: 40 }}
      >
        {navLinks.map((item, i) => (
          <Link
            key={item}
            to={item}
            smooth
            duration={500}
            onClick={() => setNav(false)}
            className="cursor-pointer text-[#8892b0] hover:text-[#00ff80] transition-colors duration-200 text-[13px] tracking-[0.1em] uppercase"
          >
            <span style={{ color: "#4a9eff" }}>{String(i).padStart(2, "0")}.</span>{" "}
            {item}
          </Link>
        ))}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="text-[12px] text-[#00ff80] border border-[rgba(0,255,128,0.4)] px-6 py-3 mt-4"
          style={{ borderRadius: "2px", letterSpacing: "0.08em" }}
        >
          resume
        </a>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');
      `}</style>
    </nav>
  );
};

export default Navbar;
