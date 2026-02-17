import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { employeeAPI, leaveAPI } from "../utils/api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@300;400;500&display=swap');

  .db-page {
    --ink:#0d0d0d; --paper:#f5f0e8; --cream:#ede7d9;
    --gold:#b89a5e; --gold2:#d4b87a; --muted:#7a7060; --red:#b04040;
    min-height:100vh; background:var(--ink);
    font-family:'DM Sans',sans-serif;
    position:relative; overflow-x:hidden;
  }

  /* BG */
  .db-bg {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background:
      radial-gradient(ellipse 70% 50% at 10% 90%, rgba(184,154,94,0.13) 0%, transparent 55%),
      radial-gradient(ellipse 50% 60% at 90% 5%,  rgba(184,154,94,0.07) 0%, transparent 50%);
  }
  .db-grid {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background-image:
      linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px);
    background-size:52px 52px;
  }

  /* TOPBAR */
  .db-topbar {
    position:sticky; top:0; z-index:10;
    display:flex; align-items:center; justify-content:space-between;
    padding:0 2.5rem; height:64px;
    background:rgba(13,13,13,0.85);
    backdrop-filter:blur(12px);
    border-bottom:1px solid rgba(184,154,94,0.12);
  }
  .db-logo {
    font-family:'Cormorant Garamond',serif;
    font-size:1.5rem; font-weight:300; color:var(--paper);
    letter-spacing:-0.01em;
  }
  .db-logo em { font-style:italic; color:var(--gold); }
  .db-topbar-right { display:flex; align-items:center; gap:1rem; }
  .db-greeting {
    font-size:0.78rem; letter-spacing:0.1em; color:rgba(245,240,232,0.5);
    text-transform:uppercase;
  }
  .db-logout {
    padding:0.5rem 1.2rem;
    background:transparent; color:var(--gold);
    border:1px solid rgba(184,154,94,0.35);
    font-family:'DM Sans',sans-serif; font-size:0.72rem;
    letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px;
    transition:background 0.25s, color 0.25s, border-color 0.25s;
  }
  .db-logout:hover {
    background:var(--gold); color:var(--ink); border-color:var(--gold);
  }

  /* CONTENT */
  .db-content {
    position:relative; z-index:1;
    max-width:1100px; margin:0 auto;
    padding:3rem 2rem 4rem;
  }

  /* HERO */
  .db-hero { margin-bottom:3rem; }
  .db-hero-eyebrow {
    font-size:0.7rem; letter-spacing:0.28em; text-transform:uppercase;
    color:var(--gold); margin:0 0 0.5rem;
  }
  .db-hero-title {
    font-family:'Cormorant Garamond',serif;
    font-size:2.8rem; font-weight:300; color:var(--paper);
    line-height:1.1; margin:0 0 0.5rem;
  }
  .db-hero-title em { font-style:italic; color:var(--gold); }
  .db-hero-sub { font-size:0.82rem; color:rgba(245,240,232,0.4); font-weight:300; }

  /* DIVIDER */
  .db-divider {
    height:1px;
    background:linear-gradient(90deg,transparent,rgba(184,154,94,0.25),transparent);
    margin:0 0 2.5rem;
  }

  /* SECTION LABEL */
  .db-section-label {
    font-size:0.66rem; letter-spacing:0.25em; text-transform:uppercase;
    color:rgba(184,154,94,0.6); margin:0 0 1.2rem;
  }

  /* MENU CARDS */
  .db-menu-grid {
    display:grid;
    grid-template-columns:repeat(auto-fill, minmax(220px, 1fr));
    gap:1rem; margin-bottom:3rem;
  }
  .db-menu-card {
    background:rgba(245,240,232,0.03);
    border:1px solid rgba(184,154,94,0.12);
    border-radius:3px; padding:1.8rem 1.5rem;
    cursor:pointer;
    transition:background 0.25s, border-color 0.25s, transform 0.2s;
    position:relative; overflow:hidden;
  }
  .db-menu-card::before {
    content:''; position:absolute; top:0; left:0; right:0; height:2px;
    background:linear-gradient(90deg, transparent, var(--gold), transparent);
    opacity:0; transition:opacity 0.3s;
  }
  .db-menu-card:hover { background:rgba(184,154,94,0.06); border-color:rgba(184,154,94,0.3); transform:translateY(-2px); }
  .db-menu-card:hover::before { opacity:1; }
  .db-card-icon { font-size:1.8rem; margin-bottom:0.9rem; display:block; }
  .db-card-title {
    font-family:'Cormorant Garamond',serif;
    font-size:1.2rem; font-weight:300; color:var(--paper);
    margin:0 0 0.3rem;
  }
  .db-card-arrow {
    font-size:0.7rem; letter-spacing:0.15em; text-transform:uppercase;
    color:rgba(184,154,94,0.5); margin:0;
  }

  /* STATS */
  .db-stats-grid {
    display:grid; grid-template-columns:repeat(auto-fill, minmax(200px,1fr));
    gap:1rem;
  }
  .db-stat-card {
    background:rgba(245,240,232,0.03);
    border:1px solid rgba(184,154,94,0.1);
    border-radius:3px; padding:1.5rem 1.8rem;
    position:relative;
  }
  .db-stat-card::after {
    content:''; position:absolute; bottom:0; left:1.8rem; right:1.8rem;
    height:1px; background:linear-gradient(90deg,var(--gold),transparent);
    opacity:0.3;
  }
  .db-stat-label {
    font-size:0.66rem; letter-spacing:0.2em; text-transform:uppercase;
    color:var(--muted); margin:0 0 0.7rem;
  }
  .db-stat-number {
    font-family:'Cormorant Garamond',serif;
    font-size:3rem; font-weight:300; color:var(--paper);
    line-height:1; margin:0;
  }
  .db-stat-number span { font-size:1rem; color:var(--gold); margin-left:0.3rem; }
