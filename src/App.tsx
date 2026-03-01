import { useState, useEffect, useCallback } from "react";

import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer
} from "recharts";

// ── Palette Alba ─────────────────────────────────────
const T = {
  navy:    "#0D2B4E",
  teal:    "#1A7090",
  tealDk:  "#115A72",
  tealLt:  "#EBF5F9",
  cyan:    "#00C8E0",
  white:   "#FFFFFF",
  offWh:   "#F7FAFB",
  border:  "#D8E8EE",
  text:    "#0D2B4E",
  body:    "#2E4A5F",
  muted:   "#6B8A9A",
  danger:  "#C0392B",
  success: "#1A7090",
};

// ── Données initiales de démonstration ───────────────
// ── Données initiales de démonstration ───────────────
// VERSION 3 — données enrichies sur 12 mois pour graphiques complets
const DATA_VERSION = 3;
const INIT = {
  _v: DATA_VERSION,
  prestataires: [
    { id:"p1",  type:"bus",   nom:"Transport Lomé Express",  tarif:45000, unite:"jour",     notes:"5 bus disponibles" },
    { id:"p2",  type:"bus",   nom:"Auto Service Togo",       tarif:38000, unite:"jour",     notes:"3 minibus 20 places" },
    { id:"p3",  type:"guide", nom:"Kofi Mensah",             tarif:25000, unite:"jour",     notes:"FR/EN/DE — Expert culture" },
    { id:"p4",  type:"guide", nom:"Ama Dossou",              tarif:22000, unite:"jour",     notes:"FR/EN — Spécialiste nature" },
    { id:"p5",  type:"guide", nom:"Jean-Baptiste Agbli",     tarif:20000, unite:"jour",     notes:"FR — Circuits historiques" },
    { id:"p6",  type:"hotel", nom:"Hôtel Sarakawa",          tarif:65000, unite:"nuit",     notes:"Partenaire officiel" },
    { id:"p7",  type:"hotel", nom:"Hôtel Ibis Lomé",         tarif:55000, unite:"nuit",     notes:"Tarif négocié -15%" },
    { id:"p8",  type:"site",  nom:"Musée National",          tarif:3000,  unite:"touriste", notes:"Entrée groupe" },
    { id:"p9",  type:"site",  nom:"Marché des Féticheurs",   tarif:2000,  unite:"touriste", notes:"Entrée individuelle" },
    { id:"p10", type:"site",  nom:"Togoville (pirogue)",     tarif:5000,  unite:"touriste", notes:"Traversée incluse" },
  ],
  // 12 croisières — une par mois de août 2025 à juillet 2026
  croisieres: [
    { id:"c01", bateau:"MSC Lirica",      compagnie:"MSC Cruises",   date:"2025-08-14", escale:"Lomé", touristes:290, circuit:"Circuit 1 – Lomé Authentique",          charges:{ bus:{nb:6,tarif:45000,total:270000}, carburant:{litres:185,prixL:850,total:157250}, guides:{nb:4,tarif:25000,total:100000}, sites:[{nom:"Musée National",nb:290,tarif:3000,total:870000},{nom:"Marché des Féticheurs",nb:290,tarif:2000,total:580000}], repas:{nb:290,tarif:8000,total:2320000}, divers:50000 }, recette:290*55000, statut:"terminé" },
    { id:"c02", bateau:"Costa Pacifica",  compagnie:"Costa Cruises", date:"2025-09-06", escale:"Lomé", touristes:240, circuit:"Circuit 2 – Lac Togo & Togoville",       charges:{ bus:{nb:5,tarif:45000,total:225000}, carburant:{litres:155,prixL:850,total:131750}, guides:{nb:3,tarif:25000,total:75000}, sites:[{nom:"Togoville (pirogue)",nb:240,tarif:5000,total:1200000}], repas:{nb:240,tarif:8000,total:1920000}, divers:42000 }, recette:240*100000, statut:"terminé" },
    { id:"c03", bateau:"Aida Prima",      compagnie:"AIDA Cruises",  date:"2025-10-18", escale:"Lomé", touristes:195, circuit:"Circuit 4 – Aného & Route des Esclaves", charges:{ bus:{nb:4,tarif:45000,total:180000}, carburant:{litres:220,prixL:850,total:187000}, guides:{nb:3,tarif:25000,total:75000}, sites:[{nom:"Maison des Esclaves",nb:195,tarif:3500,total:682500}], repas:{nb:195,tarif:8000,total:1560000}, divers:38000 }, recette:195*100000, statut:"terminé" },
    { id:"c04", bateau:"MSC Splendida",   compagnie:"MSC Cruises",   date:"2025-11-12", escale:"Lomé", touristes:320, circuit:"Circuit 1 – Lomé Authentique",          charges:{ bus:{nb:7,tarif:45000,total:315000}, carburant:{litres:200,prixL:850,total:170000}, guides:{nb:4,tarif:25000,total:100000}, sites:[{nom:"Musée National",nb:320,tarif:3000,total:960000},{nom:"Marché des Féticheurs",nb:320,tarif:2000,total:640000}], repas:{nb:320,tarif:8000,total:2560000}, divers:60000 }, recette:320*55000, statut:"terminé" },
    { id:"c05", bateau:"Costa Fascinosa", compagnie:"Costa Cruises", date:"2025-12-08", escale:"Lomé", touristes:210, circuit:"Circuit 2 – Lac Togo & Togoville",       charges:{ bus:{nb:5,tarif:45000,total:225000}, carburant:{litres:160,prixL:850,total:136000}, guides:{nb:3,tarif:25000,total:75000}, sites:[{nom:"Togoville (pirogue)",nb:210,tarif:5000,total:1050000}], repas:{nb:210,tarif:8000,total:1680000}, divers:40000 }, recette:210*100000, statut:"terminé" },
    { id:"c06", bateau:"MSC Armonia",     compagnie:"MSC Cruises",   date:"2026-01-20", escale:"Lomé", touristes:180, circuit:"Circuit 3 – Kpalimé & Cascades",         charges:{ bus:{nb:4,tarif:45000,total:180000}, carburant:{litres:280,prixL:850,total:238000}, guides:{nb:3,tarif:25000,total:75000}, sites:[{nom:"Chutes de Kpimé",nb:180,tarif:4000,total:720000}], repas:{nb:180,tarif:9000,total:1620000}, divers:35000 }, recette:180*120000, statut:"terminé" },
    { id:"c07", bateau:"Aida Stella",     compagnie:"AIDA Cruises",  date:"2026-02-05", escale:"Lomé", touristes:390, circuit:"Circuit 1 – Lomé Authentique",          charges:{ bus:{nb:8,tarif:45000,total:360000}, carburant:{litres:230,prixL:850,total:195500}, guides:{nb:5,tarif:25000,total:125000}, sites:[{nom:"Musée National",nb:390,tarif:3000,total:1170000},{nom:"Marché des Féticheurs",nb:390,tarif:2000,total:780000}], repas:{nb:390,tarif:8000,total:3120000}, divers:75000 }, recette:390*55000, statut:"terminé" },
    { id:"c08", bateau:"MSC Splendida",   compagnie:"MSC Cruises",   date:"2026-03-15", escale:"Lomé", touristes:280, circuit:"Circuit 1 – Lomé Authentique",          charges:{ bus:{nb:6,tarif:45000,total:270000}, carburant:{litres:180,prixL:850,total:153000}, guides:{nb:4,tarif:25000,total:100000}, sites:[{nom:"Musée National",nb:280,tarif:3000,total:840000},{nom:"Marché des Féticheurs",nb:280,tarif:2000,total:560000}], repas:{nb:280,tarif:8000,total:2240000}, divers:50000 }, recette:280*55000, statut:"terminé" },
    { id:"c09", bateau:"Norwegian Jade",  compagnie:"NCL",           date:"2026-04-22", escale:"Lomé", touristes:150, circuit:"Circuit 4 – Aného & Route des Esclaves", charges:{ bus:{nb:3,tarif:45000,total:135000}, carburant:{litres:220,prixL:850,total:187000}, guides:{nb:2,tarif:25000,total:50000}, sites:[{nom:"Maison des Esclaves",nb:150,tarif:3500,total:525000}], repas:{nb:150,tarif:8000,total:1200000}, divers:30000 }, recette:150*100000, statut:"terminé" },
    { id:"c10", bateau:"Costa Diadema",   compagnie:"Costa Cruises", date:"2026-05-10", escale:"Lomé", touristes:260, circuit:"Circuit 2 – Lac Togo & Togoville",       charges:{ bus:{nb:6,tarif:45000,total:270000}, carburant:{litres:165,prixL:850,total:140250}, guides:{nb:3,tarif:25000,total:75000}, sites:[{nom:"Togoville (pirogue)",nb:260,tarif:5000,total:1300000}], repas:{nb:260,tarif:8000,total:2080000}, divers:45000 }, recette:260*100000, statut:"confirmé" },
    { id:"c11", bateau:"MSC Orchestra",   compagnie:"MSC Cruises",   date:"2026-06-18", escale:"Lomé", touristes:220, circuit:"Circuit 3 – Kpalimé & Cascades",         charges:{ bus:{nb:5,tarif:45000,total:225000}, carburant:{litres:290,prixL:850,total:246500}, guides:{nb:3,tarif:25000,total:75000}, sites:[{nom:"Chutes de Kpimé",nb:220,tarif:4000,total:880000}], repas:{nb:220,tarif:9000,total:1980000}, divers:48000 }, recette:220*120000, statut:"prévu" },
    { id:"c12", bateau:"Aida Cara",       compagnie:"AIDA Cruises",  date:"2026-07-24", escale:"Lomé", touristes:290, circuit:"Circuit 1 – Lomé Authentique",          charges:{ bus:{nb:6,tarif:45000,total:270000}, carburant:{litres:185,prixL:850,total:157250}, guides:{nb:4,tarif:25000,total:100000}, sites:[{nom:"Musée National",nb:290,tarif:3000,total:870000},{nom:"Marché des Féticheurs",nb:290,tarif:2000,total:580000}], repas:{nb:290,tarif:8000,total:2320000}, divers:52000 }, recette:290*55000, statut:"prévu" },
  ],
  // 8 individuels répartis sur l'année
  individuels: [
    { id:"i1", type:"individuel", nom:"Sophie Renard",           nationalite:"Française",    arrivee:"2025-09-15", depart:"2025-09-19", circuit:"Circuit 2 – Lac Togo",          hotel:"Hôtel Sarakawa",  nuits:4, charges:{ hotel:{nuits:4,tarif:65000,total:260000}, guide:{jours:3,tarif:25000,total:75000}, chauffeur:{jours:3,tarif:20000,total:60000}, carburant:{litres:60,prixL:850,total:51000}, sites:[{nom:"Togoville",nb:1,tarif:5000,total:5000}], divers:10000 }, recette:100000, statut:"terminé" },
    { id:"i2", type:"groupe",     nom:"Groupe Allemagne 12 pax", nationalite:"Allemande",   arrivee:"2025-11-05", depart:"2025-11-09", circuit:"Circuit 3 – Kpalimé",           hotel:"Hôtel Ibis Lomé", nuits:4, charges:{ hotel:{nuits:4,tarif:55000,total:220000}, guide:{jours:4,tarif:25000,total:100000}, chauffeur:{jours:4,tarif:20000,total:80000}, carburant:{litres:250,prixL:850,total:212500}, sites:[{nom:"Chutes de Kpimé",nb:12,tarif:4000,total:48000}], divers:25000 }, recette:12*120000, statut:"terminé" },
    { id:"i3", type:"individuel", nom:"Marco Bianchi",            nationalite:"Italienne",   arrivee:"2025-12-20", depart:"2025-12-23", circuit:"Circuit 1 – Lomé Authentique",  hotel:"Hôtel Sarakawa",  nuits:3, charges:{ hotel:{nuits:3,tarif:65000,total:195000}, guide:{jours:2,tarif:25000,total:50000}, chauffeur:{jours:2,tarif:20000,total:40000}, carburant:{litres:40,prixL:850,total:34000}, sites:[{nom:"Musée National",nb:1,tarif:3000,total:3000}], divers:8000 }, recette:75000, statut:"terminé" },
    { id:"i4", type:"groupe",     nom:"Famille Dupont 5 pax",    nationalite:"Belge",       arrivee:"2026-01-10", depart:"2026-01-14", circuit:"Circuit 2 – Lac Togo",          hotel:"Hôtel Sarakawa",  nuits:4, charges:{ hotel:{nuits:4,tarif:65000,total:260000}, guide:{jours:3,tarif:22000,total:66000}, chauffeur:{jours:3,tarif:20000,total:60000}, carburant:{litres:80,prixL:850,total:68000}, sites:[{nom:"Togoville",nb:5,tarif:5000,total:25000}], divers:15000 }, recette:5*100000, statut:"terminé" },
    { id:"i5", type:"individuel", nom:"Aminata Diallo",           nationalite:"Sénégalaise", arrivee:"2026-02-22", depart:"2026-02-25", circuit:"Circuit 4 – Aného",             hotel:"Hôtel Ibis Lomé", nuits:3, charges:{ hotel:{nuits:3,tarif:55000,total:165000}, guide:{jours:2,tarif:20000,total:40000}, chauffeur:{jours:2,tarif:20000,total:40000}, carburant:{litres:120,prixL:850,total:102000}, sites:[{nom:"Maison des Esclaves",nb:1,tarif:3500,total:3500}], divers:10000 }, recette:100000, statut:"terminé" },
    { id:"i6", type:"groupe",     nom:"Tour Op. Espagne 8 pax",  nationalite:"Espagnole",   arrivee:"2026-03-18", depart:"2026-03-22", circuit:"Circuit 1 – Lomé Authentique",  hotel:"Hôtel Sarakawa",  nuits:4, charges:{ hotel:{nuits:4,tarif:65000,total:260000}, guide:{jours:4,tarif:25000,total:100000}, chauffeur:{jours:4,tarif:20000,total:80000}, carburant:{litres:90,prixL:850,total:76500}, sites:[{nom:"Musée National",nb:8,tarif:3000,total:24000}], divers:20000 }, recette:8*75000, statut:"terminé" },
    { id:"i7", type:"individuel", nom:"Thomas Weber",             nationalite:"Allemande",   arrivee:"2026-04-28", depart:"2026-05-02", circuit:"Circuit 3 – Kpalimé",           hotel:"Hôtel Ibis Lomé", nuits:4, charges:{ hotel:{nuits:4,tarif:55000,total:220000}, guide:{jours:3,tarif:25000,total:75000}, chauffeur:{jours:3,tarif:20000,total:60000}, carburant:{litres:280,prixL:850,total:238000}, sites:[{nom:"Chutes de Kpimé",nb:1,tarif:4000,total:4000}], divers:12000 }, recette:120000, statut:"confirmé" },
    { id:"i8", type:"groupe",     nom:"Groupe Suisse 6 pax",     nationalite:"Suisse",      arrivee:"2026-06-05", depart:"2026-06-09", circuit:"Circuit 2 – Lac Togo",          hotel:"Hôtel Sarakawa",  nuits:4, charges:{ hotel:{nuits:4,tarif:65000,total:260000}, guide:{jours:3,tarif:25000,total:75000}, chauffeur:{jours:3,tarif:20000,total:60000}, carburant:{litres:70,prixL:850,total:59500}, sites:[{nom:"Togoville (pirogue)",nb:6,tarif:5000,total:30000}], divers:18000 }, recette:6*100000, statut:"prévu" },
  ],
};

