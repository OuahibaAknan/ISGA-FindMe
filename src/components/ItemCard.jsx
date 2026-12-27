import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../data/items.js';

export function ItemImage({ item, className = '' }) {
  const [failed, setFailed] = useState(false);
  return <div className={'item-image ' + className}>
    {item.image && !failed
      ? <img src={item.image} alt={item.title} loading="lazy" onError={() => setFailed(true)} />
      : <div className="image-placeholder"><span aria-hidden="true">▧</span><span>Photo non disponible</span></div>}
  </div>;
}
export function ItemBadge({ item }) {
  if (item.status === 'RETURNED') return <span className="badge returned">Rendu</span>;
  return <span className={'badge ' + (item.type === 'LOST' ? 'lost' : 'found')}>{item.type === 'LOST' ? 'Perdu' : 'Trouvé'}</span>;
}

export default function ItemCard({ item }) {
  return (
    <article className="item-card">
      <Link to={'/objets/' + item.id} className="card-link">
        <div className="card-photo"><ItemImage item={item} /><ItemBadge item={item} /></div>
        <div className="item-content">
          <div className="item-category">{item.category}</div>
          <h3>{item.title}</h3>
          <p className="item-meta"><span aria-hidden="true">⌖</span> {item.location}</p>
          <p className="item-meta"><span aria-hidden="true">◷</span> {formatDate(item.date)}</p>
          <span className="card-action">Voir les détails <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </article>
  );
}
