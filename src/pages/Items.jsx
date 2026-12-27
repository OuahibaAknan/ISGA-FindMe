import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { searchItems } from '../services/itemService.js';
import { categories } from '../data/items.js';
import SearchBar from '../components/SearchBar.jsx';
import ItemCard from '../components/ItemCard.jsx';

export default function Items() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const type = params.get('type') || '';
  const category = params.get('category') || '';
  const status = params.get('status') || '';
  const date = params.get('date') || '';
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
    searchItems({ q, type, category, status, date })
      .then(data => { if (active) setResults(data); })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [q, type, category, status, date]);
  return (
    <section className="container page">
      <div className="page-heading"><span className="eyebrow">LE CAMPUS S’ENTRAIDE</span><h1>Objets perdus &amp; trouvés</h1><p>Recherchez un objet parmi les déclarations de la communauté ISGA.</p></div>
      <div className="filter-panel">
        <SearchBar initialValue={q} onSearch={value => changeFilter('q', value)} />
        <div className="filter-row">
          <div className="tabs" aria-label="Type d’objet">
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
        <div><h2>{q ? 'Résultats pour « ' + q + ' »' : 'Toutes les déclarations'}</h2><p role="status">{loading ? 'Recherche en cours...' : error ? '' : results.length + ' objet(s)'}</p></div>
        {(q || type || category || status || date) && <button className="btn secondary" onClick={() => setParams({})}>Effacer les filtres</button>}
      </div>
      {error && <p className="alert error" role="alert">{error}</p>}
      {!loading && !error && results.length === 0 && <div className="empty"><span aria-hidden="true" className="empty-icon">⌕</span><h3>Aucun objet correspondant</h3><p>Essayez un autre mot-clé ou créez une déclaration.</p><Link to="/declarer/perdu" className="btn primary">Déclarer un objet perdu</Link></div>}
      {!loading && !error && <div className="items-grid">{results.map(item => <ItemCard key={item.id} item={item} />)}</div>}
    </section>
  );
}
