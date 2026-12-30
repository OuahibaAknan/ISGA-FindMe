import { formatDate } from '../data/items.js';
import { ItemImage, ItemBadge } from './ItemCard.jsx';
import ContactSection from './ContactSection.jsx';

export default function ItemDetails({ item, canEdit, onStatusChange, busy, message }) {
  // Prenom du proprietaire pour l'affichage
  const ownerFirstName = item.ownerName ? item.ownerName.split(' ')[0] : 'Inconnu';

  return <div className="detail-layout">
    <div className="detail-photo"><ItemImage key={item.id + item.image} item={item} /></div>
    <div className="detail-info">
      <div className="detail-top"><ItemBadge item={item} /><span className="item-category">{item.category}</span></div>
      <h1>{item.title}</h1>
      <p className="detail-owner">Déclaré par <strong>{ownerFirstName}</strong>{canEdit ? <span className="mine-pill">Mon objet</span> : ''}</p>
      <div className="detail-facts"><div><span>Lieu</span><strong>{item.location}</strong></div><div><span>Date</span><strong>{formatDate(item.date)}</strong></div><div><span>Statut</span><strong>{item.status === 'RETURNED' ? 'Rendu' : 'En cours'}</strong></div></div>
      <h2>Description</h2><p className="description">{item.description}</p>
      <ContactSection item={item} />
      {canEdit && <button className="btn secondary" type="button" disabled={busy} onClick={() => onStatusChange(item.status === 'RETURNED' ? 'OPEN' : 'RETURNED')}>{busy ? 'Mise à jour...' : item.status === 'RETURNED' ? 'Rouvrir la déclaration' : 'Marquer comme rendu'}</button>}
      {!canEdit && <p className="form-note">Seul le propriétaire peut modifier le statut de cette déclaration.</p>}
      {message && <p role="status" className="alert">{message}</p>}
    </div>
  </div>;
}
