/**
 * Données fictives utilisées en attendant le backend Spring Boot.
 * Ces objets servent uniquement à illustrer l'application (démo).
 * Quand le backend tourne, la liste affichée vient de MySQL.
 */
export const categories = ['Électronique', 'Accessoires', 'Fournitures', 'Documents', 'Vêtements', 'Autre'];

export const items = [
  {
    id: 1,
    title: 'Trousseau de clés',
    description: "Trousseau de trois clés avec un porte-clés bleu, retrouvé près de l'entrée principale du campus.",
    category: 'Accessoires',
    type: 'FOUND',
    date: '2026-12-20',
    location: 'Entrée ISGA',
    status: 'OPEN',
    image: '/images/cles.jpg',
    ownerName: 'Hamza',
    ownerContact: 'hamza@example.com'
  },
  {
    id: 2,
    title: 'AirPods Pro',
    description: 'Écouteurs blancs dans leur boîtier de charge, oubliés après le cours de développement web.',
    category: 'Électronique',
    type: 'LOST',
    date: '2026-12-21',
    location: 'Salle informatique',
    status: 'OPEN',
    image: '/images/airpods.jpg',
    ownerName: 'Ouahiba',
    ownerContact: 'ouahiba@example.com'
  },
  {
    id: 3,
    title: 'Sac à dos noir',
    description: 'Sac à dos noir retrouvé sur une chaise, il contient des cahiers et une trousse.',
    category: 'Accessoires',
    type: 'FOUND',
    date: '2026-12-19',
    location: 'Bibliothèque',
    status: 'OPEN',
    image: '/images/sac.jpg',
    ownerName: 'Salma',
    ownerContact: 'salma@example.com'
  },
  {
    id: 4,
    title: 'Ordinateur portable',
    description: "Ordinateur portable gris laissé sur une table après un travail de groupe.",
    category: 'Électronique',
    type: 'LOST',
    date: '2026-12-18',
    location: 'Salle de cours',
    status: 'OPEN',
    image: '/images/ordinateur.jpg',
    ownerName: 'Malak',
    ownerContact: 'malak@example.com'
  },
  {
    id: 5,
    title: 'Smartphone Samsung',
    description: "Smartphone noir retrouvé sur un banc, écran verrouillé.",
    category: 'Électronique',
    type: 'FOUND',
    date: '2026-12-17',
    location: 'Cafétéria',
    status: 'OPEN',
    image: '/images/telephone.jpg',
    ownerName: 'Youssef',
    ownerContact: 'youssef@example.com'
  },
  {
    id: 6,
    title: 'Chargeur USB-C',
    description: 'Chargeur blanc avec câble USB-C oublié près des prises de la bibliothèque.',
    category: 'Électronique',
    type: 'LOST',
    date: '2026-12-16',
    location: 'Bibliothèque',
    status: 'OPEN',
    image: '/images/chargeur.jpg',
    ownerName: 'Imane',
    ownerContact: 'imane@example.com'
  },
  {
    id: 7,
    title: 'Casque audio noir',
    description: "Casque audio sans fil noir perdu pendant la pause du midi.",
    category: 'Électronique',
    type: 'LOST',
    date: '2026-12-15',
    location: 'Cafétéria',
    status: 'OPEN',
    image: '/images/casque.jpg',
    ownerName: 'Yasmine',
    ownerContact: 'yasmine@example.com'
  },
  {
    id: 8,
    title: 'Souris sans fil',
    description: "Petite souris sans fil grise retrouvée sur un poste de la salle informatique.",
    category: 'Électronique',
    type: 'FOUND',
    date: '2026-12-14',
    location: 'Salle informatique',
    status: 'OPEN',
    image: '/images/souris.jpg',
    ownerName: 'Amine',
    ownerContact: 'amine@example.com'
  },
  {
    id: 9,
    title: 'Clé USB 32 Go',
    description: "Clé USB noire de 32 Go retrouvée sur le bureau du professeur.",
    category: 'Électronique',
    type: 'FOUND',
    date: '2026-12-13',
    location: 'Salle de cours',
    status: 'RETURNED',
    image: '/images/cle-usb.jpg',
    ownerName: 'Sara',
    ownerContact: 'sara@example.com'
  },
  {
    id: 10,
    title: 'Lunettes de vue',
    description: "Paire de lunettes de vue à monture noire oubliée dans l'amphithéâtre.",
    category: 'Accessoires',
    type: 'LOST',
    date: '2026-12-12',
    location: 'Amphithéâtre',
    status: 'OPEN',
    image: '/images/lunettes.jpg',
    ownerName: 'Nadia',
    ownerContact: 'nadia@example.com'
  },
  {
    id: 11,
    title: 'Montre argentée',
    description: "Montre argentée à bracelet métallique retrouvée près du parking.",
    category: 'Accessoires',
    type: 'FOUND',
    date: '2026-12-11',
    location: 'Parking',
    status: 'OPEN',
    image: '/images/montre.jpg',
    ownerName: 'Rachid',
    ownerContact: 'rachid@example.com'
  },
  {
    id: 12,
    title: 'Portefeuille marron',
    description: "Portefeuille en cuir marron perdu, contient probablement des papiers personnels.",
    category: 'Accessoires',
    type: 'LOST',
    date: '2026-12-10',
    location: 'Cafétéria',
    status: 'OPEN',
    image: '/images/portefeuille.jpg',
    ownerName: 'Hicham',
    ownerContact: 'hicham@example.com'
  },
  {
    id: 13,
    title: 'Parapluie noir',
    description: "Parapluie noir pliable oublié à l'entrée après la pluie.",
    category: 'Accessoires',
    type: 'LOST',
    date: '2026-12-09',
    location: 'Entrée ISGA',
    status: 'OPEN',
    image: '/images/parapluie.jpg',
    ownerName: 'Lina',
    ownerContact: 'lina@example.com'
  },
  {
    id: 14,
    title: 'Gourde en inox',
    description: "Gourde en acier inoxydable retrouvée dans la salle de cours B2.",
    category: 'Autre',
    type: 'FOUND',
    date: '2026-12-08',
    location: 'Salle de cours',
    status: 'OPEN',
    image: '/images/gourde.jpg',
    ownerName: 'Omar',
    ownerContact: 'omar@example.com'
  },
  {
    id: 15,
    title: 'Calculatrice scientifique',
    description: "Calculatrice scientifique Casio oubliée après l'examen de mathématiques.",
    category: 'Fournitures',
    type: 'LOST',
    date: '2026-12-07',
    location: 'Amphithéâtre',
    status: 'OPEN',
    image: '/images/calculatrice.jpg',
    ownerName: 'Khalid',
    ownerContact: 'khalid@example.com'
  },
  {
    id: 16,
    title: "Carte d'étudiant",
    description: "Carte d'étudiant ISGA retrouvée au sol près de l'accueil.",
    category: 'Documents',
    type: 'FOUND',
    date: '2026-12-06',
    location: 'Entrée ISGA',
    status: 'RETURNED',
    image: '/images/carte-etudiant.jpg',
    ownerName: 'Aya',
    ownerContact: 'aya@example.com'
  },
  {
    id: 17,
    title: 'Carnet de notes bleu',
    description: "Carnet bleu avec des notes de cours, retrouvé près de la bibliothèque.",
    category: 'Fournitures',
    type: 'FOUND',
    date: '2026-12-05',
    location: 'Bibliothèque',
    status: 'OPEN',
    image: '/images/carnet.jpg',
    ownerName: 'Meryem',
    ownerContact: 'meryem@example.com'
  },
  {
    id: 18,
    title: 'Livre de programmation',
    description: "Livre de programmation Java oublié sur une table de la bibliothèque.",
    category: 'Fournitures',
    type: 'LOST',
    date: '2026-12-04',
    location: 'Bibliothèque',
    status: 'OPEN',
    image: '/images/livre.jpg',
    ownerName: 'Anas',
    ownerContact: 'anas@example.com'
  },
  {
    id: 19,
    title: 'Écharpe beige',
    description: "Écharpe beige en laine perdue dans la cour du campus.",
    category: 'Vêtements',
    type: 'LOST',
    date: '2026-12-03',
    location: 'Parking',
    status: 'OPEN',
    image: '/images/echarpe.jpg',
    ownerName: 'Fatima',
    ownerContact: 'fatima@example.com'
  },
  {
    id: 20,
    title: 'Gants en cuir',
    description: "Paire de gants en cuir noir retrouvée sur un banc près de l'amphithéâtre.",
    category: 'Vêtements',
    type: 'FOUND',
    date: '2026-12-02',
    location: 'Amphithéâtre',
    status: 'RETURNED',
    image: '/images/gants.jpg',
    ownerName: 'Mehdi',
    ownerContact: 'mehdi@example.com'
  }
];

export function formatDate(date) {
  if (!date) return 'Date non renseignée';
  return new Date(date + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
}
