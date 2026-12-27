// Données fictives utilisées en attendant le backend Spring Boot.
// Les photos servent uniquement à illustrer les objets de démonstration.
export const categories = ['Électronique', 'Accessoires', 'Fournitures', 'Documents', 'Vêtements', 'Autre'];

export const items = [
  {
    id: 1, title: 'AirPods Pro', description: 'Écouteurs blancs dans leur boîtier de charge. Je les ai perdus après le cours de développement web.',
    category: 'Électronique', type: 'LOST', date: '2026-12-21', location: 'Salle informatique', status: 'OPEN',
    image: '/images/airpods.jpg', ownerName: 'Ouahiba', ownerContact: 'ouahiba@example.com'
  },
  {
    id: 2, title: 'Sac à dos noir', description: 'Sac noir retrouvé sur une chaise. Il contient des fournitures de cours. Contactez-moi pour le récupérer.',
    category: 'Accessoires', type: 'FOUND', date: '2026-12-21', location: 'Bibliothèque', status: 'OPEN',
    image: '/images/sac.jpg', ownerName: 'Salma', ownerContact: 'salma@example.com'
  },
  {
    id: 3, title: 'Trousseau de clés', description: 'Trois clés sur un petit porte-clés, retrouvées près de l’entrée du campus.',
    category: 'Accessoires', type: 'FOUND', date: '2026-12-20', location: 'Entrée ISGA', status: 'OPEN',
    image: '/images/cles.jpg', ownerName: 'Hamza', ownerContact: 'hamza@example.com'
  },
  {
    id: 4, title: 'Ordinateur portable', description: 'Ordinateur portable gris foncé laissé dans la salle de cours après un travail de groupe.',
    category: 'Électronique', type: 'LOST', date: '2026-12-19', location: 'Salle de cours', status: 'OPEN',
    image: '/images/ordinateur.jpg', ownerName: 'Malak', ownerContact: 'malak@example.com'
  },
  {
    id: 5, title: 'Carnet bleu', description: 'Carnet bleu avec des notes de cours, retrouvé près de la bibliothèque. Il a été rendu à son propriétaire.',
    category: 'Fournitures', type: 'FOUND', date: '2026-12-18', location: 'Bibliothèque', status: 'RETURNED',
    image: '/images/carnet.jpg', ownerName: 'Ouahiba', ownerContact: 'ouahiba@example.com'
  },
  {
    id: 6, title: 'Casque audio noir', description: 'Casque sans fil noir perdu pendant la pause du midi.',
    category: 'Électronique', type: 'LOST', date: '2026-12-17', location: 'Cour du campus', status: 'OPEN',
    image: '/images/casque.jpg', ownerName: 'Yasmine', ownerContact: 'yasmine@example.com'
  }
];

export function formatDate(date) {
  if (!date) return 'Date non renseignée';
  return new Date(date + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
}
