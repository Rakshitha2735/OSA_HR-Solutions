import React, { useState, useEffect } from "react";
import { payrollAPI } from "../utils/api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@300;400;500&display=swap');

  .pr-page {
    --ink:#0d0d0d; --paper:#f5f0e8; --cream:#ede7d9;
    --gold:#b89a5e; --gold2:#d4b87a; --muted:#7a7060; --red:#b04040; --green:#4a7c59;
    min-height:100vh; background:var(--ink);
    font-family:'DM Sans',sans-serif; position:relative;
  }
  .pr-bg {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background:
      radial-gradient(ellipse 65% 50% at 10% 90%, rgba(184,154,94,0.11) 0%, transparent 55%),
      radial-gradient(ellipse 45% 55% at 90% 5%,  rgba(184,154,94,0.06) 0%, transparent 50%);
  }
  .pr-grid {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size:52px 52px;
  }

  /* TOPBAR */
  .pr-topbar {
    position:sticky; top:0; z-index:10;
    display:flex; align-items:center; gap:1.5rem;
    padding:0 2.5rem; height:64px;
    background:rgba(13,13,13,0.9); backdrop-filter:blur(12px);
    border-bottom:1px solid rgba(184,154,94,0.12);
  }
  .pr-logo { font-family:'Cormorant Garamond',serif; font-size:1.4rem; font-weight:300; color:var(--paper); }
  .pr-logo em { font-style:italic; color:var(--gold); }
  .pr-breadcrumb { font-size:0.7rem; letter-spacing:0.18em; text-transform:uppercase; color:rgba(184,154,94,0.5); }
  .pr-breadcrumb::before { content:'/ '; }

  /* CONTENT */
  .pr-content { position:relative; z-index:1; max-width:1200px; margin:0 auto; padding:3rem 2rem 4rem; }

  /* PAGE HEADER */
  .pr-page-header {
    display:flex; align-items:flex-end; justify-content:space-between;
    margin-bottom:2.5rem; flex-wrap:wrap; gap:1rem;
  }
  .pr-page-eyebrow { font-size:0.68rem; letter-spacing:0.28em; text-transform:uppercase; color:var(--gold); margin:0 0 0.4rem; }
  .pr-page-title { font-family:'Cormorant Garamond',serif; font-size:2.2rem; font-weight:300; color:var(--paper); line-height:1.1; margin:0; }
  .pr-page-title em { font-style:italic; color:var(--gold); }

  /* BUTTON */
  .pr-btn-primary {
    padding:0.65rem 1.4rem; background:var(--gold); color:var(--ink);
    border:none; font-family:'DM Sans',sans-serif; font-size:0.72rem;
    font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.25s, transform 0.15s;
  }
  .pr-btn-primary:hover { background:var(--gold2); transform:translateY(-1px); }

  /* FORM CARD */
  .pr-form-card {
    background:rgba(245,240,232,0.04); border:1px solid rgba(184,154,94,0.18);
    border-radius:3px; margin-bottom:2.5rem; overflow:hidden;
  }
  .pr-form-bar { height:2px; background:linear-gradient(90deg,transparent,var(--gold),var(--gold2),var(--gold),transparent); }
  .pr-form-body { padding:2rem 2.5rem; }
  .pr-form-title { font-family:'Cormorant Garamond',serif; font-size:1.4rem; font-weight:300; color:var(--paper); margin:0 0 1.8rem; }
  .pr-form-title em { font-style:italic; color:var(--gold); }

  .pr-form-row { display:grid; grid-template-columns:1fr 1fr; gap:1rem 1.5rem; margin-bottom:1rem; }
  .pr-field { display:flex; flex-direction:column; }
  .pr-field-label { font-size:0.64rem; letter-spacing:0.18em; text-transform:uppercase; color:var(--muted); margin-bottom:0.4rem; font-weight:500; transition:color 0.2s; }
  .pr-field:focus-within .pr-field-label { color:var(--gold); }
  .pr-input, .pr-select {
    padding:0.75rem 1rem; background:rgba(237,231,217,0.08);
    border:1px solid transparent; border-bottom-color:rgba(245,240,232,0.12);
    font-family:'DM Sans',sans-serif; font-size:0.875rem; color:var(--paper);
    outline:none; border-radius:2px;
    transition:border-color 0.25s, background 0.25s, box-shadow 0.25s;
  }
  .pr-input::placeholder { color:rgba(122,112,96,0.5); }
  .pr-input:focus, .pr-select:focus {
    background:rgba(237,231,217,0.12); border-color:var(--gold);
    box-shadow:0 4px 16px rgba(184,154,94,0.08);
  }
  .pr-select { appearance:none; cursor:pointer; }
  .pr-select option { background:var(--ink); color:var(--paper); }

  .pr-form-actions { display:flex; gap:0.75rem; margin-top:1.5rem; }
  .pr-btn-success {
    padding:0.7rem 1.6rem; background:var(--ink); color:var(--gold);
    border:1px solid rgba(184,154,94,0.4); font-family:'DM Sans',sans-serif;
    font-size:0.72rem; font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.25s;
  }
  .pr-btn-success:hover { background:rgba(184,154,94,0.1); }
  .pr-btn-cancel {
    padding:0.7rem 1.6rem; background:transparent; color:var(--muted);
    border:1px solid rgba(122,112,96,0.3); font-family:'DM Sans',sans-serif;
    font-size:0.72rem; font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:border-color 0.25s, color 0.25s;
  }
  .pr-btn-cancel:hover { border-color:var(--muted); color:var(--paper); }

  /* DIVIDER */
  .pr-divider { height:1px; background:linear-gradient(90deg,transparent,rgba(184,154,94,0.2),transparent); margin-bottom:2rem; }

  /* TABLE CARD */
  .pr-table-card { background:rgba(245,240,232,0.03); border:1px solid rgba(184,154,94,0.1); border-radius:3px; overflow:hidden; }
  .pr-table-header { padding:1.2rem 1.8rem; border-bottom:1px solid rgba(184,154,94,0.1); }
  .pr-table-header-label { font-size:0.66rem; letter-spacing:0.2em; text-transform:uppercase; color:rgba(184,154,94,0.6); }
  .pr-loading, .pr-no-data { padding:3rem; text-align:center; font-size:0.82rem; color:var(--muted); }
  .pr-table-wrap { overflow-x:auto; }
  table { width:100%; border-collapse:collapse; }
  thead tr { border-bottom:1px solid rgba(184,154,94,0.15); }
  th { padding:0.9rem 1.2rem; text-align:left; font-size:0.64rem; letter-spacing:0.2em; text-transform:uppercase; color:rgba(184,154,94,0.6); font-weight:500; white-space:nowrap; }
  tbody tr { border-bottom:1px solid rgba(245,240,232,0.04); transition:background 0.2s; }
  tbody tr:hover { background:rgba(184,154,94,0.04); }
  td { padding:0.95rem 1.2rem; font-size:0.85rem; color:rgba(245,240,232,0.75); }
  td:first-child { color:var(--paper); }

  /* NET SALARY HIGHLIGHT */
  .pr-net {
    color:var(--gold2) !important;
    font-family:'Cormorant Garamond',serif;
    font-size:1rem !important; font-weight:400;
  }

  /* DOWNLOAD BUTTON */
  .pr-btn-download {
    padding:0.32rem 0.9rem; background:transparent;
    border:1px solid rgba(184,154,94,0.3); color:var(--gold);
    font-family:'DM Sans',sans-serif; font-size:0.67rem;
    letter-spacing:0.12em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.2s;
    display:inline-flex; align-items:center; gap:0.4rem;
  }
  .pr-btn-download:hover { background:rgba(184,154,94,0.08); }

  @media(max-width:700px) { .pr-form-row { grid-template-columns:1fr; } }
