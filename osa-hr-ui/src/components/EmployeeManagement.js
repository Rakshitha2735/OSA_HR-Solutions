import React, { useState, useEffect } from "react";
import { employeeAPI } from "../utils/api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Sans:wght@300;400;500&display=swap');

  .em-page {
    --ink:#0d0d0d; --paper:#f5f0e8; --cream:#ede7d9;
    --gold:#b89a5e; --gold2:#d4b87a; --muted:#7a7060;
    --red:#b04040; --green:#4a7c59;
    min-height:100vh; background:var(--ink);
    font-family:'DM Sans',sans-serif; position:relative;
  }
  .em-bg {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background:
      radial-gradient(ellipse 65% 50% at 10% 90%, rgba(184,154,94,0.11) 0%, transparent 55%),
      radial-gradient(ellipse 45% 55% at 90% 5%,  rgba(184,154,94,0.06) 0%, transparent 50%);
  }
  .em-grid {
    position:fixed; inset:0; z-index:0; pointer-events:none;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size:52px 52px;
  }

  /* TOPBAR */
  .em-topbar {
    position:sticky; top:0; z-index:10;
    display:flex; align-items:center; justify-content:space-between;
    padding:0 2.5rem; height:64px;
    background:rgba(13,13,13,0.9); backdrop-filter:blur(12px);
    border-bottom:1px solid rgba(184,154,94,0.12);
  }
  .em-topbar-left { display:flex; align-items:center; gap:1.5rem; }
  .em-logo {
    font-family:'Cormorant Garamond',serif;
    font-size:1.4rem; font-weight:300; color:var(--paper);
  }
  .em-logo em { font-style:italic; color:var(--gold); }
  .em-breadcrumb {
    font-size:0.7rem; letter-spacing:0.18em; text-transform:uppercase;
    color:rgba(184,154,94,0.5);
  }
  .em-breadcrumb::before { content:'/ '; margin-right:0.3rem; }

  /* CONTENT */
  .em-content {
    position:relative; z-index:1;
    max-width:1200px; margin:0 auto;
    padding:3rem 2rem 4rem;
  }

  /* PAGE HEADER */
  .em-page-header {
    display:flex; align-items:flex-end; justify-content:space-between;
    margin-bottom:2.5rem; flex-wrap:wrap; gap:1rem;
  }
  .em-page-eyebrow {
    font-size:0.68rem; letter-spacing:0.28em; text-transform:uppercase;
    color:var(--gold); margin:0 0 0.4rem;
  }
  .em-page-title {
    font-family:'Cormorant Garamond',serif;
    font-size:2.2rem; font-weight:300; color:var(--paper);
    line-height:1.1; margin:0;
  }
  .em-page-title em { font-style:italic; color:var(--gold); }

  /* BUTTONS */
  .em-btn-primary {
    padding:0.65rem 1.4rem; background:var(--gold); color:var(--ink);
    border:none; font-family:'DM Sans',sans-serif; font-size:0.72rem;
    font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px;
    transition:background 0.25s, transform 0.15s;
  }
  .em-btn-primary:hover { background:var(--gold2); transform:translateY(-1px); }

  /* FORM CARD */
  .em-form-card {
    background:rgba(245,240,232,0.04);
    border:1px solid rgba(184,154,94,0.18);
    border-radius:3px; margin-bottom:2.5rem; overflow:hidden;
  }
  .em-form-bar {
    height:2px;
    background:linear-gradient(90deg,transparent,var(--gold),var(--gold2),var(--gold),transparent);
  }
  .em-form-body { padding:2rem 2.5rem; }
  .em-form-title {
    font-family:'Cormorant Garamond',serif;
    font-size:1.4rem; font-weight:300; color:var(--paper);
    margin:0 0 1.8rem;
  }
  .em-form-title em { font-style:italic; color:var(--gold); }
  .em-form-row { display:grid; grid-template-columns:1fr 1fr; gap:1rem 1.5rem; margin-bottom:1rem; }
  .em-field { display:flex; flex-direction:column; }
  .em-field-label {
    font-size:0.64rem; letter-spacing:0.18em; text-transform:uppercase;
    color:var(--muted); margin-bottom:0.4rem; font-weight:500;
    transition:color 0.2s;
  }
  .em-field:focus-within .em-field-label { color:var(--gold); }
  .em-input {
    padding:0.75rem 1rem; background:rgba(237,231,217,0.08);
    border:1px solid transparent; border-bottom-color:rgba(245,240,232,0.12);
    font-family:'DM Sans',sans-serif; font-size:0.875rem; color:var(--paper);
    outline:none; border-radius:2px;
    transition:border-color 0.25s, background 0.25s, box-shadow 0.25s;
  }
  .em-input::placeholder { color:rgba(122,112,96,0.5); }
  .em-input:focus {
    background:rgba(237,231,217,0.12); border-color:var(--gold);
    box-shadow:0 4px 16px rgba(184,154,94,0.08);
  }
  .em-form-actions { display:flex; gap:0.75rem; margin-top:1.5rem; }
  .em-btn-success {
    padding:0.7rem 1.6rem; background:var(--ink); color:var(--gold);
    border:1px solid rgba(184,154,94,0.4); font-family:'DM Sans',sans-serif;
    font-size:0.72rem; font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.25s, border-color 0.25s;
  }
  .em-btn-success:hover { background:rgba(184,154,94,0.1); border-color:var(--gold); }
  .em-btn-cancel {
    padding:0.7rem 1.6rem; background:transparent; color:var(--muted);
    border:1px solid rgba(122,112,96,0.3); font-family:'DM Sans',sans-serif;
    font-size:0.72rem; font-weight:500; letter-spacing:0.18em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:border-color 0.25s, color 0.25s;
  }
  .em-btn-cancel:hover { border-color:var(--muted); color:var(--paper); }

  /* DIVIDER */
  .em-divider {
    height:1px;
    background:linear-gradient(90deg,transparent,rgba(184,154,94,0.2),transparent);
    margin-bottom:2rem;
  }

  /* TABLE CARD */
  .em-table-card {
    background:rgba(245,240,232,0.03);
    border:1px solid rgba(184,154,94,0.1); border-radius:3px; overflow:hidden;
  }
  .em-table-header {
    padding:1.2rem 1.8rem;
    border-bottom:1px solid rgba(184,154,94,0.1);
    display:flex; align-items:center; gap:0.8rem;
  }
  .em-table-header-label {
    font-size:0.66rem; letter-spacing:0.2em; text-transform:uppercase;
    color:rgba(184,154,94,0.6);
  }
  .em-loading, .em-no-data {
    padding:3rem; text-align:center;
    font-size:0.82rem; color:var(--muted); letter-spacing:0.05em;
  }
  .em-table-wrap { overflow-x:auto; }
  table { width:100%; border-collapse:collapse; }
  thead tr {
    border-bottom:1px solid rgba(184,154,94,0.15);
  }
  th {
    padding:0.9rem 1.2rem; text-align:left;
    font-size:0.64rem; letter-spacing:0.2em; text-transform:uppercase;
    color:rgba(184,154,94,0.6); font-weight:500; white-space:nowrap;
  }
  tbody tr {
    border-bottom:1px solid rgba(245,240,232,0.04);
    transition:background 0.2s;
  }
  tbody tr:hover { background:rgba(184,154,94,0.04); }
  td {
    padding:0.95rem 1.2rem;
    font-size:0.85rem; color:rgba(245,240,232,0.75);
  }
  td:first-child { color:var(--paper); font-weight:400; }

  /* ACTION BUTTONS */
  .em-action-wrap { display:flex; gap:0.5rem; }
  .em-btn-edit {
    padding:0.35rem 0.9rem; background:transparent;
    border:1px solid rgba(184,154,94,0.35); color:var(--gold);
    font-family:'DM Sans',sans-serif; font-size:0.68rem;
    letter-spacing:0.12em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.2s;
  }
  .em-btn-edit:hover { background:rgba(184,154,94,0.1); }
  .em-btn-delete {
    padding:0.35rem 0.9rem; background:transparent;
    border:1px solid rgba(176,64,64,0.3); color:rgba(176,64,64,0.8);
    font-family:'DM Sans',sans-serif; font-size:0.68rem;
    letter-spacing:0.12em; text-transform:uppercase;
    cursor:pointer; border-radius:2px; transition:background 0.2s;
  }
  .em-btn-delete:hover { background:rgba(176,64,64,0.08); }

  @media(max-width:700px) {
    .em-form-row { grid-template-columns:1fr; }
  }
