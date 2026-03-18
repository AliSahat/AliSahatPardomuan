"use client";

import { useEffect, useState } from "react";

const roles = [
    "Beautiful UIs",
    "Full-Stack Apps",
    "Mobile Apps",
    "Digital Experiences",
];

const stats = [
    { value: "2+", label: "Years Exp." },
    { value: "15+", label: "Projects" },
    { value: "10+", label: "Clients" },
    { value: "5+", label: "Technologies" },
];

const floatingDots = [
    { size: 6, color: "rgba(167,139,250,.5)", top: "18%", left: "9%", dur: "5s", delay: "0s" },
    { size: 4, color: "rgba(56,189,248,.4)", top: "30%", right: "12%", dur: "6.5s", delay: "1s" },
    { size: 5, color: "rgba(94,120,255,.5)", bottom: "35%", left: "16%", dur: "4.5s", delay: "2s" },
    { size: 3, color: "rgba(236,72,153,.4)", top: "55%", left: "62%", dur: "7s", delay: ".5s" },
    { size: 5, color: "rgba(167,139,250,.3)", bottom: "28%", right: "20%", dur: "5.5s", delay: "1.5s" },
];

const rings = [
    { size: 100, top: "14%", right: "8%", color: "rgba(167,139,250,.08)", dur: "18s", dir: "normal" },
    { size: 160, bottom: "18%", left: "5%", color: "rgba(56,189,248,.06)", dur: "26s", dir: "reverse" },
    { size: 60, top: "60%", right: "6%", color: "rgba(94,120,255,.1)", dur: "12s", dir: "normal" },
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        let timeout: NodeJS.Timeout;

        if (!isDeleting && text === currentRole) {
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && text === "") {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
            timeout = setTimeout(
                () => setText(isDeleting ? currentRole.slice(0, text.length - 1) : currentRole.slice(0, text.length + 1)),
                isDeleting ? 40 : 80
            );
        }
        return () => clearTimeout(timeout);
    }, [text, isDeleting, roleIndex]);

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

        /* ── Section ─────────────────────────────────── */
        #home {
          min-height: 100vh;
          display: flex; align-items: center; justify-content: center;
          position: relative; overflow: hidden;
          background: #080B14;
          font-family: 'DM Sans', sans-serif;
        }

        /* Grid background */
        #home .h-grid {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, #000 40%, transparent 100%);
        }

        /* Ambient orbs */
        #home .h-orb { position: absolute; border-radius: 50%; filter: blur(120px); pointer-events: none; }
        #home .h-orb1 { width:480px;height:480px;top:5%;left:-10%;background:rgba(94,120,255,.1);animation:hDrift1 10s ease-in-out infinite; }
        #home .h-orb2 { width:420px;height:420px;top:10%;right:-8%;background:rgba(167,139,250,.08);animation:hDrift2 12s ease-in-out infinite; }
        #home .h-orb3 { width:380px;height:380px;bottom:-5%;left:30%;background:rgba(56,189,248,.07);animation:hDrift1 14s ease-in-out infinite reverse; }

        @keyframes hDrift1 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(30px,-30px)} }
        @keyframes hDrift2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-25px,25px)} }

        /* Floating dots */
        #home .h-dot { position: absolute; border-radius: 50%; animation: hFloat linear infinite; }
        @keyframes hFloat {
          0%   { transform:translateY(0) scale(1); opacity:.6; }
          50%  { transform:translateY(-18px) scale(1.1); opacity:1; }
          100% { transform:translateY(0) scale(1); opacity:.6; }
        }

        /* Spinning rings */
        #home .h-ring { position: absolute; border-radius: 50%; border: .5px solid; animation: hSpin linear infinite; }
        @keyframes hSpin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

        /* ── Content ────────────────────────────────── */
        #home .h-content {
          position: relative; z-index: 2;
          max-width: 820px; margin: 0 auto;
          padding: 0 32px; text-align: center;
        }

        /* Badge */
        @keyframes hFadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes hGlow { 0%,100%{box-shadow:0 0 0 0 rgba(74,222,128,.5)} 50%{box-shadow:0 0 0 5px rgba(74,222,128,0)} }

        #home .h-badge {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 8px 20px; border-radius: 24px;
          background: rgba(255,255,255,.04); border: .5px solid rgba(255,255,255,.1);
          font-size: 12px; color: #8B91B0; margin-bottom: 36px;
          letter-spacing: .04em; animation: hFadeUp .8s ease both;
        }
        #home .h-badge-dot {
          width: 7px; height: 7px; border-radius: 50%; background: #4ADE80;
          animation: hGlow 1.8s infinite;
        }

        /* Heading */
        #home h1 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(44px, 8vw, 86px); font-weight: 800;
          line-height: 1.0; letter-spacing: -.04em;
          color: #F0F2FA; margin-bottom: 20px;
          animation: hFadeUp .8s .15s ease both;
        }
        #home .h-name {
          display: inline-block; position: relative;
          background: linear-gradient(135deg, #5E78FF 0%, #A78BFA 40%, #38BDF8 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        #home .h-name::after {
          content: ''; position: absolute; bottom: -4px; left: 0; right: 0;
          height: 2px; background: linear-gradient(90deg, #5E78FF, #A78BFA, #38BDF8);
          border-radius: 2px; opacity: .4;
        }

        /* Typewriter row */
        #home .h-tw-row {
          height: 44px; display: flex; align-items: center; justify-content: center;
          gap: 2px; margin-bottom: 28px;
          animation: hFadeUp .8s .25s ease both;
        }
        #home .h-tw-prefix { font-size: clamp(18px, 3vw, 26px); color: #4A5170; font-weight: 400; }
        #home .h-tw-text {
          font-family: 'Syne', sans-serif;
          font-size: clamp(18px, 3vw, 26px); font-weight: 700;
          background: linear-gradient(135deg, #A78BFA, #38BDF8);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
          min-width: 4px;
        }

        @keyframes hBlink { 0%,100%{opacity:1} 50%{opacity:0} }
        #home .h-cursor {
          display: inline-block; width: 2px; height: 28px;
          background: linear-gradient(180deg, #A78BFA, #38BDF8);
          border-radius: 2px; margin-left: 3px; vertical-align: middle;
          animation: hBlink 1s step-end infinite;
        }

        /* Description */
        #home .h-desc {
          max-width: 560px; margin: 0 auto 44px;
          font-size: clamp(14px, 2vw, 17px); color: #6B7494; line-height: 1.8;
          animation: hFadeUp .8s .35s ease both;
        }

        /* CTAs */
        #home .h-ctas {
          display: flex; align-items: center; justify-content: center;
          gap: 12px; flex-wrap: wrap; margin-bottom: 60px;
          animation: hFadeUp .8s .45s ease both;
        }
        #home .h-btn-p {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 13px 28px; border-radius: 14px;
          background: linear-gradient(135deg, #5E78FF, #7C3AED);
          color: #fff; font-size: 14px; font-weight: 600; text-decoration: none;
          font-family: 'Syne', sans-serif; letter-spacing: .03em; transition: all .25s;
        }
        #home .h-btn-p:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(94,120,255,.35); }
        #home .h-btn-o {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 13px 28px; border-radius: 14px; background: transparent;
          border: .5px solid rgba(255,255,255,.12); color: #8B91B0;
          font-size: 14px; font-weight: 500; text-decoration: none;
          font-family: 'DM Sans', sans-serif; letter-spacing: .02em; transition: all .25s;
        }
        #home .h-btn-o:hover { color: #E8EAF0; border-color: rgba(255,255,255,.25); background: rgba(255,255,255,.04); }

        /* Stats */
        #home .h-stats {
          display: flex; align-items: center; justify-content: center;
          animation: hFadeUp .8s .55s ease both;
        }
        #home .h-stat { padding: 0 28px; text-align: center; }
        #home .h-stat + .h-stat { border-left: .5px solid rgba(255,255,255,.07); }
        #home .h-stat-n {
          font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800;
          background: linear-gradient(135deg, #5E78FF, #A78BFA);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        #home .h-stat-l { font-size: 11px; color: #3A4060; margin-top: 2px; letter-spacing: .04em; }

        /* Scroll indicator */
        @keyframes hScroll { 0%{transform:translateY(0);opacity:1} 80%{transform:translateY(10px);opacity:0} 100%{transform:translateY(0);opacity:0} }

        #home .h-scroll {
          position: absolute; bottom: 36px; left: 50%; transform: translateX(-50%);
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          animation: hFadeUp .8s 1.2s ease both;
        }
        #home .h-scroll-label { font-size: 10px; color: #3A4060; letter-spacing: .15em; text-transform: uppercase; }
        #home .h-mouse {
          width: 20px; height: 32px; border: .5px solid rgba(255,255,255,.12);
          border-radius: 12px; display: flex; align-items: flex-start;
          justify-content: center; padding: 5px;
        }
        #home .h-mouse-dot {
          width: 3px; height: 6px; background: rgba(255,255,255,.2);
          border-radius: 3px; animation: hScroll 1.8s ease infinite;
        }
      `}</style>

            <section id="home">
                <div className="h-grid" />

                {/* Orbs */}
                <div className="h-orb h-orb1" />
                <div className="h-orb h-orb2" />
                <div className="h-orb h-orb3" />

                {/* Floating dots */}
                {floatingDots.map((d, i) => (
                    <div
                        key={i}
                        className="h-dot"
                        style={{
                            width: d.size,
                            height: d.size,
                            background: d.color,
                            top: d.top,
                            left: (d as any).left,
                            right: (d as any).right,
                            bottom: (d as any).bottom,
                            animationDuration: d.dur,
                            animationDelay: d.delay,
                        }}
                    />
                ))}

                {/* Spinning rings */}
                {rings.map((r, i) => (
                    <div
                        key={i}
                        className="h-ring"
                        style={{
                            width: r.size,
                            height: r.size,
                            top: (r as any).top,
                            right: (r as any).right,
                            bottom: (r as any).bottom,
                            left: (r as any).left,
                            borderColor: r.color,
                            animationDuration: r.dur,
                            animationDirection: r.dir as any,
                        }}
                    />
                ))}

                {/* Main content */}
                <div className="h-content">
                    <div className="h-badge">
                        <span className="h-badge-dot" />
                        Available for work
                    </div>

                    <h1>
                        Hi, I&apos;m <span className="h-name">Ali Sahat</span>
                    </h1>

                    <div className="h-tw-row">
                        <span className="h-tw-prefix">I build&nbsp;</span>
                        <span className="h-tw-text">{text}</span>
                        <span className="h-cursor" />
                    </div>

                    <p className="h-desc">
                        I craft beautiful, performant web experiences that blend creativity
                        with code. Passionate about turning ideas into pixel-perfect digital
                        realities.
                    </p>

                    <div className="h-ctas">
                        <a href="#projects" className="h-btn-p">
                            View My Work
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                        <a href="#contact" className="h-btn-o">Get in Touch</a>
                    </div>

                    <div className="h-stats">
                        {stats.map((s) => (
                            <div key={s.label} className="h-stat">
                                <div className="h-stat-n">{s.value}</div>
                                <div className="h-stat-l">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="h-scroll">
                    <span className="h-scroll-label">Scroll</span>
                    <div className="h-mouse">
                        <div className="h-mouse-dot" />
                    </div>
                </div>
            </section>
        </>
    );
}