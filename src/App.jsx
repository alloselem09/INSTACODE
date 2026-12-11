import React, { useMemo, useState } from 'react';
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Bookmark, CalendarDays,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Command, Download,
  Eye, FileChartColumnIncreasing, Heart, Home, LayoutDashboard, MessageCircle,
  MoreHorizontal, MousePointer2, Plus, Search, Settings2, Share2, Sparkles,
  TrendingUp, Users, Video, Zap
} from 'lucide-react';

const ranges = ['7 jours', '30 jours', '90 jours'];
const series = {
  '7 jours': [22, 30, 26, 43, 38, 57, 48, 69, 61, 76, 68, 91],
  '30 jours': [18, 24, 21, 33, 29, 42, 37, 48, 44, 58, 52, 72],
  '90 jours': [12, 19, 17, 26, 23, 35, 32, 43, 39, 51, 47, 66]
};
const posts = [
  { type: 'Reel', title: 'Une journée dans les coulisses', date: 'Hier · 18:42', views: '18,2 k', likes: '1 284', comments: '86', saves: '214', rate: '8,7%', color: 'coral', initials: '01' },
  { type: 'Carousel', title: '5 choses que j’aurais aimé savoir', date: '08 déc. · 12:16', views: '12,8 k', likes: '946', comments: '52', saves: '381', rate: '10,4%', color: 'violet', initials: '02' },
  { type: 'Reel', title: 'Le résultat en 30 secondes', date: '06 déc. · 19:03', views: '9 640', likes: '702', comments: '41', saves: '98', rate: '7,1%', color: 'blue', initials: '03' },
  { type: 'Photo', title: 'Petit aperçu du projet', date: '04 déc. · 17:30', views: '6 210', likes: '518', comments: '29', saves: '64', rate: '6,8%', color: 'amber', initials: '04' }
];

function MetricCard({ icon: Icon, label, value, delta, note, tone }) {
  return <article className="metric-card">
    <div className="metric-top"><span className={'metric-icon ' + tone}><Icon size={17} /></span><span className="metric-period">vs période précédente</span></div>
    <div className="metric-label">{label}</div>
    <div className="metric-value-row"><strong>{value}</strong><span className="delta"><ArrowUpRight size={14}/>{delta}</span></div>
    <div className="metric-foot">{note}</div>
  </article>;
}

function AreaChart({ range }) {
  const values = series[range];
  const points = values.map((v, i) => [42 + i * 58, 170 - v * 1.48]);
  const line = points.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join(' ');
  const area = line + ' L' + points[points.length - 1][0] + ' 190 L42 190 Z';
  return <div className="chart-wrap">
    <div className="chart-y-labels"><span>10 k</span><span>7,5 k</span><span>5 k</span><span>2,5 k</span><span>0</span></div>
    <svg className="area-chart" viewBox="0 0 720 210" preserveAspectRatio="none" role="img" aria-label="Courbe des vues sur la période sélectionnée">
      <defs><linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#b68cff" stopOpacity=".27"/><stop offset="100%" stopColor="#b68cff" stopOpacity="0"/></linearGradient></defs>
      {[22, 64, 106, 148, 190].map(y => <line key={y} x1="42" x2="680" y1={y} y2={y} className="grid-line" />)}
      <path d={area} fill="url(#areaFill)" />
      <path d={line} className="chart-line" />
      <circle cx={points[9][0]} cy={points[9][1]} r="10" className="chart-halo"/>
      <circle cx={points[9][0]} cy={points[9][1]} r="4" className="chart-dot"/>
    </svg>
    <div className="chart-x-labels"><span>1 déc.</span><span>5 déc.</span><span>10 déc.</span><span>15 déc.</span><span>20 déc.</span><span>25 déc.</span><span>30 déc.</span></div>
  </div>;
}

