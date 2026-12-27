import { useState, useEffect } from 'react';

// Ce composant est utilisé sur l'accueil et la liste des objets.
export default function SearchBar({ initialValue = '', onSearch, hero = false }) {
  const [value, setValue] = useState(initialValue);
  useEffect(() => { setValue(initialValue); }, [initialValue]);
  function handleSubmit(event) {
    event.preventDefault();
    onSearch(value.trim());
  }
  return (
    <form className={'search-bar' + (hero ? ' search-hero' : '')} onSubmit={handleSubmit} role="search">
      <div className="search-field">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input type="search" aria-label="Rechercher un objet" placeholder="Ex. AirPods, sac, clés..." value={value} onChange={event => setValue(event.target.value)} />
      </div>
      <button className={'btn ' + (hero ? 'dark' : 'primary')} type="submit">Rechercher</button>
    </form>
  );
}
