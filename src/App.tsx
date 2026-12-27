import { useMemo, useState } from "react";
import {
  Activity, BriefcaseBusiness, Building2, Calculator, ChartNoAxesCombined,
  ClipboardList, FileSpreadsheet, HardHat, LayoutDashboard, Menu, Package,
  Settings, ShoppingCart, Truck, Users, Wallet, Search, Bell, Plus,
  ArrowUpRight, ChevronRight, X
} from "lucide-react";

type Module = { title: string; description: string; icon: typeof LayoutDashboard; status: string };
const modules: Module[] = [
  { title: "Marchés publics", description: "Appels d'offres, contrats, DQE, BPU et avenants", icon: BriefcaseBusiness, status: "À développer" },
  { title: "Métrés & études", description: "Quantités, terrassement, béton, acier et sous-détails", icon: Calculator, status: "À développer" },
  { title: "Attachements & situations", description: "Attachements contradictoires, situations et décomptes", icon: ClipboardList, status: "À développer" },
  { title: "Chantiers", description: "Suivi d'avancement, planning et rapports journaliers", icon: HardHat, status: "À développer" },
  { title: "Achats & fournisseurs", description: "Demandes de prix, commandes, réceptions et factures", icon: ShoppingCart, status: "À développer" },
  { title: "Stocks & matériaux", description: "Entrées, sorties, inventaires et transferts", icon: Package, status: "À développer" },
  { title: "Matériel & engins", description: "Parc, affectations, carburant et maintenance", icon: Truck, status: "À développer" },
  { title: "Personnel", description: "Employés, pointage, équipes et paie", icon: Users, status: "À développer" },
  { title: "Finances", description: "Trésorerie, dépenses, recettes et rentabilité", icon: Wallet, status: "À développer" },
  { title: "Rapports & documents", description: "Documents PDF, exports Excel et archivage", icon: FileSpreadsheet, status: "À développer" },
  { title: "Paramètres", description: "Entreprise, utilisateurs, rôles et préférences", icon: Settings, status: "À développer" }
];

