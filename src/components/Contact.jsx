import React, { useEffect, useRef, useState } from "react";

const Contact = () => {
  const [visible, setVisible] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;
    const data = new FormData(form);
    try {
      await fetch("https://getform.io/f/78b27cb5-c604-4ec8-8abe-86542680800f", {
        method: "POST",
        body: data,
        headers: { "Accept": "application/json" },
      });
      setSent(true);
      form.reset();
    } catch (err) {
      console.error("Form error:", err);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] text-[#ccd6f6] placeholder-[#4a6080] px-4 py-3 text-[14px] outline-none focus:border-[rgba(0,255,128,0.4)] transition-colors duration-200";

  return (
    <div name="contact" className="w-full bg-[#0a192f] text-gray-300 py-24 px-6" ref={ref}>
      <div className="max-w-[1000px] mx-auto">

        {/* Section header */}
        <div className={`mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-[#4a9eff] text-[12px] tracking-[0.12em] uppercase mb-2"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            04. contact
          </p>
          <h2 className="text-4xl font-light text-[#ccd6f6]" style={{ letterSpacing: "-0.02em" }}>
            Get in touch
          </h2>
          <div className="mt-3 w-12 h-[2px] bg-[#00ff80]" />
        </div>

        <div className="grid sm:grid-cols-2 gap-16">

          {/* Left: copy */}
          <div className={`transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <p className="text-[#8892b0] text-[15px] leading-[1.85] mb-8">
              Open to backend/systems roles, technical collabs, or just a good conversation about distributed systems.
              Reach out directly or use the form.
            </p>

            <div className="flex flex-col gap-4">
              <a href="mailto:likhithkp.career@gmail.com"
                className="flex items-center gap-3 text-[#8892b0] hover:text-[#00ff80] transition-colors group">
                <span className="text-[#4a9eff] text-[12px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>→</span>
                <span className="text-[14px] group-hover:underline underline-offset-4">likhithkp.career@gmail.com</span>
              </a>
              <a href="https://www.linkedin.com/in/likhithkp09/" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 text-[#8892b0] hover:text-[#00ff80] transition-colors group">
                <span className="text-[#4a9eff] text-[12px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>→</span>
                <span className="text-[14px] group-hover:underline underline-offset-4">linkedin.com/in/likhithkp09</span>
              </a>
              <a href="https://github.com/likhithkp" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 text-[#8892b0] hover:text-[#00ff80] transition-colors group">
                <span className="text-[#4a9eff] text-[12px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>→</span>
                <span className="text-[14px] group-hover:underline underline-offset-4">github.com/likhithkp</span>
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            {sent ? (
              <div className="flex flex-col items-start justify-center h-full gap-3">
                <span className="text-[#00ff80] text-[28px]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>✓</span>
                <p className="text-[#ccd6f6] text-[16px] font-medium">Message received.</p>
                <p className="text-[#8892b0] text-[14px]">I'll get back to you soon.</p>
                <button onClick={() => setSent(false)}
                  className="text-[#4a9eff] text-[12px] mt-2 hover:text-[#00ff80] transition-colors"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  ← send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  className={inputClass}
                  type="text"
                  placeholder="Name"
                  name="name"
                  required
                  style={{ borderRadius: "2px", fontFamily: "'DM Sans', sans-serif" }}
                />
                <input
                  className={inputClass}
                  type="email"
                  placeholder="Email"
                  name="email"
                  required
                  style={{ borderRadius: "2px", fontFamily: "'DM Sans', sans-serif" }}
                />
                <textarea
                  className={inputClass}
                  name="message"
                  rows="6"
                  placeholder="What's on your mind?"
                  required
                  style={{ borderRadius: "2px", resize: "none", fontFamily: "'DM Sans', sans-serif" }}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="self-start bg-transparent border border-[rgba(0,255,128,0.4)] text-[#00ff80] text-[13px] px-7 py-3 hover:bg-[rgba(0,255,128,0.08)] hover:border-[#00ff80] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: "'JetBrains Mono', monospace", borderRadius: "2px", letterSpacing: "0.05em" }}
                >
                  {loading ? "Sending..." : "Send message →"}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=DM+Sans:wght@300;400;500&display=swap');
      `}</style>
    </div>
  );
};

export default Contact;
