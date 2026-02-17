import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { authAPI } from "../utils/api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@300;400;500&display=swap');

  .sx-page {
    --ink:   #0d0d0d; --paper: #f5f0e8; --cream: #ede7d9;
    --gold:  #b89a5e; --gold2: #d4b87a; --red: #b04040;
    --muted: #7a7060; --green: #4a7c59;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
    background: var(--ink);
    position: relative;
    overflow: hidden;
    padding: 2rem;
  }

  /* ── BACKGROUND ── */
  .sx-bg {
    position: absolute; inset: 0; z-index: 0;
    background:
      radial-gradient(ellipse 70% 60% at 15% 85%, rgba(184,154,94,0.14) 0%, transparent 55%),
      radial-gradient(ellipse 55% 70% at 85% 10%, rgba(184,154,94,0.08) 0%, transparent 50%),
      radial-gradient(ellipse 40% 40% at 50% 50%, rgba(184,154,94,0.04) 0%, transparent 60%);
  }
  .sx-grid {
    position: absolute; inset: 0; z-index: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px);
    background-size: 52px 52px;
  }
  .sx-orb {
    position: absolute; top: -160px; right: -160px; z-index: 0;
    width: 500px; height: 500px; border-radius: 50%;
    border: 1px solid rgba(184,154,94,0.1);
    animation: sx-spin 35s linear infinite;
  }
  .sx-orb::after {
    content: ''; position: absolute; inset: 50px; border-radius: 50%;
    border: 1px solid rgba(184,154,94,0.06);
  }
  .sx-orb2 {
    position: absolute; bottom: -100px; left: -100px; z-index: 0;
    width: 320px; height: 320px; border-radius: 50%;
    border: 1px solid rgba(184,154,94,0.07);
    animation: sx-spin 22s linear infinite reverse;
  }
  @keyframes sx-spin { to { transform: rotate(360deg); } }

  /* ── CARD ── */
  .sx-card {
    position: relative; z-index: 1;
    width: 100%; max-width: 520px;
    background: var(--paper);
    border-radius: 4px;
    overflow: hidden;
    box-shadow:
      0 0 0 1px rgba(184,154,94,0.15),
      0 32px 80px rgba(0,0,0,0.55),
      0 8px 24px rgba(0,0,0,0.3);
  }

  .sx-card-bar {
    height: 3px;
    background: linear-gradient(90deg, transparent, var(--gold), var(--gold2), var(--gold), transparent);
  }

  .sx-card-body { padding: 2.8rem 3rem 2.5rem; }

  /* ── HEADER ── */
  .sx-header {
    margin-bottom: 2rem;
    display: flex; flex-direction: column;
    align-items: center; text-align: center;
  }
  .sx-eyebrow {
    font-size: 0.68rem; letter-spacing: 0.28em; text-transform: uppercase;
    color: var(--gold); margin: 0 0 0.55rem;
  }
  .sx-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 2.4rem; font-weight: 300;
    color: var(--ink); line-height: 1.1; margin: 0 0 0.5rem;
  }
  .sx-title em { font-style: italic; color: var(--gold); }
  .sx-subtitle { font-size: 0.8rem; color: var(--muted); font-weight: 300; margin: 0; }

  /* progress dots */
  .sx-progress { display: flex; gap: 0.45rem; margin-top: 1.2rem; }
  .sx-prog-dot {
    width: 28px; height: 3px; border-radius: 2px;
    background: rgba(13,13,13,0.1);
    transition: background 0.35s ease;
  }
  .sx-prog-dot.active { background: var(--gold); }

  /* divider */
  .sx-hdivider {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(184,154,94,0.3), transparent);
    margin: 0 0 2rem;
  }

  /* ── TWO-COLUMN ROW ── */
  .sx-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0 1.2rem; }

  /* ── FIELDS ── */
  .sx-field { position: relative; margin-bottom: 1.2rem; }
  .sx-label {
    display: block; font-size: 0.66rem; letter-spacing: 0.18em;
    text-transform: uppercase; color: var(--muted); margin-bottom: 0.4rem;
    font-weight: 500; transition: color 0.2s;
  }
  .sx-field:focus-within .sx-label { color: var(--gold); }
  .sx-input-wrap { position: relative; }
  .sx-input {
    width: 100%; padding: 0.78rem 2.4rem 0.78rem 2.6rem;
    background: var(--cream); border: 1px solid transparent;
    border-bottom-color: rgba(13,13,13,0.14);
    font-family: 'DM Sans', sans-serif; font-size: 0.875rem; color: var(--ink);
    outline: none;
    transition: border-color 0.25s, background 0.25s, box-shadow 0.25s;
    box-sizing: border-box; border-radius: 2px;
  }
  .sx-input::placeholder { color: rgba(122,112,96,0.45); }
  .sx-input:focus {
    background: #fff; border-color: var(--gold);
    box-shadow: 0 4px 16px rgba(184,154,94,0.1);
  }
  .sx-input.valid { border-color: rgba(74,124,89,0.35); background: #fff; }

  .sx-icon {
    position: absolute; left: 0.78rem; top: 50%;
    transform: translateY(-50%); color: var(--muted);
    width: 14px; height: 14px; pointer-events: none; transition: color 0.2s;
  }
  .sx-field:focus-within .sx-icon { color: var(--gold); }

  .sx-check {
    position: absolute; right: 0.78rem; top: 50%;
    transform: translateY(-50%); color: var(--green);
    width: 13px; height: 13px; opacity: 0; transition: opacity 0.25s;
  }
  .sx-check.show { opacity: 1; }

  /* strength */
  .sx-strength {
    margin-top: 0.35rem; height: 2px;
    background: rgba(13,13,13,0.08); border-radius: 2px; overflow: hidden;
  }
  .sx-strength-fill { height: 100%; border-radius: 2px; transition: width 0.4s, background 0.4s; }
  .sx-strength-label {
    font-size: 0.62rem; color: var(--muted);
    letter-spacing: 0.1em; text-transform: uppercase;
    margin-top: 0.25rem; text-align: right;
  }

  .sx-sep { height: 1px; background: rgba(13,13,13,0.07); margin: 0.2rem 0 1.2rem; }

  /* ── ERROR ── */
  .sx-error {
    display: flex; align-items: center; gap: 0.5rem;
    background: rgba(176,64,64,0.07); border: 1px solid rgba(176,64,64,0.18);
    border-radius: 2px; padding: 0.6rem 0.85rem;
    font-size: 0.78rem; color: var(--red); margin-bottom: 1.2rem;
    animation: sx-shake 0.35s ease;
  }
  @keyframes sx-shake {
    0%,100% { transform: translateX(0); }
    25%      { transform: translateX(-5px); }
    75%      { transform: translateX(5px); }
  }

  /* ── BUTTON ── */
  .sx-btn {
    width: 100%; padding: 0.95rem; background: var(--ink); color: var(--paper);
    border: none; font-family: 'DM Sans', sans-serif; font-size: 0.76rem;
    font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase;
    cursor: pointer; position: relative; overflow: hidden;
    transition: background 0.3s; border-radius: 2px;
  }
  .sx-btn::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(90deg, transparent, rgba(184,154,94,0.22), transparent);
    transform: translateX(-100%); transition: transform 0.55s ease;
  }
  .sx-btn:hover:not(:disabled) { background: #1c1c1c; }
  .sx-btn:hover::after { transform: translateX(100%); }
  .sx-btn:disabled { opacity: 0.55; cursor: not-allowed; }
  .sx-btn-inner { display: flex; align-items: center; justify-content: center; gap: 0.55rem; }
  .sx-spinner {
    width: 13px; height: 13px;
    border: 2px solid rgba(245,240,232,0.25);
    border-top-color: var(--paper); border-radius: 50%;
    animation: sx-rotate 0.7s linear infinite;
  }
  @keyframes sx-rotate { to { transform: rotate(360deg); } }

  /* ── FOOTER ── */
  .sx-footer { margin-top: 1.4rem; text-align: center; font-size: 0.78rem; color: var(--muted); }
  .sx-footer a {
    color: var(--gold); text-decoration: none; font-weight: 500;
    border-bottom: 1px solid transparent; transition: border-color 0.2s;
  }
  .sx-footer a:hover { border-bottom-color: var(--gold); }

  /* ── RESPONSIVE ── */
  @media (max-width: 560px) {
    .sx-page { padding: 1rem; }
    .sx-card-body { padding: 2rem 1.5rem; }
    .sx-row { grid-template-columns: 1fr; gap: 0; }
    .sx-title { font-size: 2rem; }
  }
`;

/* password strength helper */
const getStrength = (pwd) => {
  if (!pwd) return { width: "0%", color: "transparent", label: "" };
  let score = 0;
  if (pwd.length >= 6)  score++;
  if (pwd.length >= 10) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd))  score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  const map = [
    { width: "20%",  color: "#b04040", label: "Weak" },
    { width: "40%",  color: "#c87941", label: "Fair" },
    { width: "60%",  color: "#b8a040", label: "Good" },
    { width: "80%",  color: "#6a9a4a", label: "Strong" },
    { width: "100%", color: "#4a7c59", label: "Excellent" },
  ];
  return map[score - 1] || { width: "0%", color: "transparent", label: "" };
};

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  // ── ORIGINAL LOGIC (untouched) ──
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 3) {
      setError("Name must be at least 3 characters");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("Invalid email address");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const response = await authAPI.signup({ name, email, password });
      navigate("/login");
    } catch (err) {
      const serverMsg = err.response?.data?.message;
      setError(serverMsg || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const strength     = getStrength(password);
  const nameValid    = name.trim().length >= 3;
  const emailValid   = emailRegex.test(email);
  const pwValid      = password.length >= 6;
  const confirmValid = confirmPassword && password === confirmPassword;
  const stepsCount   = [nameValid, emailValid, pwValid, confirmValid].filter(Boolean).length;

  return (
    <>
      <style>{styles}</style>

      <div className="sx-page">
        {/* background layers */}
        <div className="sx-bg" />
        <div className="sx-grid" />
        <div className="sx-orb" />
        <div className="sx-orb2" />

        {/* ── CENTERED CARD ── */}
        <div className="sx-card">
          <div className="sx-card-bar" />

          <div className="sx-card-body">

            {/* Header */}
            <div className="sx-header">
              <p className="sx-eyebrow">New Account</p>
              <h2 className="sx-title">Create your <em>account</em></h2>
              <p className="sx-subtitle">Fill in the details below to get started</p>
              <div className="sx-progress">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={`sx-prog-dot${i < stepsCount ? " active" : ""}`} />
                ))}
              </div>
            </div>

            <div className="sx-hdivider" />

            <form onSubmit={handleSubmit}>

              {/* Row: Name + Email */}
              <div className="sx-row">

                {/* Full Name */}
                <div className="sx-field">
                  <label className="sx-label" htmlFor="sx-name">Full Name</label>
                  <div className="sx-input-wrap">
                    <svg className="sx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                    </svg>
                    <input
                      id="sx-name"
                      className={`sx-input${nameValid ? " valid" : ""}`}
                      type="text"
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                    <svg className={`sx-check${nameValid ? " show" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>

                {/* Email */}
                <div className="sx-field">
                  <label className="sx-label" htmlFor="sx-email">Email</label>
                  <div className="sx-input-wrap">
                    <svg className="sx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M2 7l10 7 10-7" />
                    </svg>
                    <input
                      id="sx-email"
                      className={`sx-input${emailValid ? " valid" : ""}`}
                      type="email"
                      placeholder="you@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <svg className={`sx-check${emailValid ? " show" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </div>

              </div>

              <div className="sx-sep" />

              {/* Password */}
              <div className="sx-field">
                <label className="sx-label" htmlFor="sx-password">Password</label>
                <div className="sx-input-wrap">
                  <svg className="sx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                  <input
                    id="sx-password"
                    className={`sx-input${pwValid ? " valid" : ""}`}
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <svg className={`sx-check${pwValid ? " show" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                {password && (
                  <>
                    <div className="sx-strength">
                      <div className="sx-strength-fill" style={{ width: strength.width, background: strength.color }} />
                    </div>
                    <p className="sx-strength-label" style={{ color: strength.color }}>{strength.label}</p>
                  </>
                )}
              </div>

              {/* Confirm Password */}
              <div className="sx-field">
                <label className="sx-label" htmlFor="sx-confirm">Confirm Password</label>
                <div className="sx-input-wrap">
                  <svg className="sx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <input
                    id="sx-confirm"
                    className={`sx-input${confirmValid ? " valid" : ""}`}
                    type="password"
                    placeholder="Repeat your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                  <svg className={`sx-check${confirmValid ? " show" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="sx-error">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {error}
                </div>
              )}

              <button type="submit" className="sx-btn" disabled={loading}>
                <span className="sx-btn-inner">
                  {loading && <span className="sx-spinner" />}
                  {loading ? "Creating account…" : "Create account"}
                </span>
              </button>

            </form>

            <p className="sx-footer">
              Already have an account?{" "}
              <a href="/login">Login here</a>
            </p>

          </div>
        </div>

      </div>
    </>
  );
};

export default Signup;