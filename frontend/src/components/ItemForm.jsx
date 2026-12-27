import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/items.js';
import { createItem } from '../services/itemService.js';

function today() {
  const date = new Date();
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

// Un seul formulaire réutilisé pour les objets perdus et trouvés.
export default function ItemForm({ type, user }) {
  const initial = { title: '', description: '', category: '', date: today(), location: '', image: '', ownerName: user?.name || '', ownerContact: user?.email || '' };
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [created, setCreated] = useState(null);
  const [busy, setBusy] = useState(false);
  const [readingPhoto, setReadingPhoto] = useState(false);

  function update(event) {
    const { name, value } = event.target;
    setValues(old => ({ ...old, [name]: value }));
    setErrors(old => ({ ...old, [name]: '' }));
  }

  // FileReader permet d'afficher la photo et de la conserver dans le mode local.
  function readImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    setValues(old => ({ ...old, image: '' }));
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 1024 * 1024) {
      setErrors(old => ({ ...old, image: 'Choisissez une image JPG, PNG ou WebP de 1 Mo maximum.' }));
      event.target.value = '';
      return;
    }
    setReadingPhoto(true);
    const reader = new FileReader();
    reader.onload = () => {
      setValues(old => ({ ...old, image: reader.result }));
      setErrors(old => ({ ...old, image: '' }));
      setReadingPhoto(false);
    };
    reader.onerror = () => { setErrors(old => ({ ...old, image: 'Impossible de lire la photo.' })); setReadingPhoto(false); };
    reader.readAsDataURL(file);
  }

  async function submit(event) {
    event.preventDefault();
    const nextErrors = {};
    const labels = { title: 'Le titre', description: 'La description', category: 'La catégorie', date: 'La date', location: 'Le lieu', ownerName: 'Le nom', ownerContact: 'L’adresse e-mail' };
    for (const field of Object.keys(labels)) {
      if (!values[field].trim()) nextErrors[field] = labels[field] + ' est obligatoire.';
    }
    if (values.ownerContact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.ownerContact.trim())) nextErrors.ownerContact = 'Saisissez une adresse e-mail valide.';
    if (values.date > today()) nextErrors.date = 'La date ne peut pas être dans le futur.';
    if (errors.image) nextErrors.image = errors.image;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setBusy(true);
    try {
      const data = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()]));
      const item = await createItem({ ...data, type, status: 'OPEN' });
      setCreated(item);
    } catch (err) {
      setErrors({ submit: err.name === 'QuotaExceededError' ? 'Stockage local plein : essayez une photo plus petite ou libérez de l’espace.' : err.message });
    } finally { setBusy(false); }
  }

  function field(name, label, inputType = 'text', placeholder = '') {
    return <label className="field">{label} <span className="required">*</span>
      <input id={name} name={name} type={inputType} value={values[name]} onChange={update} placeholder={placeholder} required maxLength={inputType === 'text' ? 120 : undefined} max={inputType === 'date' ? today() : undefined} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? name + '-error' : undefined} />
      {errors[name] && <span className="field-error" id={name + '-error'}>{errors[name]}</span>}
    </label>;
  }

  if (created) return <div className="form-panel success-panel" role="status"><div className="success-symbol">✓</div><h2>Déclaration publiée !</h2><p>Votre objet « {created.title} » apparaît maintenant dans la liste.</p><div className="action-row"><Link className="btn primary" to={'/objets/' + created.id}>Voir ma déclaration</Link><Link className="btn secondary" to="/objets">Tous les objets</Link></div></div>;

  return <form className="form-panel" onSubmit={submit} noValidate>
    <h2>Informations sur l’objet</h2>
    <p className="form-note">Les champs marqués d’un astérisque sont obligatoires.</p>
    {Object.keys(errors).length > 0 && <p role="alert" className="alert error">Vérifiez les champs du formulaire.</p>}
    <div className="form-grid">
      {field('title', 'Nom de l’objet', 'text', 'Ex. Sac à dos noir')}
      <label className="field">Catégorie <span className="required">*</span><select name="category" value={values.category} onChange={update} required aria-invalid={!!errors.category}><option value="">Sélectionner</option>{categories.map(c => <option key={c}>{c}</option>)}</select>{errors.category && <span className="field-error">{errors.category}</span>}</label>
      {field('date', type === 'LOST' ? 'Date de perte' : 'Date de découverte', 'date')}
      {field('location', 'Lieu', 'text', 'Ex. Salle 12, bibliothèque')}
    </div>
    <label className="field">Description <span className="required">*</span><textarea name="description" required maxLength={1500} rows={5} value={values.description} onChange={update} placeholder="Couleur, marque, signe distinctif..." aria-invalid={!!errors.description} />{errors.description && <span className="field-error">{errors.description}</span>}</label>
    <label className="field">Photo de l’objet (facultatif)<div className="upload-box"><input name="image" type="file" accept="image/jpeg,image/png,image/webp" onChange={readImage} /><span>JPG, PNG ou WebP · 1 Mo maximum</span></div>{errors.image && <span className="field-error">{errors.image}</span>}</label>
    {readingPhoto && <p role="status">Lecture de la photo...</p>}
    {values.image && <div className="upload-preview"><img src={values.image} alt="Aperçu de la photo ajoutée" /><button type="button" className="btn secondary" onClick={() => { setValues(old => ({ ...old, image: '' })); setErrors(old => ({ ...old, image: '' })); const input = document.querySelector('input[name="image"]'); if (input) input.value = ''; }}>Supprimer la photo</button></div>}
    <hr /><h2>Vos coordonnées</h2><p className="form-note">Les coordonnées seront visibles sur la déclaration. Utilisez une adresse que vous acceptez de partager.</p>
    <div className="form-grid">{field('ownerName', 'Votre nom', 'text', 'Ex. Ouahiba')}{field('ownerContact', 'Adresse e-mail', 'email', 'prenom@example.com')}</div>
    {errors.submit && <p role="alert" className="alert error">{errors.submit}</p>}
    <div className="action-row"><button type="submit" disabled={busy || readingPhoto} className="btn primary">{busy ? 'Publication...' : 'Publier la déclaration'}</button><Link className="btn secondary" to="/objets">Annuler</Link></div>
  </form>;
}
