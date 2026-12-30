import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  function closeMenus() { setMenuOpen(false); setReportOpen(false); }

  // On affiche le prenom (premier mot du nom complet)
  const firstName = user?.fullName ? user.fullName.split(' ')[0] : '';

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/objets" className="brand" onClick={closeMenus}>
          <img src="/images/isga-logo.png" alt="ISGA" className="navbar-logo-img" />
          <span><strong>FindMe</strong><small>Campus solidaire</small></span>
        </Link>
        <button className="mobile-menu" type="button" aria-label="Menu de navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav aria-label="Navigation principale" className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/objets" onClick={closeMenus}>Mes objets</NavLink>
          <div className="report-menu">
            <button className="btn primary nav-report" type="button" aria-expanded={reportOpen} onClick={() => setReportOpen(!reportOpen)}>+ Déclarer <span aria-hidden="true">▾</span></button>
            {reportOpen && <div className="dropdown">
              <Link to="/declarer/perdu" onClick={closeMenus}>J'ai perdu un objet</Link>
              <Link to="/declarer/trouve" onClick={closeMenus}>J'ai trouvé un objet</Link>
            </div>}
          </div>
          {user && <span className="nav-user">Bonjour, {firstName}</span>}
          {user && <button className="nav-login plain" onClick={() => { onLogout(); closeMenus(); }}>Déconnexion</button>}
        </nav>
      </div>
    </header>
  );
}
