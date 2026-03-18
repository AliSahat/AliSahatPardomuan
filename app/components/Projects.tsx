"use client";

import { useState, useEffect, useRef } from "react";

type Category = "all" | "web" | "mobile" | "fullstack";

const filters: { label: string; value: Category }[] = [
    { label: "All Projects", value: "all" },
    { label: "Web", value: "web" },
    { label: "Mobile", value: "mobile" },
    { label: "Full-Stack", value: "fullstack" },
];

const projects = [
    {
        title: "Web-Based Reservation System",
        desc: "Developing an integrated online reservation system for tourist accommodations in the Mentawai Islands. This system allows users to check room availability, manage bookings, and view detailed accommodation information in real time.",
        emoji: "🛍️", // Emoji ini akan tertutup kalau kamu mengisi gambar
        image: "/logo.jpg", // ← Masukkan path gambar di sini
        grad: "g1",
        tags: ["Next.js", "MongoDB", "Tailwind", "Stripe"],
        cats: ["web", "fullstack"] as Category[],
        live: "https://mongatpasongan.vercel.app/",
        github: "https://github.com/AliSahat/mongatpasongan",
    },
    {
        title: "Task Management App",
        desc: "Collaborative task manager with real-time updates, drag-and-drop interfaces, and team workspaces.",
        emoji: "📋",
        grad: "g2",
        tags: ["React", "Node.js", "Socket.io", "MongoDB"],
        cats: ["web", "fullstack"] as Category[],
        live: "#",
        github: "#",
    },
    {
        title: "Portfolio Website",
        desc: "A beautifully crafted personal portfolio with smooth animations, glassmorphism design, and responsive layout.",
        emoji: "🌐",
        grad: "g3",
        tags: ["Next.js", "Tailwind CSS", "TypeScript"],
        cats: ["web"] as Category[],
        live: "#",
        github: "#",
    },
    {
        title: "Weather Dashboard",
        desc: "Real-time weather app with interactive maps, forecast data, and location-based alerts.",
        emoji: "🌤️",
        grad: "g4",
        tags: ["React", "REST API", "Charts.js"],
        cats: ["web"] as Category[],
        live: "#",
        github: "#",
    },
    {
        title: "Chat Application",
        desc: "Real-time messaging platform with group chats, file sharing, and end-to-end authentication.",
        emoji: "💬",
        grad: "g5",
        tags: ["Flutter", "Firebase", "Dart"],
        cats: ["mobile"] as Category[],
        live: "#",
        github: "#",
    },
    {
        title: "Blog Platform",
        desc: "CMS-powered blog with Markdown support, comment system, tagging, and SEO optimization.",
        emoji: "✍️",
        grad: "g6",
        tags: ["Next.js", "MongoDB", "Express", "Node.js"],
        cats: ["web", "fullstack"] as Category[],
        live: "#",
        github: "#",
    },
];

