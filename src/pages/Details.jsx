import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getItemById, updateItemStatus, normalize } from '../services/itemService.js';
import ItemDetails from '../components/ItemDetails.jsx';

export default function Details({ user }) {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    let active = true;
    setLoading(true); setError(''); setMessage('');
    getItemById(id).then(data => { if (active) setItem(data); }).catch(err => { if (active) setError(err.message); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  async function changeStatus(status) {
    setBusy(true);
    try {
      const updated = await updateItemStatus(id, status, user.email);
      setItem(updated || await getItemById(id));
      setMessage('Le statut a été mis à jour.');
    } catch (err) { setMessage(err.message); }
    finally { setBusy(false); }
  }
  return <section className="container page"><Link className="text-link back-link" to="/objets">← Retour aux objets</Link>
    {loading ? <p role="status">Chargement...</p> : error ? <p role="alert" className="alert error">{error}</p> : item
      ? <ItemDetails item={item} canEdit={!!user && normalize(user.email) === normalize(item.ownerContact)} onStatusChange={changeStatus} busy={busy} message={message} />
      : <div className="empty"><h1>Objet introuvable</h1><Link to="/objets" className="btn primary">Voir la liste</Link></div>}
  </section>;
}
