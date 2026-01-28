"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header";

export default function Page() {
  return (
    <>
      <Header />
      <HomePage />
    </>
  );
}

type Slide = { src: string; alt?: string };

function HomePage() {
  const t = useMemo(() => {
    return {
      brand: "FST E-Campus",
      tagline:
        "Une plateforme simple et rapide pour organiser votre parcours universitaire.",
      subtitle:
        "Cours, TD/TP, supports et ressources — une expérience simple, rapide et moderne.",
      cta1: "Connexion",
      cta2: "Continuer en invité",
      section2: "Aperçu des espaces",
      section3: "Ressources disponibles",
      card1: {
        title: "Cours & Supports",
        desc: "Accédez aux cours par semestre et filière.",
      },
      card2: {
        title: "PDF & Documents",
        desc: "Consultez et téléchargez vos ressources.",
      },
      card3: {
        title: "PPT & Présentations",
        desc: "Slides claires pour réviser efficacement.",
      },
      card4: {
        title: "IA & Aide",
        desc: "Assistance intelligente (bientôt disponible).",
      },
      footer: "© FST E-Campus — Plateforme académique",
      s2p: "Deux aperçus par écran, navigation fluide.",
      s3p: "Explorez rapidement les types de contenus disponibles.",
    };
  }, []);

  const heroSlides: Slide[] = [{ src: "/images/hero.png", alt: "hero" }];

  const twoUpSlides: Slide[] = [
    { src: "/images/hhh.jpg", alt: "guides" },
    { src: "/images/ggg.jpg", alt: "ggg" },
    { src: "/images/s2-3.jpg", alt: "s2-3" },
    { src: "/images/s2-4.jpg", alt: "s2-4" },
    { src: "/images/s2-5.jpg", alt: "s2-5" },
    { src: "/images/s2-6.jpg", alt: "s2-6" },
  ];

  return (
    <main className="page">
      {/* ===== Hero full screen ===== */}
      <section className="heroWrap" id="top">
        <FullScreenCarousel
          slides={heroSlides}
          autoMs={heroSlides.length > 1 ? 4500 : 0}
        />

        <div className="heroOverlay">
          <h1 className="heroTitle">{t.tagline}</h1>
          <p className="heroSub">{t.subtitle}</p>

          <div className="heroBtns">
            <Link className="ctaPrimary" href="/login">
              {t.cta1}
            </Link>

            <Link className="ctaGhost" href="/login">
              {t.cta2}
            </Link>
          </div>
        </div>

        <div className="scrollHint">
          <span className="mouse" />
          <span className="scrollTxt">Scroll</span>
        </div>
      </section>

      {/* ===== Section 2: Two-up slider ===== */}
      <section className="sectionTitle">
        <h2>{t.section2}</h2>
        <p>{t.s2p}</p>
      </section>

      <TwoUpSlider slides={twoUpSlides} autoMs={0} />

      {/* ===== Section 3: Cards ===== */}
      <section className="sectionTitle">
        <h2>{t.section3}</h2>
        <p>{t.s3p}</p>
      </section>

      <section className="cards">
        <FeatureCard img="/images/card-pdf.jpg" title={t.card2.title} desc={t.card2.desc} />
        <FeatureCard img="/images/card-ppt.jpg" title={t.card3.title} desc={t.card3.desc} />
        <FeatureCard img="/images/card-ai.jpg" title={t.card4.title} desc={t.card4.desc} />
        <FeatureCard img="/images/card-tdtp.jpg" title={t.card1.title} desc={t.card1.desc} />
      </section>

      <footer className="footer">{t.footer}</footer>

      <style jsx>{`
        .page {
          min-height: 100vh;
          background: radial-gradient(1200px 800px at 20% 10%, rgb(255, 255, 255), transparent 60%),
            radial-gradient(900px 700px at 90% 0%, rgb(255, 255, 255), transparent 60%),
            #3b9fdd;
          color: #ffffff;
        }

        .heroWrap {
          position: relative;
        }

        .heroOverlay {
          position: absolute;
          inset: 0;
          display: grid;
          align-content: center;
          gap: 14px;
          padding: 22px;
          max-width: 980px;
          margin: 0 auto;
          pointer-events: none;
        }

        .heroTitle {
          margin: 0;
          font-size: clamp(26px, 4vw, 54px);
          font-weight: 900;
          line-height: 1.06;
          color: #fff;
          text-shadow: 0 16px 45px rgba(0,0,0,0.55);
        }

        .heroSub {
          margin: 0;
          max-width: 720px;
          color: rgba(255, 255, 255, 0.82);
          line-height: 1.7;
          font-size: 15px;
          text-shadow: 0 12px 35px rgba(0,0,0,0.55);
        }

        .heroBtns {
          display: flex;
          gap: 12px;
          margin-top: 6px;
          pointer-events: auto;
        }

        .ctaPrimary {
          text-decoration: none;
          background: #2563eb;
          color: #fff;
          padding: 5px 100px;
          border-radius: 14px;
          font-weight: 900;
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 0 20px 50px rgba(37, 99, 235, 0.35);
        }

        .ctaGhost {
          text-decoration: none;
          background: rgba(255, 255, 255, 0);
          color: #fff;
          padding: 12px 16px;
          border-radius: 14px;
          font-weight: 900;
          border: 1px solid rgba(255, 255, 255, 0.16);
        }

        .scrollHint {
          position: absolute;
          left: 50%;
          bottom: 18px;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 10px;
          opacity: 0.85;
          pointer-events: none;
        }

        .mouse {
          width: 18px;
          height: 28px;
          border-radius: 999px;
          border: 2px solid rgba(255,255,255,0.65);
          position: relative;
        }
        .mouse:after {
          content: "";
          position: absolute;
          left: 50%;
          top: 6px;
          transform: translateX(-50%);
          width: 4px;
          height: 6px;
          border-radius: 99px;
          background: rgba(255,255,255,0.65);
          animation: wheel 1.2s infinite;
        }
        @keyframes wheel {
          0% { opacity: 0; transform: translateX(-50%) translateY(0); }
          30% { opacity: 1; }
          100% { opacity: 0; transform: translateX(-50%) translateY(10px); }
        }

        .scrollTxt { font-size: 12px; color: rgba(255,255,255,0.75); }

        .sectionTitle {
          max-width: 1100px;
          margin: 42px auto 14px;
          padding: 0 18px;
        }
        .sectionTitle h2 {
          margin: 0;
          font-size: 22px;
          font-weight: 900;
          color: #fff;
        }
        .sectionTitle p {
          margin: 8px 0 0;
          color: rgba(255,255,255,0.72);
          line-height: 1.7;
          font-size: 13px;
        }

        .cards {
          max-width: 1100px;
          margin: 18px auto 70px;
          padding: 0 18px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .footer {
          text-align: center;
          padding: 24px 18px;
          color: rgba(255,255,255,0.6);
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        @media (max-width: 980px) {
          .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 560px) {
          .cards { grid-template-columns: 1fr; }
          .heroBtns { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </main>
  );
}

/* =======================
   HERO FullScreen Carousel
======================= */
function FullScreenCarousel({ slides, autoMs = 0 }: { slides: Slide[]; autoMs?: number }) {
  const [i, setI] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const go = (dir: 1 | -1) => {
    setI((prev) => (prev + dir + slides.length) % slides.length);
    setAnimKey((x) => x + 1);
  };

  useEffect(() => {
    if (!autoMs || slides.length <= 1) return;
    const t = setInterval(() => go(1), autoMs);
    return () => clearInterval(t);
  }, [autoMs, slides.length]);

  const s = slides[i];

  return (
    <section className="hero">
      <div key={animKey} className="slide">
        <Image src={s.src} alt={s.alt || "slide"} fill priority sizes="100vw" className="img" />
        <div className="shade" />
      </div>

      {slides.length > 1 && (
        <>
          <button className="nav prev" onClick={() => go(-1)} aria-label="Previous">‹</button>
          <button className="nav next" onClick={() => go(1)} aria-label="Next">›</button>
        </>
      )}

      <style jsx>{`
        .hero { position: relative; width: 100%; height: 100vh; overflow: hidden; }
        .slide { position: absolute; inset: 0; animation: fade 700ms ease both; }
        @keyframes fade { from { opacity: 0; transform: scale(1.02); } to { opacity: 1; transform: scale(1); } }
        .img { object-fit: cover; }
        .shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.50) 70%, rgba(11,18,32,0.92) 100%); }
        .nav {
          position: absolute; top: 50%; transform: translateY(-50%);
          width: 56px; height: 56px; border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.22);
          background: rgba(0,0,0,0.30);
          color: #fff; font-size: 38px;
          display: grid; place-items: center; cursor: pointer; z-index: 5;
        }
        .prev { left: 18px; }
        .next { right: 18px; }
      `}</style>
    </section>
  );
}

/* =======================
   TwoUp Slider (50/50)
======================= */
function TwoUpSlider({ slides, autoMs = 0 }: { slides: Slide[]; autoMs?: number }) {
  const pages = useMemo(() => {
    const out: { left: Slide; right?: Slide }[] = [];
    for (let k = 0; k < slides.length; k += 2) {
      const left = slides[k];
      const right = slides[k + 1];
      if (left) out.push({ left, right });
    }
    return out;
  }, [slides]);

  const [p, setP] = useState(0);

  const go = (dir: 1 | -1) => {
    setP((prev) => (prev + dir + pages.length) % pages.length);
  };

  useEffect(() => {
    if (!autoMs || autoMs <= 0 || pages.length <= 1) return;
    const t = setInterval(() => go(1), autoMs);
    return () => clearInterval(t);
  }, [autoMs, pages.length]);

  const dragging = useRef(false);
  const startX = useRef(0);
  const deltaX = useRef(0);

  const onDown = (clientX: number) => {
    dragging.current = true;
    startX.current = clientX;
    deltaX.current = 0;
  };

  const onMove = (clientX: number) => {
    if (!dragging.current) return;
    deltaX.current = clientX - startX.current;
  };

  const onUp = () => {
    if (!dragging.current) return;
    dragging.current = false;

    if (deltaX.current > 60) go(-1);
    else if (deltaX.current < -60) go(1);

    deltaX.current = 0;
  };

  return (
    <section className="two">
      <div
        className="viewport"
        onMouseDown={(e) => onDown(e.clientX)}
        onMouseMove={(e) => onMove(e.clientX)}
        onMouseUp={onUp}
        onMouseLeave={onUp}
        onTouchStart={(e) => onDown(e.touches[0].clientX)}
        onTouchMove={(e) => onMove(e.touches[0].clientX)}
        onTouchEnd={onUp}
      >
        <div className="track" style={{ transform: `translateX(-${p * 100}%)` }}>
          {pages.map((pg, idx) => (
            <div className="page" key={idx}>
              <div className="card">
                <Image src={pg.left.src} alt={pg.left.alt || "left"} fill className="img" sizes="(max-width: 900px) 100vw, 50vw" />
              </div>

              <div className="card">
                {pg.right ? (
                  <Image src={pg.right.src} alt={pg.right.alt || "right"} fill className="img" sizes="(max-width: 900px) 100vw, 50vw" />
                ) : (
                  <div className="empty" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="nav prev" onClick={() => go(-1)} aria-label="Previous">‹</button>
      <button className="nav next" onClick={() => go(1)} aria-label="Next">›</button>

      <style jsx>{`
        .two {
          position: relative;
          width: min(1200px, 92vw);
          height: 72vh;
          margin: 0 auto;
          border-radius: 20px;
          padding: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);
        }

        .viewport {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 18px;
          user-select: none;
          cursor: grab;
        }
        .viewport:active { cursor: grabbing; }

        .track {
          height: 100%;
          display: flex;
          transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .page {
          min-width: 100%;
          height: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
        }

        .card {
          position: relative;
          border-radius: 18px;
          overflow: hidden;
          background: #111827;
          border: 1px solid rgba(255, 255, 255, 0.14);
          transition: transform 200ms ease, box-shadow 200ms ease;
        }

        .card:hover {
          transform: translateY(-8px) scale(1.01);
          box-shadow: 0 26px 70px rgba(0, 0, 0, 0.45);
        }

        .img { object-fit: cover; transition: transform 350ms ease; }
        .card:hover .img { transform: scale(1.06); }

        .empty { width: 100%; height: 100%; background: rgba(255, 255, 255, 0.06); }

        .nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 54px;
          height: 54px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.25);
          background: rgba(0, 0, 0, 0.35);
          color: #fff;
          font-size: 38px;
          display: grid;
          place-items: center;
          cursor: pointer;
          z-index: 5;
          user-select: none;
        }
        .prev { left: 14px; }
        .next { right: 14px; }

        @media (max-width: 900px) {
          .two { height: auto; min-height: 100vh; }
          .page { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}

/* =======================
   Feature Card
======================= */
function FeatureCard({ img, title, desc }: { img: string; title: string; desc: string }) {
  return (
    <div className="fcard">
      <div className="thumb">
        <Image src={img} alt={title} fill className="img" sizes="25vw" />
      </div>
      <div className="body">
        <div className="title">{title}</div>
        <div className="desc">{desc}</div>
      </div>

      <style jsx>{`
        .fcard {
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.04);
          box-shadow: 0 20px 60px rgba(0,0,0,0.25);
          transition: transform 180ms ease, box-shadow 180ms ease;
        }
        .fcard:hover { transform: translateY(-10px); box-shadow: 0 26px 80px rgba(0,0,0,0.35); }
        .thumb { position: relative; height: 160px; background: #111827; }
        .img { object-fit: cover; }
        .body { padding: 14px; }
        .title { font-weight: 900; color: #fff; }
        .desc { margin-top: 6px; font-size: 13px; line-height: 1.7; color: rgba(255,255,255,0.72); }
      `}</style>
    </div>
  );
}