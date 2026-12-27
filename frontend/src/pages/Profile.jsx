import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { getItems, normalize, updateItemStatus } from '../services/itemService.js';
import ItemCard from '../components/ItemCard.jsx';

export default function Profile({ user }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(null);
  useEffect(() => {
    if (!user) return;
    getItems().then(list => setItems(list.filter(i => normalize(i.ownerContact) === normalize(user.email))))
      .catch(err => setMessage(err.message)).finally(() => setLoading(false));
  }, [user]);
  if (!user) return <Navigate to="/connexion" replace />;
  async function changeStatus(item) {
    setBusy(item.id);
    try {
      const nextStatus = item.status === 'RETURNED' ? 'OPEN' : 'RETURNED';
      const updated = await updateItemStatus(item.id, nextStatus, user.email);
      setItems(old => old.map(i => i.id === item.id ? updated || { ...i, status: nextStatus } : i));
      setMessage('Statut mis à jour avec succès.');
    } catch (err) { setMessage(err.message); }
    finally { setBusy(null); }
  }
  return <section className="container page">
    <div className="page-heading"><span className="eyebrow">MON ESPACE</span><h1>Bonjour, {user.name} !</h1><p>Retrouvez ici vos déclarations et leur statut.</p></div>
    <div className="profile-summary"><span className="avatar large">{user.name[0]}</span><div><strong>{user.name}</strong><p>{user.email}</p></div><div className="profile-count"><strong>{items.length}</strong><span>Déclarations</span></div><div className="profile-count"><strong>{items.filter(i => i.status === 'RETURNED').length}</strong><span>Objets rendus</span></div></div>
    <div className="section-header"><h2>Mes déclarations</h2><div className="action-row"><Link className="btn secondary" to="/declarer/perdu">Déclarer un perdu</Link><Link className="btn primary" to="/declarer/trouve">Déclarer un trouvé</Link></div></div>
    {message && <p role="status" className="alert">{message}</p>}
    {loading ? <p role="status">Chargement...</p> : items.length ? <div className="items-grid">{items.map(item => <div className="profile-item" key={item.id}><ItemCard item={item} /><button className="btn secondary full-width" disabled={busy !== null} onClick={() => changeStatus(item)}>{busy === item.id ? 'Mise à jour...' : item.status === 'RETURNED' ? 'Rouvrir la déclaration' : 'Marquer comme rendu'}</button></div>)}</div> : <div className="empty"><h3>Aucune déclaration</h3><p>Publiez votre premier objet avec l’adresse de ce compte.</p></div>}
  </section>;
}