`;

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", position: "", department: "", salary: "",
  });

  useEffect(() => { fetchEmployees(); }, []);

  // ── ORIGINAL LOGIC (untouched) ──
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await employeeAPI.getAll();
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally { setLoading(false); }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) { await employeeAPI.update(editingId, formData); }
      else { await employeeAPI.create(formData); }
      fetchEmployees();
      setShowForm(false);
      setFormData({ name: "", email: "", phone: "", position: "", department: "", salary: "" });
      setEditingId(null);
    } catch (error) { console.error("Error saving employee:", error); }
  };

  const handleEdit = (employee) => {
    setFormData(employee); setEditingId(employee.id); setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try { await employeeAPI.delete(id); fetchEmployees(); }
      catch (error) { console.error("Error deleting employee:", error); }
    }
  };

  const handleCancel = () => {
    setShowForm(false); setEditingId(null);
    setFormData({ name: "", email: "", phone: "", position: "", department: "", salary: "" });
  };

  const fields = [
    { name:"name",       placeholder:"Full Name",   type:"text",   required:true },
    { name:"email",      placeholder:"Email",        type:"email",  required:true },
    { name:"phone",      placeholder:"Phone",        type:"tel",    required:false },
    { name:"position",   placeholder:"Position",     type:"text",   required:true },
    { name:"department", placeholder:"Department",   type:"text",   required:false },
    { name:"salary",     placeholder:"Salary",       type:"number", required:false },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="em-page">
        <div className="em-bg" /><div className="em-grid" />

        <header className="em-topbar">
          <div className="em-topbar-left">
            <div className="em-logo">HR <em>Portal</em></div>
            <span className="em-breadcrumb">Employees</span>
          </div>
        </header>

        <main className="em-content">
          <div className="em-page-header">
            <div>
              <p className="em-page-eyebrow">Management</p>
              <h2 className="em-page-title">Employee <em>Directory</em></h2>
            </div>
            <button className="em-btn-primary" onClick={() => setShowForm(true)}>
              + Add Employee
            </button>
          </div>

          {showForm && (
            <div className="em-form-card">
              <div className="em-form-bar" />
              <div className="em-form-body">
                <h3 className="em-form-title">
                  {editingId ? "Edit" : "New"} <em>Employee</em>
                </h3>
                <form onSubmit={handleSubmit}>
                  {[0,2,4].map(i => (
                    <div className="em-form-row" key={i}>
                      {fields.slice(i, i+2).map(f => (
                        <div className="em-field" key={f.name}>
                          <label className="em-field-label">{f.placeholder}</label>
                          <input
                            className="em-input" type={f.type} name={f.name}
                            placeholder={f.placeholder} value={formData[f.name]}
                            onChange={handleInputChange} required={f.required}
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                  <div className="em-form-actions">
                    <button type="submit" className="em-btn-success">
                      {editingId ? "Update" : "Add"}
                    </button>
                    <button type="button" className="em-btn-cancel" onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="em-divider" />

          <div className="em-table-card">
            <div className="em-table-header">
              <span className="em-table-header-label">
                {employees.length} {employees.length === 1 ? "Employee" : "Employees"}
              </span>
            </div>
            {loading ? (
              <p className="em-loading">Loading employees…</p>
            ) : employees.length === 0 ? (
              <p className="em-no-data">No employees found</p>
            ) : (
              <div className="em-table-wrap">
                <table>
                  <thead>
                    <tr>
                      {["Name","Email","Phone","Position","Department","Salary","Actions"].map(h => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((emp) => (
                      <tr key={emp.id}>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.phone}</td>
                        <td>{emp.position}</td>
                        <td>{emp.department}</td>
                        <td>${emp.salary}</td>
                        <td>
                          <div className="em-action-wrap">
                            <button className="em-btn-edit" onClick={() => handleEdit(emp)}>Edit</button>
                            <button className="em-btn-delete" onClick={() => handleDelete(emp.id)}>Delete</button>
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

export default EmployeeManagement;