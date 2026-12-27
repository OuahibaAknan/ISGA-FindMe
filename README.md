# ISGA FindMe — Frontend React

Application universitaire de gestion des objets perdus et trouvés à l'ISGA.

**Responsabilités** : Ouahiba (Frontend), Malak (Backend), Salma (Product Owner), Hamza (UI/UX).
Ce dossier contient uniquement le frontend : React, Vite, JavaScript, React Router et CSS classique.

## 1. Lancer sur Windows (VS Code / OpenCode)

1. Extraire l'archive ZIP.
2. Ouvrir le dossier `isga-findme` (celui qui contient `package.json`).
3. Ouvrir le terminal intégré. Installer Node.js 22 LTS ou plus récent si nécessaire.
4. Exécuter ces commandes :

```bash
npm install
npm run dev
```

5. Ouvrir l'adresse qui s'affiche, généralement http://localhost:5173.
   Si le port est occupé, Vite propose un autre port.
   Pour arrêter le serveur, appuyer sur Ctrl+C.

Le dossier ne contient pas `node_modules` ni `dist` : ils sont générés automatiquement.

## 2. Les sept pages

| Page | URL |
|---|---|
| Accueil | / |
| Connexion | /connexion |
| Liste et recherche | /objets |
| Déclaration d'un objet perdu | /declarer/perdu |
| Déclaration d'un objet trouvé | /declarer/trouve |
| Détails | /objets/1 (exemple) |
| Espace personnel | /mon-espace |

## 3. Tester le projet

- Sur l'accueil, rechercher **AirPods** : le résultat correspondant comporte sa photo.
- Rechercher **cles**, sans accent, ou **bibliothèque**, et utiliser les filtres.
- Déclarer un objet perdu ou trouvé. Une photo JPG/PNG/WebP (1 Mo maximum) est facultative.
- Vérifier qu'une déclaration vide affiche des erreurs et qu'une déclaration valide affiche une confirmation.
- Consulter les détails : description, lieu, date, statut et adresse de contact.
- Tester la connexion avec **ouahiba@example.com** et **demo123** (identifiants fictifs).
- Déclarer un objet sous cette adresse ; il devient accessible dans Mon espace.
- Marquer une déclaration personnelle comme rendue ou la rouvrir.
- Actualiser la page : déclarations et session de démonstration restent enregistrées localement.

## 4. Structure et explication du code

```
isga-findme/
├── public/
│   ├── images/                 # Photos illustratives incluses dans le ZIP
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Liens de navigation et menu mobile
│   │   ├── SearchBar.jsx       # Recherche commune aux pages
│   │   ├── ItemCard.jsx        # Carte et photo d'un objet
│   │   ├── ItemForm.jsx        # Formulaire commun (validation, photo)
│   │   ├── LostItemForm.jsx    # Formulaire de perte
│   │   ├── FoundItemForm.jsx   # Formulaire de découverte
│   │   ├── ItemDetails.jsx     # Informations détaillées
│   │   └── ContactSection.jsx  # Adresse, lien mailto et copie
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Items.jsx
│   │   ├── DeclareLost.jsx
│   │   ├── DeclareFound.jsx
│   │   ├── Details.jsx
│   │   └── Profile.jsx
│   ├── data/items.js           # Les six objets fictifs et leurs champs
│   ├── services/
│   │   ├── itemService.js      # Stockage local ou appels REST
│   │   └── authService.js      # Session fictive
│   ├── styles/                 # Fichiers CSS classiques
│   ├── App.jsx                 # Routes + état de l'utilisateur
│   └── main.jsx                # Démarrage React
├── tests/                     # 5 tests simples du service
├── .env.example
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

### À expliquer devant le professeur

- React divise l'interface en composants réutilisables.
- `useState` conserve les valeurs du formulaire, les résultats et la session locale.
- `useEffect` charge les données quand la page s'ouvre ou quand les filtres changent.
- React Router change de page sans recharger l'application.
- Le service `itemService.js` sépare les données de l'interface. Le mode démo utilise localStorage.
- Les styles CSS utilisent Grid, Flexbox et des media queries pour le responsive.

### Parcours de recherche

1. Le texte est saisi dans le composant SearchBar.
2. Le formulaire de recherche dirige vers `/objets?q=AirPods`.
3. Items.jsx appelle searchItems avec les filtres de l'URL.
4. itemService.js cherche le texte dans le titre, la description, la catégorie et le lieu. Les accents et majuscules sont ignorés.
5. React affiche chaque résultat avec ItemCard et sa photo.

## 5. Connexion ultérieure au backend de Malak

**Ne pas activer le mode API tant que Malak n'a pas livré son contrat REST.**

Les cinq méthodes sont regroupées dans `src/services/itemService.js`. Les données initiales utilisent ces champs :

`id, title, description, category, type, date, location, status, image, ownerName, ownerContact`.

| Fonction React | Méthode et route prévue |
|---|---|
| createItem(data) | POST /api/items |
| getItems() | GET /api/items |
| searchItems(filters) | GET /api/items/search |
| getItemById(id) | GET /api/items/{id} |
| updateItemStatus(id, status) | PUT /api/items/{id}/status |

Contrat provisoire : type LOST / FOUND ; statut OPEN / RETURNED ; date YYYY-MM-DD ; image URL ou data URL en démo ; ownerContact contient un e-mail.
La recherche utilise les paramètres q, type, category, status, date (à valider avec Malak).
Le POST et le PUT utilisent JSON. La liste attend un tableau et le détail attend un objet.

Étapes après validation du contrat :
1. Copier `.env.example` en `.env` dans la racine de React.
2. Placer VITE_USE_API=true et l'URL de Spring Boot (par exemple VITE_API_URL=http://localhost:8080).
3. Adapter les champs, structures des réponses, téléchargement de photos (multipart si nécessaire) et les paramètres de recherche au contrat réel.
4. Demander à Malak de configurer CORS et l'authentification. Les permissions doivent être contrôlées par Spring Boot.
5. Remplacer authService.js par l'authentification fournie par Malak.
6. Redémarrer Vite et tester chaque route.

Aucun serveur Spring Boot, base de données ou API d'authentification n'est inclus.

## 6. Limites du mode démo

- La connexion locale n'est **pas** une authentification réelle : ne jamais saisir un vrai mot de passe.
- Les déclarations, photos et la session restent uniquement dans le navigateur ; elles ne sont pas partagées entre appareils.
- Les adresses example.com sont fictives. Le lien e-mail ouvre le logiciel de messagerie ; il n'envoie pas automatiquement un message.
- Les images de campus et d'objets sont des illustrations photoréalistes générées, et non des photos officielles de l'ISGA ou des annonces réelles.
- Une restriction locale de 1 Mo est appliquée à chaque photo pour limiter la taille du stockage du navigateur.
- Les noms, dates et catégories sont des exemples faciles à modifier.

## 7. Vérifications

```bash
npm test
npm run build
```

Le premier lance les tests du service fictif. Le second génère le dossier dist pour vérifier que le projet React compile.