`;

const months = [
  ["01","January"],["02","February"],["03","March"],["04","April"],
  ["05","May"],["06","June"],["07","July"],["08","August"],
  ["09","September"],["10","October"],["11","November"],["12","December"],
];

const Payroll = () => {
  const [payroll, setPayroll] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ employeeId:"", month:"", year:"", baseSalary:"", bonus:"", deductions:"" });

  useEffect(() => { fetchPayroll(); }, []);

  // ── ORIGINAL LOGIC (untouched) ──
  const fetchPayroll = async () => {
    try {
      setLoading(true);
      const response = await payrollAPI.getAll();
      setPayroll(response.data);
    } catch (error) { console.error("Error fetching payroll:", error); }
    finally { setLoading(false); }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await payrollAPI.create(formData);
      fetchPayroll();
      setShowForm(false);
      setFormData({ employeeId:"", month:"", year:"", baseSalary:"", bonus:"", deductions:"" });
      alert("Payroll entry added successfully!");
    } catch (error) { console.error("Error saving payroll:", error); alert("Error saving payroll entry"); }
  };

  const handleGenerateSlip = async (id) => {
    try {
      const response = await payrollAPI.generateSlip(id);
      console.log("Payslip generated", response.data);
      alert("Payslip generated successfully!");
    } catch (error) { console.error("Error generating payslip:", error); }
  };

  const calculateNetSalary = (baseSalary, bonus, deductions) =>
    parseInt(baseSalary || 0) + parseInt(bonus || 0) - parseInt(deductions || 0);

  return (
    <>
      <style>{styles}</style>
      <div className="pr-page">
        <div className="pr-bg" /><div className="pr-grid" />

        <header className="pr-topbar">
          <div className="pr-logo">HR <em>Portal</em></div>
          <span className="pr-breadcrumb">Payroll</span>
        </header>

        <main className="pr-content">
          <div className="pr-page-header">
            <div>
              <p className="pr-page-eyebrow">Finance</p>
              <h2 className="pr-page-title">Payroll <em>Management</em></h2>
            </div>
            <button className="pr-btn-primary" onClick={() => setShowForm(true)}>+ Add Payroll Entry</button>
          </div>

          {showForm && (
            <div className="pr-form-card">
              <div className="pr-form-bar" />
              <div className="pr-form-body">
                <h3 className="pr-form-title">New Payroll <em>Entry</em></h3>
                <form onSubmit={handleSubmit}>
                  <div className="pr-form-row">
                    <div className="pr-field">
                      <label className="pr-field-label">Employee ID</label>
                      <input className="pr-input" type="text" name="employeeId" placeholder="Employee ID" value={formData.employeeId} onChange={handleInputChange} required />
                    </div>
                    <div className="pr-field">
                      <label className="pr-field-label">Month</label>
                      <select className="pr-select" name="month" value={formData.month} onChange={handleInputChange} required>
                        <option value="">Select Month</option>
                        {months.map(([val, label]) => <option key={val} value={val}>{label}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="pr-form-row">
                    <div className="pr-field">
                      <label className="pr-field-label">Year</label>
                      <input className="pr-input" type="text" name="year" placeholder="Year (e.g. 2025)" value={formData.year} onChange={handleInputChange} required />
                    </div>
                    <div className="pr-field">
                      <label className="pr-field-label">Base Salary</label>
                      <input className="pr-input" type="number" name="baseSalary" placeholder="Base Salary" value={formData.baseSalary} onChange={handleInputChange} required />
                    </div>
                  </div>
                  <div className="pr-form-row">
                    <div className="pr-field">
                      <label className="pr-field-label">Bonus</label>
                      <input className="pr-input" type="number" name="bonus" placeholder="Bonus" value={formData.bonus} onChange={handleInputChange} />
                    </div>
                    <div className="pr-field">
                      <label className="pr-field-label">Deductions</label>
                      <input className="pr-input" type="number" name="deductions" placeholder="Deductions" value={formData.deductions} onChange={handleInputChange} />
                    </div>
                  </div>
                  <div className="pr-form-actions">
                    <button type="submit" className="pr-btn-success">Add Entry</button>
                    <button type="button" className="pr-btn-cancel" onClick={() => setShowForm(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="pr-divider" />

          <div className="pr-table-card">
            <div className="pr-table-header">
              <span className="pr-table-header-label">{payroll.length} {payroll.length === 1 ? "Entry" : "Entries"}</span>
            </div>
            {loading ? (
              <p className="pr-loading">Loading payroll…</p>
            ) : payroll.length === 0 ? (
              <p className="pr-no-data">No payroll entries found</p>
            ) : (
              <div className="pr-table-wrap">
                <table>
                  <thead>
                    <tr>
                      {["Employee","Month / Year","Base Salary","Bonus","Deductions","Net Salary","Actions"].map(h => <th key={h}>{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {payroll.map((entry) => (
                      <tr key={entry.id}>
                        <td>{entry.employeeName}</td>
                        <td>{entry.month}/{entry.year}</td>
                        <td>${entry.baseSalary}</td>
                        <td>${entry.bonus}</td>
                        <td>${entry.deductions}</td>
                        <td className="pr-net">${calculateNetSalary(entry.baseSalary, entry.bonus, entry.deductions)}</td>
                        <td>
                          <button className="pr-btn-download" onClick={() => handleGenerateSlip(entry.id)}>
                            ↓ Download Slip
                          </button>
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

export default Payroll;