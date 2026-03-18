"use client";

import { useState, FormEvent, useEffect, useRef } from "react";
import { FaGithub, FaInstagram, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import emailjs from '@emailjs/browser';

const socials = [
    { name: "GitHub", icon: <FaGithub />, url: "https://github.com/AliSahat" },
    { name: "Instagram", icon: <FaInstagram />, url: "https://www.instagram.com/__alisahatl/" },
    { name: "WhatsApp", icon: <FaWhatsapp />, url: "https://wa.me/6281287383465" },
    { name: "Telegram", icon: <FaTelegramPlane />, url: "https://t.me/+6281287383465" },
];

const contactInfo = [
    {
        icon: "📧",
        label: "Email",
        value: "palisahat@gmail.com",
        href: "mailto:palisahat@gmail.com",
        colorClass: "ic-email",
    },
    { icon: "📍", label: "Location", value: "Indonesia", href: null, colorClass: "ic-loc" },
    { icon: "💼", label: "Status", value: "Available for freelance", href: null, colorClass: "ic-status" },
];

export default function Contact() {
    const sectionRef = useRef<HTMLElement>(null);
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [sending, setSending] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in-view")),
            { threshold: 0.1 }
        );
        sectionRef.current?.querySelectorAll(".aos").forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        setSending(true);

        const serviceID = "service_0hpjfmw";
        const templateID = "template_xan9ejo";
        const publicKey = "imPEqI3s35xTtc6WY";

        const templateParams = {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
            to_name: "Ali Sahat",
        };

        emailjs.send(serviceID, templateID, templateParams, publicKey)
            .then((response) => {
                console.log('SUCCESS!', response.status, response.text);
                setSending(false);
                setSubmitted(true);
                setForm({ name: "", email: "", subject: "", message: "" });
                setTimeout(() => setSubmitted(false), 4000);
            })
            .catch((err) => {
                console.log('FAILED...', err);
                setSending(false);
                alert("Gagal mengirim pesan, silakan cek konfigurasi EmailJS Anda atau coba lagi nanti.");
            });
    };

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

        /* ── Section shell ─────────────────────────────── */
        #contact {
          background: #080B14;
          color: #E8EAF0;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
        }

        #contact .c-orb {
          position: absolute; border-radius: 50%;
          filter: blur(110px); pointer-events: none; z-index: 0;
        }
        #contact .c-orb1 {
          width: 500px; height: 500px; top: -80px; left: -100px;
          background: radial-gradient(circle, rgba(236,72,153,.12) 0%, transparent 70%);
        }
        #contact .c-orb2 {
          width: 400px; height: 400px; bottom: -50px; right: -100px;
          background: radial-gradient(circle, rgba(94,120,255,.12) 0%, transparent 70%);
        }

        #contact .c-wrap {
          max-width: 1080px; margin: 0 auto;
          padding: 96px 32px; position: relative; z-index: 1;
        }

        /* ── Scroll animations ──────────────────────────── */
        #contact .aos {
          opacity: 0; transform: translateY(28px);
          transition: opacity .7s ease, transform .7s ease;
        }
        #contact .aos.in-view { opacity: 1; transform: translateY(0); }
        #contact .d1 { transition-delay: .1s; }
        #contact .d2 { transition-delay: .2s; }
        #contact .d3 { transition-delay: .3s; }

        /* ── Header ─────────────────────────────────────── */
        @keyframes cPulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:.4; transform:scale(.8); }
        }

        #contact .c-label {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 11px; font-weight: 500; letter-spacing: .15em;
          text-transform: uppercase; color: #EC4899;
          background: rgba(236,72,153,.08);
          border: .5px solid rgba(236,72,153,.2);
          padding: 6px 14px; border-radius: 20px; margin-bottom: 20px;
        }
        #contact .c-label::before {
          content: ''; width: 5px; height: 5px;
          border-radius: 50%; background: #EC4899;
          animation: cPulse 2s infinite;
        }

        #contact h2 {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 5vw, 60px);
          font-weight: 800; line-height: 1.05;
          letter-spacing: -.03em; color: #F0F2FA; margin-bottom: 14px;
        }
        #contact h2 .c-acc {
          background: linear-gradient(135deg, #EC4899 0%, #A78BFA 50%, #5E78FF 100%);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        #contact .c-sub {
          font-size: 15px; color: #6B7494;
          max-width: 480px; line-height: 1.7; margin-bottom: 56px;
        }

        /* ── Layout grid ────────────────────────────────── */
        #contact .c-grid {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 40px; align-items: start;
        }
        @media (max-width: 768px) {
          #contact .c-grid { grid-template-columns: 1fr; }
        }

        /* ── Info cards ─────────────────────────────────── */
        #contact .info-stack { display: flex; flex-direction: column; gap: 12px; margin-bottom: 32px; }

        #contact .info-card {
          background: #0E1120;
          border: .5px solid rgba(255,255,255,.06);
          border-radius: 16px; padding: 16px 20px;
          display: flex; align-items: center; gap: 16px;
          transition: all .25s; position: relative; overflow: hidden;
        }
        #contact .info-card::before {
          content: ''; position: absolute;
          left: 0; top: 0; bottom: 0; width: 2px;
          background: linear-gradient(180deg, #EC4899, #A78BFA);
          opacity: 0; transition: .25s;
        }
        #contact .info-card:hover {
          border-color: rgba(236,72,153,.2);
          transform: translateX(4px);
        }
        #contact .info-card:hover::before { opacity: 1; }

        #contact .info-icon {
          width: 40px; height: 40px; border-radius: 10px;
          flex-shrink: 0; display: flex;
          align-items: center; justify-content: center; font-size: 16px;
        }
        #contact .ic-email  { background: rgba(236,72,153,.1); }
        #contact .ic-loc    { background: rgba(56,189,248,.1); }
        #contact .ic-status { background: rgba(74,222,128,.1); }

        #contact .info-label {
          font-size: 10px; color: #4A5170;
          font-weight: 500; letter-spacing: .08em;
          text-transform: uppercase; margin-bottom: 3px;
        }
        #contact .info-value { font-size: 13px; color: #C4C9DE; }
        #contact .info-value a {
          color: #C4C9DE; text-decoration: none; transition: color .2s;
        }
        #contact .info-value a:hover { color: #EC4899; }

        /* ── Social buttons ─────────────────────────────── */
        #contact .social-label {
          font-size: 10px; color: #4A5170;
          font-weight: 500; letter-spacing: .1em;
          text-transform: uppercase; margin-bottom: 14px;
        }
        #contact .social-row { display: flex; gap: 10px; }
        #contact .social-btn {
          width: 44px; height: 44px; background: #0E1120;
          border: .5px solid rgba(255,255,255,.07); border-radius: 12px;
          display: flex; align-items: center; justify-content: center; font-size: 18px;
          text-decoration: none; transition: all .25s;
        }
        #contact .social-btn:hover {
          transform: translateY(-3px);
          border-color: rgba(236,72,153,.3);
          background: rgba(236,72,153,.07);
        }

        /* ── Form card ───────────────────────────────────── */
        #contact .form-card {
          background: #0E1120;
          border: .5px solid rgba(255,255,255,.06);
          border-radius: 24px; padding: 36px 32px;
          position: relative; overflow: hidden;
        }
        #contact .form-card::before {
          content: ''; position: absolute; top: 0; left: 10%; right: 10%; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(236,72,153,.4), transparent);
        }

        #contact .form-row {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 16px; margin-bottom: 16px;
        }
        @media (max-width: 480px) {
          #contact .form-row { grid-template-columns: 1fr; }
        }
        #contact .field-full { margin-bottom: 16px; }

        #contact .field { display: flex; flex-direction: column; gap: 7px; }
        #contact .field label {
          font-size: 12px; color: #6B7494;
          font-weight: 500; letter-spacing: .04em;
        }
        #contact .field input,
        #contact .field textarea {
          background: rgba(255,255,255,.03);
          border: .5px solid rgba(255,255,255,.08);
          border-radius: 12px; padding: 12px 16px;
          color: #E8EAF0;
          font-family: 'DM Sans', sans-serif; font-size: 14px;
          outline: none; transition: all .25s; resize: none; width: 100%;
        }
        #contact .field input::placeholder,
        #contact .field textarea::placeholder { color: #3A4060; }
        #contact .field input:focus,
        #contact .field textarea:focus {
          border-color: rgba(236,72,153,.4);
          background: rgba(236,72,153,.04);
          box-shadow: 0 0 0 3px rgba(236,72,153,.06);
        }

        /* ── Submit button ──────────────────────────────── */
        #contact .submit-btn {
          width: 100%; padding: 14px 24px;
          border-radius: 12px; border: none; cursor: pointer;
          background: linear-gradient(135deg, #EC4899, #A78BFA);
          color: #fff;
          font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700;
          letter-spacing: .02em; transition: all .3s;
          position: relative; overflow: hidden; margin-top: 4px;
        }
        #contact .submit-btn::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(135deg, #f472b6, #c084fc);
          opacity: 0; transition: opacity .3s;
        }
        #contact .submit-btn:hover::before { opacity: 1; }
        #contact .submit-btn .btn-inner {
          position: relative; z-index: 1;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        #contact .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(236,72,153,.3);
        }
        #contact .submit-btn:active { transform: scale(.98); }
        #contact .submit-btn:disabled { opacity: .7; cursor: not-allowed; transform: none; }

        /* ── Success message ────────────────────────────── */
        #contact .sent-msg {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 14px; border-radius: 12px; margin-top: 12px;
          background: rgba(74,222,128,.08);
          border: .5px solid rgba(74,222,128,.2);
          color: #4ADE80; font-size: 14px; font-weight: 500;
          animation: fadeIn .4s ease;
        }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

            <section id="contact" ref={sectionRef}>
                <div className="c-orb c-orb1" />
                <div className="c-orb c-orb2" />

                <div className="c-wrap">
                    {/* Header */}
                    <div className="aos">
                        <div className="c-label">Get in Touch</div>
                        <h2>
                            Let&apos;s <span className="c-acc">Work Together</span>
                        </h2>
                        <p className="c-sub">
                            Have a project in mind or want to collaborate? I&apos;d love to hear from you.
                        </p>
                    </div>

                    <div className="c-grid">
                        {/* ── LEFT: contact info + socials ── */}
                        <div className="aos d1">
                            <div className="info-stack">
                                {contactInfo.map((info) => (
                                    <div className="info-card" key={info.label}>
                                        <div className={`info-icon ${info.colorClass}`}>{info.icon}</div>
                                        <div>
                                            <div className="info-label">{info.label}</div>
                                            <div className="info-value">
                                                {info.href ? (
                                                    <a href={info.href}>{info.value}</a>
                                                ) : (
                                                    info.value
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="social-label">Follow Me</div>
                            <div className="social-row">
                                {socials.map((s) => (
                                    <a
                                        key={s.name}
                                        href={s.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-btn"
                                        title={s.name}
                                    >
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* ── RIGHT: form ── */}
                        <div className="form-card aos d2">
                            <form onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="field">
                                        <label htmlFor="c-name">Your Name</label>
                                        <input
                                            id="c-name" type="text" placeholder="John Doe" required
                                            value={form.name}
                                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="field">
                                        <label htmlFor="c-email">Your Email</label>
                                        <input
                                            id="c-email" type="email" placeholder="john@example.com" required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="field field-full">
                                    <label htmlFor="c-subject">Subject</label>
                                    <input
                                        id="c-subject" type="text" placeholder="Project inquiry..."
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                    />
                                </div>

                                <div className="field field-full">
                                    <label htmlFor="c-msg">Message</label>
                                    <textarea
                                        id="c-msg" rows={5} placeholder="Tell me about your project..." required
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    />
                                </div>

                                <button type="submit" className="submit-btn" disabled={sending}>
                                    <span className="btn-inner">
                                        {sending ? "Sending..." : "Send Message →"}
                                    </span>
                                </button>
                            </form>

                            {submitted && (
                                <div className="sent-msg">
                                    ✅ Message sent! I&apos;ll get back to you soon.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}