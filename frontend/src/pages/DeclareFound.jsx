import FoundItemForm from '../components/FoundItemForm.jsx';
import { Link } from 'react-router-dom';
export default function DeclareFound({ user }) {
  return <section className="container page form-page"><Link to="/objets" className="text-link">← Retour aux objets</Link><div className="page-heading"><span className="badge found">Objet trouvé</span><h1>J’ai trouvé un objet</h1><p>Publiez votre découverte pour retrouver son propriétaire.</p></div><FoundItemForm user={user} /></section>;
}
