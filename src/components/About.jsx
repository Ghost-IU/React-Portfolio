import React, { useEffect, useRef, useState } from "react";

const About = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const facts = [
    { label: "Experience", value: "3+ years" },
    { label: "Systems built", value: "6+ prod" },
    { label: "Primary lang", value: "Go" },
    { label: "Based in", value: "Bengaluru" },
  ];

  return (
    <div name="about" className="w-full bg-[#0a192f] text-gray-300 py-24 px-6" ref={ref}>
      <div className="max-w-[1000px] mx-auto">

        {/* Section header */}
        <div className={`mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-[#4a9eff] text-[12px] tracking-[0.12em] uppercase mb-2"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            01. about
          </p>
          <h2 className="text-4xl font-light text-[#ccd6f6]" style={{ letterSpacing: "-0.02em" }}>
            Who I am
          </h2>
          <div className="mt-3 w-12 h-[2px] bg-[#00ff80]" />
        </div>

        <div className="grid sm:grid-cols-2 gap-16">

          {/* Left: text */}
          <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <p className="text-[#8892b0] leading-[1.85] mb-5 text-[15px]">
              I'm a backend engineer specializing in <span className="text-[#a8b2c8]">distributed systems and high-concurrency architectures</span>.
              I've been the sole backend architect on multiple global production systems — owning everything from system design and infrastructure to incident response.
            </p>
            <p className="text-[#8892b0] leading-[1.85] mb-5 text-[15px]">
              I care about systems that are <span className="text-[#a8b2c8]">correct under load, observable in production, and built to last</span>.
              That means event-driven design, proper indexing, idempotent workflows, and infrastructure you can actually reason about.
            </p>
            <p className="text-[#8892b0] leading-[1.85] text-[15px]">
              Currently building in <span className="text-[#00ff80]">Go</span>. Previously Node.js.
              Deeply interested in databases, consensus protocols, and how distributed systems fail.
            </p>
          </div>

          {/* Right: quick facts + terminal block */}
          <div className={`transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            {/* Fact grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {facts.map((f) => (
                <div key={f.label}
                  className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] p-4"
                  style={{ borderRadius: "2px" }}>
                  <p className="text-[11px] text-[#4a6080] uppercase tracking-wider mb-1"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>{f.label}</p>
                  <p className="text-[#ccd6f6] font-medium text-[15px]">{f.value}</p>
                </div>
              ))}
            </div>

            {/* Terminal snippet */}
            <div className="bg-[#0d1f35] border border-[rgba(255,255,255,0.07)] p-4"
              style={{ borderRadius: "2px", fontFamily: "'JetBrains Mono', monospace" }}>
              <div className="flex gap-2 mb-3">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <p className="text-[12px] text-[#4a6080]">$ cat likhith.json</p>
              <p className="text-[12px] text-[#8892b0] mt-2">{`{`}</p>
              <p className="text-[12px] text-[#8892b0] ml-4">
                <span className="text-[#4a9eff]">"focus"</span>: <span className="text-[#00ff80]">"distributed systems"</span>,
              </p>
              <p className="text-[12px] text-[#8892b0] ml-4">
                <span className="text-[#4a9eff]">"stack"</span>: <span className="text-[#00ff80]">"Go, Kafka, Redis, AWS"</span>,
              </p>
              <p className="text-[12px] text-[#8892b0] ml-4">
                <span className="text-[#4a9eff]">"values"</span>: <span className="text-[#00ff80]">"correctness, observability"</span>
              </p>
              <p className="text-[12px] text-[#8892b0]">{`}`}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