`;

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalEmployees: 0, pendingLeaves: 0 });

  useEffect(() => { fetchStats(); }, []);

  // ── ORIGINAL LOGIC (untouched) ──
  const fetchStats = async () => {
    try {
      const employeesRes = await employeeAPI.getAll();
      const totalEmployees = Array.isArray(employeesRes.data) ? employeesRes.data.length : 0;
      const leavesRes = await leaveAPI.getAll();
      const pendingLeaves = Array.isArray(leavesRes.data)
        ? leavesRes.data.filter((leave) => leave.status === "pending").length : 0;
      setStats({ totalEmployees, pendingLeaves });
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const handleLogout = () => { logout(); navigate("/login"); };

  const menuItems = [
    { id: 1, title: "My Profile",      icon: "👤", path: "/profile" },
    { id: 2, title: "Employees",        icon: "👥", path: "/employees" },
    { id: 3, title: "Leave Requests",   icon: "📋", path: "/leaves" },
    { id: 4, title: "Payroll",          icon: "💰", path: "/payroll" },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="db-page">
        <div className="db-bg" />
        <div className="db-grid" />

        {/* TOPBAR */}
        <header className="db-topbar">
          <div className="db-logo">HR <em>Portal</em></div>
          <div className="db-topbar-right">
            <span className="db-greeting">{user?.name}</span>
            <button className="db-logout" onClick={handleLogout}>Logout</button>
          </div>
        </header>

        <main className="db-content">
          {/* HERO */}
          <div className="db-hero">
            <p className="db-hero-eyebrow">Dashboard</p>
            <h1 className="db-hero-title">Welcome back, <em>{user?.name}</em></h1>
            <p className="db-hero-sub">Here's what's happening today</p>
          </div>

          <div className="db-divider" />

          {/* MENU CARDS */}
          <p className="db-section-label">Navigation</p>
          <div className="db-menu-grid">
            {menuItems.map((item) => (
              <div key={item.id} className="db-menu-card" onClick={() => navigate(item.path)}>
                <span className="db-card-icon">{item.icon}</span>
                <h3 className="db-card-title">{item.title}</h3>
                <p className="db-card-arrow">Open →</p>
              </div>
            ))}
          </div>

          <div className="db-divider" />

          {/* STATS */}
          <p className="db-section-label">Quick Stats</p>
          <div className="db-stats-grid">
            <div className="db-stat-card">
              <p className="db-stat-label">Total Employees</p>
              <p className="db-stat-number">{stats.totalEmployees}<span>people</span></p>
            </div>
            <div className="db-stat-card">
              <p className="db-stat-label">Pending Leaves</p>
              <p className="db-stat-number">{stats.pendingLeaves}<span>requests</span></p>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;