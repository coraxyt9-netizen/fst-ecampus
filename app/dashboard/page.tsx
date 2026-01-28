"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  LogOut,
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  FileText,
  Presentation,
  Bot,
  Shapes,
  Search,
} from "lucide-react";

type Tab = "overview" | "semestre" | "cours" | "tdtp" | "ppt" | "ia" | "autre";

export default function DashboardPage() {
  const [tab, setTab] = useState<Tab>("overview");
const [selectedSemestre, setSelectedSemest] = useState<string | null>(null);
const [selectedGenie, setSelectedGenie] = useState<string | null>(null);

  const title = useMemo(() => {
    switch (tab) {
      case "overview":
        return "Tableau de bord";
      case "semestre":
        return "Semestres";
      case "cours":
        return "Cours";
      case "tdtp":
        return "TD / TP";
      case "ppt":
        return "PPT & Présentations";
      case "ia":
        return "Outils IA & Aide";
      case "autre":
        return "Autre";
      default:
        return "Tableau de bord";
    }
  }, [tab]);
type Sem = "S1" | "S2" | "S3" | "S4" | "S5" | "S6";
const [selectedSemester, setSelectedSemester] = useState<string>("S1");
const [genieOpen, setGenieOpen] = useState(false);

const genies = ["GB", "GC", "MCD", "GI", "GP", "GEG", "GESE"]; // زيد اللي بغيتي
  return (
    <main className="dash">
      {/* Sidebar */}
      <aside className="side">
        <div className="brand">
          <div className="logoDot" />
          <div>
            <div className="brandName">FST E-Campus</div>
            <div className="brandSub">Dashboard</div>
          </div>
        </div>

        <nav className="nav">
          {/* Vue d’ensemble (تبقى كيف ما هي) */}
          <button
            className={`item ${tab === "overview" ? "active" : ""}`}
            onClick={() => setTab("overview")}
          >
            <LayoutDashboard size={18} />
            <span>Vue d’ensemble</span>
          </button>

          {/* 6 الجداد */}
          <button
            className={`item ${tab === "semestre" ? "active" : ""}`}
            onClick={() => setTab("semestre")}
          >
            <CalendarDays size={18} />
            <span>Semestre</span>
          </button>

          <button
            className={`item ${tab === "cours" ? "active" : ""}`}
            onClick={() => setTab("cours")}
          >
            <BookOpen size={18} />
            <span>Cours</span>
          </button>

          <button
            className={`item ${tab === "tdtp" ? "active" : ""}`}
            onClick={() => setTab("tdtp")}
          >
            <FileText size={18} />
            <span>TD / TP</span>
          </button>

          <button
            className={`item ${tab === "ppt" ? "active" : ""}`}
            onClick={() => setTab("ppt")}
          >
            <Presentation size={18} />
            <span>PPT</span>
          </button>

          <button
            className={`item ${tab === "ia" ? "active" : ""}`}
            onClick={() => setTab("ia")}
          >
            <Bot size={18} />
            <span>Outils IA</span>
          </button>

          <button
            className={`item ${tab === "autre" ? "active" : ""}`}
            onClick={() => setTab("autre")}
          >
            <Shapes size={18} />
            <span>Autre</span>
          </button>
        </nav>

        <div className="sideFooter">
          <Link className="logout" href="/login">
            <LogOut size={18} />
            <span>Déconnexion</span>
          </Link>
        </div>
      </aside>

      {/* Content */}
      <section className="content">
        {/* Topbar */}
        <header className="topbar">
          <div className="titleWrap">
            <div className="title">{title}</div>
            <div className="subtitle">
              Organisez vos ressources par semestre et filière.
            </div>
          </div>

          <div className="searchWrap">
            <Search size={18} />
            <input placeholder="Rechercher…" />
          </div>
        </header>

        {/* ===== HERO (يبان غير ف Vue d’ensemble) ===== */}
        {tab === "overview" && (
          <section className="heroWrap">
            <section className="hero">
              <div className="slide">
                <Image
                  src="/images/hero.png"
                  alt="hero"
                  fill
                  priority
                  sizes="100vw"
                  className="heroImg"
                />
                <div className="shade" />
              </div>
            </section>

            <div className="heroOverlay">
              <h1 className="heroTitle">
                Une plateforme simple et rapide pour organiser votre parcours
                universitaire.
              </h1>
            </div>
          </section>
        )}

        {/* ===== Body ===== */}
        {tab === "overview" && (
          <>
            <section className="kpis">
              <Kpi label="Cours" value="12" />
              <Kpi label="PDF" value="48" />
              <Kpi label="PPT" value="16" />
              <Kpi label="Semestres" value="6" />
            </section>

            <section className="grid">
              <Card
                title="Semestres"
                desc="Choisissez un semestre pour accéder aux ressources."
                cta="Ouvrir"
                onClick={() => setTab("semestre")}
              />
              <Card
                title="Cours"
                desc="Accédez rapidement aux cours par semestre et filière."
                cta="Ouvrir"
                onClick={() => setTab("cours")}
              />
              <Card
                title="TD / TP"
                desc="Travaux dirigés et pratiques, organisés et prêts."
                cta="Ouvrir"
                onClick={() => setTab("tdtp")}
              />
              <Card
                title="PPT"
                desc="Slides claires pour réviser efficacement."
                cta="Ouvrir"
                onClick={() => setTab("ppt")}
              />
              <Card
                title="Outils IA"
                desc="Assistance intelligente (bientôt disponible)."
                cta="Ouvrir"
                onClick={() => setTab("ia")}
              />
              <Card
                title="Autre"
                desc="Divers outils et contenus supplémentaires."
                cta="Ouvrir"
                onClick={() => setTab("autre")}
              />
            </section>

            <section className="panel">
              <div className="panelTitle">Activité récente</div>
              <div className="panelList">
                <Row left="Téléchargement" right="PDF - S3 - Analyse" />
                <Row left="Consultation" right="Cours - S2 - Algo" />
                <Row left="Ajout" right="PPT - S1 - Physique" />
              </div>
            </section>
          </>
        )}

        {/* ===== Panels ديال 6 ===== */}
        {tab !== "overview" && tab !== "semestre" && (
  <section className="panel">
    <div className="panelTitle">{title}</div>
    <div className="panelHint">
      هنا غادي يبان المحتوى ديال: <b>{title}</b> (دابا placeholder).
      <br />
      من بعد كنزيدو cards/lists بحال اللي فـ Vue d’ensemble.
    </div>
  </section>
)}

{tab === "semestre" && (
  <>
    <section className="semGrid">
      {["S1","S2","S3","S4","S5","S6"].map((s) => (
        <div
          key={s}
          className={`semCard ${selectedSemester === s ? "active" : ""}`}
          onClick={() => setSelectedSemester(s)}
        >
          <div className="semTop">
            <div>
              <div className="semTitle">{s}</div>
              <div className="semSub">Semestre</div>
            </div>

            {/* زر ديال génie */}
            <button
              className="genieBtn"
              onClick={(e) => {
                e.stopPropagation(); // باش مايديرش select ديال card
                setSelectedSemester(s);
                setGenieOpen(true);
              }}
              aria-label="Choisir Génie"
              title="Choisir Génie"
            >
              {/* icon بسيطة (بلا imports) */}
              <span className="genieIcon">›</span>
            </button>
          </div>

          <div className="semCta">Ouvrir →</div>
        </div>
      ))}
    </section>

    {/* محتوى لتحت (بحال اللي عندك) */}
    <section className="panel">
      <div className="panelTitle">Contenu {selectedSemester}</div>
      <div className="panelHint">
        هنا غادي يبان محتوى {selectedSemester} (Cours / TD-TP / PDF / PPT…)
      </div>
    </section>

    {/* ===== Modal ديال Genies ===== */}
    {genieOpen && (
      <div
        className="modalOverlay"
        onClick={() => setGenieOpen(false)}
      >
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <div className="modalHead">
            <div>
              <div className="modalTitle">Choisir Génie</div>
              <div className="modalSub">Semestre: {selectedSemester}</div>
            </div>

            <button className="closeBtn" onClick={() => setGenieOpen(false)}>
              ✕
            </button>
          </div>

          <div className="genieGrid">
            {genies.map((g) => (
              <button
                key={g}
                className="genieChip"
                onClick={() => {
                  // هنا من بعد تقدر دير routing ولا تفتح محتوى ديال g
                  // دابا غير مثال:
                  alert(`Semestre: ${selectedSemester} | Génie: ${g}`);
                  setGenieOpen(false);
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>
    )}
  </>
)}
      </section>


      <style jsx>{`
      .semGrid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.semCard {
  text-align: left;
  border-radius: 18px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.04);
  padding: 14px;
  color: #e5e7eb;
  cursor: pointer;
  transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease, border-color 160ms ease;
}

.semCard:hover {
  transform: translateY(-6px);
  background: rgba(255,255,255,0.06);
  box-shadow: 0 26px 80px rgba(0,0,0,0.35);
}

.semCard.active {
  background: rgba(37,99,235,0.22);
  border-color: rgba(37,99,235,0.35);
}

.semBig {
  font-size: 28px;
  font-weight: 900;
  color: #fff;
}

.semSmall {
  margin-top: 6px;
  font-size: 12px;
  opacity: 0.7;
  font-weight: 800;
}

.semCta {
  margin-top: 10px;
  font-weight: 900;
  color: rgba(255,255,255,0.9);
}


        .dash {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 280px 1fr;
          background: radial-gradient(
              1200px 900px at 20% 10%,
              rgba(37, 99, 235, 0.16),
              transparent 60%
            ),
            radial-gradient(
              900px 700px at 90% 0%,
              rgba(14, 165, 233, 0.14),
              transparent 60%
            ),
            #0b1220;
          color: #e5e7eb;
        }

        .side {
          position: sticky;
          top: 0;
          height: 100vh;
          padding: 18px;
          border-right: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
        }

        .brand {
          display: flex;
          gap: 10px;
          align-items: center;
          padding: 12px 12px;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
        }
        .logoDot {
          width: 12px;
          height: 12px;
          border-radius: 999px;
          background: #22c55e;
          box-shadow: 0 0 0 8px rgba(34, 197, 94, 0.16);
        }
        .brandName {
          font-weight: 900;
        }
        .brandSub {
          font-size: 12px;
          opacity: 0.7;
          margin-top: 2px;
        }

        .nav {
          margin-top: 14px;
          display: grid;
          gap: 8px;
        }
        .item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 12px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.03);
          color: #e5e7eb;
          cursor: pointer;
          transition: transform 160ms ease, background 160ms ease,
            border-color 160ms ease;
          text-align: left;
          font-weight: 800;
        }
        .item:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.05);
        }
        .item.active {
          background: rgba(37, 99, 235, 0.22);
          border-color: rgba(37, 99, 235, 0.35);
        }

        .sideFooter {
          position: absolute;
          left: 18px;
          right: 18px;
          bottom: 18px;
        }
        .logout {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 12px;
          border-radius: 14px;
          text-decoration: none;
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.03);
          font-weight: 900;
        }
        .logout:hover {
          background: rgba(255, 255, 255, 0.06);
        }

        .content {
          padding: 18px;
        }

        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 16px 16px;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(55, 110, 221, 0.22);
          backdrop-filter: blur(12px);
        }
        .title {
          font-size: 22px;
          font-weight: 900;
          color: #fff;
        }
        .subtitle {
          margin-top: 6px;
          font-size: 13px;
          opacity: 0.75;
        }

        .searchWrap {
          min-width: 280px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.06);
        }
        .searchWrap input {
          width: 100%;
          background: transparent;
          border: 0;
          outline: none;
          color: #fff;
          font-weight: 700;
        }
        .searchWrap input::placeholder {
          color: rgba(255, 255, 255, 0.65);
        }

        /* HERO */
        .heroWrap {
          position: relative;
          margin-top: 14px;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);
        }
        .hero {
          position: relative;
          width: 100%;
          height: 85vh; /* نقصتها باش ما تاكلش المساحة بزاف */
          min-height: 320px;
          overflow: hidden;
        }
        .slide {
          position: absolute;
          inset: 0;
        }
        .heroImg {
          object-fit: cover;
        }
        .shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.1) 0%,
            rgba(0, 0, 0, 0.55) 70%,
            rgba(11, 18, 32, 0.92) 100%
          );
        }
        .heroOverlay {
          position: absolute;
          inset: 0;
          display: grid;
          align-content: center;
          padding: 22px;
          max-width: 980px;
          margin: 0 auto;
        }
        .heroTitle {
          margin: 0;
          font-size: clamp(22px, 3.2vw, 44px);
          font-weight: 900;
          line-height: 1.08;
          color: #fff;
          text-shadow: 0 16px 45px rgba(0, 0, 0, 0.55);
        }

        .kpis {
          margin-top: 14px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
        }

        .grid {
          margin-top: 14px;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .panel {
          margin-top: 14px;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);
          padding: 14px;
        }
        .panelTitle {
          font-weight: 900;
          color: #fff;
        }
        .panelHint {
          margin-top: 8px;
          font-size: 13px;
          opacity: 0.8;
          line-height: 1.7;
        }

        .panelList {
          margin-top: 10px;
          display: grid;
          gap: 10px;
        }

        @media (max-width: 980px) {
          .dash {
            grid-template-columns: 1fr;
          }
          .side {
            position: relative;
            height: auto;
          }
          .sideFooter {
            position: relative;
            left: 0;
            right: 0;
            bottom: 0;
            margin-top: 12px;
          }
          .kpis {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .grid {
            grid-template-columns: 1fr;
          }
          .searchWrap {
            min-width: 0;
            width: 100%;
          }
          .topbar {
            flex-direction: column;
            align-items: stretch;
          }
          .hero {
            height: 44vh;
          }
        }

        .semGrid{
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.semCard{
  border-radius: 18px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.04);
  padding: 14px;
  cursor: pointer;
  transition: transform 160ms ease, background 160ms ease, box-shadow 160ms ease;
}
.semCard:hover{
  transform: translateY(-6px);
  background: rgba(255,255,255,0.06);
  box-shadow: 0 26px 80px rgba(0,0,0,0.35);
}
.semCard.active{
  background: rgba(37,99,235,0.18);
  border-color: rgba(37,99,235,0.35);
}

.semTop{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:12px;
}
.semTitle{
  font-size: 28px;
  font-weight: 900;
  color:#fff;
  line-height:1;
}
.semSub{
  margin-top:6px;
  font-size: 12px;
  opacity:0.75;
  font-weight:800;
}
.semCta{
  margin-top:12px;
  font-weight:900;
  opacity:0.9;
}

.genieBtn{
  position: absolute;
  top: 14px;
  right: 14px;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.06);
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 160ms ease, background 160ms ease;
}

.genieBtn:hover{
  transform: translateY(-2px);
  background: rgba(255,255,255,0.10);
}

.genieIcon{
  font-size: 22px;
  font-weight: 900;
  line-height: 1;
}

/* Modal */
.modalOverlay{
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  z-index: 50;
  padding: 18px;
}

.modal{
  width: min(560px, 92vw);
  border-radius: 18px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(11,18,32,0.92);
  box-shadow: 0 30px 90px rgba(0,0,0,0.45);
  padding: 14px;
}

.modalHead{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:12px;
}

.modalTitle{
  font-weight: 900;
  color: #fff;
  font-size: 18px;
}
.modalSub{
  margin-top:6px;
  font-size: 12px;
  opacity: 0.75;
  font-weight: 800;
}

.closeBtn{
  width: 40px;
  height: 40px;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.05);
  color: #fff;
  cursor: pointer;
  font-weight: 900;
}

.genieGrid{
  margin-top: 14px;
  display:grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.genieChip{
  padding: 12px 10px;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.05);
  color: #fff;
  font-weight: 900;
  cursor: pointer;
  transition: transform 140ms ease, background 140ms ease;
}
.genieChip:hover{
  transform: translateY(-3px);
  background: rgba(37,99,235,0.20);
  border-color: rgba(37,99,235,0.35);
}

@media (max-width: 980px){
  .semGrid{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 560px){
  .semGrid{ grid-template-columns: 1fr; }
  .genieGrid{ grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
      `}</style>
    </main>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="kpi">
      <div className="val">{value}</div>
      <div className="lab">{label}</div>

      <style jsx>{`
        .kpi {
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          padding: 14px;
        }
        .val {
          font-size: 22px;
          font-weight: 900;
          color: #fff;
        }
        .lab {
          margin-top: 6px;
          font-size: 12px;
          opacity: 0.7;
          font-weight: 800;
        }
      `}</style>
    </div>
  );
}

function Card({
  title,
  desc,
  cta,
  onClick,
}: {
  title: string;
  desc: string;
  cta: string;
  onClick: () => void;
}) {
  return (
    <button className="card" onClick={onClick}>
      <div className="t">{title}</div>
      <div className="d">{desc}</div>
      <div className="cta">{cta} →</div>

      <style jsx>{`
        .card {
          text-align: left;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          padding: 14px;
          color: #e5e7eb;
          cursor: pointer;
          transition: transform 160ms ease, box-shadow 160ms ease,
            background 160ms ease;
        }
        .card:hover {
          transform: translateY(-6px);
          background: rgba(255, 255, 255, 0.06);
          box-shadow: 0 26px 80px rgba(0, 0, 0, 0.35);
        }
        .t {
          font-weight: 900;
          color: #fff;
        }
        .d {
          margin-top: 8px;
          font-size: 13px;
          opacity: 0.75;
          line-height: 1.7;
        }
        .cta {
          margin-top: 10px;
          font-weight: 900;
          color: rgba(255, 255, 255, 0.9);
        }
      `}</style>
    </button>
  );
}

function Row({ left, right }: { left: string; right: string }) {
  return (
    <div className="row">
      <div className="l">{left}</div>
      <div className="r">{right}</div>

      <style jsx>{`
        .row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 12px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255,  255, 255, 0.03);
        }
        .l {
          font-weight: 900;
          opacity: 0.85;
        }
        .r {
          font-weight: 800;
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
}