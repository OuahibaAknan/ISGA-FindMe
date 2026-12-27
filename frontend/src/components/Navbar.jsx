import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  function closeMenus() { setMenuOpen(false); setReportOpen(false); }

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={closeMenus}>
          <img src="/images/isga-logo.png" alt="ISGA" className="navbar-logo-img" />
          <span><strong>FindMe</strong><small>Campus solidaire</small></span>
        </Link>
        <button className="mobile-menu" type="button" aria-label="Menu de navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav aria-label="Navigation principale" className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end onClick={closeMenus}>Accueil</NavLink>
          <NavLink to="/objets" onClick={closeMenus}>Objets</NavLink>
          <NavLink to="/mon-espace" onClick={closeMenus}>Mon espace</NavLink>
          <div className="report-menu">
            <button className="btn primary nav-report" type="button" aria-expanded={reportOpen} onClick={() => setReportOpen(!reportOpen)}>+ Déclarer <span aria-hidden="true">⌄</span></button>
            {reportOpen && <div className="dropdown">
              <Link to="/declarer/perdu" onClick={closeMenus}>J’ai perdu un objet</Link>
              <Link to="/declarer/trouve" onClick={closeMenus}>J’ai trouvé un objet</Link>
            </div>}
          </div>
          {user ? <button className="nav-login plain" onClick={() => { onLogout(); closeMenus(); }}>Déconnexion</button>
            : <NavLink className="nav-login" to="/connexion" onClick={closeMenus}>Connexion</NavLink>}
        </nav>
      </div>
    </header>
  );
}
