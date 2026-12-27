import ItemForm from './ItemForm.jsx';
export default function LostItemForm({ user }) {
  return <ItemForm type="LOST" user={user} />;
}
