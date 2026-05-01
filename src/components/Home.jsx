import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";

const Home = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const tags = [
    { label: "Go", color: "green" },
    { label: "Kafka", color: "green" },
    { label: "Redis Streams", color: "green" },
    { label: "AWS ECS", color: "blue" },
    { label: "gRPC", color: "blue" },
    { label: "PostgreSQL", color: "amber" },
    { label: "MongoDB", color: "amber" },
    { label: "Docker", color: "green" },
  ];

  const stats = [
    { num: "6+", label: "production systems" },
    { num: "<200ms", label: "p99 latency" },
    { num: "~40%", label: "throughput gain" },
    { num: "0", label: "data loss migrations" },
  ];

  const tagColors = {
    green: "text-[#00ff80] border-[rgba(0,255,128,0.25)] bg-[rgba(0,255,128,0.05)]",
    blue: "text-[#4a9eff] border-[rgba(74,158,255,0.25)] bg-[rgba(74,158,255,0.05)]",
    amber: "text-[#e8b04a] border-[rgba(232,176,74,0.25)] bg-[rgba(232,176,74,0.05)]",
  };

  return (
    <div
      name="home"
      className="bg-[#0a192f] w-full min-h-screen relative overflow-hidden flex items-center pt-[70px]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,128,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,128,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Scanlines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,128,0.012) 2px, rgba(0,255,128,0.012) 4px)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1100px] mx-auto px-8 py-20 flex items-center justify-between gap-12">
        {/* Left: main content */}
        <div className="flex-1 max-w-[600px]">

          {/* Prompt line */}
          <div
            className={`flex items-center gap-2 mb-6 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "100ms", fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span className="text-[#00ff80] text-[13px]">likhith</span>
            <span className="text-[#8892b0] text-[13px]">@</span>
            <span className="text-[#4a9eff] text-[13px]">backend-systems</span>
            <span className="text-[#8892b0] text-[13px]">:~$</span>
            <span
              className="inline-block w-[8px] h-[14px] bg-[#00ff80] align-middle"
              style={{ animation: "blink 1s step-end infinite" }}
            />
          </div>

          {/* Greeting */}
          <p
            className={`text-[#4a9eff] text-[12px] tracking-[0.12em] uppercase mb-3 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "200ms", fontFamily: "'JetBrains Mono', monospace" }}
          >
            // backend systems engineer
          </p>

          {/* Name */}
          <h1
            className={`text-[#ccd6f6] font-light leading-[1.05] mb-2 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ fontSize: "clamp(3rem, 7vw, 5rem)", transitionDelay: "350ms", letterSpacing: "-0.02em" }}
          >
            <span className="font-medium text-[#e8e8e8]">Likhith</span> K.P.
          </h1>

          {/* Title */}
          <p
            className={`text-[#00ff80] mb-8 flex items-center gap-3 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ fontSize: "clamp(0.85rem, 2vw, 1.1rem)", transitionDelay: "500ms", fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span className="text-[#4a9eff] font-bold">&gt;</span>
            architect of distributed systems &amp; high-concurrency backends
          </p>

          {/* Description */}
          <p
            className={`text-[#8892b0] leading-[1.75] max-w-[520px] mb-8 text-[15px] transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "650ms" }}
          >
            I build{" "}
            <span className="text-[#a8b2c8]">production systems that don't break under load</span>{" "}
            — distributed architectures, event-driven pipelines, and infrastructure that scales.
            From monolith to microservices, from seed stage to global production.
          </p>

          {/* Tags */}
          <div
            className={`flex flex-wrap gap-2 mb-8 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "800ms" }}
          >
            {tags.map((tag) => (
              <span
                key={tag.label}
                className={`text-[11px] border px-[10px] py-[4px] ${tagColors[tag.color]}`}
                style={{ fontFamily: "'JetBrains Mono', monospace", borderRadius: "2px", letterSpacing: "0.05em" }}
              >
                {tag.label}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div
            className={`flex gap-4 transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "950ms" }}
          >
            <Link to="work" smooth duration={500}>
              <button
                className="bg-[#00ff80] text-[#0a192f] text-[13px] font-bold px-7 py-3 hover:bg-[#33ff99] transition-all hover:-translate-y-[1px]"
                style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em", borderRadius: "2px" }}
              >
                View Work →
              </button>
            </Link>
            <a href="https://github.com/likhithkp" target="_blank" rel="noreferrer">
              <button
                className="text-[#00ff80] bg-transparent text-[13px] px-7 py-3 border border-[rgba(0,255,128,0.4)] hover:border-[#00ff80] hover:bg-[rgba(0,255,128,0.05)] transition-all"
                style={{ fontFamily: "'JetBrains Mono', monospace", letterSpacing: "0.05em", borderRadius: "2px" }}
              >
                GitHub
              </button>
            </a>
          </div>
        </div>

        {/* Right: stat cards */}
        <div
          className={`hidden lg:flex flex-col gap-4 transition-all duration-700 ${visible ? "opacity-100" : "opacity-0"}`}
          style={{ transitionDelay: "1100ms" }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] p-4 min-w-[130px]"
              style={{ borderRadius: "2px" }}
            >
              <div
                className="text-[#ccd6f6] text-[1.5rem] font-bold leading-none"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <span className="text-[#00ff80]">{s.num.replace(/[0-9.]+/, "")}</span>
                {s.num.replace(/[^0-9.<>~]/g, "") || s.num}
              </div>
              <div className="text-[11px] text-[#4a6080] mt-1 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      `}</style>
    </div>
  );
};

export default Home;
