import { useEffect, useState } from 'react';
import { Routes, Route, useLocation, Link, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Items from './pages/Items.jsx';
import Login from './pages/Login.jsx';
import DeclareLost from './pages/DeclareLost.jsx';
import DeclareFound from './pages/DeclareFound.jsx';
import Details from './pages/Details.jsx';
import { getUser, logout } from './services/authService.js';

// Composant qui protege une page : si pas connecte, on renvoie vers /connexion
function RequireAuth({ user, children }) {
  if (!user) return <Navigate to="/connexion" replace />;
  return children;
}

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
      {/* La barre de navigation n'apparait que si l'utilisateur est connecte */}
      {user && <Navbar user={user} onLogout={handleLogout} />}
      <main id="main">
        <Routes>
          {/* Page de connexion = premiere page */}
          <Route path="/connexion" element={<Login user={user} onLogin={setUser} />} />

          {/* Toutes les autres pages sont protegees */}
          <Route path="/" element={<RequireAuth user={user}><Items user={user} /></RequireAuth>} />
          <Route path="/objets" element={<RequireAuth user={user}><Items user={user} /></RequireAuth>} />
          <Route path="/declarer/perdu" element={<RequireAuth user={user}><DeclareLost user={user} /></RequireAuth>} />
          <Route path="/declarer/trouve" element={<RequireAuth user={user}><DeclareFound user={user} /></RequireAuth>} />
          <Route path="/objets/:id" element={<RequireAuth user={user}><Details user={user} /></RequireAuth>} />

          {/* Toute URL inconnue renvoie vers la connexion ou les objets */}
          <Route path="*" element={<Navigate to={user ? '/objets' : '/connexion'} replace />} />
        </Routes>
      </main>
      {user && (
        <footer className="footer">
          <div className="container footer-content">
            <Link to="/objets" className="brand"><img src="/images/isga-logo.png" alt="ISGA" className="navbar-logo-img" /> <strong>FindMe</strong></Link>
            <span>Une initiative d'entraide entre étudiants de l'ISGA.</span>
            <span>Projet universitaire — Mode démonstration</span>
          </div>
        </footer>
      )}
    </>
  );
}