function Sidebar({ active, setActive }) {
  const items = [
    { label: 'Vue d’ensemble', icon: LayoutDashboard },
    { label: 'Contenus', icon: Video },
    { label: 'Audience', icon: Users },
    { label: 'Interactions', icon: Heart },
    { label: 'Rapports', icon: FileChartColumnIncreasing }
  ];
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark"><span>i</span><i /></div><div><b>instacode</b><small>ANALYTICS STUDIO</small></div></div>
    <div className="workspace-label">ESPACE DE TRAVAIL</div>
    <button className="account-switch"><div className="ig-avatar">IG</div><span><b>Mon Instagram</b><small>Compte de démonstration</small></span><ChevronDown size={15}/></button>
    <div className="nav-label">ANALYSE</div>
    <nav>{items.map(({label, icon: Icon}) => <button key={label} onClick={() => setActive(label)} className={'nav-item ' + (active === label ? 'active' : '')}><Icon size={18}/><span>{label}</span>{label === 'Contenus' && <span className="nav-count">4</span>}</button>)}</nav>
    <div className="sidebar-bottom">
      <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={16}/></div><b>Votre studio, vos données.</b><p>Connectez votre compte pour remplacer les exemples par vos statistiques.</p><button onClick={() => setActive('Paramètres')}>Configurer le compte <ArrowUpRight size={14}/></button></div>
      <button className="nav-item" onClick={() => setActive('Paramètres')}><Settings2 size={18}/>Paramètres</button>
      <button className="nav-item"><CircleHelp size={18}/>Centre d’aide</button>
      <div className="profile-row"><div className="profile-avatar">A</div><div><b>Alex Martin</b><small>Compte personnel</small></div><MoreHorizontal size={18}/></div>
    </div>
  </aside>;
}

