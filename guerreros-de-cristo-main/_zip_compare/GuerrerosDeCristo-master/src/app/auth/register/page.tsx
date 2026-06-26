"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 6) {
      setError("La contrasena debe tener al menos 6 caracteres.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Las contrasenas no coinciden.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      if (res.ok) {
        setSent(true);
        return;
      }

      const data = await res.json().catch(() => null);
      setSent(true);
      if (data?.error) {
        setError(data.error);
      }
    } catch {
      setError("No se pudo enviar la solicitud. Intentalo nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .register-page {
          min-height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 112px 18px 48px;
          background:
            radial-gradient(circle at 18% 20%, rgba(245,190,39,0.12), transparent 34%),
            radial-gradient(circle at 84% 76%, rgba(245,190,39,0.08), transparent 30%),
            linear-gradient(135deg, #080808, #141414);
          color: #fff;
          font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
        }
        .register-card {
          width: 100%;
          max-width: 520px;
          background: rgba(17,17,17,0.92);
          border: 1px solid rgba(245,190,39,0.24);
          border-radius: 24px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.56);
          overflow: hidden;
        }
        .register-topbar {
          height: 3px;
          background: linear-gradient(90deg, transparent, #F5BE27, transparent);
        }
        .register-inner {
          padding: 34px 38px 40px;
        }
        .register-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: rgba(255,255,255,0.55);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          margin-bottom: 26px;
        }
        .register-back:hover { color: #F5BE27; }
        .register-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: 26px;
        }
        .register-logo-icon {
          width: 66px;
          height: 66px;
          border-radius: 18px;
          background: #F5BE27;
          overflow: hidden;
          display: grid;
          place-items: center;
          margin-bottom: 14px;
          box-shadow: 0 10px 26px rgba(245,190,39,0.28);
        }
        .register-logo-icon img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .register-brand {
          font-family: 'Bebas Neue', 'Impact', system-ui, sans-serif;
          font-size: 28px;
          letter-spacing: 0.12em;
          color: #fff;
          line-height: 1;
        }
        .register-brand-sub {
          margin-top: 5px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #F5BE27;
        }
        .register-title {
          font-family: 'Bebas Neue', 'Impact', system-ui, sans-serif;
          font-size: 34px;
          line-height: 1;
          text-align: center;
          margin: 0 0 8px;
          color: #fff;
        }
        .register-desc {
          max-width: 360px;
          margin: 0 auto 26px;
          color: rgba(255,255,255,0.55);
          font-size: 13px;
          line-height: 1.65;
          text-align: center;
        }
        .register-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .register-row {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .register-row.two {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }
        .register-label {
          display: flex;
          align-items: center;
          gap: 7px;
          color: rgba(255,255,255,0.66);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.11em;
          text-transform: uppercase;
        }
        .register-label i { color: #F5BE27; }
        .register-input {
          width: 100%;
          height: 48px;
          padding: 0 15px;
          background: rgba(255,255,255,0.045);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px;
          color: #fff;
          font: inherit;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
        }
        .register-input:focus {
          border-color: rgba(245,190,39,0.5);
          background: rgba(245,190,39,0.05);
          box-shadow: 0 0 0 3px rgba(245,190,39,0.08);
        }
        .register-alert {
          display: flex;
          gap: 10px;
          padding: 14px 16px;
          border-radius: 12px;
          font-size: 13px;
          line-height: 1.5;
          margin-bottom: 16px;
        }
        .register-alert.error {
          background: rgba(239,68,68,0.1);
          border: 1px solid rgba(239,68,68,0.28);
          color: #fca5a5;
        }
        .register-alert.success {
          background: rgba(245,158,11,0.1);
          border: 1px solid rgba(245,158,11,0.28);
          color: #fbbf24;
        }
        .register-submit {
          height: 52px;
          border: none;
          border-radius: 40px;
          background: #F5BE27;
          color: #0a0a0a;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: pointer;
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          box-shadow: 0 12px 30px rgba(245,190,39,0.22);
        }
        .register-submit:hover:not(:disabled) { background: #ffd15e; }
        .register-submit:disabled { opacity: 0.58; cursor: not-allowed; }
        .register-footer {
          margin-top: 24px;
          text-align: center;
          color: rgba(255,255,255,0.48);
          font-size: 13px;
        }
        .register-footer a {
          color: #F5BE27;
          font-weight: 800;
          text-decoration: none;
        }
        .register-pending {
          text-align: center;
          padding: 8px 0 0;
        }
        .register-pending i {
          font-size: 40px;
          color: #F5BE27;
          margin-bottom: 16px;
        }
        .register-pending h2 {
          font-size: 22px;
          margin-bottom: 8px;
          color: #fff;
        }
        .register-pending p {
          color: rgba(255,255,255,0.58);
          line-height: 1.7;
          font-size: 14px;
          margin-bottom: 22px;
        }
        .register-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .register-action {
          height: 46px;
          border-radius: 40px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
        }
        .register-action.gold { background: #F5BE27; color: #111; }
        .register-action.outline {
          border: 1px solid rgba(245,190,39,0.35);
          color: #F5BE27;
        }
        @media (max-width: 560px) {
          .register-inner { padding: 28px 22px 32px; }
          .register-row.two,
          .register-actions { grid-template-columns: 1fr; }
        }
      `}</style>

      <main className="register-page">
        <section className="register-card">
          <div className="register-topbar" />
          <div className="register-inner">
            <Link href="/" className="register-back">
              <i className="fas fa-arrow-left" />
              Volver al inicio
            </Link>

            <div className="register-logo">
              <div className="register-logo-icon">
                <img src="/imagenes/logo.png" alt="Logo Guerreros de Cristo" />
              </div>
              <div className="register-brand">INTEGRANTES GC</div>
              <div className="register-brand-sub">Solicitar Acceso</div>
            </div>

            {sent ? (
              <div className="register-pending">
                <i className="fas fa-clock" />
                <h1 className="register-title">Solicitud enviada</h1>
                <p>
                  Tu cuenta queda pendiente de aprobacion. Como el registro publico esta
                  protegido, un administrador debe crear o activar tu acceso.
                </p>
                <div className="register-actions">
                  <Link href="/auth/login" className="register-action gold">
                    <i className="fas fa-right-to-bracket" />
                    Iniciar sesion
                  </Link>
                  <a
                    href="https://wa.me/51993790722?text=Hola,%20quiero%20solicitar%20acceso%20al%20panel%20de%20Guerreros%20de%20Cristo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="register-action outline"
                  >
                    <i className="fab fa-whatsapp" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <>
                <h1 className="register-title">Unete al equipo</h1>
                <p className="register-desc">
                  Completa tus datos. Un administrador revisara tu solicitud y te dara acceso al panel.
                </p>

                {error && (
                  <div className="register-alert error">
                    <i className="fas fa-circle-exclamation" />
                    <span>{error}</span>
                  </div>
                )}

                <form className="register-form" onSubmit={handleSubmit}>
                  <div className="register-row">
                    <label className="register-label" htmlFor="name">
                      <i className="fas fa-user" />
                      Nombre completo
                    </label>
                    <input
                      className="register-input"
                      id="name"
                      type="text"
                      placeholder="Ej: Marco Medina"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                    />
                  </div>

                  <div className="register-row">
                    <label className="register-label" htmlFor="email">
                      <i className="fas fa-envelope" />
                      Correo electronico
                    </label>
                    <input
                      className="register-input"
                      id="email"
                      type="email"
                      placeholder="tu@correo.com"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                    />
                  </div>

                  <div className="register-row two">
                    <div className="register-row">
                      <label className="register-label" htmlFor="password">
                        <i className="fas fa-lock" />
                        Contrasena
                      </label>
                      <input
                        className="register-input"
                        id="password"
                        type="password"
                        placeholder="Minimo 6 caracteres"
                        minLength={6}
                        value={form.password}
                        onChange={(e) => handleChange("password", e.target.value)}
                        required
                      />
                    </div>

                    <div className="register-row">
                      <label className="register-label" htmlFor="confirmPassword">
                        <i className="fas fa-lock" />
                        Confirmar
                      </label>
                      <input
                        className="register-input"
                        id="confirmPassword"
                        type="password"
                        placeholder="Repite la contrasena"
                        value={form.confirmPassword}
                        onChange={(e) => handleChange("confirmPassword", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <button className="register-submit" type="submit" disabled={loading}>
                    {loading ? (
                      <>
                        <i className="fas fa-spinner fa-spin" />
                        Enviando
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane" />
                        Enviar solicitud
                      </>
                    )}
                  </button>
                </form>

                <div className="register-footer">
                  Ya tienes cuenta? <Link href="/auth/login">Iniciar sesion</Link>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
