import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { searchItems } from '../services/itemService.js';
import { categories } from '../data/items.js';
import SearchBar from '../components/SearchBar.jsx';
import ItemCard from '../components/ItemCard.jsx';

export default function Items({ user }) {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const type = params.get('type') || '';
  const category = params.get('category') || '';
  const status = params.get('status') || '';
  const date = params.get('date') || '';
  // Onglet actif : "all" = tous les objets, "mine" = mes objets
  const [tab, setTab] = useState('all');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function changeFilter(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value); else next.delete(name);
    setParams(next);
  }

  useEffect(() => {
    let active = true;
    setLoading(true); setError('');
    // Si onglet "mine", on charge seulement les objets du user. Sinon tous les objets.
    const userId = tab === 'mine' ? user?.id : undefined;
    searchItems({ q, type, category, status, date }, userId)
      .then(data => { if (active) setResults(data); })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [q, type, category, status, date, tab, user?.id]);

  return (
    <section className="container page">
      <div className="page-heading">
        <span className="eyebrow">ESPACE OBJETS</span>
        <h1>Objets perdus &amp; trouvés</h1>
        <p>Consultez les déclarations de tous les étudiants ou uniquement les vôtres.</p>
      </div>

      {/* Onglets principaux : tous les objets / mes objets */}
      <div className="view-tabs" aria-label="Affichage des objets">
        <button type="button" className={tab === 'all' ? 'view-tab active' : 'view-tab'} onClick={() => setTab('all')} aria-pressed={tab === 'all'}>Tous les objets</button>
        <button type="button" className={tab === 'mine' ? 'view-tab active' : 'view-tab'} onClick={() => setTab('mine')} aria-pressed={tab === 'mine'}>Mes objets</button>
      </div>

      <div className="filter-panel">
        <SearchBar initialValue={q} onSearch={value => changeFilter('q', value)} />
        <div className="filter-row">
          <div className="tabs" aria-label="Type d'objet">
            {[['', 'Tous'], ['LOST', 'Perdus'], ['FOUND', 'Trouvés']].map(([value, label]) => <button type="button" key={label} className={type === value ? 'tab active' : 'tab'} onClick={() => changeFilter('type', value)} aria-pressed={type === value}>{label}</button>)}
          </div>
          <div className="filter-selects">
            <select aria-label="Catégorie" value={category} onChange={event => changeFilter('category', event.target.value)}><option value="">Toutes catégories</option>{categories.map(c => <option key={c}>{c}</option>)}</select>
            <select aria-label="Statut" value={status} onChange={event => changeFilter('status', event.target.value)}><option value="">Tous statuts</option><option value="OPEN">En cours</option><option value="RETURNED">Rendus</option></select>
            <input aria-label="Date de déclaration" type="date" value={date} onChange={event => changeFilter('date', event.target.value)} />
          </div>
        </div>
      </div>
      <div className="section-header results-heading">
        <div><h2>{q ? 'Résultats pour « ' + q + ' »' : (tab === 'mine' ? 'Mes déclarations' : 'Toutes les déclarations')}</h2><p role="status">{loading ? 'Recherche en cours...' : error ? '' : results.length + ' objet(s)'}</p></div>
        {(q || type || category || status || date) && <button className="btn secondary" onClick={() => setParams({})}>Effacer les filtres</button>}
      </div>
      {error && <p className="alert error" role="alert">{error}</p>}
      {!loading && !error && results.length === 0 && <div className="empty"><span aria-hidden="true" className="empty-icon">🔍</span><h3>Aucun objet trouvé</h3><p>{tab === 'mine' ? "Vous n'avez pas encore de déclaration correspondant à ce filtre." : "Aucune déclaration ne correspond à ce filtre."}</p><Link to="/declarer/perdu" className="btn primary">Déclarer un objet perdu</Link></div>}
      {!loading && !error && <div className="items-grid">{results.map(item => <ItemCard key={item.id} item={item} currentUser={user} />)}</div>}
    </section>
  );
}