export default function App() {
  const [active, setActive] = useState('Vue d’ensemble');
  const [range, setRange] = useState('30 jours');
  const [tab, setTab] = useState('Tout');
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState(false);
  const filteredPosts = useMemo(() => posts.filter(p => (tab === 'Tout' || p.type === tab) && p.title.toLowerCase().includes(search.toLowerCase())), [tab, search]);
  const pageTitle = active === 'Vue d’ensemble' ? 'Vue d’ensemble' : active;
  return <div className="app-shell">
    <Sidebar active={active} setActive={setActive}/>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14}/><b>{pageTitle}</b></div><div className="top-actions"><div className="demo-pill"><span/> DONNÉES DE DÉMONSTRATION</div><button className="icon-button" aria-label="Rechercher"><Search size={18}/></button><button className="icon-button notification" aria-label="Notifications" onClick={() => setNotice(!notice)}><Bell size={18}/><i/></button><div className="top-avatar">A</div></div></header>
      {notice && <div className="notice-popover">Tout est à jour. Connectez votre compte Instagram pour recevoir vos alertes.</div>}
      <div className="content">
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> VOTRE PERFORMANCE, EN UN COUP D’ŒIL</div><h1>{pageTitle}<span className="title-period">.</span></h1><p className="subtitle">Voici ce qui se passe sur votre compte Instagram.</p></div><div className="header-buttons"><button className="secondary-button" onClick={() => window.print()}><Download size={16}/> Exporter</button><button className="primary-button" onClick={() => setActive('Paramètres')}><Plus size={17}/> Connecter Instagram</button></div></section>
        <section className="date-row"><div className="date-info"><CalendarDays size={16}/><span>1 – 30 décembre 2026</span><ChevronDown size={14}/></div><div className="range-switch">{ranges.map(r => <button key={r} className={range === r ? 'selected' : ''} onClick={() => setRange(r)}>{r}</button>)}</div></section>
        <section className="metrics-grid">
          <MetricCard icon={Eye} label="Vues" value="128,4 k" delta="+24,8 %" note="Nombre total de vues sur vos contenus" tone="purple"/>
          <MetricCard icon={Users} label="Comptes touchés" value="42 810" delta="+18,3 %" note="Comptes uniques ayant vu vos contenus" tone="blue"/>
          <MetricCard icon={Heart} label="Interactions" value="8 642" delta="+16,2 %" note="J’aime, commentaires, partages et enregistrements" tone="pink"/>
          <MetricCard icon={TrendingUp} label="Abonnés" value="2 840" delta="+4,9 %" note="+132 abonnés nets sur la période" tone="green"/>
        </section>
        <section className="middle-grid">
          <article className="panel performance-panel"><div className="panel-heading"><div><div className="panel-kicker">VUE GLOBALE</div><h2>Évolution des vues</h2><p>Suivez la portée de vos contenus dans le temps.</p></div><button className="more-button"><MoreHorizontal size={19}/></button></div><div className="chart-summary"><strong>128 420</strong><span className="delta"><ArrowUpRight size={14}/> 24,8 %</span><span className="summary-caption">vues sur la période</span></div><AreaChart range={range}/></article>
          <article className="panel engagement-panel"><div className="panel-heading"><div><div className="panel-kicker">QUALITÉ DE L’AUDIENCE</div><h2>Interactions</h2><p>Répartition de l’engagement.</p></div><button className="more-button"><MoreHorizontal size={19}/></button></div><div className="donut-area"><div className="donut"><div className="donut-center"><strong>8 642</strong><span>au total</span></div></div></div><div className="legend"><div><i className="legend-dot likes"/><span>J’aime</span><b>5 284</b><small>61,1 %</small></div><div><i className="legend-dot comments"/><span>Commentaires</span><b>1 126</b><small>13,0 %</small></div><div><i className="legend-dot shares"/><span>Partages</span><b>1 004</b><small>11,6 %</small></div><div><i className="legend-dot saves"/><span>Enregistrements</span><b>1 228</b><small>14,2 %</small></div></div></article>
        </section>
        <section className="panel posts-panel"><div className="panel-heading posts-heading"><div><div className="panel-kicker">VOS PUBLICATIONS</div><h2>Contenus les plus performants</h2><p>Identifiez les formats et sujets qui captent l’attention.</p></div><button className="text-button" onClick={() => setActive('Contenus')}>Voir tous les contenus <ArrowUpRight size={15}/></button></div><div className="table-controls"><div className="tabs">{['Tout','Reel','Carousel','Photo'].map(t => <button key={t} onClick={() => setTab(t)} className={tab === t ? 'active' : ''}>{t}</button>)}</div><label className="table-search"><Search size={15}/><input placeholder="Rechercher un contenu" value={search} onChange={e => setSearch(e.target.value)}/></label></div><div className="table-scroll"><table><thead><tr><th>PUBLICATION</th><th><Eye size={13}/> VUES</th><th><Heart size={13}/> J’AIME</th><th><MessageCircle size={13}/> COMMENTAIRES</th><th><Bookmark size={13}/> ENREG.</th><th>ENGAGEMENT</th><th/></tr></thead><tbody>{filteredPosts.map((p,i)=><tr key={p.title}><td><div className="post-cell"><div className={'post-thumb '+p.color}><span>{p.initials}</span><div className="thumb-play">{p.type === 'Reel' ? <Video size={12}/> : <MousePointer2 size={12}/>}</div></div><div><b>{p.title}</b><small>{p.type} · {p.date}</small></div></div></td><td className="table-strong">{p.views}</td><td>{p.likes}</td><td>{p.comments}</td><td>{p.saves}</td><td><span className="engagement-rate">{p.rate}</span></td><td><button className="row-more"><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table>{filteredPosts.length === 0 && <div className="empty-search">Aucun contenu ne correspond à votre recherche.</div>}</div><div className="table-footer"><span>Affichage de {filteredPosts.length} publications sur 4</span><div><button disabled><ChevronLeft size={15}/></button><button className="page-number">1</button><button disabled><ChevronRight size={15}/></button></div></div></section>
        <footer className="footer"><span>INSTACODE <span className="footer-dot">·</span> Votre espace d’analyse personnel</span><span>Interface de démonstration · Données fictives</span></footer>
      </div>
    </main>
  </div>;
}