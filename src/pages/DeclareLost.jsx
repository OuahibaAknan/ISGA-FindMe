import LostItemForm from '../components/LostItemForm.jsx';
import { Link } from 'react-router-dom';
export default function DeclareLost({ user }) {
  return <section className="container page form-page"><Link to="/objets" className="text-link">← Retour aux objets</Link><div className="page-heading"><span className="badge lost">Objet perdu</span><h1>J’ai perdu un objet</h1><p>Décrivez votre objet pour aider la communauté à le retrouver.</p></div><LostItemForm user={user} /></section>;
}
