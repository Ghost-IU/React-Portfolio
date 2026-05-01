import React, { useEffect, useRef, useState } from "react";

const skillGroups = [
  {
    category: "Languages",
    color: "green",
    skills: ["Go", "JavaScript", "Python"],
  },
  {
    category: "Backend & APIs",
    color: "blue",
    skills: ["REST", "GraphQL", "gRPC", "WebSockets"],
  },
  {
    category: "Databases",
    color: "amber",
    skills: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "Messaging & Async",
    color: "green",
    skills: ["Kafka", "AWS SQS", "Redis Streams", "BullMQ"],
  },
  {
    category: "Infrastructure",
    color: "blue",
    skills: ["Docker", "AWS ECS", "AWS EC2", "ECR", "S3", "CloudFront", "App Runner", "CloudWatch"],
  },
  {
    category: "Tooling",
    color: "amber",
    skills: ["CI/CD Pipelines", "Stripe", "Firebase", "Sentry", "Uber FX", "CASL", "Azure DevOps"],
  },
];

const colors = {
  green: {
    tag: "text-[#00ff80] border-[rgba(0,255,128,0.25)] bg-[rgba(0,255,128,0.05)]",
    label: "text-[#00ff80]",
    dot: "bg-[#00ff80]",
  },
  blue: {
    tag: "text-[#4a9eff] border-[rgba(74,158,255,0.25)] bg-[rgba(74,158,255,0.05)]",
    label: "text-[#4a9eff]",
    dot: "bg-[#4a9eff]",
  },
  amber: {
    tag: "text-[#e8b04a] border-[rgba(232,176,74,0.25)] bg-[rgba(232,176,74,0.05)]",
    label: "text-[#e8b04a]",
    dot: "bg-[#e8b04a]",
  },
};

const Skills = () => {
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
    <div name="skills" className="w-full bg-[#0a192f] text-gray-300 py-24 px-6" ref={ref}>
      <div className="max-w-[1000px] mx-auto">

        {/* Section header */}
        <div className={`mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-[#4a9eff] text-[12px] tracking-[0.12em] uppercase mb-2"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            02. skills
          </p>
          <h2 className="text-4xl font-light text-[#ccd6f6]" style={{ letterSpacing: "-0.02em" }}>
            Tech stack
          </h2>
          <div className="mt-3 w-12 h-[2px] bg-[#00ff80]" />
          <p className="text-[#4a6080] text-[13px] mt-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            // what I actually use in production
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid sm:grid-cols-2 gap-5">
          {skillGroups.map((group, i) => {
            const c = colors[group.color];
            return (
              <div
                key={group.category}
                className={`bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] p-5 transition-all duration-700 hover:border-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.04)]`}
                style={{
                  borderRadius: "2px",
                  transitionDelay: `${i * 80}ms`,
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(16px)",
                }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className={`w-[6px] h-[6px] rounded-full ${c.dot}`} />
                  <p className={`text-[11px] uppercase tracking-[0.1em] font-medium ${c.label}`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {group.category}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`text-[12px] border px-[10px] py-[3px] ${c.tag} transition-all hover:scale-105`}
                      style={{ fontFamily: "'JetBrains Mono', monospace", borderRadius: "2px" }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Skills;
