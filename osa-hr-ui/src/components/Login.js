import React, { useState, useContext, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { authAPI } from "../utils/api";

/* ─── Particle config (generated once) ─── */
const PARTICLES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  l: `${(6 + Math.random() * 88).toFixed(1)}%`,
  s: `${(1 + Math.random() * 2.2).toFixed(1)}px`,
  o: (0.15 + Math.random() * 0.3).toFixed(2),
  d: `${(9 + Math.random() * 12).toFixed(1)}s`,
  dl: `${(Math.random() * 16).toFixed(1)}s`,
}));

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,200;0,300;0,400;0,600;1,200;1,300;1,400;1,600&family=DM+Sans:ital,wght@0,200;0,300;0,400;0,500;1,300&family=DM+Mono:wght@300;400&display=swap');

  .lx-root*, .lx-root *::before, .lx-root *::after { box-sizing: border-box; }

  :root {
    --ink:#04040a; --paper:#f2e8d4; --cream:#e9dcc4; --cream2:#ddd0b5;
    --gold:#b8925a; --gold-hi:#d4a86e; --gold-lo:#7a5e36;
    --gold-pale:rgba(184,146,90,.12); --gold-glow:rgba(184,146,90,.28);
    --muted:#786e5e; --muted-lo:rgba(120,110,94,.4);
    --red:#8e3030; --green:#4e8a62;
  }

  /* ─ GRAIN ─ */
  .lx-grain {
    position:fixed; inset:0; z-index:9000; pointer-events:none; opacity:.03;
    background:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E") repeat;
    background-size:180px; animation:lx-grain .4s steps(3) infinite;
  }
  @keyframes lx-grain {
    0%{transform:translate(0,0)} 33%{transform:translate(-3px,2px)}
    66%{transform:translate(2px,-3px)} 100%{transform:translate(-1px,1px)}
  }

  /* ─ ROOT ─ */
  .lx-root {
    min-height:100vh; height:100vh; display:flex; align-items:stretch;
    font-family:'DM Sans',sans-serif; overflow:hidden; background:var(--ink);
  }

  /* ─ SCANLINES ─ */
  .lx-scanlines {
    position:absolute; inset:0; pointer-events:none; z-index:20;
    background:repeating-linear-gradient(to bottom,transparent 0px,transparent 3px,rgba(0,0,0,.04) 3px,rgba(0,0,0,.04) 4px);
    animation:lx-scan 8s linear infinite;
  }
  @keyframes lx-scan { from{background-position:0 0} to{background-position:0 80px} }

  /* ═══════ LEFT ═══════ */
  .lx-left {
    flex:1; position:relative; overflow:hidden;
    display:flex; flex-direction:column; justify-content:space-between;
    padding:2.8rem 3.2rem;
  }
  .lx-left-bg {
    position:absolute; inset:0;
    background:
      radial-gradient(ellipse 100% 80% at 8% 90%, rgba(184,146,90,.18) 0%,transparent 52%),
      radial-gradient(ellipse 70%  90% at 90% 5%, rgba(184,146,90,.07) 0%,transparent 48%),
      radial-gradient(ellipse 50%  50% at 50% 50%,rgba(184,146,90,.03) 0%,transparent 65%),
      linear-gradient(160deg,#080810 0%,#04040a 50%,#0a080a 100%);
    animation:lx-breathe 10s ease-in-out infinite alternate;
  }
  @keyframes lx-breathe { from{opacity:.85} to{opacity:1} }

  .lx-dot-grid {
    position:absolute; inset:0; z-index:2; pointer-events:none;
    background-image:radial-gradient(circle,rgba(184,146,90,.25) 1px,transparent 1px);
    background-size:40px 40px;
    mask-image:radial-gradient(ellipse 70% 80% at 38% 55%,rgba(0,0,0,.55) 0%,transparent 100%);
    -webkit-mask-image:radial-gradient(ellipse 70% 80% at 38% 55%,rgba(0,0,0,.55) 0%,transparent 100%);
    opacity:.32; animation:lx-grid-flow 18s linear infinite;
  }
  @keyframes lx-grid-flow { 0%{background-position:0 0} 100%{background-position:40px 40px} }

  /* rings */
  .lx-rings-wrap { position:absolute; top:-220px; right:-220px; width:680px; height:680px; z-index:3; pointer-events:none; }
  .lx-ring { position:absolute; border-radius:50%; top:50%; left:50%; transform:translate(-50%,-50%); border-style:solid; border-color:transparent; }
  .lx-ring-1 { width:680px;height:680px;border-width:1px;border-color:rgba(184,146,90,.06);animation:lx-spin-cw  55s linear infinite; }
  .lx-ring-2 { width:530px;height:530px;border-width:1px;border-color:rgba(184,146,90,.10);animation:lx-spin-ccw 38s linear infinite; }
  .lx-ring-3 { width:380px;height:380px;border-width:1px;border-color:rgba(184,146,90,.07);animation:lx-spin-cw  28s linear infinite; }
  .lx-ring-4 { width:230px;height:230px;border-width:1px;border-color:rgba(184,146,90,.13);animation:lx-spin-ccw 18s linear infinite; }
  @keyframes lx-spin-cw  { to{transform:translate(-50%,-50%) rotate(360deg)} }
  @keyframes lx-spin-ccw { to{transform:translate(-50%,-50%) rotate(-360deg)} }
  .lx-pip { position:absolute; border-radius:50%; top:50%; left:50%; }
  .lx-pip-a { width:7px;height:7px;margin:-3.5px;background:var(--gold);box-shadow:0 0 10px 3px rgba(184,146,90,.7);animation:lx-pip-a 38s linear infinite; }
  .lx-pip-b { width:4px;height:4px;margin:-2px;background:var(--gold-hi);box-shadow:0 0 6px 2px rgba(212,168,110,.6);opacity:.75;animation:lx-pip-b 28s linear infinite; }
  @keyframes lx-pip-a { from{transform:rotate(0deg)   translateX(265px)} to{transform:rotate(360deg)  translateX(265px)} }
  @keyframes lx-pip-b { from{transform:rotate(180deg) translateX(190px)} to{transform:rotate(540deg)  translateX(190px)} }

  /* orbs */
  .lx-orb-1 {
    position:absolute; width:640px;height:640px; top:-200px;left:-200px; pointer-events:none;z-index:2; border-radius:50%;
    background:radial-gradient(circle at 38% 38%,rgba(184,146,90,.2) 0%,rgba(184,146,90,.04) 40%,transparent 68%);
    animation:lx-morph1 16s ease-in-out infinite alternate;
  }
  .lx-orb-2 {
    position:absolute; width:400px;height:400px; bottom:-100px;left:30%; pointer-events:none;z-index:2; border-radius:50%;
    background:radial-gradient(circle at 60% 65%,rgba(184,146,90,.1) 0%,transparent 60%);
    animation:lx-morph2 11s ease-in-out infinite alternate;
  }
  @keyframes lx-morph1 {
    0%{transform:scale(1) translate(0,0);border-radius:50%}
    33%{transform:scale(1.1) translate(35px,-25px);border-radius:42% 58% 62% 38%/48% 42% 58% 52%}
    66%{transform:scale(.93) translate(-22px,45px);border-radius:62% 38% 42% 58%/58% 62% 38% 42%}
    100%{transform:scale(1.05) translate(12px,8px);border-radius:50%}
  }
  @keyframes lx-morph2 {
    0%{transform:scale(1) translate(0,0)} 50%{transform:scale(1.2) translate(-35px,-30px)} 100%{transform:scale(.88) translate(20px,25px)}
  }

  /* particles */
  .lx-particle {
    position:absolute; border-radius:50%; background:var(--gold); opacity:0;
    animation:lx-rise var(--d) ease-in-out var(--dl) infinite;
    left:var(--l); width:var(--s); height:var(--s);
  }
  @keyframes lx-rise {
    0%{transform:translateY(100vh) scale(0);opacity:0}
    8%{opacity:var(--o)} 92%{opacity:var(--o)}
    100%{transform:translateY(-8vh) scale(1.2);opacity:0}
  }

  /* stagger reveal */
  .lx-rv { opacity:0; transform:translateY(20px); animation:lx-rv-in .9s cubic-bezier(.22,1,.36,1) forwards; }
  @keyframes lx-rv-in { to{opacity:1;transform:translateY(0)} }
  .lx-d1{animation-delay:.05s} .lx-d2{animation-delay:.2s}  .lx-d3{animation-delay:.38s}
  .lx-d4{animation-delay:.55s} .lx-d5{animation-delay:.72s} .lx-d6{animation-delay:.9s}
  .lx-d7{animation-delay:1.08s} .lx-d8{animation-delay:1.25s}

  /* top bar */
  .lx-left-top { position:relative;z-index:10;display:flex;align-items:center;justify-content:space-between; }
  .lx-logo-group { display:flex;align-items:center;gap:.9rem; }
  .lx-monogram {
    width:42px;height:42px;border-radius:3px;border:1px solid rgba(184,146,90,.45);
    display:flex;align-items:center;justify-content:center;
    font-family:'Cormorant Garamond',serif;font-size:1.25rem;font-weight:600;color:var(--gold);
    background:rgba(184,146,90,.07);position:relative;
  }
  .lx-monogram::after{content:'';position:absolute;inset:-1px;border-radius:3px;background:linear-gradient(145deg,rgba(184,146,90,.25),transparent 55%);opacity:.8}
  .lx-logo-info { display:flex;flex-direction:column; }
  .lx-logo-name { font-size:.82rem;font-weight:500;color:rgba(242,232,212,.82);letter-spacing:.04em;line-height:1; }
  .lx-logo-tag  { font-size:.55rem;letter-spacing:.26em;text-transform:uppercase;color:rgba(120,110,94,.6);line-height:1.7; }
  .lx-clock { font-family:'DM Mono',monospace;font-size:.72rem;font-weight:300;color:rgba(120,110,94,.55);letter-spacing:.1em;display:flex;flex-direction:column;align-items:flex-end;gap:.1rem; }
  .lx-clock-time { font-size:.9rem;color:rgba(184,146,90,.55); }
  .lx-clock-date { font-size:.55rem;letter-spacing:.18em;text-transform:uppercase;opacity:.7; }

  /* brand */
  .lx-brand { position:relative;z-index:10; }
  .lx-eyebrow-l { font-size:.6rem;letter-spacing:.35em;text-transform:uppercase;color:var(--gold);opacity:.7;margin:0 0 1rem;display:flex;align-items:center;gap:.8rem; }
  .lx-eyebrow-l::before { content:'';width:30px;height:1px;background:linear-gradient(90deg,var(--gold),transparent);flex-shrink:0; }
  .lx-wordmark { font-family:'Cormorant Garamond',serif;font-size:clamp(3rem,4.8vw,5rem);font-weight:200;color:var(--paper);letter-spacing:-.03em;line-height:1;margin:0 0 2.2rem; }
  .lx-wordmark em { font-style:italic;color:var(--gold);font-weight:300; }
  .lx-rule-group { display:flex;align-items:center;gap:.9rem;margin-bottom:2rem; }
  .lx-gold-rule { width:52px;height:1px;background:linear-gradient(90deg,var(--gold),transparent);border:none;margin:0; }
  .lx-diamond { width:5px;height:5px;transform:rotate(45deg);background:var(--gold);opacity:.6; }
  .lx-tagline { font-size:.7rem;font-weight:300;letter-spacing:.22em;text-transform:uppercase;color:var(--muted); }
  .lx-badges { display:flex;flex-wrap:wrap;gap:.65rem;margin-top:2.8rem; }
  .lx-badge { display:flex;align-items:center;gap:.5rem;padding:.42rem .85rem;background:rgba(184,146,90,.05);border:1px solid rgba(184,146,90,.13);border-radius:2px;transition:background .3s,border-color .3s,transform .2s; }
  .lx-badge:hover { background:rgba(184,146,90,.09);border-color:rgba(184,146,90,.26);transform:translateY(-1px); }
  .lx-badge-icon { color:var(--gold);opacity:.8;flex-shrink:0; }
  .lx-badge-body { display:flex;flex-direction:column; }
  .lx-badge-num { font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-weight:300;color:var(--paper);line-height:1; }
  .lx-badge-lbl { font-size:.52rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);line-height:1.6; }
  .lx-v-tag { margin-top:2rem;display:inline-flex;align-items:center;gap:.5rem;font-family:'DM Mono',monospace;font-size:.55rem;letter-spacing:.14em;color:rgba(120,110,94,.4);text-transform:uppercase; }
  .lx-v-dot { width:4px;height:4px;border-radius:50%;background:var(--green);box-shadow:0 0 5px var(--green);animation:lx-v-pulse 2.2s ease-out infinite; }
  @keyframes lx-v-pulse { 0%{box-shadow:0 0 0 0 rgba(78,138,98,.7)} 70%{box-shadow:0 0 0 5px rgba(78,138,98,0)} 100%{box-shadow:0 0 0 0 rgba(78,138,98,0)} }

  /* ═══════ SEPARATOR ═══════ */
  .lx-sep { width:1px;flex-shrink:0;position:relative;z-index:50;background:linear-gradient(to bottom,transparent 0%,rgba(184,146,90,.12) 12%,rgba(184,146,90,.42) 50%,rgba(184,146,90,.12) 88%,transparent 100%); }
  .lx-sep-light { position:absolute;left:-2px;top:0;width:5px;height:90px;background:linear-gradient(to bottom,transparent,var(--gold-hi),rgba(212,168,110,.2),transparent);border-radius:4px;animation:lx-sep-travel 3.2s ease-in-out infinite; }
  @keyframes lx-sep-travel { 0%{top:-90px;opacity:0} 12%{opacity:1} 88%{opacity:1} 100%{top:100%;opacity:0} }

  /* ═══════ RIGHT ═══════ */
  .lx-right { width:530px;flex-shrink:0;background:var(--paper);display:flex;flex-direction:column;justify-content:center;position:relative;overflow:hidden; }
  .lx-paper-texture { position:absolute;inset:0;pointer-events:none;z-index:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E") repeat;background-size:200px;opacity:.55; }
  .lx-right-vignette { position:absolute;inset:0;pointer-events:none;z-index:1;background:radial-gradient(ellipse 80% 50% at 50% 100%,rgba(184,146,90,.05) 0%,transparent 70%),radial-gradient(ellipse 60% 60% at 0% 50%,rgba(184,146,90,.03) 0%,transparent 60%); }
  .lx-top-bar { position:absolute;top:0;left:0;right:0;height:3px;z-index:10;background:linear-gradient(90deg,transparent 0%,var(--gold-lo) 18%,var(--gold) 42%,var(--gold-hi) 58%,var(--gold) 72%,var(--gold-lo) 88%,transparent 100%);overflow:hidden; }
  .lx-top-bar::after { content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);transform:translateX(-100%);animation:lx-bar-shine 4.5s ease-in-out 2s infinite; }
  @keyframes lx-bar-shine { 0%{transform:translateX(-100%)} 45%{transform:translateX(100%)} 100%{transform:translateX(100%)} }
  .lx-corner { position:absolute;width:24px;height:24px;z-index:5; }
  .lx-corner::before,.lx-corner::after { content:'';position:absolute;background:var(--gold);opacity:.28; }
  .lx-corner::before { width:100%;height:1px;top:0;left:0; }
  .lx-corner::after  { width:1px;height:100%;top:0;left:0; }
  .lx-c-tl { top:22px;left:22px; }
  .lx-c-tr { top:22px;right:22px;transform:scaleX(-1); }
  .lx-c-bl { bottom:22px;left:22px;transform:scaleY(-1); }
  .lx-c-br { bottom:22px;right:22px;transform:scale(-1); }
  .lx-vert-text { position:absolute;right:18px;top:50%;transform:translateY(-50%) rotate(90deg);font-family:'DM Mono',monospace;font-size:.5rem;letter-spacing:.28em;text-transform:uppercase;color:rgba(120,110,94,.22);white-space:nowrap;z-index:5;pointer-events:none; }

  /* form */
  .lx-form-wrap { position:relative;z-index:6;padding:3.8rem 3.8rem 3.8rem 3.5rem; }
  .lx-step-row { display:flex;align-items:center;gap:1rem;margin-bottom:2.4rem; }
  .lx-step-pips { display:flex;gap:.45rem; }
  .lx-step-pip { width:22px;height:3px;border-radius:2px;background:rgba(13,13,13,.1);transition:background .4s; }
  .lx-step-pip.on { background:var(--gold); }
  .lx-step-spacer { flex:1;height:1px;background:rgba(13,13,13,.07); }
  .lx-step-label { font-family:'DM Mono',monospace;font-size:.55rem;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);opacity:.5; }

  /* header */
  .lx-f-eyebrow { font-size:.63rem;letter-spacing:.32em;text-transform:uppercase;color:var(--gold);margin:0 0 .55rem;opacity:.9; }
  .lx-f-title { font-family:'Cormorant Garamond',serif;font-size:3.2rem;font-weight:300;color:var(--ink);line-height:1;margin:0 0 .55rem; }
  .lx-f-title em { font-style:italic;color:var(--gold); }
  .lx-f-sub { font-size:.77rem;color:var(--muted);font-weight:300;margin:0 0 2.6rem;line-height:1.65; }

  /* fields */
  .lx-field { position:relative;margin-bottom:1.2rem; }
  .lx-label { display:flex;align-items:center;justify-content:space-between;font-size:.61rem;letter-spacing:.22em;text-transform:uppercase;color:var(--muted);margin-bottom:.5rem;font-weight:500;transition:color .25s; }
  .lx-field:focus-within .lx-label { color:var(--ink); }
  .lx-label-hint { font-size:.63rem;color:var(--gold);text-transform:none;font-weight:400;letter-spacing:.04em;text-decoration:none;opacity:.8;transition:opacity .2s; }
  .lx-label-hint:hover { opacity:1; }
  .lx-input-wrap { position:relative; }
  .lx-input-wrap::before { content:'';position:absolute;left:0;top:18%;bottom:18%;width:2px;background:var(--gold);border-radius:2px;transform:scaleY(0);transform-origin:center;z-index:2;transition:transform .38s cubic-bezier(.34,1.56,.64,1); }
  .lx-field:focus-within .lx-input-wrap::before { transform:scaleY(1); }
  .lx-input { width:100%;padding:.95rem 1rem .95rem 3.1rem;background:var(--cream);border:1px solid rgba(13,13,13,0);border-bottom:1.5px solid rgba(13,13,13,.13);font-family:'DM Sans',sans-serif;font-size:.87rem;color:var(--ink);outline:none;border-radius:2px;letter-spacing:.01em;transition:border-color .32s,background .32s,box-shadow .32s; }
  .lx-input::placeholder { color:var(--muted-lo);font-style:italic;font-size:.82rem; }
  .lx-input:focus { background:#fff;border-color:rgba(184,146,90,.45);border-bottom-color:var(--gold);box-shadow:0 0 0 4px rgba(184,146,90,.06),0 12px 32px rgba(184,146,90,.08); }
  .lx-icon { position:absolute;left:.95rem;top:50%;transform:translateY(-50%);color:var(--muted);width:15px;height:15px;pointer-events:none;transition:color .28s,transform .35s cubic-bezier(.34,1.56,.64,1); }
  .lx-field:focus-within .lx-icon { color:var(--gold);transform:translateY(-50%) scale(1.18) rotate(-6deg); }
  .lx-fill-bar { position:absolute;bottom:0;left:0;height:1.5px;width:0%;background:linear-gradient(90deg,var(--gold-lo),var(--gold),var(--gold-hi));transition:width .45s cubic-bezier(.4,0,.2,1);border-radius:0 0 2px 2px;z-index:1; }

  /* error */
  .lx-error { display:flex;align-items:flex-start;gap:.7rem;background:rgba(142,48,48,.055);border:1px solid rgba(142,48,48,.18);border-left:3px solid var(--red);border-radius:2px;padding:.8rem 1rem;font-size:.76rem;color:var(--red);margin-bottom:1.4rem;line-height:1.55;animation:lx-shake .5s cubic-bezier(.36,.07,.19,.97) both; }
  @keyframes lx-shake { 0%,100%{transform:translateX(0)} 10%{transform:translateX(-8px) rotate(-.4deg)} 25%{transform:translateX(7px) rotate(.4deg)} 40%{transform:translateX(-5px) rotate(-.2deg)} 55%{transform:translateX(4px)} 70%{transform:translateX(-2px)} }

  /* button */
  .lx-btn { width:100%;padding:1.08rem 1.5rem;background:var(--ink);color:var(--paper);border:1px solid rgba(184,146,90,.2);font-family:'DM Sans',sans-serif;font-size:.72rem;font-weight:500;letter-spacing:.3em;text-transform:uppercase;cursor:pointer;position:relative;overflow:hidden;border-radius:2px;transition:background .4s,border-color .4s,transform .2s,box-shadow .45s;margin-top:.7rem; }
  .lx-btn::before { content:'';position:absolute;top:-60%;left:-80%;width:60%;height:220%;background:linear-gradient(108deg,transparent 0%,rgba(212,168,110,.1) 38%,rgba(212,168,110,.3) 50%,rgba(212,168,110,.1) 62%,transparent 100%);transform:skewX(-14deg);transition:left .75s ease;pointer-events:none; }
  .lx-btn:hover::before { left:130%; }
  .lx-btn:hover:not(:disabled) { background:#0e0e18;border-color:rgba(184,146,90,.35);box-shadow:0 16px 40px rgba(0,0,0,.45),0 4px 16px rgba(184,146,90,.14); }
  .lx-btn:active:not(:disabled) { transform:translateY(0)!important;box-shadow:none; }
  .lx-btn:disabled { opacity:.42;cursor:not-allowed; }
  .lx-btn-inner { display:flex;align-items:center;justify-content:center;gap:.85rem;position:relative;z-index:1; }
  .lx-btn-arrow { display:inline-flex;transition:transform .38s cubic-bezier(.34,1.56,.64,1); }
  .lx-btn:hover:not(:disabled) .lx-btn-arrow { transform:translateX(7px); }
  .lx-spinner { width:14px;height:14px;border:1.5px solid rgba(242,232,212,.18);border-top-color:var(--paper);border-radius:50%;animation:lx-spin2 .65s linear infinite; }
  @keyframes lx-spin2 { to{transform:rotate(360deg)} }

  /* or / footer / security */
  .lx-or { display:flex;align-items:center;gap:1rem;margin:2rem 0 0; }
  .lx-or-line { flex:1;height:1px;background:rgba(13,13,13,.09); }
  .lx-or-text { font-family:'DM Mono',monospace;font-size:.6rem;letter-spacing:.2em;text-transform:uppercase;color:rgba(120,110,94,.45); }
  .lx-footer { margin-top:1.4rem;text-align:center;font-size:.76rem;color:var(--muted); }
  .lx-f-link { color:var(--ink);text-decoration:none;font-weight:500;position:relative;padding-bottom:1px; }
  .lx-f-link::after { content:'';position:absolute;bottom:0;left:0;right:0;height:1px;background:var(--gold);transform:scaleX(0);transform-origin:right;transition:transform .38s cubic-bezier(.4,0,.2,1); }
  .lx-f-link:hover::after { transform:scaleX(1);transform-origin:left; }
  .lx-security { display:flex;align-items:center;justify-content:center;gap:.55rem;margin-top:2rem;padding-top:1.2rem;border-top:1px solid rgba(13,13,13,.065); }
  .lx-sec-dot { width:6px;height:6px;border-radius:50%;background:var(--green);flex-shrink:0;animation:lx-sec-pulse 2.8s ease-out infinite; }
  @keyframes lx-sec-pulse { 0%{box-shadow:0 0 0 0 rgba(78,138,98,.65)} 70%{box-shadow:0 0 0 7px rgba(78,138,98,0)} 100%{box-shadow:0 0 0 0 rgba(78,138,98,0)} }
  .lx-sec-text { font-family:'DM Mono',monospace;font-size:.58rem;letter-spacing:.16em;text-transform:uppercase;color:rgba(120,110,94,.4); }

  @media(max-width:920px){
    .lx-root{height:auto;flex-direction:column;min-height:100vh}
    .lx-sep,.lx-vert-text{display:none}
    .lx-left{min-height:300px;padding:2rem 2rem 3rem;justify-content:flex-end}
    .lx-badges,.lx-v-tag,.lx-clock{display:none}
    .lx-wordmark{font-size:2.8rem}
    .lx-right{width:auto}
    .lx-form-wrap{padding:2.8rem 2rem}
    .lx-corner{display:none}
  }
`;

/* ── Constellation hook ── */
function useConstellation(canvasRef) {
  const nodesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef   = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      nodesRef.current = Array.from({ length: 55 }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28,
        r: .8 + Math.random() * 1.2, o: .12 + Math.random() * .3,
      }));
    };

    const handleMouse = e => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', handleMouse);
    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      const { width: W, height: H } = canvas;
      const { x: mx, y: my } = mouseRef.current;
      ctx.clearRect(0, 0, W, H);
      nodesRef.current.forEach(n => {
        const dx = n.x - mx, dy = n.y - my, dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) { const f = .6 * (1 - dist / 120); n.vx += dx / dist * f; n.vy += dy / dist * f; }
        n.x += n.vx; n.y += n.vy; n.vx *= .988; n.vy *= .988;
        if (n.x < -20) n.x = W + 20; if (n.x > W + 20) n.x = -20;
        if (n.y < -20) n.y = H + 20; if (n.y > H + 20) n.y = -20;
      });
      for (let i = 0; i < nodesRef.current.length; i++) {
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const a = nodesRef.current[i], b = nodesRef.current[j];
          const dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(184,146,90,${(1 - d / 130) * .12})`; ctx.lineWidth = .6; ctx.stroke();
          }
        }
      }
      nodesRef.current.forEach(n => {
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184,146,90,${n.o})`; ctx.fill();
      });
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [canvasRef]);
}

/* ── Clock hook ── */
function useClock() {
  const [time, setTime] = useState({ t: '', d: '' });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime({
        t: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }),
        d: now.toLocaleDateString('en-US', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(),
      });
    };
    tick(); const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ── Magnetic button hook ── */
function useMagnet(ref) {
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const onMove = e => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top  + r.height / 2);
      el.style.transform = `translateY(-2px) translate(${dx * .11}px,${dy * .2}px)`;
    };
    const onLeave = () => { el.style.transform = ''; };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); };
  }, [ref]);
}

const Login = () => {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [emailFilled, setEF]    = useState(false);
  const [pwFilled, setPF]       = useState(false);
  const { login }  = useContext(AuthContext);
  const navigate   = useNavigate();
  const canvasRef  = useRef(null);
  const btnRef     = useRef(null);
  const clock      = useClock();
  useConstellation(canvasRef);
  useMagnet(btnRef);

  // ── ORIGINAL LOGIC (untouched) ──
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    if (!emailRegex.test(email)) { setError('Please enter a valid email address'); return; }
    if (password.length < 6)    { setError('Password must be at least 6 characters'); return; }
    try {
      setLoading(true);
      const response = await authAPI.login({ email, password });
      const { user, token } = response.data;
      login(user, token); navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally { setLoading(false); }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="lx-grain" />
      <div className="lx-root">

        {/* ═══ LEFT ═══ */}
        <div className="lx-left">
          <div className="lx-left-bg" />
          <canvas ref={canvasRef} style={{ position:'absolute',inset:0,zIndex:1,pointerEvents:'none',width:'100%',height:'100%' }} />
          <div className="lx-dot-grid" />
          <div className="lx-scanlines" />
          <div className="lx-rings-wrap">
            <div className="lx-ring lx-ring-1" /><div className="lx-ring lx-ring-2" />
            <div className="lx-ring lx-ring-3" /><div className="lx-ring lx-ring-4" />
            <div className="lx-pip lx-pip-a" /><div className="lx-pip lx-pip-b" />
          </div>
          <div className="lx-orb-1" /><div className="lx-orb-2" />
          <div style={{ position:'absolute',inset:0,zIndex:4,pointerEvents:'none',overflow:'hidden' }}>
            {PARTICLES.map(p => (
              <div key={p.id} className="lx-particle" style={{ '--l':p.l,'--s':p.s,'--o':p.o,'--d':p.d,'--dl':p.dl,width:p.s,height:p.s }} />
            ))}
          </div>

          <div className="lx-left-top lx-rv lx-d1">
            <div className="lx-logo-group">
              <div className="lx-monogram">H</div>
              <div className="lx-logo-info">
                <span className="lx-logo-name">HR Portal</span>
                <span className="lx-logo-tag">Enterprise Suite v3.1</span>
              </div>
            </div>
            <div className="lx-clock">
              <span className="lx-clock-time">{clock.t}</span>
              <span className="lx-clock-date">{clock.d}</span>
            </div>
          </div>

          <div className="lx-brand">
            <p className="lx-eyebrow-l lx-rv lx-d2">Secure Workspace</p>
            <h1 className="lx-wordmark lx-rv lx-d3">Wel<em>come</em><br/>back.</h1>
            <div className="lx-rule-group lx-rv lx-d4">
              <hr className="lx-gold-rule"/><span className="lx-diamond"/>
            </div>
            <p className="lx-tagline lx-rv lx-d4">Your workspace awaits</p>
            <div className="lx-badges lx-rv lx-d5">
              {[
                { icon:<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>, num:'256',  lbl:'Bit TLS' },
                { icon:<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>, num:'99.9%', lbl:'Uptime SLA' },
                { icon:<><polyline points="20 6 9 17 4 12"/></>, num:'SOC 2', lbl:'Compliant' },
              ].map((b,i) => (
                <div key={i} className="lx-badge">
                  <svg className="lx-badge-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{b.icon}</svg>
                  <div className="lx-badge-body">
                    <span className="lx-badge-num">{b.num}</span>
                    <span className="lx-badge-lbl">{b.lbl}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="lx-v-tag lx-rv lx-d6">
              <span className="lx-v-dot"/><span>All systems operational</span>
            </div>
          </div>
        </div>

        {/* ═══ SEPARATOR ═══ */}
        <div className="lx-sep"><div className="lx-sep-light"/></div>

        {/* ═══ RIGHT ═══ */}
        <div className="lx-right">
          <div className="lx-top-bar"/>
          <div className="lx-paper-texture"/><div className="lx-right-vignette"/>
          <div className="lx-corner lx-c-tl"/><div className="lx-corner lx-c-tr"/>
          <div className="lx-corner lx-c-bl"/><div className="lx-corner lx-c-br"/>
          <div className="lx-vert-text">HR · Portal · Secure · Access · 2025</div>

          <div className="lx-form-wrap">
            <div className="lx-step-row lx-rv lx-d2">
              <div className="lx-step-pips">
                <div className="lx-step-pip on"/><div className="lx-step-pip"/><div className="lx-step-pip"/>
              </div>
              <div className="lx-step-spacer"/>
              <span className="lx-step-label">01 / Authentication</span>
            </div>

            <p className="lx-f-eyebrow lx-rv lx-d3">Account Access</p>
            <h2 className="lx-f-title lx-rv lx-d3">Sign <em>in</em></h2>
            <p className="lx-f-sub lx-rv lx-d4">Enter your credentials to continue<br/>to your HR dashboard</p>

            <form onSubmit={handleSubmit}>
              <div className="lx-field lx-rv lx-d4">
                <label className="lx-label" htmlFor="lx-email"><span>Email address</span></label>
                <div className="lx-input-wrap">
                  <svg className="lx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M2 7.5l8.5 6a2.5 2.5 0 002.9 0L22 7.5"/>
                  </svg>
                  <input id="lx-email" className="lx-input" type="email" placeholder="you@company.com"
                    value={email} autoComplete="email" required
                    onChange={e=>{ setEmail(e.target.value); setEF(e.target.value.length>0); }}/>
                  <div className="lx-fill-bar" style={{ width: emailFilled ? '100%' : '0%' }}/>
                </div>
              </div>

              <div className="lx-field lx-rv lx-d5">
                <label className="lx-label" htmlFor="lx-pw">
                  <span>Password</span>
                  <a href="/forgot-password" className="lx-label-hint">Forgot password?</a>
                </label>
                <div className="lx-input-wrap">
                  <svg className="lx-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="11" width="18" height="12" rx="2.5"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                    <circle cx="12" cy="16.5" r="1.2" fill="currentColor" stroke="none"/>
                  </svg>
                  <input id="lx-pw" className="lx-input" type="password" placeholder="••••••••••"
                    value={password} autoComplete="current-password" required
                    onChange={e=>{ setPassword(e.target.value); setPF(e.target.value.length>0); }}/>
                  <div className="lx-fill-bar" style={{ width: pwFilled ? '100%' : '0%' }}/>
                </div>
              </div>

              {error && (
                <div className="lx-error" role="alert">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink:0,marginTop:1 }}>
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="13"/>
                    <circle cx="12" cy="16.5" r=".8" fill="currentColor" stroke="none"/>
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <button ref={btnRef} type="submit" className="lx-btn lx-rv lx-d6" disabled={loading}>
                <span className="lx-btn-inner">
                  {loading ? (<><span className="lx-spinner"/><span>Authenticating…</span></>) : (
                    <><span>Sign in to Dashboard</span>
                      <span className="lx-btn-arrow">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                      </span>
                    </>
                  )}
                </span>
              </button>
            </form>

            <div className="lx-or lx-rv lx-d7">
              <div className="lx-or-line"/><span className="lx-or-text">or</span><div className="lx-or-line"/>
            </div>
            <p className="lx-footer lx-rv lx-d7">
              New to the portal? <a href="/signup" className="lx-f-link">Create an account</a>
            </p>
            <div className="lx-security lx-rv lx-d8">
              <div className="lx-sec-dot"/>
              <span className="lx-sec-text">Protected by 256-bit TLS · SOC 2 Certified</span>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default Login;