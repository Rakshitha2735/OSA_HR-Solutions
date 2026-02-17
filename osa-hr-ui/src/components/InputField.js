import React from "react";

/**
 * InputField — shared luxury-styled field component
 * Drop-in for any form across the HR Portal.
 *
 * Props:
 *  label       string   — visible label text
 *  name        string   — input name attribute
 *  type        string   — input type (default "text")
 *  value       string   — controlled value
 *  onChange    func     — change handler
 *  placeholder string   — placeholder text
 *  required    bool     — HTML required
 *  disabled    bool     — disables the field
 *  locked      bool     — shows a "Locked" badge next to label
 *  textarea    bool     — render a <textarea> instead of <input>
 *  rows        number   — textarea rows (default 4)
 *  options     array    — if provided, renders a <select>; each item: { value, label }
 *  className   string   — extra class on the wrapper
 */

const fieldStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&display=swap');

  .if-field {
    --gold:#b89a5e; --muted:#7a7060; --green:#4a7c59;
    display:flex; flex-direction:column;
    font-family:'DM Sans',sans-serif;
  }
  .if-label-row { display:flex; align-items:center; gap:0.5rem; margin-bottom:0.4rem; }
  .if-label {
    font-size:0.64rem; letter-spacing:0.18em; text-transform:uppercase;
    color:var(--muted); font-weight:500; transition:color 0.2s;
  }
  .if-field:focus-within .if-label { color:var(--gold); }
  .if-locked-tag {
    font-size:0.56rem; letter-spacing:0.12em; text-transform:uppercase;
    color:rgba(184,154,94,0.4); border:1px solid rgba(184,154,94,0.15);
    padding:0.08rem 0.45rem; border-radius:2px;
  }
  .if-control {
    padding:0.75rem 1rem;
    background:rgba(237,231,217,0.08);
    border:1px solid transparent;
    border-bottom-color:rgba(245,240,232,0.12);
    font-family:'DM Sans',sans-serif; font-size:0.875rem; color:#f5f0e8;
    outline:none; border-radius:2px; width:100%; box-sizing:border-box;
    transition:border-color 0.25s, background 0.25s, box-shadow 0.25s;
    resize:vertical;
  }
  .if-control::placeholder { color:rgba(122,112,96,0.5); }
  .if-control:focus {
    background:rgba(237,231,217,0.12); border-color:var(--gold);
    box-shadow:0 4px 16px rgba(184,154,94,0.08);
  }
  .if-control:disabled {
    background:rgba(237,231,217,0.04);
    border-bottom-color:rgba(245,240,232,0.06);
    color:rgba(245,240,232,0.35); cursor:not-allowed;
  }
  .if-control[type="date"]::-webkit-calendar-picker-indicator { filter:invert(0.55); cursor:pointer; }
  select.if-control { appearance:none; cursor:pointer; }
  select.if-control option { background:#0d0d0d; color:#f5f0e8; }
`;

let _injected = false;
const injectStyles = () => {
  if (_injected || typeof document === "undefined") return;
  const el = document.createElement("style");
  el.textContent = fieldStyles;
  document.head.appendChild(el);
  _injected = true;
};

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  required = false,
  disabled = false,
  locked = false,
  textarea = false,
  rows = 4,
  options = null,
  className = "",
}) => {
  injectStyles();

  const sharedProps = { name, value, onChange, disabled, required, className: "if-control" };

  let control;
  if (options) {
    control = (
      <select {...sharedProps}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    );
  } else if (textarea) {
    control = <textarea {...sharedProps} placeholder={placeholder} rows={rows} />;
  } else {
    control = <input {...sharedProps} type={type} placeholder={placeholder} />;
  }

  return (
    <div className={`if-field${className ? ` ${className}` : ""}`}>
      {label && (
        <div className="if-label-row">
          <span className="if-label">{label}</span>
          {locked && <span className="if-locked-tag">Locked</span>}
        </div>
      )}
      {control}
    </div>
  );
};

export default InputField;