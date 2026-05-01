import React, { useEffect, useRef, useState } from "react";

const experience = [
  {
    role: "Software Developer (Backend)",
    company: "ZygoBit",
    period: "May 2025 – Apr 2026",
    location: "Mohali, India (Remote)",
    highlights: [
      "Sole architect of 6+ global production systems across ride-hailing, e-commerce, and digital wallet domains",
      "Led architecture evolution from modular monolith to hybrid microservices for high-concurrency workloads",
      "Implemented event-driven architecture with Redis Streams & AWS SQS — ~40% throughput improvement under peak load",
      "Reduced API p99 latency to <200ms via query plan analysis, compound indexing, and schema restructuring on MongoDB",
      "Orchestrated zero-downtime migration of 6 production services across global environments — zero data loss",
    ],
    tags: ["Go", "Node.js", "AWS ECS", "Redis Streams", "MongoDB", "gRPC", "Kafka"],
  },
  {
    role: "Software & Founding Engineer",
    company: "CleNet Tech",
    period: "Dec 2022 – Jan 2025",
    location: "Bengaluru, India",
    highlights: [
      "Sole backend engineer at seed-stage B2C startup — architected entire backend from scratch",
      "Optimized GraphQL APIs by ~50% through query batching, DataLoader patterns, and Redis caching",
      "Improved PostgreSQL performance ~40% via schema restructuring and compound indexing",
      "Built async job pipelines with BullMQ — payment webhooks, email notifications, scheduled tasks",
    ],
    tags: ["Node.js", "GraphQL", "PostgreSQL", "Redis", "BullMQ", "Stripe", "CASL"],
  },
];

const projects = [
  {
    name: "Distributed Task Queue System",
    stack: "Go · Redis",
    description:
      "Priority scheduling, configurable worker pools, automatic retries, and dead-letter queues for failed job isolation. Horizontal scaling via stateless concurrent workers.",
    github: "https://github.com/likhithkp",
    type: "systems",
  },
  {
    name: "Event-Driven Notification System",
    stack: "Kafka · Redis · PostgreSQL",
    description:
      "Kafka for durable message streaming, WebSockets for real-time client delivery. Redis for low-latency caching, PostgreSQL for persistent audit logs.",
    github: "https://github.com/likhithkp",
    type: "systems",
  },
];

const Work = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div name="work" className="w-full bg-[#0a192f] text-gray-300 py-24 px-6" ref={ref}>
      <div className="max-w-[1000px] mx-auto">

        {/* Section header */}
        <div className={`mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-[#4a9eff] text-[12px] tracking-[0.12em] uppercase mb-2"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            03. work
          </p>
          <h2 className="text-4xl font-light text-[#ccd6f6]" style={{ letterSpacing: "-0.02em" }}>
            Experience
          </h2>
          <div className="mt-3 w-12 h-[2px] bg-[#00ff80]" />
        </div>

        {/* Experience timeline */}
        <div className="flex flex-col gap-6 mb-20">
          {experience.map((job, i) => (
            <div
              key={job.company}
              className="border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.02)] p-6 hover:border-[rgba(0,255,128,0.2)] hover:bg-[rgba(0,255,128,0.02)] transition-all duration-300"
              style={{
                borderRadius: "2px",
                transitionDelay: `${i * 100}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.7s ease ${i * 100}ms, transform 0.7s ease ${i * 100}ms, border-color 0.3s, background 0.3s`,
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-[#ccd6f6] font-medium text-[17px]">{job.role}</h3>
                  <p className="text-[#00ff80] text-[13px] mt-0.5"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    @ {job.company}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[#4a6080] text-[12px]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>{job.period}</p>
                  <p className="text-[#4a6080] text-[11px] mt-0.5">{job.location}</p>
                </div>
              </div>

              <ul className="flex flex-col gap-2 mb-4">
                {job.highlights.map((h, j) => (
                  <li key={j} className="flex gap-3 text-[14px] text-[#8892b0] leading-[1.7]">
                    <span className="text-[#00ff80] mt-1 shrink-0"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>▸</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag}
                    className="text-[11px] text-[#4a9eff] border border-[rgba(74,158,255,0.2)] bg-[rgba(74,158,255,0.05)] px-[8px] py-[2px]"
                    style={{ fontFamily: "'JetBrains Mono', monospace", borderRadius: "2px" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div className={`mb-10 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-[#4a9eff] text-[12px] tracking-[0.12em] uppercase mb-2"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            side projects
          </p>
          <h2 className="text-3xl font-light text-[#ccd6f6]" style={{ letterSpacing: "-0.02em" }}>
            Systems I've built
          </h2>
          <div className="mt-3 w-12 h-[2px] bg-[#00ff80]" />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((proj, i) => (
            <div
              key={proj.name}
              className="border border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.02)] p-6 flex flex-col justify-between hover:border-[rgba(0,255,128,0.2)] transition-all duration-300 group"
              style={{
                borderRadius: "2px",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.7s ease ${400 + i * 100}ms, transform 0.7s ease ${400 + i * 100}ms, border-color 0.3s`,
              }}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-[#00ff80] text-[20px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{"{ }"}</span>
                  <a href={proj.github} target="_blank" rel="noreferrer"
                    className="text-[#4a6080] hover:text-[#ccd6f6] transition-colors text-[12px]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    GitHub →
                  </a>
                </div>
                <h3 className="text-[#ccd6f6] font-medium text-[16px] mb-2 group-hover:text-white transition-colors">
                  {proj.name}
                </h3>
                <p className="text-[#8892b0] text-[13px] leading-[1.75]">{proj.description}</p>
              </div>
              <p className="text-[#4a6080] text-[11px] mt-5"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {proj.stack}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Work;
