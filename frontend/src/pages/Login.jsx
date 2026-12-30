import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { login } from '../services/authService.js';

// Comptes de demo affiches sur la page pour la presentation
const DEMO_ACCOUNTS = [
  { name: 'Ouahiba', email: 'ouahiba@isga.ma' },
  { name: 'Malak',   email: 'malak@isga.ma' },
  { name: 'Salma',   email: 'salma@isga.ma' },
  { name: 'Hamza',   email: 'hamza@isga.ma' }
];

export default function Login({ user, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Si deja connecte, on va directement sur les objets
  if (user) return <Navigate to="/objets" replace />;

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Veuillez saisir votre email et votre mot de passe.');
      return;
    }
    setBusy(true);
    try {
      const loggedUser = await login(email, password);
      onLogin(loggedUser);
    } catch (err) {
      // Message clair en cas de mauvais identifiants (401) ou probleme reseau
      setError(err.message || 'Email ou mot de passe incorrect');
    } finally {
      setBusy(false);
    }
  }

  // Remplit le formulaire avec un compte de demo
  function fillDemo(account) {
    setEmail(account.email);
    setPassword('isga123');
    setError('');
  }

  return (
    <section className="container page login-page">
      <div className="login-layout">
        <div className="login-intro">
          <div>
            <span className="eyebrow">ISGA FINDME</span>
            <h1>Retrouvez ce qui compte.</h1>
            <p>Connectez-vous pour voir vos objets perdus et trouvés sur le campus ISGA.</p>
          </div>
        </div>

        <form className="form-panel login-form" onSubmit={submit} noValidate>
          <div className="login-brand">
            <img src="/images/isga-logo.png" alt="ISGA" className="login-logo" />
          </div>
          <h2>Connexion</h2>
          <p>Accédez à votre espace personnel.</p>

          <label className="field">Adresse e-mail
            <input type="email" autoComplete="email" required value={email}
              onChange={e => setEmail(e.target.value)} placeholder="prenom@isga.ma" />
          </label>

          <label className="field">Mot de passe
            <input type="password" autoComplete="current-password" required value={password}
              onChange={e => setPassword(e.target.value)} placeholder="Votre mot de passe" />
          </label>

          {error && <p className="alert error" role="alert">{error}</p>}

          <button className="btn primary full-width" type="submit" disabled={busy}>
            {busy ? 'Connexion...' : 'Se connecter'}
          </button>

          <div className="demo-notice">
            <strong>Comptes de démonstration</strong>
            <p>Mot de passe pour tous : <code>isga123</code></p>
            <div className="demo-accounts">
              {DEMO_ACCOUNTS.map(account => (
                <button key={account.email} type="button" className="demo-account-btn"
                  onClick={() => fillDemo(account)}>
                  <span className="demo-name">{account.name}</span>
                  <span className="demo-email">{account.email}</span>
                </button>
              ))}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
