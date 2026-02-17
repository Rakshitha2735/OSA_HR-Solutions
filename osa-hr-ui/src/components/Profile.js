import React, { useState, useEffect, useContext, useCallback } from "react";
import { AuthContext } from "../context/AuthContext";
import { profileAPI } from "../utils/api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@300;400;500&display=swap');

  .pf-page {
    --ink:#0d0d0d; --paper:#f5f0e8; --cream:#ede7d9;
    --gold:#b89a5e; --gold2:#d4b87a; --muted:#7a7060;
    --red:#b04040; --green:#4a7c59;
    min-height:100vh; background:var(--ink);
    font-family:'DM Sans',sans-serif; position:relative;
  }
  .pf-bg {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background:
      radial-gradient(ellipse 65% 50% at 10% 90%, rgba(184,154,94,0.11) 0%, transparent 55%),
      radial-gradient(ellipse 45% 55% at 90% 5%,  rgba(184,154,94,0.06) 0%, transparent 50%);
  }
  .pf-grid {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size:52px 52px;
  }

  /* TOPBAR */
  .pf-topbar {
    position:sticky; top:0; z-index:10;
    display:flex; align-items:center; gap:1.5rem;
    padding:0 2.5rem; height:64px;
    background:rgba(13,13,13,0.9); backdrop-filter:blur(12px);
    border-bottom:1px solid rgba(184,154,94,0.12);
  }
  .pf-logo { font-family:'Cormorant Garamond',serif; font-size:1.4rem; font-weight:300; color:var(--paper); }
  .pf-logo em { font-style:italic; color:var(--gold); }
  .pf-breadcrumb { font-size:0.7rem; letter-spacing:0.18em; text-transform:uppercase; color:rgba(184,154,94,0.5); }
  .pf-breadcrumb::before { content:'/ '; }

  /* CONTENT */
  .pf-content { position:relative; z-index:1; max-width:820px; margin:0 auto; padding:3rem 2rem 4rem; }

  /* LOADING STATE */
  .pf-loading-state { text-align:center; padding:4rem; font-size:0.82rem; color:var(--muted); letter-spacing:0.1em; }

  /* PROFILE HERO */
  .pf-hero {
    display:flex; align-items:center; justify-content:space-between;
    margin-bottom:2.5rem; flex-wrap:wrap; gap:1.5rem;
  }
  .pf-hero-left { display:flex; align-items:center; gap:1.5rem; }
  .pf-avatar {
    width:64px; height:64px; border-radius:50%;
    background:rgba(184,154,94,0.1);
    border:1px solid rgba(184,154,94,0.25);
    display:flex; align-items:center; justify-content:center;
    font-family:'Cormorant Garamond',serif;
    font-size:1.8rem; font-weight:300; color:var(--gold);
    flex-shrink:0;
  }
  .pf-hero-info {}
  .pf-hero-eyebrow { font-size:0.68rem; letter-spacing:0.28em; text-transform:uppercase; color:var(--gold); margin:0 0 0.3rem; }
  .pf-hero-name { font-family:'Cormorant Garamond',serif; font-size:2rem; font-weight:300; color:var(--paper); margin:0 0 0.2rem; line-height:1; }
  .pf-hero-name em { font-style:italic; color:var(--gold); }
  .pf-hero-sub { font-size:0.78rem; color:rgba(245,240,232,0.4); font-weight:300; margin:0; }

  /* EDIT BUTTON */
  .pf-btn-edit {
    padding:0.6rem 1.3rem; background:transparent; color:var(--gold);
    border:1px solid rgba(184,154,94,0.35); font-family:'DM Sans',sans-serif;
    font-size:0.72rem; font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.25s, border-color 0.25s;
  }
  .pf-btn-edit:hover { background:rgba(184,154,94,0.08); border-color:var(--gold); }

  /* ALERTS */
  .pf-alert {
    display:flex; align-items:center; gap:0.5rem;
    padding:0.65rem 1rem; border-radius:2px;
    font-size:0.8rem; margin-bottom:1.5rem;
  }
  .pf-alert-error { background:rgba(176,64,64,0.07); border:1px solid rgba(176,64,64,0.2); color:#cc6060; }
  .pf-alert-success { background:rgba(74,124,89,0.08); border:1px solid rgba(74,124,89,0.25); color:#6aaa7a; }

  /* DIVIDER */
  .pf-divider { height:1px; background:linear-gradient(90deg,transparent,rgba(184,154,94,0.2),transparent); margin-bottom:2rem; }

  /* FORM CARD */
  .pf-card { background:rgba(245,240,232,0.03); border:1px solid rgba(184,154,94,0.1); border-radius:3px; overflow:hidden; }
  .pf-card-top-bar { height:2px; background:linear-gradient(90deg,transparent,var(--gold),var(--gold2),var(--gold),transparent); }
  .pf-card-body { padding:2rem 2.5rem; }
  .pf-section-label { font-size:0.64rem; letter-spacing:0.22em; text-transform:uppercase; color:rgba(184,154,94,0.5); margin:0 0 1.5rem; }

  /* FORM GRID */
  .pf-form-grid { display:grid; grid-template-columns:1fr 1fr; gap:1rem 1.5rem; margin-bottom:1.2rem; }
  .pf-form-grid.full { grid-template-columns:1fr; }
  .pf-field { display:flex; flex-direction:column; }
  .pf-field-label {
    font-size:0.64rem; letter-spacing:0.18em; text-transform:uppercase;
    color:var(--muted); margin-bottom:0.4rem; font-weight:500; transition:color 0.2s;
  }
  .pf-field.active .pf-field-label,
  .pf-field:focus-within .pf-field-label { color:var(--gold); }

  .pf-input, .pf-textarea {
    padding:0.75rem 1rem; background:rgba(237,231,217,0.08);
    border:1px solid transparent; border-bottom-color:rgba(245,240,232,0.12);
    font-family:'DM Sans',sans-serif; font-size:0.875rem; color:var(--paper);
    outline:none; border-radius:2px;
    transition:border-color 0.25s, background 0.25s, box-shadow 0.25s;
  }
  .pf-input::placeholder, .pf-textarea::placeholder { color:rgba(122,112,96,0.5); }
  .pf-input:focus, .pf-textarea:focus {
    background:rgba(237,231,217,0.12); border-color:var(--gold);
    box-shadow:0 4px 16px rgba(184,154,94,0.08);
  }
  .pf-input:disabled, .pf-textarea:disabled {
    background:rgba(237,231,217,0.04); border-bottom-color:rgba(245,240,232,0.06);
    color:rgba(245,240,232,0.4); cursor:not-allowed;
  }
  .pf-textarea { resize:vertical; min-height:90px; }

  /* DISABLED EMAIL TAG */
  .pf-locked-tag {
    display:inline-block; font-size:0.58rem; letter-spacing:0.12em;
    text-transform:uppercase; color:rgba(184,154,94,0.4);
    border:1px solid rgba(184,154,94,0.15); padding:0.1rem 0.5rem;
    border-radius:2px; margin-left:0.6rem; vertical-align:middle;
  }

  /* ACTIONS */
  .pf-form-actions { display:flex; gap:0.75rem; margin-top:2rem; padding-top:1.5rem; border-top:1px solid rgba(245,240,232,0.06); }
  .pf-btn-save {
    padding:0.75rem 1.8rem; background:var(--gold); color:var(--ink);
    border:none; font-family:'DM Sans',sans-serif; font-size:0.72rem;
    font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.25s;
  }
  .pf-btn-save:hover:not(:disabled) { background:var(--gold2); }
  .pf-btn-save:disabled { opacity:0.55; cursor:not-allowed; }
  .pf-btn-cancel {
    padding:0.75rem 1.6rem; background:transparent; color:var(--muted);
    border:1px solid rgba(122,112,96,0.3); font-family:'DM Sans',sans-serif;
    font-size:0.72rem; font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:border-color 0.25s, color 0.25s;
  }
  .pf-btn-cancel:hover:not(:disabled) { border-color:var(--muted); color:var(--paper); }
  .pf-btn-cancel:disabled { opacity:0.4; cursor:not-allowed; }

  @media(max-width:640px) {
    .pf-form-grid { grid-template-columns:1fr; }
    .pf-hero { flex-direction:column; align-items:flex-start; }
  }
`;

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    name: user?.name || "", email: user?.email || "",
    phone: "", department: "", position: "", address: "", bio: "",
  });

  // ── ORIGINAL LOGIC (untouched) ──
  const fetchProfile = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true); setError("");
      const response = await profileAPI.getProfile(user.id || undefined);
      setFormData({
        name: response.data.name || "", email: response.data.email || "",
        phone: response.data.phone || "", department: response.data.department || "",
        position: response.data.position || "", address: response.data.address || "",
        bio: response.data.bio || "",
      });
    } catch (error) {
      console.error("Error fetching profile:", error);
      setFormData({ name: user?.name || "", email: user?.email || "", phone: "", department: "", position: "", address: "", bio: "" });
    } finally { setLoading(false); }
  }, [user?.id, user]);

  useEffect(() => { if (user?.id) { fetchProfile(); } }, [fetchProfile, user?.id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log("[Profile] User object:", user);
      console.log("[Profile] user.id value:", user?.id, "type:", typeof user?.id);
      if (!user) { setError("Not logged in. Please log in again."); return; }
      setError(""); setSuccess(""); setLoading(true);
      console.log("[Profile] Updating profile for user ID:", user.id || "using token-based /me endpoint");
      console.log("[Profile] Form data being sent:", formData);
      const response = await profileAPI.updateProfile(user.id || undefined, formData);
      console.log("[Profile] Profile updated successfully:", response.data);
      setSuccess("Profile updated successfully!"); setEditing(false);
    } catch (error) {
      console.error("[Profile] Update error:", error);
      console.error("[Profile] Error response data:", error.response?.data);
      console.error("[Profile] Error status:", error.response?.status);
      setError(error.message || "Failed to update profile");
    } finally { setLoading(false); }
  };

  const handleCancel = () => { setEditing(false); setError(""); setSuccess(""); fetchProfile(); };

  const initials = (formData.name || user?.name || "U")
    .split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  if (loading && !editing) {
    return (
      <>
        <style>{styles}</style>
        <div className="pf-page">
          <div className="pf-bg" /><div className="pf-grid" />
          <header className="pf-topbar">
            <div className="pf-logo">HR <em>Portal</em></div>
            <span className="pf-breadcrumb">Profile</span>
          </header>
          <div className="pf-content">
            <p className="pf-loading-state">Loading profile…</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>
      <div className="pf-page">
        <div className="pf-bg" /><div className="pf-grid" />

        <header className="pf-topbar">
          <div className="pf-logo">HR <em>Portal</em></div>
          <span className="pf-breadcrumb">Profile</span>
        </header>

        <main className="pf-content">
          {/* HERO */}
          <div className="pf-hero">
            <div className="pf-hero-left">
              <div className="pf-avatar">{initials}</div>
              <div className="pf-hero-info">
                <p className="pf-hero-eyebrow">My Profile</p>
                <h2 className="pf-hero-name"><em>{formData.name || user?.name}</em></h2>
                <p className="pf-hero-sub">{formData.position || "No position set"} {formData.department ? `· ${formData.department}` : ""}</p>
              </div>
            </div>
            {!editing && (
              <button className="pf-btn-edit" onClick={() => setEditing(true)}>Edit Profile</button>
            )}
          </div>

          <div className="pf-divider" />

          {/* ALERTS */}
          {error && (
            <div className="pf-alert pf-alert-error">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {error}
            </div>
          )}
          {success && (
            <div className="pf-alert pf-alert-success">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {success}
            </div>
          )}

          {/* FORM CARD */}
          <div className="pf-card">
            <div className="pf-card-top-bar" />
            <div className="pf-card-body">
              <p className="pf-section-label">Personal Information</p>

              <form onSubmit={handleSubmit}>
                {/* Name + Email */}
                <div className="pf-form-grid">
                  <div className="pf-field">
                    <label className="pf-field-label">Full Name</label>
                    <input className="pf-input" type="text" name="name" value={formData.name}
                      onChange={handleInputChange} disabled={!editing} required />
                  </div>
                  <div className="pf-field">
                    <label className="pf-field-label">
                      Email <span className="pf-locked-tag">Locked</span>
                    </label>
                    <input className="pf-input" type="email" name="email" value={formData.email}
                      onChange={handleInputChange} disabled={true} />
                  </div>
                </div>

                {/* Phone + Position */}
                <div className="pf-form-grid">
                  <div className="pf-field">
                    <label className="pf-field-label">Phone</label>
                    <input className="pf-input" type="tel" name="phone" value={formData.phone}
                      onChange={handleInputChange} disabled={!editing} placeholder="Enter your phone number" />
                  </div>
                  <div className="pf-field">
                    <label className="pf-field-label">Position</label>
                    <input className="pf-input" type="text" name="position" value={formData.position}
                      onChange={handleInputChange} disabled={!editing} placeholder="Enter your job position" />
                  </div>
                </div>

                {/* Department + Address */}
                <div className="pf-form-grid">
                  <div className="pf-field">
                    <label className="pf-field-label">Department</label>
                    <input className="pf-input" type="text" name="department" value={formData.department}
                      onChange={handleInputChange} disabled={!editing} placeholder="Enter your department" />
                  </div>
                  <div className="pf-field">
                    <label className="pf-field-label">Address</label>
                    <input className="pf-input" type="text" name="address" value={formData.address}
                      onChange={handleInputChange} disabled={!editing} placeholder="Enter your address" />
                  </div>
                </div>

                {/* Bio */}
                <div className="pf-form-grid full">
                  <div className="pf-field">
                    <label className="pf-field-label">Bio</label>
                    <textarea className="pf-textarea" name="bio" value={formData.bio}
                      onChange={handleInputChange} disabled={!editing} placeholder="Enter your bio" rows="4" />
                  </div>
                </div>

                {editing && (
                  <div className="pf-form-actions">
                    <button type="submit" className="pf-btn-save" disabled={loading}>
                      {loading ? "Saving…" : "Save Changes"}
                    </button>
                    <button type="button" className="pf-btn-cancel" onClick={handleCancel} disabled={loading}>
                      Cancel
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Profile;