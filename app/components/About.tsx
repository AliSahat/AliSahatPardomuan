"use client";

import { useEffect, useRef } from "react";

const stats = [
    { value: "2+", label: "Years Experience" },
    { value: "15+", label: "Projects Completed" },
    { value: "10+", label: "Happy Clients" },
    { value: "5+", label: "Technologies" },
];

const techStack = [
    { name: "JavaScript", color: "pill-js" },
    { name: "TypeScript", color: "pill-ts" },
    { name: "React", color: "pill-react" },
    { name: "Next.js", color: "pill-next" },
    { name: "Node.js", color: "pill-node" },
    { name: "Flutter", color: "pill-flutter" },
    { name: "Photography", color: "pill-photo" },
    { name: "Video Editing", color: "pill-edit" },
];

const details = [
    { icon: "📍", label: "Location", value: "Indonesia", colorClass: "icon-loc" },
    { icon: "💼", label: "Focus", value: "Web & Mobile Apps", colorClass: "icon-work" },
    { icon: "⚡", label: "Experience", value: "2+ Years", colorClass: "icon-exp" },
];

export default function About() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                    }
                });
            },
            { threshold: 0.1 }
        );

        const animateEls = sectionRef.current?.querySelectorAll(".animate-on-scroll");
        animateEls?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        #about {
          background: #080B14;
          color: #E8EAF0;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        #about .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
          z-index: 0;
        }
        #about .orb1 {
          width: 500px; height: 500px;
          top: -100px; right: -100px;
          background: radial-gradient(circle, rgba(94,120,255,0.15) 0%, transparent 70%);
        }
        #about .orb2 {
          width: 400px; height: 400px;
          bottom: 0; left: -150px;
          background: radial-gradient(circle, rgba(20,184,166,0.1) 0%, transparent 70%);
        }

        #about .about-container {
          max-width: 1080px;
          margin: 0 auto;
          padding: 96px 32px;
          position: relative;
          z-index: 1;
        }

        /* Section label */
        #about .section-label {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #5E78FF;
          background: rgba(94,120,255,0.08);
          border: 0.5px solid rgba(94,120,255,0.2);
          padding: 6px 14px;
          border-radius: 20px;
          margin-bottom: 20px;
        }
        #about .section-label::before {
          content: '';
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #5E78FF;
          animation: aboutPulse 2s infinite;
        }

        @keyframes aboutPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }

        @keyframes aboutFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes aboutFadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }

        #about .animate-on-scroll {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        #about .animate-on-scroll.in-view {
          opacity: 1;
          transform: translateY(0);
        }
        #about .delay-1 { transition-delay: 0.1s; }
        #about .delay-2 { transition-delay: 0.2s; }
        #about .delay-3 { transition-delay: 0.3s; }
        #about .delay-4 { transition-delay: 0.4s; }

        /* Heading */
        #about h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(38px, 6vw, 64px);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #F0F2FA;
          margin-bottom: 0;
        }
        #about h2 .accent {
          background: linear-gradient(135deg, #5E78FF 0%, #A78BFA 50%, #38BDF8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Main grid */
        #about .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 48px;
          align-items: start;
          margin-top: 64px;
        }
        @media (max-width: 768px) {
          #about .about-grid { grid-template-columns: 1fr; }
        }

        /* Avatar card */
        #about .avatar-wrap {
          display: flex;
          justify-content: center;
        }
        #about .avatar-card {
          width: 100%;
          max-width: 340px;
          position: relative;
        }
        #about .avatar-border {
          border-radius: 24px;
          background: linear-gradient(135deg, rgba(94,120,255,0.4), rgba(167,139,250,0.2), rgba(56,189,248,0.3));
          padding: 1px;
        }
        #about .avatar-inner {
          background: #0E1120;
          border-radius: 24px;
          padding: 32px 28px 28px;
          position: relative;
          overflow: hidden;
        }
        #about .avatar-glow-inner {
          position: absolute;
          top: -60px; left: 50%;
          transform: translateX(-50%);
          width: 200px; height: 200px;
          background: radial-gradient(circle, rgba(94,120,255,0.2) 0%, transparent 70%);
          pointer-events: none;
        }
        #about .avatar-emoji {
          font-size: 72px;
          text-align: center;
          display: block;
          margin-bottom: 20px;
          filter: drop-shadow(0 0 20px rgba(94,120,255,0.4));
          animation: aboutFloat 4s ease-in-out infinite;
        }
        #about .avatar-name {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 700;
          text-align: center;
          color: #F0F2FA;
          margin-bottom: 6px;
        }
        #about .avatar-role {
          font-size: 13px;
          color: #6B7494;
          text-align: center;
          margin-bottom: 24px;
        }
        #about .avatar-divider {
          height: 0.5px;
          background: rgba(255,255,255,0.07);
          margin-bottom: 20px;
        }
        #about .avatar-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        #about .detail-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        #about .detail-icon {
          width: 30px; height: 30px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          flex-shrink: 0;
        }
        #about .icon-loc  { background: rgba(56,189,248,0.1); }
        #about .icon-work { background: rgba(94,120,255,0.1); }
        #about .icon-exp  { background: rgba(167,139,250,0.1); }
        #about .detail-label {
          font-size: 11px;
          color: #4A5170;
          font-weight: 500;
          letter-spacing: 0.05em;
        }
        #about .detail-value {
          font-size: 13px;
          color: #C4C9DE;
        }
        #about .badge-open {
          margin-top: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: rgba(74,222,128,0.07);
          border: 0.5px solid rgba(74,222,128,0.2);
          border-radius: 12px;
          padding: 10px 16px;
          font-size: 12px;
          font-weight: 500;
          color: #4ADE80;
          letter-spacing: 0.04em;
        }
        #about .badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #4ADE80;
          animation: aboutPulse 1.5s infinite;
        }

        /* Content */
        #about .about-content { padding-top: 8px; }
        #about .bio {
          font-size: 15px;
          line-height: 1.85;
          color: #8B91B0;
          margin-bottom: 16px;
        }
        #about .bio strong {
          color: #C4C9DE;
          font-weight: 500;
        }

        /* Tech pills */
        #about .tech-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 28px 0 36px;
        }
        #about .tech-pill {
          padding: 7px 14px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.03em;
          border: 0.5px solid;
          transition: all 0.2s ease;
          cursor: default;
          position: relative;
          overflow: hidden;
        }
        #about .tech-pill:hover { transform: translateY(-2px); }
        #about .pill-js     { color: #FACC15; border-color: rgba(250,204,21,0.25); background: rgba(250,204,21,0.06); }
        #about .pill-ts     { color: #60A5FA; border-color: rgba(96,165,250,0.25); background: rgba(96,165,250,0.06); }
        #about .pill-react  { color: #38BDF8; border-color: rgba(56,189,248,0.25); background: rgba(56,189,248,0.06); }
        #about .pill-next   { color: #E8EAF0; border-color: rgba(232,234,240,0.15); background: rgba(232,234,240,0.04); }
        #about .pill-node   { color: #4ADE80; border-color: rgba(74,222,128,0.25); background: rgba(74,222,128,0.06); }
        #about .pill-flutter{ color: #54C5F8; border-color: rgba(84,197,248,0.25); background: rgba(84,197,248,0.06); }
        #about .pill-photo  { color: #F472B6; border-color: rgba(244,114,182,0.25); background: rgba(244,114,182,0.06); }
        #about .pill-edit   { color: #FB923C; border-color: rgba(251,146,60,0.25); background: rgba(251,146,60,0.06); }

        /* CTA */
        #about .cta-row {
          display: flex;
          gap: 12px;
          align-items: center;
          flex-wrap: wrap;
        }
        #about .btn-primary-about {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 12px;
          background: linear-gradient(135deg, #5E78FF, #7C3AED);
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: all 0.25s;
          letter-spacing: 0.02em;
        }
        #about .btn-primary-about:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(94,120,255,0.35);
        }
        #about .btn-outline-about {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 12px;
          background: transparent;
          color: #8B91B0;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          cursor: pointer;
          border: 0.5px solid rgba(255,255,255,0.1);
          transition: all 0.25s;
        }
        #about .btn-outline-about:hover {
          color: #E8EAF0;
          border-color: rgba(255,255,255,0.25);
          background: rgba(255,255,255,0.04);
        }

        /* Stats */
        #about .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 72px;
        }
        @media (max-width: 640px) {
          #about .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
        #about .stat-card {
          background: #0E1120;
          border: 0.5px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 24px 20px;
          text-align: center;
          position: relative;
          overflow: hidden;
          transition: all 0.3s;
        }
        #about .stat-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(94,120,255,0.5), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        #about .stat-card:hover {
          border-color: rgba(94,120,255,0.2);
          transform: translateY(-4px);
        }
        #about .stat-card:hover::before { opacity: 1; }
        #about .stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 32px;
          font-weight: 800;
          background: linear-gradient(135deg, #5E78FF, #A78BFA);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 6px;
        }
        #about .stat-label {
          font-size: 12px;
          color: #4A5170;
          font-weight: 500;
          letter-spacing: 0.04em;
        }
        /* Certificate */
        #about .cert-section {
          margin-top: 80px;
          text-align: center;
        }
        #about .cert-title {
          font-family: 'Syne', sans-serif;
          font-size: 24px;
          font-weight: 700;
          color: #F0F2FA;
          margin-bottom: 32px;
        }
        #about .cert-card {
          margin: 0 auto;
          max-width: 700px;
          border-radius: 20px;
          padding: 1px;
          background: linear-gradient(135deg, rgba(94,120,255,0.4), rgba(167,139,250,0.2), rgba(56,189,248,0.3));
        }
        #about .cert-inner {
          background: #0E1120;
          border-radius: 20px;
          padding: 16px;
          overflow: hidden;
          position: relative;
        }
        #about .cert-placeholder {
          background: rgba(255,255,255,0.03);
          border: 1px dashed rgba(255,255,255,0.15);
          border-radius: 12px;
          padding: 60px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }
        #about .cert-icon { font-size: 48px; }
        #about .cert-text { font-size: 16px; color: #E8EAF0; font-weight: 600; }
        #about .cert-subtext { font-size: 13px; color: #6B7494; }
        #about .cert-img {
          width: 100%;
          border-radius: 12px;
          display: block; 
        }
      `}</style>

            <section id="about" ref={sectionRef}>
                <div className="glow-orb orb1" />
                <div className="glow-orb orb2" />

                <div className="about-container">
                    {/* Header */}
                    <div className="animate-on-scroll">
                        <div className="section-label">About Me</div>
                        <h2>
                            Know <span className="accent">Who I Am</span>
                        </h2>
                    </div>

                    {/* Main Grid */}
                    <div className="about-grid">
                        {/* Avatar Card */}
                        <div className="avatar-wrap animate-on-scroll delay-1">
                            <div className="avatar-card">
                                <div className="avatar-border">
                                    <div className="avatar-inner">
                                        <div className="avatar-glow-inner" />
                                        <span className="avatar-emoji">👨‍💻</span>
                                        <div className="avatar-name">Ali Sahat</div>
                                        <div className="avatar-role">Full-stack &amp; Mobile Developer</div>
                                        <div className="avatar-divider" />
                                        <div className="avatar-details">
                                            {details.map((d) => (
                                                <div className="detail-row" key={d.label}>
                                                    <div className={`detail-icon ${d.colorClass}`}>{d.icon}</div>
                                                    <div>
                                                        <div className="detail-label">{d.label}</div>
                                                        <div className="detail-value">{d.value}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="badge-open">
                                            <span className="badge-dot" />
                                            Open to Work
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="about-content animate-on-scroll delay-2">
                            <p className="bio">
                                I&apos;m a passionate web developer based in{" "}
                                <strong>Indonesia</strong> with a knack for building modern,
                                responsive, and user-friendly digital experiences. I love turning
                                complex problems into{" "}
                                <strong>simple, beautiful, and intuitive solutions</strong>.
                            </p>
                            <p className="bio">
                                Whether it&apos;s a sleek landing page, a full-stack web
                                application, or a <strong>Flutter mobile app</strong>, I bring
                                creativity and attention to detail to every project — writing
                                clean, maintainable code that users genuinely love.
                            </p>
                            <p className="bio">
                                Beyond coding, I&apos;m also skilled in <strong>photography</strong> and{" "}
                                <strong>video editing</strong>, allowing me to create visually
                                compelling content and bring a creative eye to every digital
                                project I work on.
                            </p>

                            <div className="tech-grid">
                                {techStack.map((tech) => (
                                    <span key={tech.name} className={`tech-pill ${tech.color}`}>
                                        {tech.name}
                                    </span>
                                ))}
                            </div>

                            <div className="cta-row">
                                <a href="#contact" className="btn-primary-about">
                                    Let&apos;s Talk
                                    <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </a>
                                <a href="#projects" className="btn-outline-about">
                                    View Work
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="stats-grid">
                        {stats.map((stat, i) => (
                            <div
                                key={stat.label}
                                className={`stat-card animate-on-scroll delay-${i + 1}`}
                            >
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Certificate Segment */}
                    <div className="cert-section animate-on-scroll delay-2">
                        <h3 className="cert-title">Featured Certificate</h3>
                        <div className="cert-card">
                            <div className="cert-inner">
                                <img src="/image.png" alt="Sertifikat" className="cert-img" />
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}