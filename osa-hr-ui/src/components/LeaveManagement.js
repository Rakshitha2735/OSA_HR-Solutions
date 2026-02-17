import React, { useState, useEffect, useContext } from "react";
import { leaveAPI } from "../utils/api";
import { AuthContext } from "../context/AuthContext";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@300;400;500&display=swap');

  .lm-page {
    --ink:#0d0d0d; --paper:#f5f0e8; --cream:#ede7d9;
    --gold:#b89a5e; --gold2:#d4b87a; --muted:#7a7060;
    --red:#b04040; --green:#4a7c59; --amber:#b8821a;
    min-height:100vh; background:var(--ink);
    font-family:'DM Sans',sans-serif; position:relative;
  }
  .lm-bg {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background:
      radial-gradient(ellipse 65% 50% at 10% 90%, rgba(184,154,94,0.11) 0%, transparent 55%),
      radial-gradient(ellipse 45% 55% at 90% 5%,  rgba(184,154,94,0.06) 0%, transparent 50%);
  }
  .lm-grid {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size:52px 52px;
  }

  /* TOPBAR */
  .lm-topbar {
    position:sticky; top:0; z-index:10;
    display:flex; align-items:center; gap:1.5rem;
    padding:0 2.5rem; height:64px;
    background:rgba(13,13,13,0.9); backdrop-filter:blur(12px);
    border-bottom:1px solid rgba(184,154,94,0.12);
  }
  .lm-logo { font-family:'Cormorant Garamond',serif; font-size:1.4rem; font-weight:300; color:var(--paper); }
  .lm-logo em { font-style:italic; color:var(--gold); }
  .lm-breadcrumb { font-size:0.7rem; letter-spacing:0.18em; text-transform:uppercase; color:rgba(184,154,94,0.5); }
  .lm-breadcrumb::before { content:'/ '; }

  /* CONTENT */
  .lm-content { position:relative; z-index:1; max-width:1200px; margin:0 auto; padding:3rem 2rem 4rem; }

  /* PAGE HEADER */
  .lm-page-header {
    display:flex; align-items:flex-end; justify-content:space-between;
    margin-bottom:2.5rem; flex-wrap:wrap; gap:1rem;
  }
  .lm-page-eyebrow { font-size:0.68rem; letter-spacing:0.28em; text-transform:uppercase; color:var(--gold); margin:0 0 0.4rem; }
  .lm-page-title { font-family:'Cormorant Garamond',serif; font-size:2.2rem; font-weight:300; color:var(--paper); line-height:1.1; margin:0; }
  .lm-page-title em { font-style:italic; color:var(--gold); }

  /* BUTTONS */
  .lm-btn-primary {
    padding:0.65rem 1.4rem; background:var(--gold); color:var(--ink);
    border:none; font-family:'DM Sans',sans-serif; font-size:0.72rem;
    font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.25s, transform 0.15s;
  }
  .lm-btn-primary:hover { background:var(--gold2); transform:translateY(-1px); }

  /* FORM CARD */
  .lm-form-card {
    background:rgba(245,240,232,0.04); border:1px solid rgba(184,154,94,0.18);
    border-radius:3px; margin-bottom:2.5rem; overflow:hidden;
  }
  .lm-form-bar { height:2px; background:linear-gradient(90deg,transparent,var(--gold),var(--gold2),var(--gold),transparent); }
  .lm-form-body { padding:2rem 2.5rem; }
  .lm-form-title { font-family:'Cormorant Garamond',serif; font-size:1.4rem; font-weight:300; color:var(--paper); margin:0 0 1.8rem; }
  .lm-form-title em { font-style:italic; color:var(--gold); }

  .lm-form-row { display:grid; grid-template-columns:1fr 1fr; gap:1rem 1.5rem; margin-bottom:1rem; }
  .lm-form-row.full { grid-template-columns:1fr; }
  .lm-field { display:flex; flex-direction:column; }
  .lm-field-label { font-size:0.64rem; letter-spacing:0.18em; text-transform:uppercase; color:var(--muted); margin-bottom:0.4rem; font-weight:500; transition:color 0.2s; }
  .lm-field:focus-within .lm-field-label { color:var(--gold); }
  .lm-input, .lm-select, .lm-textarea {
    padding:0.75rem 1rem; background:rgba(237,231,217,0.08);
    border:1px solid transparent; border-bottom-color:rgba(245,240,232,0.12);
    font-family:'DM Sans',sans-serif; font-size:0.875rem; color:var(--paper);
    outline:none; border-radius:2px;
    transition:border-color 0.25s, background 0.25s, box-shadow 0.25s;
  }
  .lm-input::placeholder, .lm-textarea::placeholder { color:rgba(122,112,96,0.5); }
  .lm-input:focus, .lm-select:focus, .lm-textarea:focus {
    background:rgba(237,231,217,0.12); border-color:var(--gold);
    box-shadow:0 4px 16px rgba(184,154,94,0.08);
  }
  .lm-select { appearance:none; cursor:pointer; }
  .lm-select option { background:var(--ink); color:var(--paper); }
  .lm-textarea { resize:vertical; min-height:100px; }
  .lm-input[type="date"]::-webkit-calendar-picker-indicator { filter:invert(0.6); cursor:pointer; }

  .lm-form-actions { display:flex; gap:0.75rem; margin-top:1.5rem; }
  .lm-btn-success {
    padding:0.7rem 1.6rem; background:var(--ink); color:var(--gold);
    border:1px solid rgba(184,154,94,0.4); font-family:'DM Sans',sans-serif;
    font-size:0.72rem; font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.25s, border-color 0.25s;
  }
  .lm-btn-success:hover { background:rgba(184,154,94,0.1); border-color:var(--gold); }
  .lm-btn-cancel {
    padding:0.7rem 1.6rem; background:transparent; color:var(--muted);
    border:1px solid rgba(122,112,96,0.3); font-family:'DM Sans',sans-serif;
    font-size:0.72rem; font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:border-color 0.25s, color 0.25s;
  }
  .lm-btn-cancel:hover { border-color:var(--muted); color:var(--paper); }

  /* DIVIDER */
  .lm-divider { height:1px; background:linear-gradient(90deg,transparent,rgba(184,154,94,0.2),transparent); margin-bottom:2rem; }

  /* TABLE CARD */
  .lm-table-card { background:rgba(245,240,232,0.03); border:1px solid rgba(184,154,94,0.1); border-radius:3px; overflow:hidden; }
  .lm-table-header { padding:1.2rem 1.8rem; border-bottom:1px solid rgba(184,154,94,0.1); }
  .lm-table-header-label { font-size:0.66rem; letter-spacing:0.2em; text-transform:uppercase; color:rgba(184,154,94,0.6); }
  .lm-loading, .lm-no-data { padding:3rem; text-align:center; font-size:0.82rem; color:var(--muted); }
  .lm-table-wrap { overflow-x:auto; }
  table { width:100%; border-collapse:collapse; }
  thead tr { border-bottom:1px solid rgba(184,154,94,0.15); }
  th { padding:0.9rem 1.2rem; text-align:left; font-size:0.64rem; letter-spacing:0.2em; text-transform:uppercase; color:rgba(184,154,94,0.6); font-weight:500; white-space:nowrap; }
  tbody tr { border-bottom:1px solid rgba(245,240,232,0.04); transition:background 0.2s; }
  tbody tr:hover { background:rgba(184,154,94,0.04); }
  td { padding:0.95rem 1.2rem; font-size:0.85rem; color:rgba(245,240,232,0.75); }
  td:first-child { color:var(--paper); }

  /* STATUS BADGES */
  .lm-badge {
    display:inline-flex; align-items:center; gap:0.35rem;
    padding:0.2rem 0.7rem; border-radius:2px;
    font-size:0.64rem; letter-spacing:0.15em; text-transform:uppercase; font-weight:500;
  }
  .lm-badge-pending  { background:rgba(184,130,26,0.12);  border:1px solid rgba(184,130,26,0.3);  color:#d4a042; }
  .lm-badge-approved { background:rgba(74,124,89,0.12);   border:1px solid rgba(74,124,89,0.3);   color:#6aaa7a; }
  .lm-badge-rejected { background:rgba(176,64,64,0.12);   border:1px solid rgba(176,64,64,0.3);   color:#cc6060; }
  .lm-badge::before { content:'●'; font-size:0.5rem; }

  /* ACTION BUTTONS */
  .lm-action-wrap { display:flex; gap:0.5rem; }
  .lm-btn-approve {
    padding:0.32rem 0.85rem; background:transparent;
    border:1px solid rgba(74,124,89,0.4); color:rgba(106,170,122,0.9);
    font-family:'DM Sans',sans-serif; font-size:0.67rem;
    letter-spacing:0.12em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.2s;
  }
  .lm-btn-approve:hover { background:rgba(74,124,89,0.1); }
  .lm-btn-reject {
    padding:0.32rem 0.85rem; background:transparent;
    border:1px solid rgba(176,64,64,0.3); color:rgba(176,64,64,0.8);
    font-family:'DM Sans',sans-serif; font-size:0.67rem;
    letter-spacing:0.12em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.2s;
  }
  .lm-btn-reject:hover { background:rgba(176,64,64,0.08); }

  @media(max-width:700px) {
    .lm-form-row { grid-template-columns:1fr; }
  }
`;

const LeaveManagement = () => {
  const { user } = useContext(AuthContext);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ leaveType: "sick", startDate: "", endDate: "", reason: "" });

  useEffect(() => { fetchLeaves(); }, []);

  // ── ORIGINAL LOGIC (untouched) ──
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const response = await leaveAPI.getAll();
      setLeaves(response.data);
    } catch (error) { console.error("Error fetching leaves:", error); }
    finally { setLoading(false); }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await leaveAPI.create(formData);
      fetchLeaves();
      setShowForm(false);
      setFormData({ leaveType: "sick", startDate: "", endDate: "", reason: "" });
      alert("Leave request submitted successfully!");
    } catch (error) {
      console.error("Error submitting leave request:", error);
      alert("Error submitting leave request");
    }
  };

  const handleApprove = async (id) => {
    try { await leaveAPI.approve(id); fetchLeaves(); alert("Leave approved!"); }
    catch (error) { console.error("Error approving leave:", error); }
  };

  const handleReject = async (id) => {
    try { await leaveAPI.reject(id); fetchLeaves(); alert("Leave rejected!"); }
    catch (error) { console.error("Error rejecting leave:", error); }
  };

  const getStatusBadge = (status) => {
    const cls = { approved:"lm-badge lm-badge-approved", rejected:"lm-badge lm-badge-rejected", pending:"lm-badge lm-badge-pending" };
    return <span className={cls[status] || "lm-badge lm-badge-pending"}>{status}</span>;
  };

  return (
    <>
      <style>{styles}</style>
      <div className="lm-page">
        <div className="lm-bg" /><div className="lm-grid" />

        <header className="lm-topbar">
          <div className="lm-logo">HR <em>Portal</em></div>
          <span className="lm-breadcrumb">Leave Management</span>
        </header>

        <main className="lm-content">
          <div className="lm-page-header">
            <div>
              <p className="lm-page-eyebrow">Management</p>
              <h2 className="lm-page-title">Leave <em>Requests</em></h2>
            </div>
            <button className="lm-btn-primary" onClick={() => setShowForm(true)}>+ Request Leave</button>
          </div>

          {showForm && (
            <div className="lm-form-card">
              <div className="lm-form-bar" />
              <div className="lm-form-body">
                <h3 className="lm-form-title">New Leave <em>Request</em></h3>
                <form onSubmit={handleSubmit}>
                  <div className="lm-form-row full">
                    <div className="lm-field">
                      <label className="lm-field-label">Leave Type</label>
                      <select className="lm-select" name="leaveType" value={formData.leaveType} onChange={handleInputChange}>
                        <option value="sick">Sick Leave</option>
                        <option value="vacation">Vacation</option>
                        <option value="personal">Personal Leave</option>
                        <option value="maternity">Maternity Leave</option>
                      </select>
                    </div>
                  </div>
                  <div className="lm-form-row">
                    <div className="lm-field">
                      <label className="lm-field-label">Start Date</label>
                      <input className="lm-input" type="date" name="startDate" value={formData.startDate} onChange={handleInputChange} required />
                    </div>
                    <div className="lm-field">
                      <label className="lm-field-label">End Date</label>
                      <input className="lm-input" type="date" name="endDate" value={formData.endDate} onChange={handleInputChange} required />
                    </div>
                  </div>
                  <div className="lm-form-row full">
                    <div className="lm-field">
                      <label className="lm-field-label">Reason</label>
                      <textarea className="lm-textarea" name="reason" placeholder="Reason for leave" value={formData.reason} onChange={handleInputChange} rows="4" required />
                    </div>
                  </div>
                  <div className="lm-form-actions">
                    <button type="submit" className="lm-btn-success">Submit Request</button>
                    <button type="button" className="lm-btn-cancel" onClick={() => setShowForm(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="lm-divider" />

          <div className="lm-table-card">
            <div className="lm-table-header">
              <span className="lm-table-header-label">{leaves.length} {leaves.length === 1 ? "Request" : "Requests"}</span>
            </div>
            {loading ? (
              <p className="lm-loading">Loading leave requests…</p>
            ) : leaves.length === 0 ? (
              <p className="lm-no-data">No leave requests found</p>
            ) : (
              <div className="lm-table-wrap">
                <table>
                  <thead>
                    <tr>
                      {["Employee","Leave Type","Start Date","End Date","Reason","Status","Actions"].map(h => <th key={h}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {leaves.map((leave) => (
                      <tr key={leave.id}>
                        <td>{leave.employeeName}</td>
                        <td>{leave.leaveType}</td>
                        <td>{new Date(leave.startDate).toLocaleDateString()}</td>
                        <td>{new Date(leave.endDate).toLocaleDateString()}</td>
                        <td>{leave.reason}</td>
                        <td>{getStatusBadge(leave.status)}</td>
                        <td>
                          <div className="lm-action-wrap">
                            {leave.status === "pending" && (
                              <>
                                <button className="lm-btn-approve" onClick={() => handleApprove(leave.id)}>Approve</button>
                                <button className="lm-btn-reject" onClick={() => handleReject(leave.id)}>Reject</button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default LeaveManagement;