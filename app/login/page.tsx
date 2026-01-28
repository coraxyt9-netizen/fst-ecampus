"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const router = useRouter();
 const onSubmit = ( e: React.FormEvent) => {
  e.preventDefault();
  router.push("dashboard");
 }

  return (
    <main className="authPage">
      <section className="authCard">
        <h1 className="title">Connexion</h1>
        <p className="sub">
          Connectez-vous pour accéder à vos cours, TD/TP et ressources.
        </p>

        <form onSubmit={onSubmit} className="form">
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
    aria-label="Afficher / masquer le mot de passe"
  >
    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
  </button>
</div>
          </label>

          <button className="btnPrimary" type="submit">
            Se connecter
          </button>

          <div className="row">
            <Link className="link" href="/register">
              Créer un compte
            </Link>
            <button
              type="button"
              className="linkBtn"
              onClick={() => alert("On ajoutera ça plus tard")}
            >
              Mot de passe oublié ?
            </button>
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
          width: min(480px, 100%);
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
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 8px;
        }

        .link {
          text-decoration: none;
          color: rgba(255, 255, 255, 0.85);
          font-weight: 800;
        }
        .link:hover {
          text-decoration: underline;
        }

        .linkBtn {
          background: transparent;
          border: 0;
          color: rgba(255, 255, 255, 0.75);
          font-weight: 800;
          cursor: pointer;
          padding: 0;
        }
        .linkBtn:hover {
          text-decoration: underline;
        }
      `}</style>
    </main>
  );
}