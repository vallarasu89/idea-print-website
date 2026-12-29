import React, { useEffect, useState } from 'react';

const loaderCss = `
.ip-print-loader{
  position:fixed;
  inset:0;
  z-index:9999;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:20px;
  background:#f8fafc;
  transition:opacity .35s ease, visibility .35s ease;
}
.ip-print-loader.hide{
  opacity:0;
  visibility:hidden;
  pointer-events:none;
}
.ip-cmyk-dots{
  display:flex;
  align-items:center;
  gap:10px;
}
.ip-cmyk-dot{
  width:12px;
  height:12px;
  border-radius:50%;
  animation:ip-cmyk-bounce .9s ease-in-out infinite;
}
.ip-cmyk-dot.c{background:#06b6d4;animation-delay:0s;box-shadow:0 4px 12px rgba(6,182,212,.35)}
.ip-cmyk-dot.m{background:#ec4899;animation-delay:.12s;box-shadow:0 4px 12px rgba(236,72,153,.35)}
.ip-cmyk-dot.y{background:#eab308;animation-delay:.24s;box-shadow:0 4px 12px rgba(234,179,8,.35)}
.ip-cmyk-dot.k{background:#0f172a;animation-delay:.36s;box-shadow:0 4px 12px rgba(15,23,42,.25)}
.ip-print-brand{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:8px;
}
.ip-print-title{
  font-family:system-ui,-apple-system,sans-serif;
  font-size:12px;
  font-weight:700;
  letter-spacing:.35em;
  text-indent:.35em;
  color:#0f172a;
}
.ip-print-bar{
  width:120px;
  height:2px;
  border-radius:999px;
  background:rgba(15,23,42,.1);
  overflow:hidden;
}
.ip-print-bar-fill{
  width:45%;
  height:100%;
  border-radius:999px;
  background:linear-gradient(90deg,#06b6d4,#ec4899,#eab308,#0f172a);
  animation:ip-bar-slide 1.1s ease-in-out infinite;
}
@keyframes ip-cmyk-bounce{
  0%,100%{transform:translateY(0) scale(1)}
  50%{transform:translateY(-8px) scale(1.15)}
}
@keyframes ip-bar-slide{
  0%{transform:translateX(-110%)}
  100%{transform:translateX(240%)}
}
`;

export const PrinterLoader: React.FC<{ autoHideMs?: number }> = ({ autoHideMs = 1200 }) => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!autoHideMs) return;
    const timer = window.setTimeout(() => setHidden(true), autoHideMs);
    return () => window.clearTimeout(timer);
  }, [autoHideMs]);

  return (
    <div
      className={`ip-print-loader${hidden ? ' hide' : ''}`}
      role="status"
      aria-label="Loading"
    >
      <style>{loaderCss}</style>
      <div className="ip-cmyk-dots" aria-hidden="true">
        <span className="ip-cmyk-dot c" />
        <span className="ip-cmyk-dot m" />
        <span className="ip-cmyk-dot y" />
        <span className="ip-cmyk-dot k" />
      </div>
      <div className="ip-print-brand">
        <span className="ip-print-title">IDEA PRINT</span>
        <div className="ip-print-bar" aria-hidden="true">
          <div className="ip-print-bar-fill" />
        </div>
      </div>
    </div>
  );
};
