"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [filiere, setFiliere] = useState("");
  const [semestre, setSemestre] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

const [showPassword, setShowPassword] = useState(false);
const [showConfirm, setShowConfirm] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirm) {
      alert("Le mot de passe et la confirmation ne sont pas identiques.");
      return;
    }

    // Placeholder — من بعد نديرو API/register
    alert(
      `Inscription:\n${prenom} ${nom}\n${email}\nFilière: ${filiere}\nSemestre: ${semestre}`
    );
  };

  return (
    <main className="authPage">
      <section className="authCard">
        <h1 className="title">Inscription</h1>
        <p className="sub">
          Créez un compte pour accéder aux cours, TD/TP et ressources.
        </p>

        <form onSubmit={onSubmit} className="form">
          <div className="grid2">
            <label className="label">
              Prénom
              <input
                className="input"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                placeholder="Ex: Khaled"
                required
              />
            </label>

            <label className="label">
              Nom
              <input
                className="input"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Ex: Mouhou"
                required
              />
            </label>
          </div>

          <label className="label">
            Email
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ex: nom.prenom@fst.ma"
              required
            />
          </label>

          <div className="grid2">
            <label className="label">
              Filière
              <select
                className="input"
                value={filiere}
                onChange={(e) => setFiliere(e.target.value)}
                required
              >
                <option value="" disabled>
                  Choisir...
                </option>
                <option value="SMI">SMI</option>
                <option value="SMA">SMA</option>
                <option value="SVI">SVI</option>
                <option value="STU">STU</option>
                <option value="Autre">Autre</option>
              </select>
            </label>

            <label className="label">
              Semestre
              <select
                className="input"
                value={semestre}
                onChange={(e) => setSemestre(e.target.value)}
                required
              >
                <option value="" disabled>
                  Choisir...
                </option>
                <option value="S1">S1</option>
                <option value="S2">S2</option>
                <option value="S3">S3</option>
                <option value="S4">S4</option>
                <option value="S5">S5</option>
                <option value="S6">S6</option>
              </select>
            </label>
          </div>

          <label className="label">
            Mot de passe
            <div className="passwordWrap">
  <input
    type={showPassword ? "text" : "password"}
    className="input"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />

  <button
    type="button"
    className="eyeBtn"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
  </button>
</div>
          </label>

          <label className="label">
            Confirmer le mot de passe
            <div className="passwordWrap">
  <input
    type={showConfirm ? "text" : "password"}
    className="input"
    value={confirm}
    onChange={(e) => setConfirm(e.target.value)}
    required
  />

  <button
    type="button"
    className="eyeBtn"
    onClick={() => setShowConfirm(!showConfirm)}
  >
    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
  </button>
</div>
          </label>

          <button className="btnPrimary" type="submit">
            Créer mon compte
          </button>

          <div className="row">
            <span className="muted">Déjà un compte ?</span>
            <Link className="link" href="/login">
              Se connecter
            </Link>
          </div>
        </form>
      </section>

      <style jsx>{`
        .authPage {
          min-height: calc(100vh - 56px);
          display: grid;
          place-items: center;
          padding: 24px 16px;
        }

        .authCard {
          width: min(520px, 100%);
          border-radius: 22px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);
          padding: 22px;
          color: #e5e7eb;
        }

        .title {
          margin: 0;
          font-size: 28px;
          font-weight: 900;
          color: #fff;
        }

        .sub {
          margin: 10px 0 0;
          color: rgba(255, 255, 255, 0.72);
          line-height: 1.6;
          font-size: 13px;
        }

        .form {
          margin-top: 18px;
          display: grid;
          gap: 12px;
        }

        .grid2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .label {
          display: grid;
          gap: 8px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.85);
          font-weight: 700;
        }

        .input {
          width: 100%;
          padding: 12px 12px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(0, 0, 0, 0.25);
          color: #fff;
          outline: none;
          appearance: none;
        }

        select.input {
          cursor: pointer;
        }

        .input:focus {
          border-color: rgba(37, 99, 235, 0.7);
          box-shadow: 0 0 0 5px rgba(37, 99, 235, 0.18);
        }

        .btnPrimary {
          margin-top: 6px;
          padding: 12px 14px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: #2563eb;
          color: #fff;
          font-weight: 900;
          cursor: pointer;
          box-shadow: 0 20px 50px rgba(37, 99, 235, 0.25);
        }

        .btnPrimary:hover {
          filter: brightness(1.05);
        }

        .row {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 10px;
          margin-top: 8px;
        }

        .muted {
          color: rgba(255, 255, 255, 0.65);
          font-weight: 700;
          font-size: 13px;
        }

        .link {
          text-decoration: none;
          color: rgba(255, 255, 255, 0.9);
          font-weight: 900;
        }
        .link:hover {
          text-decoration: underline;
        }

        @media (max-width: 560px) {
          .grid2 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}