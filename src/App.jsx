import { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Items from './pages/Items.jsx';
import Login from './pages/Login.jsx';
import DeclareLost from './pages/DeclareLost.jsx';
import DeclareFound from './pages/DeclareFound.jsx';
import Details from './pages/Details.jsx';
import Profile from './pages/Profile.jsx';
import { getUser, logout } from './services/authService.js';

export default function App() {
  const [user, setUser] = useState(getUser);
  const { pathname } = useLocation();

  // Quand on change de page, revenir en haut.
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  function handleLogout() {
    logout();
    setUser(null);
  }

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/connexion" element={<Login user={user} onLogin={setUser} />} />
          <Route path="/objets" element={<Items />} />
          <Route path="/declarer/perdu" element={<DeclareLost user={user} />} />
          <Route path="/declarer/trouve" element={<DeclareFound user={user} />} />
          <Route path="/objets/:id" element={<Details user={user} />} />
          <Route path="/mon-espace" element={<Profile user={user} />} />
          <Route path="*" element={<section className="container page empty"><h1>Page introuvable</h1><Link className="btn primary" to="/">Retour à l’accueil</Link></section>} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="container footer-content">
          <Link to="/" className="brand"><span className="brand-icon">⌕</span> ISGA <strong>FindMe</strong></Link>
          <span>Une initiative d’entraide entre étudiants de l’ISGA.</span>
          <span>Projet universitaire · Mode démonstration</span>
        </div>
      </footer>
    </>
  );
}
