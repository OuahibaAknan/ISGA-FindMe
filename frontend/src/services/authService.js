// Connexion de démonstration : aucune vérification serveur, aucun mot de passe sauvegardé.
const KEY = 'isga-findme-user';
export function getUser() {
  try { return JSON.parse(localStorage.getItem(KEY)) || null; }
  catch { return null; }
}
export function login(email) {
  const cleanEmail = email.trim().toLowerCase();
  const firstName = cleanEmail.split('@')[0].split(/[._-]/)[0];
  const user = { email: cleanEmail, name: firstName.charAt(0).toUpperCase() + firstName.slice(1) };
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}
export function logout() {
  localStorage.removeItem(KEY);
}