export default function Projects() {
    const [active, setActive] = useState<Category>("all");
    const sectionRef = useRef<HTMLElement>(null);

    const filtered =
        active === "all" ? projects : projects.filter((p) => p.cats.includes(active));

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")),
            { threshold: 0.08 }
        );
        sectionRef.current?.querySelectorAll(".aos").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

        /* ── Section ─────────────────────────────────── */
        #projects {
          background: #080B14;
          color: #E8EAF0;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        #projects .p-orb {
          position: absolute; border-radius: 50%;
          filter: blur(110px); pointer-events: none; z-index: 0;
        }
        #projects .p-orb1 {
          width: 500px; height: 500px; top: -80px; right: -80px;
          background: radial-gradient(circle, rgba(56,189,248,.1) 0%, transparent 70%);
        }
        #projects .p-orb2 {
          width: 400px; height: 400px; bottom: 0; left: -100px;
          background: radial-gradient(circle, rgba(94,120,255,.1) 0%, transparent 70%);
        }

        #projects .p-wrap {
          max-width: 1080px; margin: 0 auto;
          padding: 96px 32px; position: relative; z-index: 1;
        }

        /* ── Scroll animations ─────────────────────── */
        #projects .aos {
          opacity: 0; transform: translateY(28px);
          transition: opacity .7s ease, transform .7s ease;
        }
        #projects .aos.in-view { opacity: 1; transform: translateY(0); }
        #projects .d1 { transition-delay: .05s; }
        #projects .d2 { transition-delay: .1s; }
        #projects .d3 { transition-delay: .15s; }
        #projects .d4 { transition-delay: .2s; }
        #projects .d5 { transition-delay: .25s; }
        #projects .d6 { transition-delay: .3s; }

        /* ── Header ────────────────────────────────── */
        @keyframes pPulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.4; transform:scale(.8); }
        }

        #projects .p-label {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 11px; font-weight: 500; letter-spacing: .15em;
          text-transform: uppercase; color: #38BDF8;
          background: rgba(56,189,248,.08); border: .5px solid rgba(56,189,248,.2);
          padding: 6px 14px; border-radius: 20px; margin-bottom: 20px;
        }
        #projects .p-label::before {
          content: ''; width: 5px; height: 5px;
          border-radius: 50%; background: #38BDF8;
          animation: pPulse 2s infinite;
        }

        #projects h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 5vw, 60px);
          font-weight: 800; line-height: 1.05;
          letter-spacing: -.03em; color: #F0F2FA; margin-bottom: 14px;
        }
        #projects h2 .p-acc {
          background: linear-gradient(135deg, #38BDF8 0%, #818CF8 50%, #5E78FF 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        #projects .p-sub {
          font-size: 15px; color: #6B7494;
          max-width: 500px; line-height: 1.7; margin-bottom: 40px;
        }

        /* ── Filter tabs ───────────────────────────── */
        #projects .p-filters {
          display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 40px;
        }
        #projects .f-btn {
          padding: 7px 16px; border-radius: 20px;
          font-size: 12px; font-weight: 500; letter-spacing: .04em;
          cursor: pointer; border: .5px solid rgba(255,255,255,.08);
          background: transparent; color: #6B7494;
          transition: all .2s; font-family: 'DM Sans', sans-serif;
        }
        #projects .f-btn:hover { color: #C4C9DE; border-color: rgba(255,255,255,.18); }
        #projects .f-btn.active {
          background: rgba(56,189,248,.1);
          border-color: rgba(56,189,248,.3);
          color: #38BDF8;
        }

        /* ── Grid ──────────────────────────────────── */
        #projects .p-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        @media (max-width: 900px) {
          #projects .p-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 580px) {
          #projects .p-grid { grid-template-columns: 1fr; }
        }

        /* ── Card ──────────────────────────────────── */
        #projects .p-card {
          background: #0E1120;
          border: .5px solid rgba(255,255,255,.06);
          border-radius: 20px; overflow: hidden;
          transition: all .35s cubic-bezier(.34,1.56,.64,1);
          position: relative;
        }
        #projects .p-card:hover {
          transform: translateY(-6px);
          border-color: rgba(255,255,255,.12);
          box-shadow: 0 24px 60px rgba(0,0,0,.5);
        }

        /* Thumbnail */
        #projects .p-thumb {
          height: 180px; display: flex;
          align-items: center; justify-content: center;
          position: relative; overflow: hidden;
        }
        #projects .p-thumb-emoji {
          font-size: 60px; transition: transform .4s;
          filter: drop-shadow(0 0 20px rgba(255,255,255,.15));
        }
        #projects .p-card:hover .p-thumb-emoji { transform: scale(1.15); }
        
        /* Gambar asli */
        #projects .p-thumb-img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform .5s cubic-bezier(.34,1.56,.64,1);
        }
        #projects .p-card:hover .p-thumb-img { transform: scale(1.05); }

        /* Gradient tints */
        #projects .g1 { background: linear-gradient(135deg, rgba(167,139,250,.15), rgba(236,72,153,.12)); }
        #projects .g2 { background: linear-gradient(135deg, rgba(56,189,248,.15), rgba(99,102,241,.12)); }
        #projects .g3 { background: linear-gradient(135deg, rgba(99,102,241,.15), rgba(167,139,250,.12)); }
        #projects .g4 { background: linear-gradient(135deg, rgba(251,146,60,.15), rgba(234,179,8,.12)); }
        #projects .g5 { background: linear-gradient(135deg, rgba(52,211,153,.15), rgba(56,189,248,.12)); }
        #projects .g6 { background: linear-gradient(135deg, rgba(244,114,182,.15), rgba(251,113,133,.12)); }

        /* Hover overlay */
        #projects .p-overlay {
          position: absolute; inset: 0;
          background: rgba(8,11,20,.75); backdrop-filter: blur(4px);
          display: flex; align-items: center; justify-content: center; gap: 12px;
          opacity: 0; transition: opacity .3s;
        }
        #projects .p-card:hover .p-overlay { opacity: 1; }
        #projects .ov-btn {
          width: 42px; height: 42px; border-radius: 50%;
          background: rgba(255,255,255,.1);
          border: .5px solid rgba(255,255,255,.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; text-decoration: none; transition: all .2s;
        }
        #projects .ov-btn:hover { background: rgba(255,255,255,.2); transform: scale(1.1); }

        /* Number badge */
        #projects .num-badge {
          position: absolute; top: 12px; left: 12px;
          width: 28px; height: 28px; border-radius: 8px;
          background: rgba(8,11,20,.7); border: .5px solid rgba(255,255,255,.1);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Syne', sans-serif; font-size: 11px; font-weight: 700; color: #4A5170;
          backdrop-filter: blur(4px);
        }

        /* Card body */
        #projects .p-body { padding: 20px; }
        #projects .p-title {
          font-family: 'Syne', sans-serif;
          font-size: 16px; font-weight: 700;
          color: #F0F2FA; margin-bottom: 8px; transition: color .2s;
        }
        #projects .p-card:hover .p-title { color: #38BDF8; }
        #projects .p-desc {
          font-size: 13px; color: #6B7494;
          line-height: 1.7; margin-bottom: 14px;
        }
        #projects .p-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        #projects .p-tag {
          padding: 4px 10px; border-radius: 6px;
          font-size: 11px; font-weight: 500;
          background: rgba(255,255,255,.04); color: #4A5170;
          border: .5px solid rgba(255,255,255,.07); letter-spacing: .03em;
        }
      `}</style>

            <section id="projects" ref={sectionRef}>
                <div className="p-orb p-orb1" />
                <div className="p-orb p-orb2" />

                <div className="p-wrap">
                    {/* Header */}
                    <div className="aos">
                        <div className="p-label">My Projects</div>
                        <h2>
                            Recent <span className="p-acc">Creative Works</span>
                        </h2>
                        <p className="p-sub">
                            A selection of projects that showcase my skills and passion for
                            building great digital products.
                        </p>
                    </div>

                    {/* Filter tabs */}
                    <div className="p-filters aos">
                        {filters.map((f) => (
                            <button
                                key={f.value}
                                className={`f-btn${active === f.value ? " active" : ""}`}
                                onClick={() => setActive(f.value)}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className="p-grid">
                        {filtered.map((p, i) => (
                            <div
                                key={p.title}
                                className={`p-card aos d${Math.min(i + 1, 6)}`}
                            >
                                {/* Thumbnail */}
                                <div className={`p-thumb ${p.image ? "" : p.grad}`}>
                                    <div className="num-badge">{String(i + 1).padStart(2, "0")}</div>

                                    {/* Tampilkan gambar kalau ada, kalau kosong pakai emoji */}
                                    {p.image ? (
                                        <img src={p.image} alt={p.title} className="p-thumb-img" />
                                    ) : (
                                        <span className="p-thumb-emoji">{p.emoji}</span>
                                    )}
                                    <div className="p-overlay">
                                        <a className="ov-btn" href={p.live} title="Live Demo">🔗</a>
                                        <a className="ov-btn" href={p.github} title="GitHub">🐙</a>
                                    </div>
                                </div>

                                {/* Body */}
                                <div className="p-body">
                                    <div className="p-title">{p.title}</div>
                                    <div className="p-desc">{p.desc}</div>
                                    <div className="p-tags">
                                        {p.tags.map((t) => (
                                            <span key={t} className="p-tag">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}