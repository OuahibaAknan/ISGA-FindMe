// Service d'authentification : appelle le vrai backend pour la connexion.
const KEY = 'isga-findme-user';
const API_URL = (import.meta.env?.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '');

// Lit l'utilisateur connecte depuis le localStorage
export function getUser() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; }
  catch { return null; }
}

// Appelle POST /api/auth/login et sauvegarde l'utilisateur si c'est bon
export async function login(email, password) {
  const response = await fetch(API_URL + '/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email.trim().toLowerCase(), password })
  });

  // Si email ou mot de passe faux, le backend renvoie 401
  if (!response.ok) {
    let message = 'Email ou mot de passe incorrect';
    try {
      const data = await response.json();
      if (data && data.message) message = data.message;
    } catch { /* on garde le message par defaut */ }
    throw new Error(message);
  }

  const user = await response.json(); // { id, fullName, email }
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

// Deconnexion : on supprime l'utilisateur du localStorage
export function logout() {
  localStorage.removeItem(KEY);
}
