"use client";

import { useEffect, useRef } from "react";

const skillCategories = [
    {
        title: "Frontend",
        icon: "🎨",
        color: "purple",
        skills: [
            { name: "HTML / CSS", level: 90 },
            { name: "JavaScript", level: 85 },
            { name: "React", level: 80 },
            { name: "Next.js", level: 75 },
            { name: "Tailwind CSS", level: 85 },
        ],
    },
    {
        title: "Backend",
        icon: "⚙️",
        color: "cyan",
        skills: [
            { name: "Node.js", level: 80 },
            { name: "Express.js", level: 75 },
            { name: "MongoDB", level: 70 },
            { name: "REST APIs", level: 80 },
            { name: "Python", level: 60 },
        ],
    },
    {
        title: "Tools & Others",
        icon: "🛠️",
        color: "blue",
        skills: [
            { name: "Git / GitHub", level: 85 },
            { name: "Flutter", level: 70 },
            { name: "VS Code", level: 90 },
            { name: "Figma", level: 65 },
            { name: "Linux", level: 70 },
        ],
    },
];

export default function Skills() {
    const sectionRef = useRef<HTMLElement>(null);

    // Animate scroll-in for cards
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")),
            { threshold: 0.08 }
        );
        sectionRef.current?.querySelectorAll(".aos").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // Animate progress bars when they enter viewport
    useEffect(() => {
        const barObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        const bar = e.target as HTMLElement;
                        bar.style.width = bar.dataset.level + "%";
                        barObserver.unobserve(bar);
                    }
                });
            },
            { threshold: 0.2 }
        );
        sectionRef.current?.querySelectorAll(".sk-bar").forEach((el) => barObserver.observe(el));
        return () => barObserver.disconnect();
    }, []);

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=JetBrains+Mono:wght@400;500&display=swap');

        /* ── Section ─────────────────────────────────── */
        #skills {
          background: #080B14;
          color: #E8EAF0;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        #skills .sk-orb {
          position: absolute; border-radius: 50%;
          filter: blur(110px); pointer-events: none; z-index: 0;
        }
        #skills .sk-orb1 {
          width: 500px; height: 500px;
          top: -80px; left: 50%; transform: translateX(-50%);
          background: radial-gradient(circle, rgba(6,182,212,.1) 0%, transparent 70%);
        }
        #skills .sk-orb2 {
          width: 350px; height: 350px; bottom: 0; right: -80px;
          background: radial-gradient(circle, rgba(167,139,250,.08) 0%, transparent 70%);
        }

        #skills .sk-wrap {
          max-width: 1080px; margin: 0 auto;
          padding: 96px 32px; position: relative; z-index: 1;
        }

        /* ── Scroll animations ─────────────────────── */
        #skills .aos {
          opacity: 0; transform: translateY(28px);
          transition: opacity .7s ease, transform .7s ease;
        }
        #skills .aos.in-view { opacity: 1; transform: translateY(0); }
        #skills .d1 { transition-delay: .1s; }
        #skills .d2 { transition-delay: .2s; }
        #skills .d3 { transition-delay: .3s; }

        /* ── Header ────────────────────────────────── */
        @keyframes skPulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.4; transform:scale(.8); }
        }

        #skills .sk-label {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 11px; font-weight: 500; letter-spacing: .15em;
          text-transform: uppercase; color: #06B6D4;
          background: rgba(6,182,212,.08); border: .5px solid rgba(6,182,212,.2);
          padding: 6px 14px; border-radius: 20px; margin-bottom: 20px;
        }
        #skills .sk-label::before {
          content: ''; width: 5px; height: 5px;
          border-radius: 50%; background: #06B6D4;
          animation: skPulse 2s infinite;
        }

        #skills h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 5vw, 60px); font-weight: 800;
          line-height: 1.05; letter-spacing: -.03em;
          color: #F0F2FA; margin-bottom: 14px;
        }
        #skills h2 .sk-acc {
          background: linear-gradient(135deg, #06B6D4 0%, #818CF8 50%, #5E78FF 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        #skills .sk-sub {
          font-size: 15px; color: #6B7494;
          max-width: 500px; line-height: 1.7; margin-bottom: 60px;
        }

        /* ── Grid ──────────────────────────────────── */
        #skills .sk-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
        }
        @media (max-width: 860px) {
          #skills .sk-grid { grid-template-columns: 1fr; }
        }

        /* ── Card ──────────────────────────────────── */
        #skills .sk-card {
          background: #0E1120; border: .5px solid rgba(255,255,255,.06);
          border-radius: 22px; padding: 28px;
          position: relative; overflow: hidden; transition: all .3s;
        }
        #skills .sk-card:hover { transform: translateY(-4px); }

        /* Top glow line */
        #skills .sk-card::before {
          content: ''; position: absolute;
          top: 0; left: 0; right: 0; height: 1px;
          opacity: 0; transition: opacity .3s;
        }
        #skills .sk-card.purple::before { background: linear-gradient(90deg, transparent, rgba(167,139,250,.5), transparent); }
        #skills .sk-card.cyan::before   { background: linear-gradient(90deg, transparent, rgba(6,182,212,.5), transparent); }
        #skills .sk-card.blue::before   { background: linear-gradient(90deg, transparent, rgba(94,120,255,.5), transparent); }
        #skills .sk-card:hover::before  { opacity: 1; }

        /* Border color on hover */
        #skills .sk-card.purple:hover { border-color: rgba(167,139,250,.2); }
        #skills .sk-card.cyan:hover   { border-color: rgba(6,182,212,.2); }
        #skills .sk-card.blue:hover   { border-color: rgba(94,120,255,.2); }

        /* Corner blob */
        #skills .sk-blob {
          position: absolute; top: -40px; right: -40px;
          width: 120px; height: 120px; border-radius: 50%;
          filter: blur(50px); opacity: .15; pointer-events: none;
          transition: opacity .3s;
        }
        #skills .sk-card:hover .sk-blob { opacity: .3; }
        #skills .sk-card.purple .sk-blob { background: #A78BFA; }
        #skills .sk-card.cyan   .sk-blob { background: #06B6D4; }
        #skills .sk-card.blue   .sk-blob { background: #5E78FF; }

        /* Card header */
        #skills .sk-card-header {
          display: flex; align-items: center; gap: 14px; margin-bottom: 28px;
        }
        #skills .sk-icon {
          width: 46px; height: 46px; border-radius: 12px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center; font-size: 20px;
        }
        #skills .sk-card.purple .sk-icon { background: rgba(167,139,250,.12); }
        #skills .sk-card.cyan   .sk-icon { background: rgba(6,182,212,.12); }
        #skills .sk-card.blue   .sk-icon { background: rgba(94,120,255,.12); }

        #skills .sk-card-title {
          font-family: 'Syne', sans-serif; font-size: 17px;
          font-weight: 700; color: #F0F2FA;
        }
        #skills .sk-card-count { font-size: 11px; color: #4A5170; letter-spacing: .05em; margin-top: 2px; }

        /* Skills list */
        #skills .sk-list { display: flex; flex-direction: column; gap: 18px; }
        #skills .sk-meta {
          display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;
        }
        #skills .sk-name { font-size: 13px; color: #9096B4; }
        #skills .sk-pct {
          font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 500;
        }
        #skills .sk-card.purple .sk-pct { color: #A78BFA; }
        #skills .sk-card.cyan   .sk-pct { color: #06B6D4; }
        #skills .sk-card.blue   .sk-pct { color: #5E78FF; }

        /* Track + bar */
        #skills .sk-track {
          height: 4px; background: rgba(255,255,255,.05);
          border-radius: 4px; overflow: hidden; position: relative;
        }
        #skills .sk-bar {
          height: 100%; border-radius: 4px;
          width: 0; /* animated via JS */
          transition: width 1.2s cubic-bezier(.4,0,.2,1);
          position: relative;
        }
        #skills .sk-card.purple .sk-bar { background: linear-gradient(90deg, #7C3AED, #C084FC); }
        #skills .sk-card.cyan   .sk-bar { background: linear-gradient(90deg, #0891B2, #22D3EE); }
        #skills .sk-card.blue   .sk-bar { background: linear-gradient(90deg, #3B5BDB, #748FFC); }

        /* Glowing tip on bar */
        #skills .sk-bar::after {
          content: ''; position: absolute;
          top: 0; right: 0; width: 4px; height: 100%; border-radius: 2px;
        }
        #skills .sk-card.purple .sk-bar::after { background: #E9D5FF; box-shadow: 0 0 6px 2px rgba(196,167,255,.6); }
        #skills .sk-card.cyan   .sk-bar::after { background: #A5F3FC; box-shadow: 0 0 6px 2px rgba(103,232,249,.6); }
        #skills .sk-card.blue   .sk-bar::after { background: #BAC8FF; box-shadow: 0 0 6px 2px rgba(116,143,252,.6); }
      `}</style>

            <section id="skills" ref={sectionRef}>
                <div className="sk-orb sk-orb1" />
                <div className="sk-orb sk-orb2" />

                <div className="sk-wrap">
                    {/* Header */}
                    <div className="aos">
                        <div className="sk-label">My Skills</div>
                        <h2>
                            What I <span className="sk-acc">Bring to the Table</span>
                        </h2>
                        <p className="sk-sub">
                            Here are the technologies and tools I work with to bring ideas to life.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="sk-grid">
                        {skillCategories.map((cat, ci) => (
                            <div
                                key={cat.title}
                                className={`sk-card ${cat.color} aos d${ci + 1}`}
                            >
                                <div className="sk-blob" />

                                {/* Header */}
                                <div className="sk-card-header">
                                    <div className="sk-icon">{cat.icon}</div>
                                    <div>
                                        <div className="sk-card-title">{cat.title}</div>
                                        <div className="sk-card-count">{cat.skills.length} skills</div>
                                    </div>
                                </div>

                                {/* Skills */}
                                <div className="sk-list">
                                    {cat.skills.map((skill) => (
                                        <div key={skill.name}>
                                            <div className="sk-meta">
                                                <span className="sk-name">{skill.name}</span>
                                                <span className="sk-pct">{skill.level}%</span>
                                            </div>
                                            <div className="sk-track">
                                                <div
                                                    className="sk-bar"
                                                    data-level={skill.level}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}