package ma.isga.findme.config;

import ma.isga.findme.entity.Category;
import ma.isga.findme.entity.Item;
import ma.isga.findme.entity.ItemStatus;
import ma.isga.findme.entity.ItemType;
import ma.isga.findme.entity.User;
import ma.isga.findme.repository.CategoryRepository;
import ma.isga.findme.repository.ItemRepository;
import ma.isga.findme.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Au demarrage du backend, cree les categories, les comptes de demo
 * et les objets de demonstration s'ils n'existent pas encore.
 * On verifie par nom/email pour eviter les doublons.
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ItemRepository itemRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(CategoryRepository categoryRepository, ItemRepository itemRepository,
                           UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.categoryRepository = categoryRepository;
        this.itemRepository = itemRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        // 1) Creer les categories de base si elles n'existent pas
        List<String> noms = List.of(
                "Électronique",
                "Accessoires",
                "Fournitures",
                "Documents",
                "Vêtements",
                "Autre"
        );
        List<String> existantes = categoryRepository.findAll()
                .stream().map(Category::getName).toList();

        for (String nom : noms) {
            if (!existantes.contains(nom)) {
                Category category = new Category();
                category.setName(nom);
                categoryRepository.save(category);
            }
        }

        // 2) Preparer une map nom -> categorie pour retrouver facilement la categorie
        Map<String, Category> categoriesParNom = new HashMap<>();
        for (Category c : categoryRepository.findAll()) {
            categoriesParNom.put(c.getName(), c);
        }

        // 3) Creer les 4 comptes de demo (verification par email pour eviter les doublons)
        // Le mot de passe est "isga123" pour les 4 comptes, hashe avec BCrypt.
        User ouahiba = creerUtilisateurSiAbsent("Ouahiba", "ouahiba@isga.ma", "isga123");
        User malak   = creerUtilisateurSiAbsent("Malak",   "malak@isga.ma",   "isga123");
        User salma   = creerUtilisateurSiAbsent("Salma",   "salma@isga.ma",   "isga123");
        User hamza   = creerUtilisateurSiAbsent("Hamza",   "hamza@isga.ma",   "isga123");

        // 4) Creer les objets de demonstration s'ils n'existent pas deja (verif par nom)
        // Chaque objet est relie a un utilisateur (repartition entre les 4 comptes).
        Set<String> nomsItemsExistants = itemRepository.findAll().stream()
                .map(Item::getName)
                .collect(Collectors.toSet());

        creerSiAbsent(nomsItemsExistants, categoriesParNom, hamza, "Trousseau de clés",
                "Trousseau de trois clés avec un porte-clés bleu, retrouvé près de l'entrée principale du campus.",
                "Accessoires", ItemType.FOUND, ItemStatus.OPEN, "Entrée ISGA", LocalDate.of(2026, 12, 20), "/images/cles.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, ouahiba, "AirPods Pro",
                "Écouteurs blancs dans leur boîtier de charge, oubliés après le cours de développement web.",
                "Électronique", ItemType.LOST, ItemStatus.OPEN, "Salle informatique", LocalDate.of(2026, 12, 21), "/images/airpods.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, salma, "Sac à dos noir",
                "Sac à dos noir retrouvé sur une chaise, il contient des cahiers et une trousse.",
                "Accessoires", ItemType.FOUND, ItemStatus.OPEN, "Bibliothèque", LocalDate.of(2026, 12, 19), "/images/sac.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, malak, "Ordinateur portable",
                "Ordinateur portable gris laissé sur une table après un travail de groupe.",
                "Électronique", ItemType.LOST, ItemStatus.OPEN, "Salle de cours", LocalDate.of(2026, 12, 18), "/images/ordinateur.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, hamza, "Smartphone Samsung",
                "Smartphone noir retrouvé sur un banc, écran verrouillé.",
                "Électronique", ItemType.FOUND, ItemStatus.OPEN, "Cafétéria", LocalDate.of(2026, 12, 17), "/images/telephone.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, ouahiba, "Chargeur USB-C",
                "Chargeur blanc avec câble USB-C oublié près des prises de la bibliothèque.",
                "Électronique", ItemType.LOST, ItemStatus.OPEN, "Bibliothèque", LocalDate.of(2026, 12, 16), "/images/chargeur.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, salma, "Casque audio noir",
                "Casque audio sans fil noir perdu pendant la pause du midi.",
                "Électronique", ItemType.LOST, ItemStatus.OPEN, "Cafétéria", LocalDate.of(2026, 12, 15), "/images/casque.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, malak, "Souris sans fil",
                "Petite souris sans fil grise retrouvée sur un poste de la salle informatique.",
                "Électronique", ItemType.FOUND, ItemStatus.OPEN, "Salle informatique", LocalDate.of(2026, 12, 14), "/images/souris.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, hamza, "Clé USB 32 Go",
                "Clé USB noire de 32 Go retrouvée sur le bureau du professeur.",
                "Électronique", ItemType.FOUND, ItemStatus.RETURNED, "Salle de cours", LocalDate.of(2026, 12, 13), "/images/cle-usb.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, ouahiba, "Lunettes de vue",
                "Paire de lunettes de vue à monture noire oubliée dans l'amphithéâtre.",
                "Accessoires", ItemType.LOST, ItemStatus.OPEN, "Amphithéâtre", LocalDate.of(2026, 12, 12), "/images/lunettes.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, salma, "Montre argentée",
                "Montre argentée à bracelet métallique retrouvée près du parking.",
                "Accessoires", ItemType.FOUND, ItemStatus.OPEN, "Parking", LocalDate.of(2026, 12, 11), "/images/montre.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, malak, "Portefeuille marron",
                "Portefeuille en cuir marron perdu, contient probablement des papiers personnels.",
                "Accessoires", ItemType.LOST, ItemStatus.OPEN, "Cafétéria", LocalDate.of(2026, 12, 10), "/images/portefeuille.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, hamza, "Parapluie noir",
                "Parapluie noir pliable oublié à l'entrée après la pluie.",
                "Accessoires", ItemType.LOST, ItemStatus.OPEN, "Entrée ISGA", LocalDate.of(2026, 12, 9), "/images/parapluie.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, ouahiba, "Gourde en inox",
                "Gourde en acier inoxydable retrouvée dans la salle de cours B2.",
                "Autre", ItemType.FOUND, ItemStatus.OPEN, "Salle de cours", LocalDate.of(2026, 12, 8), "/images/gourde.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, salma, "Calculatrice scientifique",
                "Calculatrice scientifique Casio oubliée après l'examen de mathématiques.",
                "Fournitures", ItemType.LOST, ItemStatus.OPEN, "Amphithéâtre", LocalDate.of(2026, 12, 7), "/images/calculatrice.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, malak, "Carte d'étudiant",
                "Carte d'étudiant ISGA retrouvée au sol près de l'accueil.",
                "Documents", ItemType.FOUND, ItemStatus.RETURNED, "Entrée ISGA", LocalDate.of(2026, 12, 6), "/images/carte-etudiant.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, hamza, "Carnet de notes bleu",
                "Carnet bleu avec des notes de cours, retrouvé près de la bibliothèque.",
                "Fournitures", ItemType.FOUND, ItemStatus.OPEN, "Bibliothèque", LocalDate.of(2026, 12, 5), "/images/carnet.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, ouahiba, "Livre de programmation",
                "Livre de programmation Java oublié sur une table de la bibliothèque.",
                "Fournitures", ItemType.LOST, ItemStatus.OPEN, "Bibliothèque", LocalDate.of(2026, 12, 4), "/images/livre.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, salma, "Écharpe beige",
                "Écharpe beige en laine perdue dans la cour du campus.",
                "Vêtements", ItemType.LOST, ItemStatus.OPEN, "Parking", LocalDate.of(2026, 12, 3), "/images/echarpe.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, malak, "Gants en cuir",
                "Paire de gants en cuir noir retrouvée sur un banc près de l'amphithéâtre.",
                "Vêtements", ItemType.FOUND, ItemStatus.RETURNED, "Amphithéâtre", LocalDate.of(2026, 12, 2), "/images/gants.jpg");

        // 5) Cas important : les objets existent deja en base mais sans user_id.
        // On les met a jour avec le bon proprietaire (pas de doublon cree).
        Map<String, User> proprietaireParNom = proprietaires();
        for (Item item : itemRepository.findAll()) {
            if (item.getUser() == null) {
                User proprietaire = proprietaireParNom.get(item.getName());
                if (proprietaire != null) {
                    item.setUser(proprietaire);
                    itemRepository.save(item);
                }
            }
        }
    }

    // Associe chaque objet de demo a son proprietaire (repartition des 4 comptes).
    private Map<String, User> proprietaires() {
        User ouahiba = userRepository.findByEmail("ouahiba@isga.ma").orElse(null);
        User malak   = userRepository.findByEmail("malak@isga.ma").orElse(null);
        User salma   = userRepository.findByEmail("salma@isga.ma").orElse(null);
        User hamza   = userRepository.findByEmail("hamza@isga.ma").orElse(null);
        Map<String, User> map = new HashMap<>();
        map.put("Trousseau de clés", hamza);
        map.put("AirPods Pro", ouahiba);
        map.put("Sac à dos noir", salma);
        map.put("Ordinateur portable", malak);
        map.put("Smartphone Samsung", hamza);
        map.put("Chargeur USB-C", ouahiba);
        map.put("Casque audio noir", salma);
        map.put("Souris sans fil", malak);
        map.put("Clé USB 32 Go", hamza);
        map.put("Lunettes de vue", ouahiba);
        map.put("Montre argentée", salma);
        map.put("Portefeuille marron", malak);
        map.put("Parapluie noir", hamza);
        map.put("Gourde en inox", ouahiba);
        map.put("Calculatrice scientifique", salma);
        map.put("Carte d'étudiant", malak);
        map.put("Carnet de notes bleu", hamza);
        map.put("Livre de programmation", ouahiba);
        map.put("Écharpe beige", salma);
        map.put("Gants en cuir", malak);
        return map;
    }

    // Cree un utilisateur seulement si son email n'existe pas deja.
    private User creerUtilisateurSiAbsent(String fullName, String email, String motDePasseClair) {
        return userRepository.findByEmail(email).orElseGet(() -> {
            User user = new User();
            user.setFullName(fullName);
            user.setEmail(email);
            // On stocke le mot de passe hache (BCrypt), jamais en clair
            user.setPassword(passwordEncoder.encode(motDePasseClair));
            return userRepository.save(user);
        });
    }

    /**
     * Cree un objet seulement si son nom n'existe pas deja en base.
     * Cela evite les doublons a chaque redemarrage du backend.
     */
    private void creerSiAbsent(Set<String> nomsItemsExistants,
                               Map<String, Category> categoriesParNom,
                               User proprietaire,
                               String nom,
                               String description,
                               String nomCategorie,
                               ItemType type,
                               ItemStatus status,
                               String location,
                               LocalDate eventDate,
                               String photoUrl) {
        if (nomsItemsExistants.contains(nom)) {
            return; // l'objet existe deja, on ne le recree pas
        }

        Item item = new Item();
        item.setName(nom);
        item.setDescription(description);
        item.setType(type);
        item.setStatus(status);
        item.setLocation(location);
        item.setEventDate(eventDate);
        item.setPhotoUrl(photoUrl);
        item.setCategory(categoriesParNom.get(nomCategorie)); // on relie l'objet a sa categorie
        item.setUser(proprietaire); // on relie l'objet a son proprietaire

        itemRepository.save(item);
        nomsItemsExistants.add(nom); // on l'ajoute au set pour la coherence dans cette execution
    }
}
