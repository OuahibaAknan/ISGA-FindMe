import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getItems } from '../services/itemService.js';
import SearchBar from '../components/SearchBar.jsx';
import ItemCard from '../components/ItemCard.jsx';

export default function Home() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    getItems().then(setItems).catch(err => setError(err.message)).finally(() => setLoading(false));
  }, []);
  const stats = [
    { value: items.length, label: 'Objets déclarés' },
    { value: items.filter(i => i.type === 'LOST' && i.status === 'OPEN').length, label: 'Objets perdus' },
    { value: items.filter(i => i.type === 'FOUND' && i.status === 'OPEN').length, label: 'Objets trouvés' },
    { value: items.filter(i => i.status === 'RETURNED').length, label: 'Objets rendus' }
  ];
  const recent = [...items].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-kicker">ENSEMBLE, AU SEIN DE L’ISGA</span>
          <h1>Un objet perdu ?<br /><span>Retrouvons-le ensemble.</span></h1>
          <p>Recherchez les objets perdus et trouvés sur le campus, ou publiez une déclaration pour aider un étudiant.</p>
          <SearchBar hero onSearch={q => navigate('/objets?q=' + encodeURIComponent(q))} />
          <div className="hero-actions">
            <Link className="btn glass" to="/declarer/perdu"><span aria-hidden="true">−</span> J’ai perdu un objet</Link>
            <Link className="btn glass" to="/declarer/trouve"><span aria-hidden="true">+</span> J’ai trouvé un objet</Link>
          </div>
        </div>
      </section>
      <section className="stats-bar" aria-label="Statistiques des objets">
        <div className="container stats-grid">
          {stats.map(stat => <div className="stat" key={stat.label}><strong>{loading || error ? '—' : stat.value}</strong><span>{stat.label}</span></div>)}
        </div>
      </section>
      <section className="container recent-section">
        <div className="section-header">
          <div><h2>Objets récents</h2><p>Les dernières déclarations sur le campus.</p></div>
          <Link className="text-link" to="/objets">Voir tous les objets <span aria-hidden="true">→</span></Link>
        </div>
        {loading && <p role="status">Chargement des objets...</p>}
        {error && <p className="alert error" role="alert">{error}</p>}
        {!loading && !error && recent.length === 0 && <p className="empty">Aucun objet déclaré pour le moment.</p>}
        <div className="items-grid">{recent.map(item => <ItemCard key={item.id} item={item} />)}</div>
      </section>
      <section className="container help-section">
        <h2>Comment ça marche ?</h2>
        <div className="steps-grid">
          <div><span>⌕</span><h3>Recherchez</h3><p>Consultez les déclarations par nom, lieu ou catégorie.</p></div>
          <div><span>+</span><h3>Déclarez</h3><p>Ajoutez une description et une photo de l’objet.</p></div>
          <div><span>✓</span><h3>Retrouvez</h3><p>Contactez la personne et marquez votre objet comme rendu.</p></div>
        </div>
      </section>
    </>
  );
}
