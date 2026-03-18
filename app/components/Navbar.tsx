"use client";

import { useState, useEffect } from "react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 20);

            const sections = navLinks.map((l) => l.href.replace("#", ""));
            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i]);
                if (el && el.getBoundingClientRect().top <= 120) {
                    setActiveSection(sections[i]);
                    break;
                }
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Close mobile menu on any nav click
    const close = () => setMobileOpen(false);

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500&display=swap');

        /* ── Nav shell ──────────────────────────────── */
        #navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 50;
          font-family: 'DM Sans', sans-serif;
          transition: all .4s ease;
        }

        /* Transparent on top */
        #navbar.nb-top {
          padding: 20px 0;
          background: transparent;
          border-bottom: .5px solid transparent;
        }

        /* Frosted glass when scrolled */
        #navbar.nb-scrolled {
          padding: 12px 0;
          background: rgba(8,11,20,.75);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: .5px solid rgba(255,255,255,.06);
        }
        /* Gradient underline */
        #navbar.nb-scrolled::after {
          content: ''; position: absolute;
          bottom: 0; left: 10%; right: 10%; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(94,120,255,.25), rgba(167,139,250,.2), transparent);
        }

        #navbar .nb-inner {
          max-width: 1080px; margin: 0 auto; padding: 0 32px;
          display: flex; align-items: center; justify-content: space-between; gap: 24px;
        }

        /* ── Logo ───────────────────────────────────── */
        #navbar .nb-logo {
          font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 800;
          text-decoration: none; letter-spacing: -.02em; flex-shrink: 0;
          background: linear-gradient(135deg, #5E78FF, #A78BFA, #38BDF8);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text; transition: opacity .2s;
        }
        #navbar .nb-logo:hover { opacity: .8; }

        /* ── Desktop pill ───────────────────────────── */
        #navbar .nb-pill {
          display: flex; align-items: center; gap: 2px;
          background: rgba(255,255,255,.03);
          border: .5px solid rgba(255,255,255,.07);
          border-radius: 14px; padding: 4px;
        }
        @media (max-width: 768px) { #navbar .nb-pill { display: none; } }

        #navbar .nb-link {
          position: relative; padding: 7px 16px; border-radius: 10px;
          font-size: 13px; font-weight: 500; color: #6B7494;
          text-decoration: none; transition: all .2s;
          white-space: nowrap; letter-spacing: .02em;
        }
        #navbar .nb-link:hover { color: #C4C9DE; }
        #navbar .nb-link.active { color: #F0F2FA; background: rgba(255,255,255,.07); }

        /* Active underline dot */
        #navbar .nb-link.active::before {
          content: ''; position: absolute; bottom: 3px; left: 50%; transform: translateX(-50%);
          width: 16px; height: 2px; border-radius: 2px;
          background: linear-gradient(90deg, #5E78FF, #A78BFA);
        }

        /* ── Hire Me CTA ────────────────────────────── */
        @keyframes nbGlow { 0%,100%{box-shadow:0 0 0 0 rgba(74,222,128,.5)} 50%{box-shadow:0 0 0 4px rgba(74,222,128,0)} }

        #navbar .nb-cta {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 9px 20px; border-radius: 12px; flex-shrink: 0;
          background: linear-gradient(135deg, #5E78FF, #7C3AED);
          color: #fff; font-size: 13px; font-weight: 600; text-decoration: none;
          font-family: 'Syne', sans-serif; letter-spacing: .03em; transition: all .25s;
        }
        #navbar .nb-cta:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(94,120,255,.3); }
        @media (max-width: 768px) { #navbar .nb-cta { display: none; } }

        #navbar .nb-cta-dot {
          width: 6px; height: 6px; border-radius: 50%; background: #4ADE80;
          animation: nbGlow 1.8s infinite;
        }

        /* ── Mobile toggle ──────────────────────────── */
        #navbar .nb-toggle {
          display: none; width: 38px; height: 38px; border-radius: 10px;
          background: rgba(255,255,255,.04); border: .5px solid rgba(255,255,255,.08);
          align-items: center; justify-content: center; flex-direction: column;
          gap: 4px; cursor: pointer; flex-shrink: 0;
        }
        @media (max-width: 768px) { #navbar .nb-toggle { display: flex; } }

        #navbar .nb-bar {
          border-radius: 2px; background: #9096B4; transition: all .3s;
          height: 1.5px;
        }
        #navbar .nb-bar:nth-child(1) { width: 16px; }
        #navbar .nb-bar:nth-child(2) { width: 11px; }
        #navbar .nb-bar:nth-child(3) { width: 16px; }

        #navbar .nb-toggle.open .nb-bar:nth-child(1) { transform: translateY(5.5px) rotate(45deg); width: 16px; }
        #navbar .nb-toggle.open .nb-bar:nth-child(2) { opacity: 0; transform: scaleX(0); }
        #navbar .nb-toggle.open .nb-bar:nth-child(3) { transform: translateY(-5.5px) rotate(-45deg); width: 16px; }

        /* ── Mobile menu ────────────────────────────── */
        #navbar .nb-mobile {
          position: absolute; top: 100%; left: 0; right: 0;
          background: rgba(8,11,20,.92); backdrop-filter: blur(24px);
          border-bottom: .5px solid rgba(255,255,255,.06);
          transition: all .3s ease; overflow: hidden;
        }
        #navbar .nb-mobile.closed { max-height: 0; opacity: 0; pointer-events: none; }
        #navbar .nb-mobile.open   { max-height: 400px; opacity: 1; pointer-events: auto; }

        #navbar .nb-mobile-inner {
          max-width: 1080px; margin: 0 auto;
          padding: 16px 32px 20px;
          display: flex; flex-direction: column; gap: 4px;
        }

        #navbar .nb-mobile-link {
          padding: 11px 16px; border-radius: 10px;
          font-size: 14px; font-weight: 500; color: #6B7494;
          text-decoration: none; transition: all .2s;
          display: flex; align-items: center; justify-content: space-between;
        }
        #navbar .nb-mobile-link:hover { color: #E8EAF0; background: rgba(255,255,255,.04); }
        #navbar .nb-mobile-link.active { color: #F0F2FA; background: rgba(255,255,255,.06); }
        #navbar .nb-mobile-link.active::after {
          content: ''; width: 6px; height: 6px; border-radius: 50%;
          background: linear-gradient(135deg, #5E78FF, #A78BFA);
        }

        #navbar .nb-mobile-cta {
          margin-top: 8px; padding: 12px 16px; border-radius: 12px;
          background: linear-gradient(135deg, #5E78FF, #7C3AED);
          color: #fff; font-size: 14px; font-weight: 600; text-decoration: none;
          font-family: 'Syne', sans-serif; letter-spacing: .03em;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: all .25s;
        }
        #navbar .nb-mobile-cta:hover { opacity: .9; }
      `}</style>

            <nav
                id="navbar"
                className={scrolled ? "nb-scrolled" : "nb-top"}
            >
                <div className="nb-inner">
                    {/* Logo */}
                    <a href="#home" className="nb-logo">&lt;AS /&gt;</a>

                    {/* Desktop pill nav */}
                    <div className="nb-pill">
                        {navLinks.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                className={`nb-link${activeSection === l.href.replace("#", "") ? " active" : ""}`}
                            >
                                {l.label}
                            </a>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <a href="#contact" className="nb-cta">
                        <span className="nb-cta-dot" />
                        Hire Me
                    </a>

                    {/* Mobile toggle */}
                    <button
                        className={`nb-toggle${mobileOpen ? " open" : ""}`}
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className="nb-bar" />
                        <span className="nb-bar" />
                        <span className="nb-bar" />
                    </button>
                </div>

                {/* Mobile menu */}
                <div className={`nb-mobile${mobileOpen ? " open" : " closed"}`}>
                    <div className="nb-mobile-inner">
                        {navLinks.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={close}
                                className={`nb-mobile-link${activeSection === l.href.replace("#", "") ? " active" : ""}`}
                            >
                                {l.label}
                            </a>
                        ))}
                        <a href="#contact" className="nb-mobile-cta" onClick={close}>
                            <span className="nb-cta-dot" />
                            Hire Me
                        </a>
                    </div>
                </div>
            </nav>
        </>
    );
}