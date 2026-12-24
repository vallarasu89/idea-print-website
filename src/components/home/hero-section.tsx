import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const heroCss = `
.ip-printer-hero{position:relative;isolation:isolate;min-height:62vh;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:24px;text-align:left;padding:24px 48px;overflow:hidden;color:#fff;background:linear-gradient(90deg,rgba(5,7,12,.92) 0%,rgba(9,13,22,.78) 55%,rgba(5,7,12,.7) 100%),url('/images/hero-bg.jpg') center/cover no-repeat}
.ip-press-canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.ip-printer-top{color:#1ed0ff;font-weight:600;font-size:15px}
.ip-printer-hero h1{font-size:clamp(38px,4.8vw,78px);line-height:1.02;font-weight:800;letter-spacing:-.02em;margin:18px 0;max-width:13em}
.ip-printer-hero p{color:#cbd5e6;font-size:clamp(16px,1.4vw,20px);line-height:1.6;max-width:40em}
.ip-printer-btns{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:16px;margin-top:28px}
.ip-printer-btn{font-weight:600;font-size:17px;padding:16px 32px;border-radius:10px;border:1px solid #fff5;background:none;color:#fff;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;transition:transform .2s}
.ip-printer-btn-primary{background:#ffd000;border-color:#ffd000;color:#0a0f1f}
.ip-printer-btn:hover{transform:translateY(-2px)}
.ip-printer-btn:focus-visible{outline:3px solid #1ed0ff;outline-offset:3px}

.ip-p-scene{position:relative;height:660px;width:100%;max-width:620px;justify-self:center;margin:0;padding:0;zoom:.62}
.ip-p-input{position:absolute;left:24%;right:24%;top:0;height:90px;background:repeating-linear-gradient(#fff 0 3px,#d9dde6 3px 4px);border-radius:6px 6px 0 0;transform:perspective(500px) rotateX(28deg);transform-origin:bottom}
.ip-p-machine{position:absolute;z-index:3;left:2%;right:2%;top:55px;height:165px;border-radius:22px 22px 16px 16px;background:linear-gradient(#4a5060 0,#2b303c 34%,#171b24 36%,#2a2f3b 70%,#12151d);box-shadow:inset 0 2px 0 #ffffff55,inset 0 -5px 8px #0008,0 30px 45px #000c}
.ip-p-lid{position:absolute;left:5%;right:5%;top:8px;height:40px;border-radius:12px;background:linear-gradient(105deg,#171b24 30%,#3d4453 48%,#171b24 62%);box-shadow:0 2px 0 #fff2}
.ip-p-panel{position:absolute;left:24px;right:120px;top:66px;display:flex;align-items:center;gap:14px}
.ip-p-screen{min-width:200px;font:600 13px monospace;background:linear-gradient(#0d2b3a,#06151f);color:#8fe9ff;border:2px solid #000;padding:8px 10px;border-radius:8px}
.ip-p-keys{display:flex;gap:8px}
.ip-p-keys i{width:16px;height:16px;border-radius:50%;background:linear-gradient(#70788a,#303542);box-shadow:0 2px 3px #000}
.ip-p-keys i:first-child{background:#3dff9a;box-shadow:0 0 10px #3dff9a}
.ip-p-cmyk{position:absolute;right:26px;top:74px;width:76px;height:14px;border-radius:6px;background:linear-gradient(90deg,#06c8ff 25%,#ff3d9a 0 50%,#ffd000 0 75%,#111 0)}
.ip-p-mouth{position:absolute;left:calc(50% - 146px);width:292px;bottom:12px;height:22px;border-radius:9px;background:#030408;box-shadow:inset 0 5px 8px #000,0 1px 0 #fff4;overflow:hidden}
.ip-p-carriage{position:absolute;left:0;top:3px;width:54px;height:14px;border-radius:3px;background:linear-gradient(#656d80,#252a36);border-bottom:4px solid #06c8ff}
.ip-p-printing .ip-p-carriage{animation:ip-p-sweep .45s ease-in-out infinite alternate}
@keyframes ip-p-sweep{to{left:238px}}

.ip-p-feed,.ip-p-sheet{position:absolute;left:calc(50% - 130px);width:260px;height:340px}
.ip-p-feed{z-index:2;top:206px;overflow:hidden}
.ip-p-sheet{inset:0 auto auto 0;left:0;border-radius:4px 4px 14px 14px;border:8px solid #fff;background-size:cover;background-position:center;box-shadow:0 18px 30px #0008;color:#fff;font-size:28px;font-weight:800;line-height:1.05;padding:18px;text-shadow:0 2px 8px #000c}
.ip-p-sheet::after{content:"";position:absolute;inset:0;background:linear-gradient(#0007,transparent 12%),linear-gradient(115deg,transparent 40%,#fff2 50%,transparent 60%)}
.ip-p-pile{position:absolute;z-index:1;left:calc(50% - 130px);top:362px;width:260px;height:300px}
.ip-p-pile .ip-p-sheet{height:340px}

@media(max-width:1200px){.ip-p-scene{zoom:.8}}
@media(max-width:900px){.ip-printer-hero{grid-template-columns:1fr;padding:28px 16px;text-align:center}.ip-printer-btns{justify-content:center;gap:10px;margin-top:20px}.ip-printer-btn{padding:12px 20px;font-size:14px}.ip-p-scene{zoom:.52;height:620px}}
`;

