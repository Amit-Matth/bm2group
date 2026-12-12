"use client";

import { useEffect, useRef, useState } from "react";

const VENTURES = [
  {
    id: "sipware",
    name: "BM2 Sipware",
    tagline: "New Era of Gifting",
    color: "#0284c7",
    href: "/ventures/bm2-sipware?from=home",
  },
  {
    id: "levelup",
    name: "BM2 LevelUp",
    tagline: "Good things take time.",
    color: "#f59e0b",
    href: "/ventures/bm2-levelup?from=home",
  },
  {
    id: "innovation",
    name: "BM2 Innovation",
    tagline: "Something new is taking shape.",
    color: "#22d3ee",
    href: "/ventures/bm2-innovation?from=home",
  },
];

export default function EcosystemHero() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeVenture, setActiveVenture] = useState(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const progress = Math.min(y / 400, 1);
      setScrollProgress(progress);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    const lastPath = sessionStorage.getItem("bm2_last_path");
    const currentPath = window.location.pathname;
    if (lastPath && lastPath !== currentPath) {
      setTimeout(() => {
        if (heroRef.current) {
          const heroHeight = heroRef.current.getBoundingClientRect().height;
          window.scrollTo({ top: Math.max(0, heroHeight - 65), behavior: "smooth" });
        }
      }, 350);
    }
    sessionStorage.setItem("bm2_last_path", currentPath);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Both variants are rendered; globals.css shows/hides them at the 520px
  // breakpoint, so the correct layout applies at first paint (no JS flash).
  return (
    <section
      ref={heroRef}
      id="home"
      className="hero-centered ecosystem-hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        padding: "0 20px",
      }}
    >
      <div className="eco-hero-mobile">
        <div className="mobile-ecosystem-stack" style={{ width: "100%", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "24px", alignItems: "center" }}>
          <div className="mobile-logo-section" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
            <div className="hub-core" style={{
              width: "100px",
              height: "100px",
              borderRadius: "24px",
              background: "#ffffff",
              border: "2.5px solid #000000",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              padding: "8px",
              boxShadow: "0 20px 50px -10px rgba(0, 0, 0, 0.35), 0 0 40px var(--glow1)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              transform: "none",
            }}>
              <img src="/GROUP.jpg" alt="BM2GROUP Logo" className="hub-logo-img" style={{ width: "100%", height: "100%", borderRadius: "16px", objectFit: "cover", boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px", alignItems: "center" }}>
              <h1 style={{ fontSize: "clamp(1.8rem, 8vw, 2.4rem)", fontWeight: "800", fontFamily: "Outfit", letterSpacing: "-0.02em", margin: 0, color: "var(--text)" }}>
                BM2 Group
              </h1>
              <p style={{ fontSize: "clamp(1rem, 4vw, 1.15rem)", fontWeight: "400", margin: 0, color: "var(--cyan)", fontFamily: "Outfit", letterSpacing: "-0.01em" }}>
                Think Beyond Business
              </p>
            </div>
          </div>

          <div className="mobile-ventures-section" style={{ width: "100%", display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2 style={{ fontSize: "0.7rem", fontWeight: "800", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", margin: "0 0 8px 4px", fontFamily: "Outfit" }}>
              OUR VENTURE ECOSYSTEM
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {VENTURES.map((venture, index) => (
                <a
                  key={venture.id}
                  href={venture.href}
                  className="mobile-venture-card"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "16px",
                    padding: "20px 20px",
                    borderRadius: "20px",
                    background: "var(--card)",
                    border: `2px solid ${venture.color}40`,
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    boxShadow: `0 8px 30px rgba(0, 0, 0, 0.12), 0 0 20px ${venture.color}33`,
                    textDecoration: "none",
                    color: "inherit",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                    position: "relative",
                    overflow: "hidden",
                  }}
                  onMouseEnter={() => setActiveVenture(venture.id)}
                  onMouseLeave={() => setActiveVenture(null)}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1, textAlign: "left", minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span
                        className="venture-dot"
                        style={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "50%",
                          background: venture.color,
                          boxShadow: `0 0 10px ${venture.color}`,
                          flexShrink: 0,
                          transition: "transform 0.3s ease, box-shadow 0.3s ease",
                          transform: activeVenture === venture.id ? "scale(1.4)" : "scale(1)",
                        }}
                      />
                      <h3 style={{ fontSize: "1.05rem", fontWeight: "800", color: "var(--text)", margin: 0, letterSpacing: "0.02em", fontFamily: "Outfit" }}>
                        {venture.name}
                      </h3>
                    </div>
                    <p style={{ fontSize: "0.9rem", lineHeight: "1.4", color: "var(--muted)", margin: 0, fontWeight: "500" }}>
                      {venture.tagline}
                    </p>
                  </div>
                  <svg
                    className="mobile-arrow"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={venture.color}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      flexShrink: 0,
                      transition: "transform 0.3s ease, stroke 0.3s ease",
                      transform: activeVenture === venture.id ? "translateX(4px)" : "translateX(0)",
                    }}
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                  <div
                    className="mobile-card-glow"
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "20px",
                      background: `radial-gradient(circle at 50% 50%, ${venture.color}22 0%, transparent 70%)`,
                      opacity: activeVenture === venture.id ? 1 : 0,
                      transition: "opacity 0.3s ease",
                      pointerEvents: "none",
                    }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="eco-hero-desktop">
      <div
        className="ecosystem-hub"
        style={{
          opacity: 1 - scrollProgress * 1.2,
          transform: `scale(${1 - scrollProgress * 0.15}) translateY(${scrollProgress * -50}px)`,
          transformOrigin: "center center",
          width: "800px",
          height: "600px",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto",
        }}
      >
        <div className="hub-glow" />

        {/* SVG Radar Orbit Rings & Interactive Connection Lines centered at (400, 300) */}
        <svg className="hub-svg-overlay" viewBox="0 0 800 600" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 3, overflow: "visible" }}>
          {/* Radar Orbit Rings: Outer ring rotates slowly, middle & inner rings static */}
          <circle cx="400" cy="300" r="220" className="svg-orbit-outer" style={{ transformOrigin: "400px 300px" }} />
          <circle cx="400" cy="300" r="185" className="svg-orbit-middle" style={{ transformOrigin: "400px 300px" }} />
          <circle cx="400" cy="300" r="145" className="svg-orbit-inner" style={{ transformOrigin: "400px 300px" }} />

          {/* Connection Line 1: Center to BM2 Sipware (Top-Left) */}
          <line
            x1="400"
            y1="300"
            x2="244"
            y2="144"
            className={`svg-beam beam-sipware ${activeVenture === "sipware" ? "beam-active" : activeVenture ? "beam-dimmed" : ""}`}
          />

          {/* Connection Line 2: Center to BM2 LevelUp (Top-Right) */}
          <line
            x1="400"
            y1="300"
            x2="599"
            y2="207"
            className={`svg-beam beam-levelup ${activeVenture === "levelup" ? "beam-active" : activeVenture ? "beam-dimmed" : ""}`}
          />

          {/* Connection Line 3: Center to BM2 Innovation (Bottom) */}
          <line
            x1="400"
            y1="300"
            x2="400"
            y2="520"
            className={`svg-beam beam-innovation ${activeVenture === "innovation" ? "beam-active" : activeVenture ? "beam-dimmed" : ""}`}
          />
        </svg>

        {/* Center Core Logo */}
        <div className="hub-core" style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 5 }}>
          <img src="/GROUP.jpg" alt="BM2GROUP Logo" className="hub-logo-img" />
          <span className="hub-core-pulse" />
        </div>

        {/* Top-Left Venture Node: BM2 Sipware */}
        <a
          href="/ventures/bm2-sipware?from=home"
          className={`sipware-card card-top-left ${activeVenture === "sipware" ? "active-sipware" : ""}`}
          style={{ position: "absolute", left: "calc(50% - 156px)", top: "calc(50% - 156px)", transform: "translate(-50%, -50%)", zIndex: 4, textDecoration: "none", color: "inherit", cursor: "pointer" }}
          onMouseEnter={() => setActiveVenture("sipware")}
          onMouseLeave={() => setActiveVenture(null)}
        >
          <span className="venture-dot dot-sipware" />
          <h3>BM2 Sipware</h3>
        </a>

        {/* Top-Right Venture Node: BM2 LevelUp */}
        <a
          href="/ventures/bm2-levelup?from=home"
          className={`sipware-card card-top-right ${activeVenture === "levelup" ? "active-levelup" : ""}`}
          style={{ position: "absolute", left: "calc(50% + 199px)", top: "calc(50% - 93px)", transform: "translate(-50%, -50%)", zIndex: 4, textDecoration: "none", color: "inherit", cursor: "pointer" }}
          onMouseEnter={() => setActiveVenture("levelup")}
          onMouseLeave={() => setActiveVenture(null)}
        >
          <span className="venture-dot dot-levelup" />
          <h3>BM2 LevelUp</h3>
        </a>

        {/* Bottom Venture Node: BM2 Innovation */}
        <a
          href="/ventures/bm2-innovation?from=home"
          className={`sipware-card card-bottom ${activeVenture === "innovation" ? "active-innovation" : ""}`}
          style={{ position: "absolute", left: "50%", top: "calc(50% + 220px)", transform: "translate(-50%, -50%)", zIndex: 4, textDecoration: "none", color: "inherit", cursor: "pointer" }}
          onMouseEnter={() => setActiveVenture("innovation")}
          onMouseLeave={() => setActiveVenture(null)}
        >
          <span className="venture-dot dot-innovation" />
          <h3>BM2 Innovation</h3>
        </a>
      </div>
      </div>
    </section>
  );
}