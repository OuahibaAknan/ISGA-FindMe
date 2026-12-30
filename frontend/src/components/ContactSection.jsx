import { useState } from 'react';
export default function ContactSection({ item }) {
  const [message, setMessage] = useState('');
  const contact = item.ownerContact || '';
  async function copyContact() {
    if (!contact) return;
    try {
      await navigator.clipboard.writeText(contact);
      setMessage('Adresse copiée !');
    } catch { setMessage('Vous pouvez sélectionner et copier l’adresse affichée.'); }
  }
  return <section className="contact-section">
    <h2>Contacter la personne</h2>
    <div className="contact-person"><span className="avatar">{item.ownerName?.charAt(0).toUpperCase() || '?'}</span><div><strong>{item.ownerName || 'Propriétaire'}</strong><p className="contact-email">{contact || 'Coordonnées non renseignées'}</p></div></div>
    <p>{item.status === 'RETURNED' ? 'Cet objet a déjà été rendu.' : 'Échangez les détails de l’objet et convenez d’un lieu de remise sur le campus.'}</p>
    <div className="action-row">
      {item.status !== 'RETURNED' && contact && <a className="btn primary" href={'mailto:' + encodeURIComponent(contact).replace('%40', '@') + '?subject=' + encodeURIComponent('ISGA FindMe : ' + item.title)}>Envoyer un e-mail</a>}
      {contact && <button className="btn secondary" type="button" onClick={copyContact}>Copier l’adresse</button>}
    </div>
    <p role="status" className="form-note">{message || (contact.endsWith('@example.com') ? 'Adresse fictive de démonstration.' : '')}</p>
  </section>;
}
