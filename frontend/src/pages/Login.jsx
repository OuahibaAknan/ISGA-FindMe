import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { login } from '../services/authService.js';

export default function Login({ user, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (user) return <Navigate to="/mon-espace" replace />;
  function submit(event) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || password.length < 6) {
      setError('Saisissez une adresse e-mail valide et un mot de passe de démonstration de 6 caractères minimum.');
      return;
    }
    onLogin(login(email));
    navigate('/mon-espace');
  }
  return <section className="container page login-page">
    <div className="login-layout">
      <div className="login-intro"><div><span className="eyebrow">ISGA FINDME</span><h1>Retrouvez ce qui compte.</h1><p>Accédez à votre espace pour gérer vos déclarations et suivre vos objets.</p></div></div>
      <form className="form-panel login-form" onSubmit={submit} noValidate>
        <h2>Connexion</h2><p>Bienvenue sur ISGA FindMe.</p>
        <div className="demo-notice"><strong>Mode démonstration</strong><p>Utilisez ouahiba@example.com et un mot de passe fictif, par exemple demo123. Aucune authentification réelle.</p><button className="text-link plain" type="button" onClick={() => { setEmail('ouahiba@example.com'); setPassword('demo123'); setError(''); }}>Utiliser le compte démo →</button></div>
        <label className="field">Adresse e-mail<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="prenom@example.com" /></label>
        <label className="field">Mot de passe<input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Minimum 6 caractères" /></label>
        {error && <p className="alert error" role="alert">{error}</p>}
        <button className="btn primary full-width" type="submit">Se connecter</button><Link to="/" className="text-link">← Retour à l’accueil</Link>
      </form>
    </div>
  </section>;
}
