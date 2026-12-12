"use client";

import { useEffect, useState, useRef } from "react";
import Navbar from "@/components/Navbar";

const ICONS = {
  calendar: (<><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>),
  chevronDown: (<polyline points="6 9 12 15 18 9" />),
  plus: (<><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>),
  close: (<><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>),
  sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>),
  moon: (<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />),
  menu: (<><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></>),
  cpu: (<><rect x="4" y="4" width="16" height="16" rx="2" ry="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="15" x2="23" y2="15" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="15" x2="4" y2="15" /></>),
  rocket: (<><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /></>),
  heart: (<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />),
};

function Icon({ name, size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const JOURNEY_ENTRIES = [
  {
    id: "entry-1",
    date: "November 01, 2026",
    title: "Domain Acquisition",
    subtitle: "Secured a domain for BM2 Group",
    description: "Purchased the bm2group.in domain marking the first small step towards our vision."
  },
  {
    id: "entry-2",
    date: "November 09, 2026",
    title: "Launch of BM2 Group",
    subtitle: "Today marks the launch of BM2 Group - Think Beyond Business. ",
    description: "More than a business group, BM2 is a vision to build something bigger than profits. An umbrella for multiple ventures, connecting hearts, creating opportunities and making the difference."
  },
  {
    id: "entry-3",
    date: "November 16, 2026",
    title: "A Short Delay",
    subtitle: "Our planned November 16 launch of BM2 Sipware has been delayed.",
    description: "We were working hard to get everything ready before opening our doors. Things didn't go exactly as planned, but we're not giving up. The wait might be a little longer, but trust us, something big is coming!"
  },
  {
    id: "entry-4",
    date: "December 16, 2026",
    title: "Launch of BM2 Sipware",
    subtitle: "One month late, but finally, we're here. Today marks the launch of BM2 Sipware – New Era of Gifting!",
    description: "Because every event deserves something special. BM2 Sipware delivers vibrant, durable, print-on-demand artwork that is personal, expressive, and built to turn everyday items into special moments."
  }
];

export default function JourneyPage() {
  const [scrolled, setScrolled] = useState(false);
  const [expandedIndices, setExpandedIndices] = useState(() =>
    Object.fromEntries(JOURNEY_ENTRIES.map((_, index) => [index, index === 0]))
  );
  const entries = JOURNEY_ENTRIES;
  const [cardHeights, setCardHeights] = useState({});
  const [cardTabs, setCardTabs] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cardRefs = useRef({});

  const toggleNode = (index) => {
    setExpandedIndices(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    const observers = [];
    entries.forEach((_, index) => {
      const el = cardRefs.current[index];
      if (el) {
        const observer = new ResizeObserver((observedEntries) => {
          for (let entry of observedEntries) {
            const h = Math.round(entry.target.offsetHeight);
            if (h > 0) {
              setCardHeights(prev => {
                if (prev[index] === h) return prev;
                return { ...prev, [index]: h };
              });
            }
          }
        });
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach(obs => obs.disconnect());
    };
  }, [entries, expandedIndices, cardTabs]);

  const getCardHeight = (idx) => {
    if (cardHeights[idx] && cardHeights[idx] > 0) {
      return cardHeights[idx];
    }
    const item = entries[idx];
    if (!item) return 180;
    const isExp = !!expandedIndices[idx];
    const isMediaTab = cardTabs[idx] === "media";
    if (isMediaTab) return 340;
    let base = 140;
    if (isExp) base += 200;
    return base;
  };

  const getCardY = (index) => {
    let totalRows = Math.ceil((index + 1) / 2);
    let rowTop = 0;

    for (let r = 0; r < totalRows - 1; r++) {
      let leftIdx = 2 * r;
      let rightIdx = 2 * r + 1;

      let hLeft = getCardHeight(leftIdx);
      let hRight = (rightIdx < entries.length) ? getCardHeight(rightIdx) : 0;

      let leftEnd = rowTop + hLeft;
      let rightEnd = (rightIdx < entries.length) ? (rowTop + 80 + hRight) : 0;

      let rowBottom = Math.max(leftEnd, rightEnd);
      rowTop = rowBottom + 50;
    }

    let isRight = index % 2 === 1;
    return isRight ? rowTop + 80 : rowTop;
  };

  const generateSPath = () => {
    let points = entries.map((_, index) => {
      let isRight = index % 2 === 1;
      let x = isRight ? 540 : 440;
      let y = getCardY(index) + 25;
      return { x, y };
    });

    if (points.length === 0) return "";

    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      let p1 = points[i];
      let p2 = points[i + 1];

      if (p1.x < p2.x) {
        let c1x = 490;
        let c1y = p1.y;
        let c2x = 530;
        let c2y = p2.y;
        path += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
      } else {
        let midY = p1.y + (p2.y - p1.y) * 0.45;
        let c1x = 520;
        let c1y = midY;
        let c2x = 485;
        let c2y = p2.y - 20;
        path += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
      }
    }
    return path;
  };

  const computedTotalHeight = (() => {
    if (entries.length === 0) return 600;
    let totalRows = Math.ceil(entries.length / 2);
    let rowTop = 0;
    let maxBottom = 0;

    for (let r = 0; r < totalRows; r++) {
      let leftIdx = 2 * r;
      let rightIdx = 2 * r + 1;

      let hLeft = getCardHeight(leftIdx);
      let hRight = (rightIdx < entries.length) ? getCardHeight(rightIdx) : 0;

      let leftEnd = rowTop + hLeft;
      let rightEnd = (rightIdx < entries.length) ? (rowTop + 80 + hRight) : 0;

      maxBottom = Math.max(leftEnd, rightEnd);
      rowTop = maxBottom + 50;
    }

    return Math.max(600, maxBottom + 100);
  })();

  return (
    <>
      <div className="bg" aria-hidden="true">
        <span className="glow g1" />
        <span className="glow g2" />
        <span className="grid" />
      </div>

      <Navbar />

      <main>
        <div className="journey-page" style={{ padding: "120px 24px 140px", maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
          <div style={{ marginBottom: "50px", textAlign: "center" }}>
            <h1 style={{ fontSize: "2.8rem", fontWeight: "800", fontFamily: "'Great Vibes', cursive", marginBottom: "10px", letterSpacing: "-0.02em" }}>
              BM2 Group
            </h1>
            <p style={{ color: "var(--muted)", fontSize: "1.15rem", margin: "0 auto", maxWidth: "480px" }}>
              Our journey captured through important moments and milestones that matter. ❤️
            </p>
          </div>

          <div
            className="journey-container"
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "1000px",
              margin: "0 auto",
              height: `${computedTotalHeight}px`,
              transition: "height 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <svg
              className="journey-svg"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 0,
              }}
              viewBox={`0 0 1000 ${computedTotalHeight}`}
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="scurveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.75" />
                  <stop offset="50%" stopColor="var(--blue)" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="var(--orange)" stopOpacity="0.75" />
                </linearGradient>
                <filter id="scurveGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              <path
                key={JSON.stringify(expandedIndices) + JSON.stringify(cardHeights) + JSON.stringify(cardTabs)}
                className="animated-path"
                d={generateSPath()}
                fill="none"
                stroke="url(#scurveGrad)"
                strokeWidth="3.5"
                strokeDasharray="7 7"
                strokeLinecap="round"
                filter="url(#scurveGlow)"
                opacity="0.85"
              />

              {entries.map((_, index) => {
                const isRight = index % 2 === 1;
                const x = isRight ? 540 : 440;
                const y = getCardY(index) + 25;
                return (
                  <g key={`pin-dot-${index}`}>
                    <circle cx={x} cy={y} r="5" fill="var(--cyan)" filter="url(#scurveGlow)" />
                    <circle cx={x} cy={y} r="2.5" fill="#fff" />
                  </g>
                );
              })}
            </svg>

            {entries.map((item, index) => {
              const isExpanded = !!expandedIndices[index];
              const isRightColumn = index % 2 === 1;
              const topPos = getCardY(index);

              return (
                <div
                  key={item.id || index}
                  ref={(el) => (cardRefs.current[index] = el)}
                  onClick={() => toggleNode(index)}
                  className={`journey-card ${isRightColumn ? "journey-card-right" : "journey-card-left"}`}
                  style={{
                    position: "absolute",
                    top: `${topPos}px`,
                    left: isRightColumn ? "540px" : "0px",
                    width: "440px",
                    background: isExpanded
                      ? "color-mix(in srgb, var(--card) 96%, var(--cyan) 8%)"
                      : "var(--card)",
                    border: isExpanded ? "2px solid var(--cyan)" : "1.5px solid var(--border)",
                    borderRadius: "18px",
                    backdropFilter: "blur(18px)",
                    boxShadow: isExpanded
                      ? "0 0 35px color-mix(in srgb, var(--cyan) 30%, transparent), 0 15px 40px rgba(0,0,0,0.3)"
                      : "0 8px 30px rgba(0,0,0,0.12)",
                    cursor: "pointer",
                    transition: "top 0.4s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
                    zIndex: 1,
                    overflow: "hidden",
                  }}
                >
                  {isExpanded && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "3px",
                        background: "linear-gradient(90deg, transparent, var(--cyan), transparent)",
                        boxShadow: "0 0 15px var(--cyan)",
                      }}
                    />
                  )}

                  <div
                    style={{
                      background: "color-mix(in srgb, var(--cyan) 15%, var(--border))",
                      padding: "10px 18px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderBottom: "1px solid var(--border)",
                      borderTopLeftRadius: "16px",
                      borderTopRightRadius: "16px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div
                        style={{
                          background: "var(--cyan)",
                          color: "#000",
                          width: "28px",
                          height: "28px",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "Outfit",
                          fontWeight: "900",
                          fontSize: "0.85rem",
                          boxShadow: "0 0 10px var(--cyan)",
                        }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <span style={{ fontSize: "0.82rem", fontWeight: "800", fontFamily: "Outfit", color: "var(--text)", letterSpacing: "0.05em" }}>
                        NODE // {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "0.78rem", fontWeight: "700", color: "var(--muted)" }}>
                        {item.date}
                      </span>
                      <div className="pin-output" />
                    </div>
                  </div>

                  <div style={{ padding: "22px 24px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", gap: "10px" }}>
                      <h3 style={{ fontSize: "1.2rem", fontWeight: "700", fontFamily: "Outfit", color: "var(--text)", margin: 0 }}>
                        {item.title}
                      </h3>

                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div
                          style={{
                            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.35s ease",
                            color: "var(--cyan)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon name="chevronDown" size={18} />
                        </div>
                      </div>
                    </div>

                    <div style={{ animation: "fadeIn 0.3s ease" }}>
                      <p style={{ color: "var(--muted)", fontSize: "0.95rem", lineHeight: "1.6", margin: 0 }}>
                        {item.subtitle}
                      </p>

                      <div
                        style={{
                          maxHeight: isExpanded ? "500px" : "0px",
                          opacity: isExpanded ? 1 : 0,
                          overflow: "hidden",
                          transition: "max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease, margin 0.3s ease",
                          marginTop: isExpanded ? "16px" : "0px",
                        }}
                      >
                        <div
                          style={{
                            paddingTop: "14px",
                            borderTop: "1px solid color-mix(in srgb, var(--cyan) 25%, var(--border))",
                            color: "var(--text)",
                            fontSize: "0.95rem",
                            lineHeight: "1.7",
                          }}
                        >
                          <p style={{ margin: 0 }}>
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <footer style={{ textAlign: "center", padding: "40px 24px", color: "var(--muted)", fontSize: "0.9rem", borderTop: "1px solid var(--border)", marginTop: "80px" }}>
        2026 @ All Rights Reserved BM2Group
      </footer>
    </>
  );
}