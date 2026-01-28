"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Lang = "fr" | "ar";

export default function Header() {
  const [lang, setLang] = useState<Lang>("fr");
  const [open, setOpen] = useState(false);

  // scroll animation: كيولي صغير وشفاف ملي نهبطو
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <>
      <header className={`topbar ${scrolled ? "scrolled" : ""}`} dir={dir}>
        <div className="left">
          <div className="pill">
            <span className="dot" />
            <span className="brand">FST E-Campus</span>
          </div>
        </div>

        <div className="right">

          <button className="menuBtn" onClick={() => setOpen(true)} aria-label="Menu">
            ☰
          </button>
        </div>
      </header>

      {/* overlay */}
      <div className={`overlay ${open ? "show" : ""}`} onClick={() => setOpen(false)} />

      {/* drawer */}
      <aside className={`drawer ${open ? "open" : ""}`} dir={dir}>
        <div className="drawerTop">
          <button className="backBtn" onClick={() => setOpen(false)} aria-label="Close">
            ←
          </button>
          <div className="drawerTitle">{lang === "fr" ? "Menu" : "القائمة"}</div>
        </div>

        <nav className="navLinks">
          <Link onClick={() => setOpen(false)} href="/login">
            {lang === "fr" ? "Connexion" : "تسجيل الدخول"}
          </Link>
          <Link onClick={() => setOpen(false)} href="/register">
            {lang === "fr" ? "Inscription" : "إنشاء حساب"}
          </Link>
          <Link onClick={() => setOpen(false)} href="/aide">
            {lang === "fr" ? "Aide" : "مساعدة"}
          </Link>
          <Link onClick={() => setOpen(false)} href="/about">
            {lang === "fr" ? "À propos" : "معلومات عنا"}
          </Link>
        </nav>
      </aside>

      <style jsx>{`
        .topbar {
          position: sticky;
          top: 0;
          z-index: 60;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 16px;
          background: rgba(55, 110, 221, 0); /* شفاف */
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0);
          transition: all 260ms ease;
        }

        /* ملي كنscroll: كينقص شوية وكيولي شفاف أكثر */
        .scrolled {
          padding: 9px 14px;
          background: rgba(55, 110, 221, 0.22);
          transform: translateY(-2px);
        }

        .pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          transition: transform 260ms ease;
        }

        .scrolled .pill {
          transform: scale(0.96);
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background: #16c556;
          box-shadow: 0 0 0 6px rgba(34, 197, 94, 0.16);
        }

        .brand {
          font-weight: 900;
          color: #fff;
          letter-spacing: 0.2px;
        }

        .right {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .langBtn {
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          padding: 10px 12px;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 900;
        }

        .menuBtn {
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(0, 0, 0, 0.20);
          color: #fff;
          width: 46px;
          height: 46px;
          border-radius: 14px;
          font-size: 22px; /* يكبر شوية */
          cursor: pointer;
          transition: transform 200ms ease, background 200ms ease;
        }
        .menuBtn:hover {
          transform: scale(1.06);
          background: rgba(0, 0, 0, 0.28);
        }

        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          opacity: 0;
          pointer-events: none;
          transition: opacity 220ms ease;
          z-index: 70;
        }
        .overlay.show {
          opacity: 1;
          pointer-events: auto;
        }

        .drawer {
          position: fixed;
          top: 0;
          right: 0;
          height: 100vh;
          width: min(340px, 86vw);
          background: rgba(11, 18, 32, 0.92);
          backdrop-filter: blur(14px);
          border-left: 1px solid rgba(255, 255, 255, 0.10);
          transform: translateX(110%);
          transition: transform 240ms ease;
          z-index: 80;
          padding: 14px;
        }
        .drawer.open {
          transform: translateX(0);
        }

        .drawerTop {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 6px 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.10);
        }

        .backBtn {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.06);
          color: #fff;
          font-size: 22px;
          cursor: pointer;
        }

        .drawerTitle {
          font-weight: 900;
          color: #fff;
          font-size: 16px;
        }

        .navLinks {
          display: grid;
          gap: 10px;
          padding: 16px 6px;
        }

        .navLinks :global(a) {
          text-decoration: none;
          color: #fff;
          padding: 12px 12px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.10);
          background: rgba(255, 255, 255, 0.05);
          transition: transform 180ms ease, background 180ms ease;
          font-weight: 800;
        }

        .navLinks :global(a:hover) {
          transform: translateY(-3px);
          background: rgba(255, 255, 255, 0.09);
        }
      `}</style>
    </>
  );
}