// ── Helpers ───────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("fr-FR").format(Math.round(n || 0)) + " FCFA";
const fmtShort = (n) => {
  if (n >= 1000000) return (n/1000000).toFixed(1) + "M";
  if (n >= 1000)    return (n/1000).toFixed(0) + "K";
  return String(n);
};
const uid = () => Math.random().toString(36).slice(2, 9);
const today = () => new Date().toISOString().split("T")[0];

function totalChargesCroisiere(c) {
  const ch = c.charges;
  const sites = (ch.sites||[]).reduce((s,x)=>s+x.total,0);
  return (ch.bus?.total||0)+(ch.carburant?.total||0)+(ch.guides?.total||0)+sites+(ch.repas?.total||0)+(ch.divers||0);
}
function totalChargesIndiv(i) {
  const ch = i.charges;
  const sites = (ch.sites||[]).reduce((s,x)=>s+x.total,0);
  return (ch.hotel?.total||0)+(ch.guide?.total||0)+(ch.chauffeur?.total||0)+(ch.carburant?.total||0)+sites+(ch.divers||0);
}

// ══════════════════════════════════════════════════════
// COMPOSANTS UI
// ══════════════════════════════════════════════════════

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy:   #0D2B4E;
    --teal:   #1A7090;
    --tealDk: #115A72;
    --tealLt: #EBF5F9;
    --cyan:   #00C8E0;
    --border: #D8E8EE;
    --muted:  #6B8A9A;
    --body:   #2E4A5F;
    --offwh:  #F7FAFB;
    --danger: #C0392B;
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--offwh); color: var(--navy); }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  /* Layout */
  .app { display: flex; height: 100vh; overflow: hidden; }

  /* Sidebar */
  .sidebar {
    width: 220px; flex-shrink: 0;
    background: var(--navy);
    display: flex; flex-direction: column;
    padding: 0;
    overflow: hidden;
  }
  .sidebar-logo {
    padding: 24px 20px 20px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .sidebar-logo .brand { font-family: 'DM Serif Display', serif; color: white; font-size: 15px; line-height: 1.3; }
  .sidebar-logo .sub   { color: rgba(255,255,255,0.4); font-size: 10px; letter-spacing: 2px; text-transform: uppercase; margin-top: 2px; }

  .nav { flex: 1; padding: 12px 0; overflow-y: auto; }
  .nav-section { padding: 16px 20px 6px; font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.3); }
  .nav-item {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 20px; cursor: pointer;
    color: rgba(255,255,255,0.55); font-size: 13px; font-weight: 500;
    transition: all 0.15s; border-left: 3px solid transparent;
  }
  .nav-item:hover  { color: white; background: rgba(255,255,255,0.05); }
  .nav-item.active { color: white; background: rgba(255,255,255,0.08); border-left-color: var(--cyan); }
  .nav-item svg { width:15px; height:15px; flex-shrink:0; }

  /* Main */
  .main { flex: 1; overflow-y: auto; }
  .page-header {
    padding: 28px 32px 20px;
    border-bottom: 1px solid var(--border);
    background: white;
    display: flex; align-items: center; justify-content: space-between;
    position: sticky; top: 0; z-index: 10;
  }
  .page-title { font-family: 'DM Serif Display', serif; font-size: 22px; color: var(--navy); }
  .page-sub   { font-size: 12px; color: var(--muted); margin-top: 2px; }
  .page-body  { padding: 28px 32px; }

  /* Buttons */
  .btn {
    display: inline-flex; align-items: center; gap: 7px;
    padding: 9px 18px; border-radius: 6px; border: none;
    font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 600;
    cursor: pointer; transition: all 0.15s; white-space: nowrap;
  }
  .btn-primary { background: var(--teal); color: white; }
  .btn-primary:hover { background: var(--tealDk); }
  .btn-ghost { background: transparent; color: var(--teal); border: 1.5px solid var(--border); }
  .btn-ghost:hover { border-color: var(--teal); background: var(--tealLt); }
  .btn-danger { background: transparent; color: var(--danger); border: 1.5px solid var(--border); }
  .btn-danger:hover { background: #FEF2F2; border-color: var(--danger); }
  .btn-sm { padding: 6px 12px; font-size: 12px; }
  .btn svg { width:14px; height:14px; }

  /* Cards */
  .card {
    background: white; border: 1px solid var(--border);
    border-radius: 10px; overflow: hidden;
  }
  .card-header {
    padding: 16px 20px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
  }
  .card-title { font-size: 13px; font-weight: 700; color: var(--navy); }
  .card-body  { padding: 20px; }

  /* KPI */
  .kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }
  .kpi {
    background: white; border: 1px solid var(--border);
    border-radius: 10px; padding: 20px;
    border-top: 3px solid var(--teal);
  }
  .kpi-label { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px; }
  .kpi-value { font-family: 'DM Serif Display', serif; font-size: 28px; color: var(--navy); line-height: 1; }
  .kpi-sub   { font-size: 11px; color: var(--muted); margin-top: 6px; }
  .kpi-pos   { color: #1A7090; }
  .kpi-neg   { color: var(--danger); }
  .kpi.accent { border-top-color: var(--cyan); }

  /* Table */
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th { padding: 10px 14px; text-align: left; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; color: var(--muted); background: var(--offwh); border-bottom: 1px solid var(--border); font-weight: 600; }
  td { padding: 12px 14px; border-bottom: 1px solid var(--border); color: var(--body); vertical-align: middle; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: var(--tealLt); }
  .td-bold { font-weight: 700; color: var(--navy); }
  .td-amount { font-weight: 700; color: var(--teal); font-variant-numeric: tabular-nums; }
  .td-muted  { color: var(--muted); font-size: 12px; }

  /* Badges */
  .badge {
    display: inline-flex; align-items: center;
    padding: 3px 9px; border-radius: 20px;
    font-size: 11px; font-weight: 600;
  }
  .badge-success { background: #E8F5F0; color: #1A7090; }
  .badge-warn    { background: #FEF9EC; color: #B8800A; }
  .badge-info    { background: #EBF5F9; color: #1A7090; }
  .badge-danger  { background: #FEECEC; color: #C0392B; }
  .badge-draft   { background: #F0F4F8; color: #6B8A9A; }

  /* Type badges */
  .type-bus    { background:#E8F5F9; color:#0E7490; }
  .type-guide  { background:#EEF5EE; color:#166534; }
  .type-hotel  { background:#F5F0FF; color:#6D28D9; }
  .type-site   { background:#FFF4E8; color:#B8500A; }

  /* Form */
  .form-grid { display: grid; gap: 16px; }
  .form-grid-2 { grid-template-columns: 1fr 1fr; }
  .form-grid-3 { grid-template-columns: 1fr 1fr 1fr; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-label { font-size: 11px; font-weight: 600; color: var(--body); text-transform: uppercase; letter-spacing: 0.5px; }
  .form-input, .form-select, .form-textarea {
    padding: 9px 12px; border: 1.5px solid var(--border);
    border-radius: 6px; font-family: 'DM Sans', sans-serif;
    font-size: 13px; color: var(--navy); background: white;
    transition: border-color 0.15s; outline: none;
  }
  .form-input:focus, .form-select:focus, .form-textarea:focus { border-color: var(--teal); }
  .form-textarea { min-height: 80px; resize: vertical; }
  .form-section { font-size: 11px; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: 1px; padding-bottom: 8px; border-bottom: 1px solid var(--border); margin-bottom: 4px; }

  /* Modal */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(13,43,78,0.5);
    display: flex; align-items: center; justify-content: center;
    z-index: 100; padding: 20px;
    animation: fadeIn 0.15s ease;
  }
  @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
  .modal {
    background: white; border-radius: 12px;
    width: 100%; max-width: 700px; max-height: 90vh;
    display: flex; flex-direction: column;
    box-shadow: 0 20px 60px rgba(13,43,78,0.25);
    animation: slideUp 0.2s ease;
  }
  .modal-lg { max-width: 900px; }
  @keyframes slideUp { from { transform:translateY(20px); opacity:0 } to { transform:translateY(0); opacity:1 } }
  .modal-header {
    padding: 20px 24px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
    flex-shrink: 0;
  }
  .modal-title { font-family: 'DM Serif Display', serif; font-size: 18px; color: var(--navy); }
  .modal-close { background:none; border:none; cursor:pointer; color:var(--muted); padding:4px; border-radius:4px; }
  .modal-close:hover { color: var(--navy); background: var(--offwh); }
  .modal-body { padding: 24px; overflow-y: auto; flex: 1; }
  .modal-footer { padding: 16px 24px; border-top: 1px solid var(--border); display:flex; justify-content:flex-end; gap:10px; flex-shrink:0; }

  /* Detail panel */
  .detail-block { background: var(--offwh); border-radius: 8px; padding: 16px 20px; margin-bottom: 16px; }
  .detail-row { display:flex; justify-content:space-between; align-items:center; padding: 7px 0; border-bottom: 1px solid var(--border); }
  .detail-row:last-child { border-bottom:none; }
  .detail-key   { font-size: 12px; color: var(--muted); }
  .detail-val   { font-size: 13px; font-weight: 600; color: var(--navy); }
  .detail-total { display:flex; justify-content:space-between; align-items:center; padding: 12px 16px; background: var(--navy); border-radius: 8px; color:white; margin-top: 12px; }
  .detail-total-label { font-size:12px; opacity:0.7; }
  .detail-total-val   { font-size:18px; font-weight:700; color:var(--cyan); }
  .marge-pos { color: #22C55E; font-weight:700; }
  .marge-neg { color: #F87171; font-weight:700; }

  /* Dashboard charts */
  .chart-bar { display:flex; align-items:flex-end; gap:8px; height:80px; }
  .bar-item   { flex:1; display:flex; flex-direction:column; align-items:center; gap:4px; }
  .bar-fill   { width:100%; background:var(--teal); border-radius:4px 4px 0 0; transition:height 0.3s ease; min-height:4px; }
  .bar-label  { font-size:9px; color:var(--muted); }

  /* Empty state */
  .empty { text-align:center; padding: 60px 20px; color: var(--muted); }
  .empty-icon { font-size:40px; margin-bottom:12px; opacity:0.4; }
  .empty-text { font-size:14px; font-weight:500; }
  .empty-sub  { font-size:12px; margin-top:6px; }

  /* Alert */
  .alert { padding: 12px 16px; border-radius: 8px; font-size:13px; margin-bottom:16px; }
  .alert-info { background: var(--tealLt); color: var(--teal); border-left: 3px solid var(--teal); }

  /* Tabs */
  .tabs { display:flex; gap:0; border-bottom: 1px solid var(--border); margin-bottom: 24px; }
  .tab { padding: 10px 20px; font-size:13px; font-weight:500; color:var(--muted); cursor:pointer; border-bottom: 2px solid transparent; transition:all 0.15s; margin-bottom:-1px; }
  .tab:hover { color:var(--navy); }
  .tab.active { color:var(--teal); border-bottom-color:var(--teal); font-weight:700; }

  /* Responsive */
  @media (max-width: 1100px) { .kpi-grid { grid-template-columns: repeat(2,1fr); } }
`;

// ── Icons SVG ─────────────────────────────────────────
const Icon = ({ name, size=16 }) => {
  const paths = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    ship:      <><path d="M2 20l3-8h14l3 8"/><path d="M12 4v8M8 8h8"/><path d="M2 20c2-2 6-2 8 0s6 2 8 0"/></>,
    person:    <><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0116 0v2"/></>,
    building:  <><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></>,
    report:    <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></>,
    plus:      <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    eye:       <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    edit:      <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
    trash:     <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></>,
    close:     <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    check:     <><polyline points="20 6 9 17 4 12"/></>,
    trend:     <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></>,
    anchor:    <><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0020 0h-3"/></>,
    wallet:    <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M16 13a1 1 0 100-2 1 1 0 000 2z"/><path d="M22 10H16a2 2 0 000 4h6"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
};

// ── Modal wrapper ─────────────────────────────────────
function Modal({ title, onClose, children, footer, large }) {
  return (
    <div className="modal-overlay" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className={`modal${large?" modal-lg":""}`}>
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          <button className="modal-close" onClick={onClose}><Icon name="close" size={18}/></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

// ── Detail Croisière ──────────────────────────────────
function DetailCroisiere({ item, onClose }) {
  const charges = totalChargesCroisiere(item);
  const marge   = item.recette - charges;
  const taux    = item.recette > 0 ? ((marge/item.recette)*100).toFixed(1) : 0;
  const ch = item.charges;

  return (
    <Modal title={`${item.bateau} — ${item.date}`} onClose={onClose} large>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:20}}>
        <div>
          <div className="form-section" style={{marginBottom:12}}>Informations escale</div>
          <div className="detail-block">
            {[["Bateau",item.bateau],["Compagnie",item.compagnie],["Email",item.email||"—"],["Téléphone",item.telephone||"—"],["Date",item.date],["Port",item.escale],["Touristes",item.touristes+" pax"],["Circuit",item.circuit]].map(([k,v])=>(
              <div className="detail-row" key={k}><span className="detail-key">{k}</span><span className="detail-val">{v}</span></div>
            ))}
          </div>
          <div className="form-section" style={{marginBottom:12}}>Recette</div>
          <div className="detail-block">
            <div className="detail-row"><span className="detail-key">Recette brute</span><span className="detail-val" style={{color:T.teal}}>{fmt(item.recette)}</span></div>
            <div className="detail-row"><span className="detail-key">Total charges</span><span className="detail-val" style={{color:T.danger}}>{fmt(charges)}</span></div>
            <div className="detail-row"><span className="detail-key">Marge</span><span className={`detail-val ${marge>=0?"marge-pos":"marge-neg"}`}>{fmt(marge)} ({taux}%)</span></div>
          </div>
        </div>
        <div>
          <div className="form-section" style={{marginBottom:12}}>Détail des charges</div>
          <div className="detail-block">
            {ch.bus && <div className="detail-row"><span className="detail-key">Bus ({ch.bus.nb} véh.)</span><span className="detail-val">{fmt(ch.bus.total)}</span></div>}
            {ch.carburant && <div className="detail-row"><span className="detail-key">Carburant ({ch.carburant.litres}L)</span><span className="detail-val">{fmt(ch.carburant.total)}</span></div>}
            {ch.guides && <div className="detail-row"><span className="detail-key">Guides ({ch.guides.nb})</span><span className="detail-val">{fmt(ch.guides.total)}</span></div>}
            {(ch.sites||[]).map(s=>(
              <div className="detail-row" key={s.nom}><span className="detail-key">Site: {s.nom}</span><span className="detail-val">{fmt(s.total)}</span></div>
            ))}
            {ch.repas && <div className="detail-row"><span className="detail-key">Repas ({ch.repas.nb} pax)</span><span className="detail-val">{fmt(ch.repas.total)}</span></div>}
            {ch.divers > 0 && <div className="detail-row"><span className="detail-key">Divers</span><span className="detail-val">{fmt(ch.divers)}</span></div>}
          </div>
          <div className="detail-total">
            <span className="detail-total-label">Total charges</span>
            <span className="detail-total-val">{fmt(charges)}</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}

// ── Detail Individuel ─────────────────────────────────
function DetailIndividuel({ item, onClose }) {
  const charges = totalChargesIndiv(item);
  const marge   = item.recette - charges;
  const taux    = item.recette > 0 ? ((marge/item.recette)*100).toFixed(1) : 0;
  const ch = item.charges;

  return (
    <Modal title={`${item.nom} — ${item.arrivee}`} onClose={onClose} large>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:20}}>
        <div>
          <div className="form-section" style={{marginBottom:12}}>Informations</div>
          <div className="detail-block">
            {[["Nom",item.nom],["Type",item.type],["Nationalité",item.nationalite||"—"],
              ...(item.type==="individuel"?[["Email",item.email||"—"],["Téléphone",item.telephone||"—"]]:[]),
              ["Arrivée",item.arrivee],["Départ",item.depart||"—"],["Circuit",item.circuit||"—"],["Hôtel",item.hotel||"—"],["Nuits",item.nuits||"—"]
            ].map(([k,v])=>(
              <div className="detail-row" key={k}><span className="detail-key">{k}</span><span className="detail-val">{v}</span></div>
            ))}
          </div>
          {item.type==="groupe" && (item.membres||[]).length > 0 && (
            <div style={{marginTop:12}}>
              <div className="form-section" style={{marginBottom:10}}>Membres du groupe ({item.membres.length})</div>
              {item.membres.map((m,i)=>(
                <div key={i} style={{background:"var(--offwh)",border:"1px solid var(--border)",borderRadius:8,padding:"10px 14px",marginBottom:8}}>
                  <div style={{fontWeight:700,fontSize:13,color:"var(--navy)",marginBottom:6}}>{m.nom||`Membre ${i+1}`}</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 16px"}}>
                    {[["Nationalité",m.nationalite],["Email",m.email],["Téléphone",m.telephone]].map(([k,v])=>v?(
                      <div key={k} style={{display:"flex",gap:6,fontSize:12}}><span style={{color:"var(--muted)"}}>{k} :</span><span style={{fontWeight:600,color:"var(--navy)"}}>{v}</span></div>
                    ):null)}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="detail-block" style={{marginTop:12}}>
            <div className="detail-row"><span className="detail-key">Recette</span><span className="detail-val" style={{color:T.teal}}>{fmt(item.recette)}</span></div>
            <div className="detail-row"><span className="detail-key">Charges</span><span className="detail-val" style={{color:T.danger}}>{fmt(charges)}</span></div>
            <div className="detail-row"><span className="detail-key">Marge</span><span className={`detail-val ${marge>=0?"marge-pos":"marge-neg"}`}>{fmt(marge)} ({taux}%)</span></div>
          </div>
        </div>
        <div>
          <div className="form-section" style={{marginBottom:12}}>Détail des charges</div>
          <div className="detail-block">
            {ch.hotel && <div className="detail-row"><span className="detail-key">Hôtel ({ch.hotel.nuits} nuits)</span><span className="detail-val">{fmt(ch.hotel.total)}</span></div>}
            {ch.guide && <div className="detail-row"><span className="detail-key">Guide ({ch.guide.jours}j)</span><span className="detail-val">{fmt(ch.guide.total)}</span></div>}
            {ch.chauffeur && <div className="detail-row"><span className="detail-key">Chauffeur ({ch.chauffeur.jours}j)</span><span className="detail-val">{fmt(ch.chauffeur.total)}</span></div>}
            {ch.carburant && <div className="detail-row"><span className="detail-key">Carburant ({ch.carburant.litres}L)</span><span className="detail-val">{fmt(ch.carburant.total)}</span></div>}
            {(ch.sites||[]).map(s=>(
              <div className="detail-row" key={s.nom}><span className="detail-key">{s.nom}</span><span className="detail-val">{fmt(s.total)}</span></div>
            ))}
            {ch.divers > 0 && <div className="detail-row"><span className="detail-key">Divers</span><span className="detail-val">{fmt(ch.divers)}</span></div>}
          </div>
          <div className="detail-total">
            <span className="detail-total-label">Total charges</span>
            <span className="detail-total-val">{fmt(charges)}</span>
          </div>
        </div>
      </div>
    </Modal>
  );
}

// ── Formulaire Croisière ──────────────────────────────
function FormCroisiere({ initial, onSave, onClose }) {
  const [f, setF] = useState(initial || {
    bateau:"", compagnie:"", email:"", telephone:"", date:today(), escale:"Lomé", touristes:"",
    circuit:"", statut:"prévu",
    recette:"",
    charges:{ bus:{nb:"",tarif:"",total:0}, carburant:{litres:"",prixL:850,total:0},
              guides:{nb:"",tarif:"",total:0}, repas:{nb:"",tarif:8000,total:0},
              sites:[], divers:"" }
  });

  const upd = (k,v) => setF(p=>({...p,[k]:v}));
  const updC = (k,v) => setF(p=>({...p,charges:{...p.charges,[k]:v}}));

  const calcBus = () => {
    const t = (Number(f.charges.bus.nb)||0)*(Number(f.charges.bus.tarif)||0);
    updC("bus",{...f.charges.bus,total:t});
  };
  const calcCarb = () => {
    const t = (Number(f.charges.carburant.litres)||0)*(Number(f.charges.carburant.prixL)||0);
    updC("carburant",{...f.charges.carburant,total:t});
  };
  const calcGuides = () => {
    const t = (Number(f.charges.guides.nb)||0)*(Number(f.charges.guides.tarif)||0);
    updC("guides",{...f.charges.guides,total:t});
  };
  const calcRepas = () => {
    const t = (Number(f.charges.repas.nb)||0)*(Number(f.charges.repas.tarif)||0);
    updC("repas",{...f.charges.repas,total:t});
  };

  const addSite = () => updC("sites",[...f.charges.sites,{nom:"",nb:"",tarif:"",total:0}]);
  const updSite = (i,k,v) => {
    const sites = [...f.charges.sites];
    sites[i]={...sites[i],[k]:v};
    if(k==="nb"||k==="tarif") sites[i].total=(Number(k==="nb"?v:sites[i].nb)||0)*(Number(k==="tarif"?v:sites[i].tarif)||0);
    updC("sites",sites);
  };
  const delSite = (i) => updC("sites",f.charges.sites.filter((_,j)=>j!==i));

  const save = () => {
    if (!f.bateau || !f.date) return;
    onSave({ ...f, id: f.id||uid(), touristes:Number(f.touristes)||0, recette:Number(f.recette)||0,
             charges:{...f.charges, divers:Number(f.charges.divers)||0} });
  };

  return (
    <Modal title={initial?"Modifier l'escale":"Nouvelle escale croisière"} onClose={onClose} large
      footer={<><button className="btn btn-ghost" onClick={onClose}>Annuler</button><button className="btn btn-primary" onClick={save}><Icon name="check"/>Enregistrer</button></>}>
      <div className="form-grid" style={{gap:20}}>
        <div className="form-section">Informations du bateau</div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Nom du bateau *</label><input className="form-input" value={f.bateau} onChange={e=>upd("bateau",e.target.value)} placeholder="MSC Splendida"/></div>
          <div className="form-group"><label className="form-label">Compagnie</label><input className="form-input" value={f.compagnie} onChange={e=>upd("compagnie",e.target.value)} placeholder="MSC Cruises"/></div>
          <div className="form-group"><label className="form-label">Date escale *</label><input className="form-input" type="date" value={f.date} onChange={e=>upd("date",e.target.value)}/></div>
        </div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Port d'escale</label><input className="form-input" value={f.escale} onChange={e=>upd("escale",e.target.value)}/></div>
          <div className="form-group"><label className="form-label">Nb touristes</label><input className="form-input" type="number" value={f.touristes} onChange={e=>upd("touristes",e.target.value)}/></div>
          <div className="form-group"><label className="form-label">Statut</label>
            <select className="form-select" value={f.statut} onChange={e=>upd("statut",e.target.value)}>
              <option value="prévu">Prévu</option><option value="confirmé">Confirmé</option><option value="en cours">En cours</option><option value="terminé">Terminé</option>
            </select>
          </div>
        </div>
        <div className="form-grid form-grid-2">
          <div className="form-group"><label className="form-label">Circuit</label><input className="form-input" value={f.circuit} onChange={e=>upd("circuit",e.target.value)} placeholder="Circuit 1 – Lomé Authentique"/></div>
          <div className="form-group"><label className="form-label">Recette totale (FCFA)</label><input className="form-input" type="number" value={f.recette} onChange={e=>upd("recette",e.target.value)}/></div>
        </div>
        <div className="form-grid form-grid-2">
          <div className="form-group"><label className="form-label">Email contact</label><input className="form-input" type="email" value={f.email||""} onChange={e=>upd("email",e.target.value)} placeholder="agent@compagnie.com"/></div>
          <div className="form-group"><label className="form-label">Téléphone contact</label><input className="form-input" type="tel" value={f.telephone||""} onChange={e=>upd("telephone",e.target.value)} placeholder="+33 1 00 00 00 00"/></div>
        </div>

        <div className="form-section">Charges</div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Nb bus</label><input className="form-input" type="number" value={f.charges.bus.nb} onChange={e=>{updC("bus",{...f.charges.bus,nb:e.target.value});}} onBlur={calcBus}/></div>
          <div className="form-group"><label className="form-label">Tarif bus/jour (FCFA)</label><input className="form-input" type="number" value={f.charges.bus.tarif} onChange={e=>updC("bus",{...f.charges.bus,tarif:e.target.value})} onBlur={calcBus}/></div>
          <div className="form-group"><label className="form-label">Total bus</label><input className="form-input" value={fmt(f.charges.bus.total)} readOnly style={{background:"var(--tealLt)",fontWeight:600}}/></div>
        </div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Litres carburant</label><input className="form-input" type="number" value={f.charges.carburant.litres} onChange={e=>updC("carburant",{...f.charges.carburant,litres:e.target.value})} onBlur={calcCarb}/></div>
          <div className="form-group"><label className="form-label">Prix/litre (FCFA)</label><input className="form-input" type="number" value={f.charges.carburant.prixL} onChange={e=>updC("carburant",{...f.charges.carburant,prixL:e.target.value})} onBlur={calcCarb}/></div>
          <div className="form-group"><label className="form-label">Total carburant</label><input className="form-input" value={fmt(f.charges.carburant.total)} readOnly style={{background:"var(--tealLt)",fontWeight:600}}/></div>
        </div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Nb guides</label><input className="form-input" type="number" value={f.charges.guides.nb} onChange={e=>updC("guides",{...f.charges.guides,nb:e.target.value})} onBlur={calcGuides}/></div>
          <div className="form-group"><label className="form-label">Tarif guide/jour</label><input className="form-input" type="number" value={f.charges.guides.tarif} onChange={e=>updC("guides",{...f.charges.guides,tarif:e.target.value})} onBlur={calcGuides}/></div>
          <div className="form-group"><label className="form-label">Total guides</label><input className="form-input" value={fmt(f.charges.guides.total)} readOnly style={{background:"var(--tealLt)",fontWeight:600}}/></div>
        </div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Nb repas</label><input className="form-input" type="number" value={f.charges.repas.nb} onChange={e=>updC("repas",{...f.charges.repas,nb:e.target.value})} onBlur={calcRepas}/></div>
          <div className="form-group"><label className="form-label">Tarif repas/pax</label><input className="form-input" type="number" value={f.charges.repas.tarif} onChange={e=>updC("repas",{...f.charges.repas,tarif:e.target.value})} onBlur={calcRepas}/></div>
          <div className="form-group"><label className="form-label">Total repas</label><input className="form-input" value={fmt(f.charges.repas.total)} readOnly style={{background:"var(--tealLt)",fontWeight:600}}/></div>
        </div>

        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <span className="form-section" style={{border:"none",marginBottom:0,paddingBottom:0}}>Sites touristiques</span>
          <button className="btn btn-ghost btn-sm" onClick={addSite}><Icon name="plus"/>Ajouter un site</button>
        </div>
        {f.charges.sites.map((site,i)=>(
          <div key={i} className="form-grid form-grid-3" style={{alignItems:"flex-end"}}>
            <div className="form-group"><label className="form-label">Nom du site</label><input className="form-input" value={site.nom} onChange={e=>updSite(i,"nom",e.target.value)}/></div>
            <div className="form-group"><label className="form-label">Nb touristes</label><input className="form-input" type="number" value={site.nb} onChange={e=>updSite(i,"nb",e.target.value)}/></div>
            <div style={{display:"flex",gap:8}}>
              <div className="form-group" style={{flex:1}}><label className="form-label">Tarif/pax</label><input className="form-input" type="number" value={site.tarif} onChange={e=>updSite(i,"tarif",e.target.value)}/></div>
              <button className="btn btn-danger btn-sm" style={{alignSelf:"flex-end"}} onClick={()=>delSite(i)}><Icon name="trash"/></button>
            </div>
          </div>
        ))}
        <div className="form-group"><label className="form-label">Charges diverses (FCFA)</label><input className="form-input" type="number" value={f.charges.divers} onChange={e=>updC("divers",e.target.value)} placeholder="0"/></div>
      </div>
    </Modal>
  );
}

// ── Formulaire Individuel ─────────────────────────────
function FormIndividuel({ initial, onSave, onClose }) {
  const [f, setF] = useState(initial || {
    type:"individuel", nom:"", email:"", telephone:"", nationalite:"", arrivee:today(), depart:"",
    circuit:"", hotel:"", nuits:"", statut:"prévu", recette:"",
    membres:[],
    charges:{ hotel:{nuits:"",tarif:"",total:0}, guide:{jours:"",tarif:"",total:0},
              chauffeur:{jours:"",tarif:"",total:0}, carburant:{litres:"",prixL:850,total:0},
              sites:[], divers:"" }
  });
  const upd = (k,v) => setF(p=>({...p,[k]:v}));
  const updC = (k,v) => setF(p=>({...p,charges:{...p.charges,[k]:v}}));

  const calc = (key, a, b) => {
    const t = (Number(f.charges[key][a])||0)*(Number(f.charges[key][b])||0);
    updC(key,{...f.charges[key],total:t});
  };
  const addSite = () => updC("sites",[...f.charges.sites,{nom:"",nb:1,tarif:"",total:0}]);
  const updSite = (i,k,v) => {
    const s=[...f.charges.sites]; s[i]={...s[i],[k]:v};
    if(k==="nb"||k==="tarif") s[i].total=(Number(k==="nb"?v:s[i].nb)||0)*(Number(k==="tarif"?v:s[i].tarif)||0);
    updC("sites",s);
  };

  // Gestion membres (groupes)
  const addMembre = () => setF(p=>({...p, membres:[...p.membres,{nom:"",email:"",telephone:"",nationalite:""}]}));
  const updMembre = (i,k,v) => { const m=[...f.membres]; m[i]={...m[i],[k]:v}; setF(p=>({...p,membres:m})); };
  const delMembre = (i) => setF(p=>({...p, membres:p.membres.filter((_,j)=>j!==i)}));

  const save = () => {
    if(!f.nom||!f.arrivee) return;
    onSave({...f, id:f.id||uid(), recette:Number(f.recette)||0, nuits:Number(f.nuits)||0,
            charges:{...f.charges,divers:Number(f.charges.divers)||0}});
  };

  return (
    <Modal title={initial?"Modifier":"Nouveau touriste / groupe"} onClose={onClose} large
      footer={<><button className="btn btn-ghost" onClick={onClose}>Annuler</button><button className="btn btn-primary" onClick={save}><Icon name="check"/>Enregistrer</button></>}>
      <div className="form-grid" style={{gap:20}}>
        <div className="form-section">Identification</div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Type</label>
            <select className="form-select" value={f.type} onChange={e=>upd("type",e.target.value)}>
              <option value="individuel">Individuel</option><option value="groupe">Groupe</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">Nom / Référence *</label><input className="form-input" value={f.nom} onChange={e=>upd("nom",e.target.value)}/></div>
          <div className="form-group"><label className="form-label">Nationalité</label><input className="form-input" value={f.nationalite} onChange={e=>upd("nationalite",e.target.value)}/></div>
        </div>
        <div className="form-grid form-grid-2">
          <div className="form-group">
            <label className="form-label">{f.type === "groupe" ? "Email contact principal" : "Email"}</label>
            <input className="form-input" type="email" value={f.email||""} onChange={e=>upd("email",e.target.value)} placeholder={f.type === "groupe" ? "agence@email.com" : "client@email.com"}/>
          </div>
          <div className="form-group">
            <label className="form-label">{f.type === "groupe" ? "Téléphone contact principal" : "Téléphone"}</label>
            <input className="form-input" type="tel" value={f.telephone||""} onChange={e=>upd("telephone",e.target.value)} placeholder="+228 90 00 00 00"/>
          </div>
        </div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Date arrivée *</label><input className="form-input" type="date" value={f.arrivee} onChange={e=>upd("arrivee",e.target.value)}/></div>
          <div className="form-group"><label className="form-label">Date départ</label><input className="form-input" type="date" value={f.depart} onChange={e=>upd("depart",e.target.value)}/></div>
          <div className="form-group"><label className="form-label">Statut</label>
            <select className="form-select" value={f.statut} onChange={e=>upd("statut",e.target.value)}>
              <option value="prévu">Prévu</option><option value="confirmé">Confirmé</option><option value="en cours">En cours</option><option value="terminé">Terminé</option>
            </select>
          </div>
        </div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Circuit</label><input className="form-input" value={f.circuit} onChange={e=>upd("circuit",e.target.value)}/></div>
          <div className="form-group"><label className="form-label">Hôtel</label><input className="form-input" value={f.hotel} onChange={e=>upd("hotel",e.target.value)}/></div>
          <div className="form-group"><label className="form-label">Recette (FCFA)</label><input className="form-input" type="number" value={f.recette} onChange={e=>upd("recette",e.target.value)}/></div>
        </div>
        {f.type === "groupe" && (
          <>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <span className="form-section" style={{border:"none",marginBottom:0,paddingBottom:0}}>
                Membres du groupe ({f.membres?.length||0} personne{(f.membres?.length||0)>1?"s":""})
              </span>
              <button className="btn btn-ghost btn-sm" onClick={addMembre}><Icon name="plus"/>Ajouter un membre</button>
            </div>
            {(f.membres||[]).length === 0 && (
              <div style={{padding:"12px 16px",background:"var(--tealLt)",borderRadius:8,fontSize:12,color:"var(--muted)"}}>
                Cliquez sur "Ajouter un membre" pour saisir les informations de chaque participant.
              </div>
            )}
            {(f.membres||[]).map((m,i)=>(
              <div key={i} style={{background:"var(--offwh)",border:"1px solid var(--border)",borderRadius:8,padding:"14px 16px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <span style={{fontSize:12,fontWeight:700,color:"var(--teal)"}}>Membre {i+1}</span>
                  <button className="btn btn-danger btn-sm" onClick={()=>delMembre(i)}><Icon name="trash"/></button>
                </div>
                <div className="form-grid form-grid-2" style={{gap:10}}>
                  <div className="form-group"><label className="form-label">Nom complet</label><input className="form-input" value={m.nom} onChange={e=>updMembre(i,"nom",e.target.value)} placeholder="Prénom Nom"/></div>
                  <div className="form-group"><label className="form-label">Nationalité</label><input className="form-input" value={m.nationalite} onChange={e=>updMembre(i,"nationalite",e.target.value)} placeholder="Française"/></div>
                  <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={m.email} onChange={e=>updMembre(i,"email",e.target.value)} placeholder="membre@email.com"/></div>
                  <div className="form-group"><label className="form-label">Téléphone</label><input className="form-input" type="tel" value={m.telephone} onChange={e=>updMembre(i,"telephone",e.target.value)} placeholder="+33 6 00 00 00 00"/></div>
                </div>
              </div>
            ))}
          </>
        )}

        <div className="form-section">Charges</div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Nuits hôtel</label><input className="form-input" type="number" value={f.charges.hotel.nuits} onChange={e=>updC("hotel",{...f.charges.hotel,nuits:e.target.value})} onBlur={()=>calc("hotel","nuits","tarif")}/></div>
          <div className="form-group"><label className="form-label">Tarif nuit (FCFA)</label><input className="form-input" type="number" value={f.charges.hotel.tarif} onChange={e=>updC("hotel",{...f.charges.hotel,tarif:e.target.value})} onBlur={()=>calc("hotel","nuits","tarif")}/></div>
          <div className="form-group"><label className="form-label">Total hôtel</label><input className="form-input" value={fmt(f.charges.hotel.total)} readOnly style={{background:"var(--tealLt)",fontWeight:600}}/></div>
        </div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Jours guide</label><input className="form-input" type="number" value={f.charges.guide.jours} onChange={e=>updC("guide",{...f.charges.guide,jours:e.target.value})} onBlur={()=>calc("guide","jours","tarif")}/></div>
          <div className="form-group"><label className="form-label">Tarif guide/jour</label><input className="form-input" type="number" value={f.charges.guide.tarif} onChange={e=>updC("guide",{...f.charges.guide,tarif:e.target.value})} onBlur={()=>calc("guide","jours","tarif")}/></div>
          <div className="form-group"><label className="form-label">Total guide</label><input className="form-input" value={fmt(f.charges.guide.total)} readOnly style={{background:"var(--tealLt)",fontWeight:600}}/></div>
        </div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Jours chauffeur</label><input className="form-input" type="number" value={f.charges.chauffeur.jours} onChange={e=>updC("chauffeur",{...f.charges.chauffeur,jours:e.target.value})} onBlur={()=>calc("chauffeur","jours","tarif")}/></div>
          <div className="form-group"><label className="form-label">Tarif chauffeur/jour</label><input className="form-input" type="number" value={f.charges.chauffeur.tarif} onChange={e=>updC("chauffeur",{...f.charges.chauffeur,tarif:e.target.value})} onBlur={()=>calc("chauffeur","jours","tarif")}/></div>
          <div className="form-group"><label className="form-label">Total chauffeur</label><input className="form-input" value={fmt(f.charges.chauffeur.total)} readOnly style={{background:"var(--tealLt)",fontWeight:600}}/></div>
        </div>
        <div className="form-grid form-grid-3">
          <div className="form-group"><label className="form-label">Litres carburant</label><input className="form-input" type="number" value={f.charges.carburant.litres} onChange={e=>updC("carburant",{...f.charges.carburant,litres:e.target.value})} onBlur={()=>calc("carburant","litres","prixL")}/></div>
          <div className="form-group"><label className="form-label">Prix/litre (FCFA)</label><input className="form-input" type="number" value={f.charges.carburant.prixL} onChange={e=>updC("carburant",{...f.charges.carburant,prixL:e.target.value})} onBlur={()=>calc("carburant","litres","prixL")}/></div>
          <div className="form-group"><label className="form-label">Total carburant</label><input className="form-input" value={fmt(f.charges.carburant.total)} readOnly style={{background:"var(--tealLt)",fontWeight:600}}/></div>
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <span className="form-section" style={{border:"none",marginBottom:0,paddingBottom:0}}>Sites</span>
          <button className="btn btn-ghost btn-sm" onClick={addSite}><Icon name="plus"/>Ajouter</button>
        </div>
        {f.charges.sites.map((s,i)=>(
          <div key={i} className="form-grid" style={{gridTemplateColumns:"2fr 1fr 1fr auto",alignItems:"flex-end",gap:8}}>
            <div className="form-group"><label className="form-label">Site</label><input className="form-input" value={s.nom} onChange={e=>updSite(i,"nom",e.target.value)}/></div>
            <div className="form-group"><label className="form-label">Nb</label><input className="form-input" type="number" value={s.nb} onChange={e=>updSite(i,"nb",e.target.value)}/></div>
            <div className="form-group"><label className="form-label">Tarif/pax</label><input className="form-input" type="number" value={s.tarif} onChange={e=>updSite(i,"tarif",e.target.value)}/></div>
            <button className="btn btn-danger btn-sm" style={{alignSelf:"flex-end"}} onClick={()=>updC("sites",f.charges.sites.filter((_,j)=>j!==i))}><Icon name="trash"/></button>
          </div>
        ))}
        <div className="form-group"><label className="form-label">Charges diverses</label><input className="form-input" type="number" value={f.charges.divers} onChange={e=>updC("divers",e.target.value)} placeholder="0"/></div>
      </div>
    </Modal>
  );
}

// ── Formulaire Prestataire ────────────────────────────
function FormPrestataire({ initial, onSave, onClose }) {
  const [f, setF] = useState(initial||{type:"bus",nom:"",email:"",telephone:"",tarif:"",unite:"jour",notes:""});
  const upd = (k,v) => setF(p=>({...p,[k]:v}));
  const save = () => { if(!f.nom) return; onSave({...f,id:f.id||uid(),tarif:Number(f.tarif)||0}); };
  return (
    <Modal title={initial?"Modifier le prestataire":"Nouveau prestataire"} onClose={onClose}
      footer={<><button className="btn btn-ghost" onClick={onClose}>Annuler</button><button className="btn btn-primary" onClick={save}><Icon name="check"/>Enregistrer</button></>}>
      <div className="form-grid" style={{gap:16}}>
        <div className="form-grid form-grid-2">
          <div className="form-group"><label className="form-label">Type</label>
            <select className="form-select" value={f.type} onChange={e=>upd("type",e.target.value)}>
              <option value="bus">Bus / Transport</option><option value="guide">Guide</option><option value="hotel">Hôtel</option><option value="site">Site touristique</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">Nom *</label><input className="form-input" value={f.nom} onChange={e=>upd("nom",e.target.value)}/></div>
        </div>
        <div className="form-grid form-grid-2">
          <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={f.email||""} onChange={e=>upd("email",e.target.value)} placeholder="contact@prestataire.com"/></div>
          <div className="form-group"><label className="form-label">Téléphone</label><input className="form-input" type="tel" value={f.telephone||""} onChange={e=>upd("telephone",e.target.value)} placeholder="+228 90 00 00 00"/></div>
        </div>
        <div className="form-grid form-grid-2">
          <div className="form-group"><label className="form-label">Tarif (FCFA)</label><input className="form-input" type="number" value={f.tarif} onChange={e=>upd("tarif",e.target.value)}/></div>
          <div className="form-group"><label className="form-label">Unité</label>
            <select className="form-select" value={f.unite} onChange={e=>upd("unite",e.target.value)}>
              <option value="jour">/ jour</option><option value="nuit">/ nuit</option><option value="touriste">/ touriste</option><option value="trajet">/ trajet</option>
            </select>
          </div>
        </div>
        <div className="form-group"><label className="form-label">Notes</label><textarea className="form-textarea" value={f.notes} onChange={e=>upd("notes",e.target.value)}/></div>
      </div>
    </Modal>
  );
}

// ══════════════════════════════════════════════════════
// PAGES
// ══════════════════════════════════════════════════════

function Dashboard({ data }) {
  const totalRecCrois = data.croisieres.reduce((s,c)=>s+c.recette,0);
  const totalRecIndiv = data.individuels.reduce((s,i)=>s+i.recette,0);
  const totalCharCrois = data.croisieres.reduce((s,c)=>s+totalChargesCroisiere(c),0);
  const totalCharIndiv = data.individuels.reduce((s,i)=>s+totalChargesIndiv(i),0);
  const totalRec = totalRecCrois + totalRecIndiv;
  const totalChar = totalCharCrois + totalCharIndiv;
  const marge = totalRec - totalChar;
  const nbPax = data.croisieres.reduce((s,c)=>s+c.touristes,0);

  const prochaines = [...data.croisieres].filter(c=>c.statut!=="terminé").sort((a,b)=>a.date.localeCompare(b.date)).slice(0,5);
  const prochIndiv = [...data.individuels].filter(i=>i.statut!=="terminé").sort((a,b)=>a.arrivee.localeCompare(b.arrivee)).slice(0,5);

  const statusBadge = (s) => {
    const map = {prévu:"badge-draft",confirmé:"badge-info","en cours":"badge-warn",terminé:"badge-success"};
    return <span className={`badge ${map[s]||"badge-draft"}`}>{s}</span>;
  };

  return (
    <div className="page-body">
      <div className="kpi-grid">
        <div className="kpi">
          <div className="kpi-label">Recette totale</div>
          <div className="kpi-value">{fmtShort(totalRec)}</div>
          <div className="kpi-sub">FCFA — toutes activités</div>
        </div>
        <div className="kpi">
          <div className="kpi-label">Total charges</div>
          <div className="kpi-value">{fmtShort(totalChar)}</div>
          <div className="kpi-sub" style={{color:T.danger}}>FCFA dépensés</div>
        </div>
        <div className="kpi accent">
          <div className="kpi-label">Marge nette</div>
          <div className="kpi-value" style={{color: marge>=0?T.teal:T.danger}}>{fmtShort(Math.abs(marge))}</div>
          <div className={`kpi-sub ${marge>=0?"kpi-pos":"kpi-neg"}`}>{totalRec>0?((marge/totalRec)*100).toFixed(1):0}% de marge</div>
        </div>
        <div className="kpi">
          <div className="kpi-label">Pax croisières</div>
          <div className="kpi-value">{nbPax.toLocaleString()}</div>
          <div className="kpi-sub">{data.croisieres.length} escale(s) · {data.individuels.length} individuel(s)</div>
        </div>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:20}}>
        <div className="card">
          <div className="card-header"><span className="card-title">Prochaines escales croisières</span></div>
          {prochaines.length===0
            ? <div className="empty"><div className="empty-text">Aucune escale prévue</div></div>
            : <div className="table-wrap"><table>
                <thead><tr><th>Bateau</th><th>Date</th><th>Pax</th><th>Statut</th></tr></thead>
                <tbody>{prochaines.map(c=>(
                  <tr key={c.id}>
                    <td className="td-bold">{c.bateau}</td>
                    <td>{c.date}</td>
                    <td>{c.touristes}</td>
                    <td>{statusBadge(c.statut)}</td>
                  </tr>
                ))}</tbody>
              </table></div>
          }
        </div>
        <div className="card">
          <div className="card-header"><span className="card-title">Touristes individuels à venir</span></div>
          {prochIndiv.length===0
            ? <div className="empty"><div className="empty-text">Aucun touriste prévu</div></div>
            : <div className="table-wrap"><table>
                <thead><tr><th>Nom</th><th>Arrivée</th><th>Circuit</th><th>Statut</th></tr></thead>
                <tbody>{prochIndiv.map(i=>(
                  <tr key={i.id}>
                    <td className="td-bold">{i.nom}</td>
                    <td>{i.arrivee}</td>
                    <td className="td-muted">{i.circuit||"—"}</td>
                    <td>{statusBadge(i.statut)}</td>
                  </tr>
                ))}</tbody>
              </table></div>
          }
        </div>
      </div>
    </div>
  );
}

function PageCroisieres({ data, setData }) {
  const [modal, setModal] = useState(null); // null | "new" | {item}
  const [detail, setDetail] = useState(null);

  const save = (item) => {
    setData(p => {
      const idx = p.croisieres.findIndex(c=>c.id===item.id);
      const list = idx>=0 ? p.croisieres.map((c,i)=>i===idx?item:c) : [...p.croisieres,item];
      return {...p, croisieres: list};
    });
    setModal(null);
  };
  const del = (id) => {
    if(window.confirm("Supprimer cette escale ?"))
      setData(p=>({...p, croisieres: p.croisieres.filter(c=>c.id!==id)}));
  };

  const statusBadge = (s) => {
    const map = {prévu:"badge-draft",confirmé:"badge-info","en cours":"badge-warn",terminé:"badge-success"};
    return <span className={`badge ${map[s]||"badge-draft"}`}>{s}</span>;
  };

  return (
    <>
      <div className="page-header">
        <div><div className="page-title">Croisières</div><div className="page-sub">Gestion des escales et réceptions de bateaux</div></div>
        <button className="btn btn-primary" onClick={()=>setModal("new")}><Icon name="plus"/>Nouvelle escale</button>
      </div>
      <div className="page-body">
        <div className="card">
          <div className="table-wrap">
            {data.croisieres.length===0
              ? <div className="empty"><div className="empty-icon"><Icon name="ship" size={40}/></div><div className="empty-text">Aucune escale enregistrée</div><div className="empty-sub">Cliquez sur "Nouvelle escale" pour commencer</div></div>
              : <table>
                  <thead><tr><th>Bateau</th><th>Compagnie</th><th>Date</th><th>Pax</th><th>Circuit</th><th>Recette</th><th>Charges</th><th>Marge</th><th>Statut</th><th></th></tr></thead>
                  <tbody>{data.croisieres.sort((a,b)=>b.date.localeCompare(a.date)).map(c=>{
                    const ch = totalChargesCroisiere(c);
                    const mg = c.recette - ch;
                    return (
                      <tr key={c.id}>
                        <td className="td-bold">{c.bateau}</td>
                        <td className="td-muted">{c.compagnie}</td>
                        <td>{c.date}</td>
                        <td>{c.touristes}</td>
                        <td className="td-muted" style={{maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.circuit||"—"}</td>
                        <td className="td-amount">{fmtShort(c.recette)}</td>
                        <td style={{color:T.danger,fontWeight:600}}>{fmtShort(ch)}</td>
                        <td className={mg>=0?"td-amount":""}style={mg<0?{color:T.danger,fontWeight:600}:{}}>{fmtShort(mg)}</td>
                        <td>{statusBadge(c.statut)}</td>
                        <td>
                          <div style={{display:"flex",gap:6}}>
                            <button className="btn btn-ghost btn-sm" onClick={()=>setDetail(c)}><Icon name="eye"/></button>
                            <button className="btn btn-ghost btn-sm" onClick={()=>setModal(c)}><Icon name="edit"/></button>
                            <button className="btn btn-danger btn-sm" onClick={()=>del(c.id)}><Icon name="trash"/></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}</tbody>
                </table>
            }
          </div>
        </div>
      </div>
      {modal && <FormCroisiere initial={modal==="new"?null:modal} onSave={save} onClose={()=>setModal(null)}/>}
      {detail && <DetailCroisiere item={detail} onClose={()=>setDetail(null)}/>}
    </>
  );
}

function PageIndividuels({ data, setData }) {
  const [modal, setModal] = useState(null);
  const [detail, setDetail] = useState(null);

  const save = (item) => {
    setData(p=>{
      const idx = p.individuels.findIndex(i=>i.id===item.id);
      const list = idx>=0?p.individuels.map((x,i)=>i===idx?item:x):[...p.individuels,item];
      return {...p,individuels:list};
    });
    setModal(null);
  };
  const del = (id) => {
    if(window.confirm("Supprimer ?"))
      setData(p=>({...p,individuels:p.individuels.filter(i=>i.id!==id)}));
  };
  const statusBadge = (s) => {
    const map = {prévu:"badge-draft",confirmé:"badge-info","en cours":"badge-warn",terminé:"badge-success"};
    return <span className={`badge ${map[s]||"badge-draft"}`}>{s}</span>;
  };

  return (
    <>
      <div className="page-header">
        <div><div className="page-title">Touristes individuels & groupes</div><div className="page-sub">Arrivées par avion, séjours hôteliers</div></div>
        <button className="btn btn-primary" onClick={()=>setModal("new")}><Icon name="plus"/>Nouveau dossier</button>
      </div>
      <div className="page-body">
        <div className="card">
          <div className="table-wrap">
            {data.individuels.length===0
              ? <div className="empty"><div className="empty-icon"><Icon name="person" size={40}/></div><div className="empty-text">Aucun dossier enregistré</div></div>
              : <table>
                  <thead><tr><th>Nom / Réf.</th><th>Type</th><th>Arrivée</th><th>Départ</th><th>Circuit</th><th>Hôtel</th><th>Recette</th><th>Charges</th><th>Marge</th><th>Statut</th><th></th></tr></thead>
                  <tbody>{data.individuels.sort((a,b)=>b.arrivee.localeCompare(a.arrivee)).map(i=>{
                    const ch=totalChargesIndiv(i); const mg=i.recette-ch;
                    return (
                      <tr key={i.id}>
                        <td className="td-bold">{i.nom}</td>
                        <td><span className={`badge ${i.type==="groupe"?"badge-warn":"badge-info"}`}>{i.type}</span></td>
                        <td>{i.arrivee}</td>
                        <td className="td-muted">{i.depart||"—"}</td>
                        <td className="td-muted" style={{maxWidth:140,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{i.circuit||"—"}</td>
                        <td className="td-muted">{i.hotel||"—"}</td>
                        <td className="td-amount">{fmtShort(i.recette)}</td>
                        <td style={{color:T.danger,fontWeight:600}}>{fmtShort(ch)}</td>
                        <td className={mg>=0?"td-amount":""}style={mg<0?{color:T.danger,fontWeight:600}:{}}>{fmtShort(mg)}</td>
                        <td>{statusBadge(i.statut)}</td>
                        <td>
                          <div style={{display:"flex",gap:6}}>
                            <button className="btn btn-ghost btn-sm" onClick={()=>setDetail(i)}><Icon name="eye"/></button>
                            <button className="btn btn-ghost btn-sm" onClick={()=>setModal(i)}><Icon name="edit"/></button>
                            <button className="btn btn-danger btn-sm" onClick={()=>del(i.id)}><Icon name="trash"/></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}</tbody>
                </table>
            }
          </div>
        </div>
      </div>
      {modal && <FormIndividuel initial={modal==="new"?null:modal} onSave={save} onClose={()=>setModal(null)}/>}
      {detail && <DetailIndividuel item={detail} onClose={()=>setDetail(null)}/>}
    </>
  );
}

function PagePrestataires({ data, setData }) {
  const [modal, setModal] = useState(null);
  const [filtre, setFiltre] = useState("tous");

  const save = (item) => {
    setData(p=>{
      const idx=p.prestataires.findIndex(x=>x.id===item.id);
      const list=idx>=0?p.prestataires.map((x,i)=>i===idx?item:x):[...p.prestataires,item];
      return {...p,prestataires:list};
    });
    setModal(null);
  };
  const del = (id) => {
    if(window.confirm("Supprimer ce prestataire ?"))
      setData(p=>({...p,prestataires:p.prestataires.filter(x=>x.id!==id)}));
  };
  const types = ["tous","bus","guide","hotel","site"];
  const list = filtre==="tous" ? data.prestataires : data.prestataires.filter(p=>p.type===filtre);
  const typeBadge = (t) => <span className={`badge type-${t}`}>{t}</span>;

  return (
    <>
      <div className="page-header">
        <div><div className="page-title">Prestataires</div><div className="page-sub">Répertoire interne — tarifs négociés</div></div>
        <button className="btn btn-primary" onClick={()=>setModal("new")}><Icon name="plus"/>Nouveau prestataire</button>
      </div>
      <div className="page-body">
        <div className="tabs">
          {types.map(t=><div key={t} className={`tab${filtre===t?" active":""}`} onClick={()=>setFiltre(t)}>{t.charAt(0).toUpperCase()+t.slice(1)}</div>)}
        </div>
        <div className="card">
          <div className="table-wrap">
            {list.length===0
              ? <div className="empty"><div className="empty-text">Aucun prestataire dans cette catégorie</div></div>
              : <table>
                  <thead><tr><th>Type</th><th>Nom</th><th>Email</th><th>Téléphone</th><th>Tarif</th><th>Unité</th><th>Notes</th><th></th></tr></thead>
                  <tbody>{list.map(p=>(
                    <tr key={p.id}>
                      <td>{typeBadge(p.type)}</td>
                      <td className="td-bold">{p.nom}</td>
                      <td className="td-muted">{p.email||"—"}</td>
                      <td className="td-muted">{p.telephone||"—"}</td>
                      <td className="td-amount">{fmt(p.tarif)}</td>
                      <td className="td-muted">{p.unite}</td>
                      <td className="td-muted">{p.notes||"—"}</td>
                      <td>
                        <div style={{display:"flex",gap:6}}>
                          <button className="btn btn-ghost btn-sm" onClick={()=>setModal(p)}><Icon name="edit"/></button>
                          <button className="btn btn-danger btn-sm" onClick={()=>del(p.id)}><Icon name="trash"/></button>
                        </div>
                      </td>
                    </tr>
                  ))}</tbody>
                </table>
            }
          </div>
        </div>
      </div>
      {modal && <FormPrestataire initial={modal==="new"?null:modal} onSave={save} onClose={()=>setModal(null)}/>}
    </>
  );
}

const MOIS_FR = ["Jan","Fév","Mar","Avr","Mai","Jun","Jul","Aoû","Sep","Oct","Nov","Déc"];

// Clé de tri YYYY-MM garantit l'ordre chronologique correct
function getMoisSortKey(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
}
function getMoisLabel(dateStr) {
  const d = new Date(dateStr);
  return MOIS_FR[d.getMonth()] + " " + String(d.getFullYear()).slice(2);
}

function buildMonthlyData(croisieres, individuels) {
  const map = {};
  const ensure = (sortKey, label) => {
    if (!map[sortKey]) map[sortKey] = { sortKey, mois:label, recette:0, charges:0, pax:0 };
  };
  [...croisieres].forEach(c => {
    const sk = getMoisSortKey(c.date);
    ensure(sk, getMoisLabel(c.date));
    map[sk].recette += c.recette;
    map[sk].charges += totalChargesCroisiere(c);
    map[sk].pax     += c.touristes;
  });
  [...individuels].forEach(i => {
    const sk = getMoisSortKey(i.arrivee);
    ensure(sk, getMoisLabel(i.arrivee));
    map[sk].recette += i.recette;
    map[sk].charges += totalChargesIndiv(i);
  });
  return Object.values(map)
    .sort((a,b) => a.sortKey.localeCompare(b.sortKey))
    .map(d => ({ ...d, marge: d.recette - d.charges }));
}

function buildChargesBreakdown(croisieres) {
  const bus      = croisieres.reduce((s,c) => s + (c.charges.bus?.total||0), 0);
  const carb     = croisieres.reduce((s,c) => s + (c.charges.carburant?.total||0), 0);
  const guides   = croisieres.reduce((s,c) => s + (c.charges.guides?.total||0), 0);
  const repas    = croisieres.reduce((s,c) => s + (c.charges.repas?.total||0), 0);
  const sites    = croisieres.reduce((s,c) => s + (c.charges.sites||[]).reduce((x,y)=>x+y.total,0), 0);
  const divers   = croisieres.reduce((s,c) => s + (c.charges.divers||0), 0);
  return [
    { name:"Bus / Transport", value:bus    },
    { name:"Repas",           value:repas  },
    { name:"Sites & Entrées", value:sites  },
    { name:"Carburant",       value:carb   },
    { name:"Guides",          value:guides },
    { name:"Divers",          value:divers },
  ].filter(x => x.value > 0).sort((a,b) => b.value - a.value);
}

function buildCircuitPerf(croisieres) {
  const map = {};
  croisieres.forEach(c => {
    const k = c.circuit || "Non défini";
    const short = k.replace(/Circuit \d+ – /,"").slice(0,18);
    if (!map[k]) map[k] = { circuit: short, recette:0, charges:0, nb:0 };
    map[k].recette  += c.recette;
    map[k].charges  += totalChargesCroisiere(c);
    map[k].nb++;
  });
  return Object.values(map).map(d => ({
    ...d,
    marge: d.recette - d.charges,
    tauxMarge: d.recette > 0 ? Math.round((d.recette - d.charges) / d.recette * 100) : 0,
  })).sort((a,b) => b.tauxMarge - a.tauxMarge);
}

// ── Tooltip général (Bar / Line) ──────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"#0D2B4E", border:"1px solid #1A7090", borderRadius:8, padding:"10px 14px", fontSize:12, minWidth:160 }}>
      <div style={{ color:"#8AB8CC", marginBottom:6, fontWeight:700 }}>{label}</div>
      {payload.map((p,i) => (
        <div key={i} style={{ color:p.color, marginBottom:2, display:"flex", justifyContent:"space-between", gap:12 }}>
          <span>{p.name}</span>
          <strong>{typeof p.value === "number" ? (p.value > 999 ? fmtShort(p.value)+" FCFA" : p.value) : p.value}</strong>
        </div>
      ))}
    </div>
  );
};

// ── Tooltip Pie — lit payload[0].name qui contient le label ──
const PieTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const e = payload[0];
  return (
    <div style={{ background:"#0D2B4E", border:"1px solid #1A7090", borderRadius:8, padding:"10px 14px", fontSize:12 }}>
      <div style={{ color: e.payload?.fill || "#00C8E0", fontWeight:700, marginBottom:4 }}>{e.name}</div>
      <div style={{ color:"white" }}>{fmt(e.value)}</div>
    </div>
  );
};

const PIE_COLORS = ["#1A7090","#00C8E0","#115A72","#2496B0","#4AB8CC","#89D4DF"];

// ══════════════════════════════════════════════════════
// PAGE RAPPORTS — avec onglets Synthèse / Analyses
// ══════════════════════════════════════════════════════
function PageRapports({ data }) {
  const [onglet, setOnglet] = useState("synthese");

  const allOps = [
    ...data.croisieres.map(c => ({ ...c, _type:"croisiere", date:c.date, recette:c.recette, charges:totalChargesCroisiere(c) })),
    ...data.individuels.map(i => ({ ...i, _type:"individuel", date:i.arrivee, recette:i.recette, charges:totalChargesIndiv(i) })),
  ].sort((a,b) => b.date.localeCompare(a.date));

  const totalRec  = allOps.reduce((s,o) => s + o.recette, 0);
  const totalChar = allOps.reduce((s,o) => s + o.charges, 0);
  const marge     = totalRec - totalChar;
  const nbCrois   = data.croisieres.length;
  const nbIndiv   = data.individuels.length;
  const totalPax  = data.croisieres.reduce((s,c) => s + c.touristes, 0);

  // Data for charts
  const monthlyData      = buildMonthlyData(data.croisieres, data.individuels);
  const chargesBreakdown = buildChargesBreakdown(data.croisieres);
  const circuitPerf      = buildCircuitPerf(data.croisieres);
  const totalChargesSum  = chargesBreakdown.reduce((s,x) => s + x.value, 0);

  const noData = data.croisieres.length === 0 && data.individuels.length === 0;

  // ── Export Excel ──────────────────────────────────
  const exportExcel = () => {
    // Feuille 1 — Croisières
    const croisRows = data.croisieres.map(c => {
      const ch = totalChargesCroisiere(c);
      return {
        "Bateau": c.bateau,
        "Compagnie": c.compagnie,
        "Date": c.date,
        "Port": c.escale,
        "Touristes": c.touristes,
        "Circuit": c.circuit,
        "Statut": c.statut,
        "Recette (FCFA)": c.recette,
        "Charges (FCFA)": ch,
        "Marge (FCFA)": c.recette - ch,
        "Taux de marge %": c.recette > 0 ? Math.round((c.recette - ch) / c.recette * 100) : 0,
        "Bus": c.charges.bus?.total || 0,
        "Carburant": c.charges.carburant?.total || 0,
        "Guides": c.charges.guides?.total || 0,
        "Repas": c.charges.repas?.total || 0,
        "Sites": (c.charges.sites||[]).reduce((s,x)=>s+x.total,0),
        "Divers": c.charges.divers || 0,
      };
    });

    // Feuille 2 — Individuels
    const indivRows = data.individuels.map(i => {
      const ch = totalChargesIndiv(i);
      return {
        "Nom / Référence": i.nom,
        "Type": i.type,
        "Nationalité": i.nationalite || "",
        "Arrivée": i.arrivee,
        "Départ": i.depart || "",
        "Circuit": i.circuit || "",
        "Hôtel": i.hotel || "",
        "Nuits": i.nuits || 0,
        "Statut": i.statut,
        "Recette (FCFA)": i.recette,
        "Charges (FCFA)": ch,
        "Marge (FCFA)": i.recette - ch,
        "Taux de marge %": i.recette > 0 ? Math.round((i.recette - ch) / i.recette * 100) : 0,
        "Hôtel charges": i.charges.hotel?.total || 0,
        "Guide": i.charges.guide?.total || 0,
        "Chauffeur": i.charges.chauffeur?.total || 0,
        "Carburant": i.charges.carburant?.total || 0,
        "Sites": (i.charges.sites||[]).reduce((s,x)=>s+x.total,0),
        "Divers": i.charges.divers || 0,
      };
    });

    // Feuille 3 — Synthèse mensuelle
    const synthRows = buildMonthlyData(data.croisieres, data.individuels).map(m => ({
      "Mois": m.mois,
      "Recette (FCFA)": m.recette,
      "Charges (FCFA)": m.charges,
      "Marge (FCFA)": m.marge,
      "Passagers": m.pax,
      "Taux de marge %": m.recette > 0 ? Math.round(m.marge / m.recette * 100) : 0,
    }));

    // Générer CSV par feuille et créer un zip simulé via 3 fichiers CSV
    // On utilise une approche simple : export CSV multi-feuilles via blob
    const toCSV = (rows) => {
      if (!rows.length) return "";
      const headers = Object.keys(rows[0]);
      const lines = [headers.join(";"), ...rows.map(r => headers.map(h => {
        const v = r[h];
        return typeof v === "string" && v.includes(";") ? `"${v}"` : v;
      }).join(";"))];
      return "\uFEFF" + lines.join("\n"); // BOM pour Excel français
    };

    const dl = (content, filename) => {
      const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = filename; a.click();
      URL.revokeObjectURL(url);
    };

    const date = new Date().toISOString().split("T")[0];
    dl(toCSV(croisRows),  `Alba_Croisieres_${date}.csv`);
    setTimeout(() => dl(toCSV(indivRows),  `Alba_Individuels_${date}.csv`), 300);
    setTimeout(() => dl(toCSV(synthRows),  `Alba_Synthese_mensuelle_${date}.csv`), 600);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Rapports & Analyses</div>
          <div className="page-sub">Performance financière — Alba Travel Service</div>
        </div>
        <button className="btn btn-primary" onClick={exportExcel}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Exporter en Excel
        </button>
      </div>
      <div className="page-body">

        {/* KPIs globaux */}
        <div className="kpi-grid" style={{ marginBottom:28 }}>
          <div className="kpi">
            <div className="kpi-label">Recette totale</div>
            <div className="kpi-value">{fmtShort(totalRec)}</div>
            <div className="kpi-sub">FCFA — toutes activités</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Total charges</div>
            <div className="kpi-value" style={{ color:T.danger }}>{fmtShort(totalChar)}</div>
            <div className="kpi-sub">FCFA dépensés</div>
          </div>
          <div className="kpi accent">
            <div className="kpi-label">Marge nette</div>
            <div className="kpi-value" style={{ color: marge>=0 ? T.teal : T.danger }}>{fmtShort(Math.abs(marge))}</div>
            <div className={`kpi-sub ${marge>=0?"kpi-pos":"kpi-neg"}`}>
              {totalRec > 0 ? ((marge/totalRec)*100).toFixed(1) : 0}% de marge
            </div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Total passagers</div>
            <div className="kpi-value">{totalPax.toLocaleString()}</div>
            <div className="kpi-sub">{nbCrois} escale(s) · {nbIndiv} individuel(s)</div>
          </div>
        </div>

        {/* Onglets */}
        <div className="tabs">
          <div className={`tab${onglet==="synthese"?" active":""}`} onClick={()=>setOnglet("synthese")}>Synthèse</div>
          <div className={`tab${onglet==="analyses"?" active":""}`} onClick={()=>setOnglet("analyses")}>Analyses graphiques</div>
        </div>

        {/* ── ONGLET SYNTHÈSE ── */}
        {onglet === "synthese" && (
          <div style={{ display:"grid", gap:20 }}>
            {/* Charges breakdown + table ops */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
              <div className="card">
                <div className="card-header"><span className="card-title">Répartition des charges (croisières)</span></div>
                <div className="card-body">
                  {chargesBreakdown.length === 0
                    ? <div className="empty"><div className="empty-text">Aucune donnée de charge</div></div>
                    : chargesBreakdown.map(c => (
                      <div key={c.name} style={{ marginBottom:14 }}>
                        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                          <span style={{ fontSize:12, color:T.body }}>{c.name}</span>
                          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                            <span style={{ fontSize:11, color:T.muted }}>{totalChargesSum > 0 ? ((c.value/totalChargesSum)*100).toFixed(0) : 0}%</span>
                            <span style={{ fontSize:12, fontWeight:700, color:T.navy }}>{fmt(c.value)}</span>
                          </div>
                        </div>
                        <div style={{ height:6, background:"#EBF5F9", borderRadius:3 }}>
                          <div style={{ height:6, background:T.teal, borderRadius:3, width:`${totalChargesSum > 0 ? (c.value/totalChargesSum*100).toFixed(1) : 0}%`, transition:"width 0.5s ease" }}/>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>

              <div className="card">
                <div className="card-header"><span className="card-title">Toutes les opérations</span></div>
                <div className="table-wrap" style={{ maxHeight:300, overflowY:"auto" }}>
                  {allOps.length === 0
                    ? <div className="empty"><div className="empty-text">Aucune opération</div></div>
                    : <table>
                        <thead><tr><th>Opération</th><th>Date</th><th>Recette</th><th>Charges</th><th>Marge</th></tr></thead>
                        <tbody>{allOps.map(o => {
                          const mg = o.recette - o.charges;
                          return (
                            <tr key={o.id}>
                              <td>
                                <div className="td-bold" style={{ fontSize:12 }}>{o._type==="croisiere" ? o.bateau : o.nom}</div>
                                <div className="td-muted" style={{ fontSize:10 }}>{o._type==="croisiere" ? "Croisière" : "Individuel"}</div>
                              </td>
                              <td className="td-muted">{o.date}</td>
                              <td className="td-amount">{fmtShort(o.recette)}</td>
                              <td style={{ color:T.danger, fontWeight:600, fontSize:12 }}>{fmtShort(o.charges)}</td>
                              <td style={{ fontWeight:700, fontSize:13, color: mg>=0 ? T.teal : T.danger }}>{fmtShort(mg)}</td>
                            </tr>
                          );
                        })}</tbody>
                      </table>
                  }
                </div>
              </div>
            </div>

            {/* Résumé financier */}
            <div className="card">
              <div className="card-header"><span className="card-title">Résumé financier global</span></div>
              <div className="card-body">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
                  {[
                    { label:"Recette croisières",  val: data.croisieres.reduce((s,c)=>s+c.recette,0),  sub:`${nbCrois} escale(s)` },
                    { label:"Recette individuels",  val: data.individuels.reduce((s,i)=>s+i.recette,0), sub:`${nbIndiv} dossier(s)` },
                    { label:"Marge globale",         val: marge, sub: totalRec > 0 ? `Taux : ${((marge/totalRec)*100).toFixed(1)}%` : "", accent:true },
                  ].map(item => (
                    <div key={item.label} style={{ padding:"16px 20px", background: item.accent ? "var(--navy)" : "var(--offwh)", borderRadius:8 }}>
                      <div style={{ fontSize:11, color: item.accent ? "rgba(255,255,255,0.55)" : "var(--muted)", textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>{item.label}</div>
                      <div style={{ fontSize:26, fontWeight:700, color: item.accent ? (item.val>=0?"var(--cyan)":"#F87171") : "var(--navy)", fontFamily:"DM Serif Display, serif" }}>{fmtShort(Math.abs(item.val))}</div>
                      <div style={{ fontSize:11, marginTop:6, color: item.accent ? "rgba(255,255,255,0.4)" : "var(--muted)" }}>{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── ONGLET ANALYSES GRAPHIQUES ── */}
        {onglet === "analyses" && (
          <div style={{ display:"grid", gap:24 }}>

            {noData && (
              <div className="alert alert-info">
                Ajoutez des opérations dans les sections Croisières et Touristes pour voir les graphiques.
              </div>
            )}

            {/* GRAPHIQUE 1 — Évolution mensuelle recette / charges / marge */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Évolution mensuelle — Recette · Charges · Marge</span>
                <span style={{ fontSize:11, color:T.muted }}>FCFA</span>
              </div>
              <div className="card-body" style={{ paddingTop:8 }}>
                {monthlyData.length < 2
                  ? <div className="empty"><div className="empty-text">Données insuffisantes (min. 2 mois)</div></div>
                  : <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={monthlyData} barGap={3} barCategoryGap="25%">
                        <CartesianGrid strokeDasharray="3 3" stroke="#EBF5F9" vertical={false}/>
                        <XAxis dataKey="mois" tick={{ fontSize:11, fill:T.muted }} axisLine={false} tickLine={false}/>
                        <YAxis tickFormatter={v => fmtShort(v)} tick={{ fontSize:10, fill:T.muted }} axisLine={false} tickLine={false} width={55}/>
                        <Tooltip content={<CustomTooltip/>}/>
                        <Legend wrapperStyle={{ fontSize:11, paddingTop:12 }}/>
                        <Bar dataKey="recette"  name="Recette"  fill={T.teal}  radius={[3,3,0,0]}/>
                        <Bar dataKey="charges"  name="Charges"  fill="#C0392B" radius={[3,3,0,0]} fillOpacity={0.75}/>
                        <Bar dataKey="marge"    name="Marge"    fill={T.cyan}  radius={[3,3,0,0]}/>
                      </BarChart>
                    </ResponsiveContainer>
                }
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>

              {/* GRAPHIQUE 2 — Répartition des charges (Pie) */}
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Répartition des charges</span>
                  <span style={{ fontSize:11, color:T.muted }}>Croisières</span>
                </div>
                <div className="card-body" style={{ paddingTop:4 }}>
                  {chargesBreakdown.length === 0
                    ? <div className="empty"><div className="empty-text">Aucune charge enregistrée</div></div>
                    : <>
                        <ResponsiveContainer width="100%" height={200}>
                          <PieChart>
                            <Pie
                              data={chargesBreakdown}
                              cx="50%" cy="50%"
                              innerRadius={55} outerRadius={85}
                              paddingAngle={3}
                              dataKey="value"
                              nameKey="name"
                            >
                              {chargesBreakdown.map((_, i) => (
                                <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]}/>
                              ))}
                            </Pie>
                            <Tooltip content={<PieTooltip/>}/>
                          </PieChart>
                        </ResponsiveContainer>
                        {/* Légende manuelle */}
                        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"4px 12px", marginTop:8 }}>
                          {chargesBreakdown.map((c, i) => (
                            <div key={c.name} style={{ display:"flex", alignItems:"center", gap:6, fontSize:11 }}>
                              <div style={{ width:8, height:8, borderRadius:2, background:PIE_COLORS[i%PIE_COLORS.length], flexShrink:0 }}/>
                              <span style={{ color:T.body }}>{c.name}</span>
                              <span style={{ color:T.muted, marginLeft:"auto" }}>
                                {totalChargesSum > 0 ? ((c.value/totalChargesSum)*100).toFixed(0) : 0}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </>
                  }
                </div>
              </div>

              {/* GRAPHIQUE 3 — Marge par circuit */}
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Taux de marge par circuit</span>
                  <span style={{ fontSize:11, color:T.muted }}>%</span>
                </div>
                <div className="card-body" style={{ paddingTop:8 }}>
                  {circuitPerf.length === 0
                    ? <div className="empty"><div className="empty-text">Aucun circuit enregistré</div></div>
                    : <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={circuitPerf} layout="vertical" barSize={18}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#EBF5F9" horizontal={false}/>
                          <XAxis type="number" tickFormatter={v => v+"%"} tick={{ fontSize:10, fill:T.muted }} axisLine={false} tickLine={false} domain={[0,100]}/>
                          <YAxis type="category" dataKey="circuit" tick={{ fontSize:10, fill:T.body }} axisLine={false} tickLine={false} width={95}/>
                          <Tooltip content={({ active, payload }) => {
                            if (!active || !payload?.length) return null;
                            const d = payload[0].payload;
                            return (
                              <div style={{ background:"#0D2B4E", border:"1px solid #1A7090", borderRadius:8, padding:"10px 14px", fontSize:12 }}>
                                <div style={{ color:"#8AB8CC", fontWeight:700, marginBottom:6 }}>{d.circuit}</div>
                                <div style={{ color:payload[0].fill||"#00C8E0", marginBottom:2 }}>Taux de marge : <strong>{d.tauxMarge}%</strong></div>
                                <div style={{ color:"rgba(255,255,255,0.6)", fontSize:11, marginBottom:1 }}>Recette : {fmtShort(d.recette)} FCFA</div>
                                <div style={{ color:"rgba(255,255,255,0.6)", fontSize:11 }}>Marge nette : {fmtShort(d.marge)} FCFA</div>
                              </div>
                            );
                          }}/>
                          <Bar dataKey="tauxMarge" name="Marge %" fill={T.teal} radius={[0,3,3,0]}>
                            {circuitPerf.map((entry, i) => (
                              <Cell key={i} fill={entry.tauxMarge >= 40 ? T.teal : entry.tauxMarge >= 20 ? "#2496B0" : "#C0392B"}/>
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                  }
                </div>
              </div>
            </div>

            {/* GRAPHIQUE 4 — Volume de passagers par mois */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Volume de passagers par mois</span>
                <span style={{ fontSize:11, color:T.muted }}>Croisières uniquement — anticiper les ressources</span>
              </div>
              <div className="card-body" style={{ paddingTop:8 }}>
                {monthlyData.filter(d => d.pax > 0).length === 0
                  ? <div className="empty"><div className="empty-text">Aucun passager enregistré</div></div>
                  : <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#EBF5F9" vertical={false}/>
                        <XAxis dataKey="mois" tick={{ fontSize:11, fill:T.muted }} axisLine={false} tickLine={false}/>
                        <YAxis tick={{ fontSize:10, fill:T.muted }} axisLine={false} tickLine={false} width={40}/>
                        <Tooltip content={<CustomTooltip/>}/>
                        <Line
                          type="monotone" dataKey="pax" name="Passagers"
                          stroke={T.cyan} strokeWidth={2.5}
                          dot={{ fill:T.cyan, r:4, strokeWidth:2, stroke:"white" }}
                          activeDot={{ r:6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                }
              </div>
            </div>

          </div>
        )}

      </div>
    </>
  );
}
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [data, setData] = useState(null);

  // Persistance — localStorage (compatible StackBlitz)
  useEffect(() => {
    try {
      const raw = localStorage.getItem("alba-data");
      if (raw) {
        const stored = JSON.parse(raw);
        setData((stored._v || 0) >= DATA_VERSION ? stored : INIT);
      } else {
        setData(INIT);
      }
    } catch { setData(INIT); }
  }, []);

  useEffect(() => {
    if (!data) return;
    try { localStorage.setItem("alba-data", JSON.stringify(data)); } catch {}
  }, [data]);

  if (!data) return <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",fontFamily:"DM Sans",color:T.teal}}>Chargement...</div>;

  // ── Sauvegarde / Restauration ─────────────────────
  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const date = new Date().toISOString().split("T")[0];
    a.href = url; a.download = `alba-backup-${date}.json`; a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (parsed.croisieres && parsed.individuels && parsed.prestataires) {
          setData({...parsed, _v: DATA_VERSION});
          alert("✅ Données restaurées avec succès !");
        } else {
          alert("❌ Fichier invalide — ce n'est pas un backup Alba.");
        }
      } catch { alert("❌ Erreur lors de la lecture du fichier."); }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const navItems = [
    { id:"dashboard",    label:"Tableau de bord",  icon:"dashboard",  section:"Vue générale" },
    { id:"croisieres",   label:"Croisières",        icon:"ship",       section:"Activités" },
    { id:"individuels",  label:"Touristes / Groupes",icon:"person",    section:null },
    { id:"prestataires", label:"Prestataires",      icon:"building",   section:"Configuration" },
    { id:"rapports",     label:"Rapports",          icon:"report",     section:null },
  ];

  let sections = [];
  navItems.forEach(item => {
    if (item.section) sections.push({ type:"section", label:item.section });
    sections.push({ type:"item", ...item });
  });

  return (
    <>
      <style>{css}</style>
      <div className="app">
        {/* Sidebar */}
        <nav className="sidebar">
          <div className="sidebar-logo">
            <div className="brand">Alba Travel<br/>Service</div>
            <div className="sub">Gestion · Togo</div>
          </div>
          <div className="nav">
            {sections.map((item, i) =>
              item.type==="section"
                ? <div key={i} className="nav-section">{item.label}</div>
                : <div key={item.id} className={`nav-item${page===item.id?" active":""}`} onClick={()=>setPage(item.id)}>
                    <Icon name={item.icon}/>{item.label}
                  </div>
            )}
          </div>
          {/* Footer sidebar */}
          <div style={{padding:"16px 20px", borderTop:"1px solid rgba(255,255,255,0.08)"}}>
            <div style={{marginBottom:12,display:"flex",flexDirection:"column",gap:6}}>
              <button onClick={exportBackup} style={{display:"flex",alignItems:"center",gap:7,padding:"8px 12px",background:"rgba(0,200,224,0.12)",border:"1px solid rgba(0,200,224,0.25)",borderRadius:6,color:"#00C8E0",fontSize:11,fontWeight:600,cursor:"pointer",width:"100%"}}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Sauvegarder
              </button>
              <label style={{display:"flex",alignItems:"center",gap:7,padding:"8px 12px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:6,color:"rgba(255,255,255,0.55)",fontSize:11,fontWeight:600,cursor:"pointer",width:"100%"}}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                Restaurer
                <input type="file" accept=".json" onChange={importBackup} style={{display:"none"}}/>
              </label>
            </div>
            <div style={{fontSize:10,color:"rgba(255,255,255,0.25)",lineHeight:1.6}}>
              Alba Travel Service<br/>
              Lomé, Togo<br/>
              <span style={{color:"rgba(255,255,255,0.15)"}}>v1.0 — 2026</span>
            </div>
          </div>
        </nav>

        {/* Main */}
        <main className="main">
          {page==="dashboard" && (
            <>
              <div className="page-header">
                <div><div className="page-title">Tableau de bord</div><div className="page-sub">Vue d'ensemble — Alba Travel Service</div></div>
              </div>
              <Dashboard data={data}/>
            </>
          )}
          {page==="croisieres"   && <PageCroisieres   data={data} setData={setData}/>}
          {page==="individuels"  && <PageIndividuels  data={data} setData={setData}/>}
          {page==="prestataires" && <PagePrestataires data={data} setData={setData}/>}
          {page==="rapports"     && <PageRapports     data={data}/>}
        </main>
      </div>
    </>
  );
}