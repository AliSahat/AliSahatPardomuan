"use client";

import { FaGithub, FaInstagram, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

const socials = [
    { icon: <FaGithub />, label: "GitHub", url: "https://github.com/AliSahat" },
    { icon: <FaInstagram />, label: "Instagram", url: "https://www.instagram.com/__alisahatl/" },
    { icon: <FaWhatsapp />, label: "WhatsApp", url: "https://wa.me/6281287383465" },
    { icon: <FaTelegramPlane />, label: "Telegram", url: "https://t.me/+6281287383465" },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:opsz,wght@9..40,400;9..40,500&display=swap');

        #footer {
          position: relative; overflow: hidden;
          background: #080B14;
          font-family: 'DM Sans', sans-serif;
          border-top: .5px solid rgba(255,255,255,.06);
        }

        #footer .ft-topline {
          position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(167,139,250,.35), rgba(56,189,248,.2), transparent);
        }
        #footer .ft-orb {
          position: absolute; bottom: -60px; left: 50%; transform: translateX(-50%);
          width: 600px; height: 200px; border-radius: 50%;
          background: radial-gradient(ellipse, rgba(94,120,255,.06) 0%, transparent 70%);
          filter: blur(40px); pointer-events: none;
        }

        #footer .ft-inner {
          max-width: 1080px; margin: 0 auto;
          padding: 56px 32px 40px; position: relative; z-index: 1;
        }

        /* Top row */
        #footer .ft-top {
          display: grid; grid-template-columns: 1fr auto 1fr;
          align-items: center; gap: 24px; margin-bottom: 40px;
        }
        @media (max-width: 680px) {
          #footer .ft-top { grid-template-columns: 1fr; text-align: center; }
          #footer .ft-nav { justify-content: center; }
          #footer .ft-copy { text-align: center; }
        }

        /* Logo */
        #footer .ft-logo {
          font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800;
          text-decoration: none; letter-spacing: -.02em;
          background: linear-gradient(135deg, #5E78FF, #A78BFA, #38BDF8);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text; transition: opacity .2s;
        }
        #footer .ft-logo:hover { opacity: .8; }

        /* Nav */
        #footer .ft-nav { display: flex; align-items: center; gap: 4px; }
        #footer .ft-nav a {
          padding: 6px 14px; border-radius: 8px;
          font-size: 13px; color: #6B7494; text-decoration: none;
          transition: all .2s; font-weight: 500;
        }
        #footer .ft-nav a:hover { color: #E8EAF0; background: rgba(255,255,255,.05); }

        /* Copyright */
        #footer .ft-copy {
          font-size: 12px; color: #3A4060;
          text-align: right; letter-spacing: .02em;
        }

        /* Divider */
        #footer .ft-divider {
          height: .5px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.06) 20%, rgba(255,255,255,.06) 80%, transparent);
          margin-bottom: 32px;
        }

        /* Bottom row */
        #footer .ft-bottom {
          display: flex; align-items: center;
          justify-content: space-between; gap: 16px;
        }
        @media (max-width: 680px) {
          #footer .ft-bottom { flex-direction: column; }
        }

        /* Social pills */
        #footer .ft-socials { display: flex; gap: 8px; }
        #footer .ft-social {
          display: flex; align-items: center; gap: 7px;
          padding: 7px 14px; border-radius: 10px;
          background: rgba(255,255,255,.03);
          border: .5px solid rgba(255,255,255,.07);
          font-size: 12px; color: #6B7494; text-decoration: none;
          transition: all .22s; font-weight: 500;
        }
        #footer .ft-social:hover {
          color: #E8EAF0; border-color: rgba(255,255,255,.15);
          background: rgba(255,255,255,.06); transform: translateY(-2px);
        }
        #footer .ft-social-icon { font-size: 14px; }

        /* Status */
        #footer .ft-status {
          display: flex; align-items: center; gap: 7px;
          font-size: 12px; color: #3A4060;
        }

        @keyframes ftPulse {
          0%,100% { opacity:1; box-shadow: 0 0 0 0 rgba(74,222,128,.4); }
          50%      { opacity:.7; box-shadow: 0 0 0 4px rgba(74,222,128,0); }
        }
        #footer .ft-dot {
          width: 6px; height: 6px; border-radius: 50%; background: #4ADE80;
          animation: ftPulse 1.8s infinite;
        }

        /* Back to top */
        #footer .ft-totop {
          width: 36px; height: 36px; border-radius: 10px;
          background: rgba(255,255,255,.04);
          border: .5px solid rgba(255,255,255,.08);
          display: flex; align-items: center; justify-content: center;
          color: #6B7494; text-decoration: none; font-size: 14px;
          transition: all .22s; flex-shrink: 0;
        }
        #footer .ft-totop:hover {
          color: #E8EAF0; border-color: rgba(167,139,250,.3);
          background: rgba(167,139,250,.07); transform: translateY(-3px);
        }
      `}</style>

            <footer id="footer">
                <div className="ft-topline" />
                <div className="ft-orb" />

                <div className="ft-inner">
                    {/* Top row: logo | nav | copyright */}
                    <div className="ft-top">
                        <a href="#home" className="ft-logo">&lt;AS /&gt;</a>

                        <nav className="ft-nav">
                            {navLinks.map((l) => (
                                <a key={l.label} href={l.href}>{l.label}</a>
                            ))}
                        </nav>

                        <p className="ft-copy">© {year} Ali Sahat. All rights reserved.</p>
                    </div>

                    <div className="ft-divider" />

                    {/* Bottom row: socials | status | back-to-top */}
                    <div className="ft-bottom">
                        <div className="ft-socials">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    className="ft-social"
                                    href={s.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <span className="ft-social-icon">{s.icon}</span>
                                    {s.label}
                                </a>
                            ))}
                        </div>

                        <div className="ft-status">
                            <span className="ft-dot" />
                            Available for freelance
                        </div>

                        <a className="ft-totop" href="#home" title="Back to top">↑</a>
                    </div>
                </div>
            </footer>
        </>
    );
}