const PRINT_JOBS = [
  { label: "Business cards", img: "/images/business-cards.jpg", color: "#06c8ff" },
  { label: "Flyers", img: "/images/flyers-brochures.jpg", color: "#ff3d9a" },
  { label: "Posters", img: "/images/banners-posters.jpg", color: "#ffd000" },
  { label: "Brochures", img: "/images/flyers-brochures.jpg", color: "#7ee0a8" },
  { label: "Banners", img: "/images/banners-posters.jpg", color: "#ff8a1f" },
  { label: "Stickers", img: "/images/stickers-labels.jpg", color: "#b7a4ff" },
  { label: "Packaging", img: "/images/categories/packaging.svg", color: "#e0a030" },
  { label: "Postcards", img: "/images/promotional.jpg", color: "#06c8ff" },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const feedRef = useRef<HTMLDivElement>(null);
  const pileRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLSpanElement>(null);
  const machineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const c = canvasRef.current;
    if (!hero || !c) return;
    const g = c.getContext("2d");
    if (!g) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let rafId = 0;

    const draw = (ms: number) => {
      const t = ms / 1000;
      g.clearRect(0, 0, W, H);
      ["#06c8ff", "#ff3d9a"].forEach((ink, k) => {
        g.beginPath();
        for (let x = -20; x <= W + 20; x += 16) {
          g.lineTo(x, H * (0.82 + k * 0.07) + Math.sin(x * 0.004 + k * 2 - t * 0.25) * 28);
        }
        g.strokeStyle = ink;
        g.globalAlpha = 0.07;
        g.lineWidth = 34;
        g.stroke();
        g.globalAlpha = 0.18;
        g.lineWidth = 1.5;
        g.stroke();
      });
      g.globalAlpha = 1;
      if (!still) rafId = requestAnimationFrame(draw);
    };

    const size = () => {
      const r = window.devicePixelRatio || 1;
      W = hero.clientWidth;
      H = hero.clientHeight;
      c.width = W * r;
      c.height = H * r;
      g.setTransform(r, 0, 0, r, 0, 0);
      if (still) draw(0);
    };

    window.addEventListener("resize", size);
    size();
    if (!still) rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", size);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const feed = feedRef.current;
    const pile = pileRef.current;
    const screen = screenRef.current;
    const machine = machineRef.current;
    if (!feed || !pile || !screen || !machine) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let n = 0;
    let cancelled = false;
    let timerId: number | undefined;

    const makeSheet = () => {
      const job = PRINT_JOBS[n++ % PRINT_JOBS.length];
      const el = document.createElement("div");
      el.className = "ip-p-sheet";
      el.textContent = job.label;
      el.style.backgroundImage = `url("${job.img}"),linear-gradient(160deg,#0a0f1f 25%,${job.color})`;
      return el;
    };

    const runPrint = async () => {
      if (cancelled) return;
      const el = makeSheet();
      feed.replaceChildren(el);
      screen.textContent = `Printing ${el.textContent?.toLowerCase()}…`;
      machine.classList.add("ip-p-printing");

      try {
        await el.animate([{ transform: "translateY(-100%)" }, { transform: "none" }], {
          duration: 4200,
          easing: "steps(70)",
          fill: "forwards",
        }).finished;
      } catch {
        return;
      }

      if (cancelled) return;
      screen.textContent = "Done";
      machine.classList.remove("ip-p-printing");

      const tilt = (n % 2 ? 1 : -1) * (5 + (n % 3) * 4);
      const dx = (n % 2 ? 1 : -1) * (30 + (n % 3) * 28);
      const end = `translate(${dx}px,-20px) rotate(${tilt}deg) scale(.8)`;
      el.getAnimations().forEach((a) => a.cancel());
      pile.append(el);
      el.style.transform = end;

      try {
        await el.animate([{ transform: "translate(0,-156px)" }, { transform: end }], {
          duration: 700,
          easing: "cubic-bezier(.3,1.4,.5,1)",
        }).finished;
      } catch {
        return;
      }

      if (cancelled) return;
      if (pile.children.length > 5 && pile.firstChild) {
        pile.firstChild.remove();
      }
      timerId = window.setTimeout(runPrint, 500);
    };

    if (still) {
      feed.append(makeSheet());
    } else {
      runPrint();
    }

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  return (
    <section ref={heroRef} className="ip-printer-hero">
      <style>{heroCss}</style>
      <canvas ref={canvasRef} className="ip-press-canvas" aria-hidden="true" />
      <div className="copy">
        <div className="ip-printer-top">United States&apos; #1 online print shop</div>
        <h1>Print That Makes Your Brand Unforgettable</h1>
        <p>
          Premium quality printing for businesses, brands, and creatives. Tell us what you need,
          share your artwork, and receive a fast, personalized quote from our Austin &amp; Houston
          prepress teams.
        </p>
        <div className="ip-printer-btns">
          <Link to="/request-a-quote" className="ip-printer-btn ip-printer-btn-primary">
            Request a Quote
          </Link>
          <Link to="/upload-artwork" className="ip-printer-btn">
            Upload Your Design
          </Link>
        </div>
      </div>

      <div className="ip-p-scene" aria-hidden="true">
        <div ref={pileRef} className="ip-p-pile" />
        <div ref={feedRef} className="ip-p-feed" />
        <div className="ip-p-input" />
        <div ref={machineRef} className="ip-p-machine">
          <span className="ip-p-lid" />
          <span className="ip-p-panel">
            <span ref={screenRef} className="ip-p-screen">Ready</span>
            <span className="ip-p-keys"><i /><i /><i /></span>
          </span>
          <span className="ip-p-cmyk" />
          <span className="ip-p-mouth"><span className="ip-p-carriage" /></span>
        </div>
      </div>
    </section>
  );
}
