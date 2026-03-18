"use client";

import { useState, useEffect } from "react";

export default function Preloader({ onFinish }: { onFinish: () => void }) {
    const [phase, setPhase] = useState<"loading" | "reveal" | "done">("loading");
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Animate progress bar from 0 to 100
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                // Speed up as it progresses
                const increment = prev < 70 ? 3 : prev < 90 ? 2 : 1;
                return Math.min(prev + increment, 100);
            });
        }, 30);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (progress === 100) {
            // Small pause when loading is done
            setTimeout(() => setPhase("reveal"), 400);
        }
    }, [progress]);

    useEffect(() => {
        if (phase === "reveal") {
            // Wait for the reveal animation to finish
            setTimeout(() => {
                setPhase("done");
                onFinish();
            }, 800);
        }
    }, [phase, onFinish]);

    if (phase === "done") return null;

    return (
        <>
            <style>{`
        .preloader {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: #060810;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .preloader.reveal {
          opacity: 0;
          transform: scale(1.05);
          pointer-events: none;
        }

        /* Glowing orbs */
        .pl-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
          animation: plOrbPulse 3s ease-in-out infinite alternate;
        }
        .pl-orb1 {
          width: 300px; height: 300px;
          top: 30%; left: 20%;
          background: rgba(94, 120, 255, 0.15);
        }
        .pl-orb2 {
          width: 250px; height: 250px;
          bottom: 25%; right: 20%;
          background: rgba(167, 139, 250, 0.12);
        }
        @keyframes plOrbPulse {
          from { opacity: 0.6; transform: scale(1); }
          to   { opacity: 1;   transform: scale(1.2); }
        }

        /* Logo */
        .pl-logo {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 6vw, 56px);
          font-weight: 800;
          letter-spacing: -0.03em;
          background: linear-gradient(135deg, #5E78FF, #A78BFA, #38BDF8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 12px;
          animation: plLogoIn 0.8s ease-out both;
          position: relative;
          z-index: 1;
        }
        @keyframes plLogoIn {
          from { opacity: 0; transform: translateY(20px) scale(0.9); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Tagline */
        .pl-tagline {
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #4A5170;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          margin-bottom: 40px;
          animation: plTagIn 0.8s ease-out 0.2s both;
          position: relative;
          z-index: 1;
        }
        @keyframes plTagIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Progress bar */
        .pl-bar-wrap {
          width: 220px;
          height: 3px;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 4px;
          overflow: hidden;
          position: relative;
          z-index: 1;
          animation: plBarIn 0.6s ease-out 0.4s both;
        }
        @keyframes plBarIn {
          from { opacity: 0; width: 0; }
          to   { opacity: 1; width: 220px; }
        }

        .pl-bar-fill {
          height: 100%;
          border-radius: 4px;
          background: linear-gradient(90deg, #5E78FF, #A78BFA, #38BDF8);
          transition: width 0.1s linear;
          box-shadow: 0 0 12px rgba(94, 120, 255, 0.5);
        }

        /* Percentage */
        .pl-percent {
          font-family: 'Syne', sans-serif;
          font-size: 12px;
          color: #3A4060;
          margin-top: 14px;
          letter-spacing: 0.08em;
          position: relative;
          z-index: 1;
          animation: plBarIn 0.6s ease-out 0.5s both;
        }
      `}</style>

            <div className={`preloader${phase === "reveal" ? " reveal" : ""}`}>
                <div className="pl-orb pl-orb1" />
                <div className="pl-orb pl-orb2" />

                <div className="pl-logo">&lt;AS /&gt;</div>
                <div className="pl-tagline">Loading Portfolio</div>

                <div className="pl-bar-wrap">
                    <div className="pl-bar-fill" style={{ width: `${progress}%` }} />
                </div>
                <div className="pl-percent">{progress}%</div>
            </div>
        </>
    );
}
