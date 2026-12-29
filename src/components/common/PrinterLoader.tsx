import React, { useEffect, useMemo, useState } from 'react';

const loaderCss = `
.ip-ring-loader{position:fixed;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,.6);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);z-index:9999;transition:opacity .3s}
.ip-ring-loader.hide{opacity:0;pointer-events:none}
.ip-ring-loader svg{position:relative;width:min(34vw,130px)}
.ip-ring{fill:none;stroke-width:6;transform-origin:150px 150px;animation:ip-ring-spin 3s linear infinite}
.ip-r1{stroke:#0f172a}
.ip-r2{stroke:#0284c7;animation-duration:2s;animation-direction:reverse}
.ip-r3{stroke:#38bdf8;animation-duration:1.5s}
.ip-ring-paper{animation:ip-ring-print 1s ease-in-out infinite}
.ip-ring-bubble{position:absolute;border-radius:50%;background:#fff;opacity:.05;animation:ip-ring-float 3s ease-in-out infinite alternate}
@keyframes ip-ring-spin{to{transform:rotate(360deg)}}
.ip-ring-head{animation:ip-ring-head .4s ease-in-out infinite alternate}
.ip-ring-led{animation:ip-ring-led .4s infinite alternate}
@keyframes ip-ring-head{to{transform:translateX(150px)}}
@keyframes ip-ring-led{to{opacity:.2}}
@keyframes ip-ring-print{0%{transform:translateY(-105px)}70%,100%{transform:translateY(0)}}
@keyframes ip-ring-float{to{transform:translateY(-30px)}}
`;

export const PrinterLoader: React.FC<{ autoHideMs?: number }> = ({ autoHideMs = 3000 }) => {
  const [hidden, setHidden] = useState(false);

  const bubbles = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        size: 6 + Math.random() * 26,
        left: Math.random() * 100,
        top: 20 + Math.random() * 60,
        delay: -(Math.random() * 3),
      })),
    []
  );

  useEffect(() => {
    if (!autoHideMs) return;
    const timer = window.setTimeout(() => setHidden(true), autoHideMs);
    return () => window.clearTimeout(timer);
  }, [autoHideMs]);

  return (
    <div
      className={`ip-ring-loader${hidden ? ' hide' : ''}`}
      role="status"
      aria-label="Loading"
    >
      <style>{loaderCss}</style>
      {bubbles.map((b) => (
        <span
          key={b.id}
          className="ip-ring-bubble"
          style={{
            width: `${b.size}px`,
            height: `${b.size}px`,
            left: `${b.left}%`,
            top: `${b.top}%`,
            animationDelay: `${b.delay}s`,
          }}
          aria-hidden="true"
        />
      ))}
      <svg viewBox="0 0 300 330" aria-hidden="true">
        <defs>
          <linearGradient id="ip-shell" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a606b" />
            <stop offset=".15" stopColor="#383d46" />
            <stop offset="1" stopColor="#181b20" />
          </linearGradient>
          <linearGradient id="ip-lid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#70767f" />
            <stop offset="1" stopColor="#2b2f36" />
          </linearGradient>
          <linearGradient id="ip-photo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00aeef" />
            <stop offset=".5" stopColor="#ec008c" />
            <stop offset="1" stopColor="#ffd400" />
          </linearGradient>
          <clipPath id="ip-out">
            <rect x="0" y="232" width="400" height="128" />
          </clipPath>
          <filter id="ip-blur">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        <circle className="ip-ring ip-r1" cx="150" cy="150" r="134" pathLength="360" strokeDasharray="130 50" />
        <circle className="ip-ring ip-r2" cx="150" cy="150" r="108" pathLength="360" strokeDasharray="120 60" />
        <circle className="ip-ring ip-r3" cx="150" cy="150" r="78" pathLength="360" strokeDasharray="65 25" />

        <g transform="translate(90 92) scale(.30)">
          <ellipse cx="200" cy="265" rx="175" ry="14" fill="#000" opacity=".25" filter="url(#ip-blur)" />

          <path d="M115 30H285L295 120H105Z" fill="url(#ip-lid)" />
          <path d="M130 45H270L276 120H124Z" fill="#fdfdfd" />

          <path d="M60 105H340L365 145H35Z" fill="url(#ip-lid)" />
          <rect x="35" y="143" width="330" height="112" rx="14" fill="url(#ip-shell)" />
          <path d="M45 147H355" stroke="#8b919b" strokeWidth="2" />

          <rect x="262" y="160" width="68" height="30" rx="4" fill="#0b1a2a" stroke="#777e88" />
          <text x="296" y="179" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="11" fill="#7fe3ff">
            Printing
          </text>
          <circle className="ip-ring-led" cx="345" cy="175" r="5" fill="#2ee67a" />

          <rect x="80" y="162" width="170" height="24" rx="5" fill="#07090c" />
          <rect className="ip-ring-head" x="83" y="166" width="14" height="16" rx="2" fill="#9aa2ad" />

          <rect x="75" y="218" width="250" height="18" rx="6" fill="#050608" />

          <g clipPath="url(#ip-out)">
            <g className="ip-ring-paper">
              <path d="M105 232H295L305 335H95Z" fill="#fff" stroke="#ccc" />
              <path d="M122 245H278L282 290H118Z" fill="url(#ip-photo)" />
              <path d="M118 300H282M117 310H250M116 320H270" stroke="#555" strokeWidth="3" />
            </g>
          </g>
          <rect x="75" y="227" width="250" height="6" fill="#000" opacity=".35" />
        </g>

        <text x="150" y="318" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="22" fontWeight="800" letterSpacing="2" fill="#0f172a">
          LOADING...
        </text>
      </svg>
    </div>
  );
};
