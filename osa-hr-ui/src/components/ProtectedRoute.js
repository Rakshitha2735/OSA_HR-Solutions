import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@300;400;500&display=swap');

  .pr-loading-page {
    --ink:#0d0d0d; --paper:#f5f0e8; --gold:#b89a5e; --muted:#7a7060;
    min-height:100vh; background:var(--ink);
    display:flex; align-items:center; justify-content:center;
    font-family:'DM Sans',sans-serif; position:relative; overflow:hidden;
  }
  .pr-loading-bg {
    position:absolute; inset:0;
    background:
      radial-gradient(ellipse 60% 50% at 20% 80%, rgba(184,154,94,0.1) 0%, transparent 55%),
      radial-gradient(ellipse 40% 50% at 80% 15%, rgba(184,154,94,0.06) 0%, transparent 50%);
  }
  .pr-loading-grid {
    position:absolute; inset:0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size:52px 52px;
  }
  .pr-loading-inner {
    position:relative; z-index:1;
    display:flex; flex-direction:column;
    align-items:center; gap:1.4rem;
  }
  .pr-loading-logo {
    font-family:'Cormorant Garamond',serif;
    font-size:2rem; font-weight:300; color:var(--paper);
  }
  .pr-loading-logo em { font-style:italic; color:var(--gold); }
  .pr-spinner {
    width:28px; height:28px;
    border:1.5px solid rgba(184,154,94,0.2);
    border-top-color:var(--gold);
    border-radius:50%;
    animation:pr-spin 0.9s linear infinite;
  }
  @keyframes pr-spin { to { transform:rotate(360deg); } }
  .pr-loading-text {
    font-size:0.68rem; letter-spacing:0.25em; text-transform:uppercase;
    color:rgba(122,112,96,0.7);
  }
`;

// ── ORIGINAL LOGIC (untouched) ──
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <>
        <style>{styles}</style>
        <div className="pr-loading-page">
          <div className="pr-loading-bg" />
          <div className="pr-loading-grid" />
          <div className="pr-loading-inner">
            <div className="pr-loading-logo">HR <em>Portal</em></div>
            <div className="pr-spinner" />
            <p className="pr-loading-text">Authenticating</p>
          </div>
        </div>
      </>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;