function App() {
  const [active, setActive] = useState("Vue d'ensemble");
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notice, setNotice] = useState("Bienvenue dans votre espace de gestion.");
  const filtered = useMemo(() => modules.filter(m => (m.title + m.description).toLowerCase().includes(query.toLowerCase())), [query]);

  const nav = [
    { label: "Vue d'ensemble", icon: LayoutDashboard },
    { label: "Marchés publics", icon: BriefcaseBusiness },
    { label: "Métrés & études", icon: Calculator },
    { label: "Attachements & situations", icon: ClipboardList },
    { label: "Chantiers", icon: Building2 }
  ];

  const select = (label: string) => {
    setActive(label);
    setSidebarOpen(false);
    if (label !== "Vue d'ensemble") setNotice(`${label} : module prévu dans la prochaine étape de développement.`);
  };

  return <div className="app-shell">
    {sidebarOpen && <button className="scrim" aria-label="Fermer le menu" onClick={() => setSidebarOpen(false)} />}
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <div className="brand">
        <div className="brand-mark"><HardHat size={23} /></div>
        <div><strong>BTP Manager</strong><span>PRO · GESTION BTP</span></div>
        <button className="icon-btn mobile-close" onClick={() => setSidebarOpen(false)} aria-label="Fermer"><X /></button>
      </div>
      <div className="company-switch"><div className="company-avatar">B</div><div><b>Mon entreprise</b><small>Espace de travail</small></div><ChevronRight size={16}/></div>
      <div className="nav-caption">ESPACE DE TRAVAIL</div>
      {nav.map(item => <button key={item.label} className={`nav-item ${active === item.label ? "selected" : ""}`} onClick={() => select(item.label)}><item.icon size={18}/><span>{item.label}</span></button>)}
      <div className="nav-caption second">GESTION</div>
      {modules.slice(4).map(item => <button key={item.title} className={`nav-item ${active === item.title ? "selected" : ""}`} onClick={() => select(item.title)}><item.icon size={18}/><span>{item.title}</span></button>)}
      <div className="sidebar-bottom"><div className="online-dot"/> Version 0.1 · Socle initial</div>
    </aside>

    <main className="main-area">
      <header className="topbar">
        <button className="icon-btn menu-toggle" onClick={() => setSidebarOpen(true)} aria-label="Ouvrir le menu"><Menu /></button>
        <div className="breadcrumb">Espace de travail <ChevronRight size={14}/> <b>{active}</b></div>
        <div className="top-actions"><label className="searchbox"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher un module..."/></label><button className="icon-btn notification" aria-label="Notifications"><Bell size={19}/><i/></button><div className="user-avatar">AD</div></div>
      </header>

      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow">TABLEAU DE BORD</div><h1>{active === "Vue d'ensemble" ? "Vue d'ensemble" : active}</h1><p>Pilotez votre activité BTP depuis un seul espace.</p></div><button className="primary-btn" onClick={() => setNotice("Le formulaire de création sera ajouté avec le module correspondant.")}><Plus size={17}/> Nouvelle opération</button></div>
        <div className="notice"><Activity size={17}/><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Masquer"><X size={15}/></button></div>

        <section className="stat-grid">
          <article className="stat-card"><div className="stat-top"><span>Marchés actifs</span><BriefcaseBusiness size={18}/></div><strong>0</strong><small><span className="muted">Aucun marché enregistré</span></small></article>
          <article className="stat-card"><div className="stat-top"><span>Chantiers en cours</span><HardHat size={18}/></div><strong>0</strong><small><span className="muted">Aucun chantier enregistré</span></small></article>
          <article className="stat-card"><div className="stat-top"><span>Situations du mois</span><ClipboardList size={18}/></div><strong>0,00 <em>DA</em></strong><small><span className="muted">Aucune situation enregistrée</span></small></article>
          <article className="stat-card"><div className="stat-top"><span>Solde de trésorerie</span><Wallet size={18}/></div><strong>0,00 <em>DA</em></strong><small><span className="muted">À renseigner</span></small></article>
        </section>

        <section className="panel-grid">
          <article className="panel activity-panel"><div className="panel-heading"><div><h2>Activité récente</h2><p>Suivi des dernières opérations</p></div><button className="text-btn" onClick={() => setNotice("L'historique sera disponible après activation des modules.")}>Voir tout <ArrowUpRight size={15}/></button></div><div className="empty-state"><div className="empty-icon"><ChartNoAxesCombined size={25}/></div><b>Aucune activité pour le moment</b><span>Les opérations de votre entreprise apparaîtront ici.</span></div></article>
          <article className="panel quick-panel"><div className="panel-heading"><div><h2>Accès rapide</h2><p>Les opérations essentielles</p></div></div>{["Créer un marché","Ajouter un chantier","Saisir un attachement","Enregistrer une dépense"].map((x,i)=><button className="quick-link" key={x} onClick={() => setNotice(`${x} : formulaire prévu dans une prochaine version.`)}><span className="quick-number">0{i+1}</span>{x}<ChevronRight size={16}/></button>)}</article>
        </section>

        <section className="modules-section"><div className="section-heading"><div><h2>Modules de gestion</h2><p>Les outils de votre entreprise BTP</p></div><span className="module-count">{filtered.length} modules</span></div><div className="module-grid">{filtered.map((m) => <button className="module-card" key={m.title} onClick={() => select(m.title)}><div className="module-icon"><m.icon size={20}/></div><div className="module-copy"><b>{m.title}</b><span>{m.description}</span><small>{m.status}</small></div><ChevronRight className="module-arrow" size={17}/></button>)}</div></section>
        <footer>© 2026 BTP Manager Pro <span>Version initiale · Données de démonstration</span></footer>
      </div>
    </main>
  </div>;
}
export default App;