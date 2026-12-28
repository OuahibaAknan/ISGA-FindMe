package ma.isga.findme.config;

import ma.isga.findme.entity.Category;
import ma.isga.findme.entity.Item;
import ma.isga.findme.entity.ItemStatus;
import ma.isga.findme.entity.ItemType;
import ma.isga.findme.repository.CategoryRepository;
import ma.isga.findme.repository.ItemRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Au demarrage du backend, cree les categories puis les objets de demonstration
 * s'ils n'existent pas encore. On verifie par nom pour eviter les doublons.
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ItemRepository itemRepository;

    public DataInitializer(CategoryRepository categoryRepository, ItemRepository itemRepository) {
        this.categoryRepository = categoryRepository;
        this.itemRepository = itemRepository;
    }

    @Override
    public void run(String... args) {
        // 1) Creer les categories de base si elles n'existent pas
        List<String> noms = List.of(
                "\u00c9lectronique",
                "Accessoires",
                "Fournitures",
                "Documents",
                "V\u00eatements",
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

        // 3) Creer les objets de demonstration s'ils n'existent pas deja (verif par nom)
        Set<String> nomsItemsExistants = itemRepository.findAll().stream()
                .map(Item::getName)
                .collect(Collectors.toSet());

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Trousseau de cl\u00e9s",
                "Trousseau de trois cl\u00e9s avec un porte-cl\u00e9s bleu, retrouv\u00e9 pr\u00e8s de l'entr\u00e9e principale du campus.",
                "Accessoires", ItemType.FOUND, ItemStatus.OPEN, "Entr\u00e9e ISGA", LocalDate.of(2026, 12, 20), "/images/cles.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "AirPods Pro",
                "\u00c9couteurs blancs dans leur bo\u00eetier de charge, oubli\u00e9s apr\u00e8s le cours de d\u00e9veloppement web.",
                "\u00c9lectronique", ItemType.LOST, ItemStatus.OPEN, "Salle informatique", LocalDate.of(2026, 12, 21), "/images/airpods.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Sac \u00e0 dos noir",
                "Sac \u00e0 dos noir retrouv\u00e9 sur une chaise, il contient des cahiers et une trousse.",
                "Accessoires", ItemType.FOUND, ItemStatus.OPEN, "Biblioth\u00e8que", LocalDate.of(2026, 12, 19), "/images/sac.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Ordinateur portable",
                "Ordinateur portable gris laiss\u00e9 sur une table apr\u00e8s un travail de groupe.",
                "\u00c9lectronique", ItemType.LOST, ItemStatus.OPEN, "Salle de cours", LocalDate.of(2026, 12, 18), "/images/ordinateur.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Smartphone Samsung",
                "Smartphone noir retrouv\u00e9 sur un banc, \u00e9cran verrouill\u00e9.",
                "\u00c9lectronique", ItemType.FOUND, ItemStatus.OPEN, "Caf\u00e9t\u00e9ria", LocalDate.of(2026, 12, 17), "/images/telephone.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Chargeur USB-C",
                "Chargeur blanc avec c\u00e2ble USB-C oubli\u00e9 pr\u00e8s des prises de la biblioth\u00e8que.",
                "\u00c9lectronique", ItemType.LOST, ItemStatus.OPEN, "Biblioth\u00e8que", LocalDate.of(2026, 12, 16), "/images/chargeur.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Casque audio noir",
                "Casque audio sans fil noir perdu pendant la pause du midi.",
                "\u00c9lectronique", ItemType.LOST, ItemStatus.OPEN, "Caf\u00e9t\u00e9ria", LocalDate.of(2026, 12, 15), "/images/casque.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Souris sans fil",
                "Petite souris sans fil grise retrouv\u00e9e sur un poste de la salle informatique.",
                "\u00c9lectronique", ItemType.FOUND, ItemStatus.OPEN, "Salle informatique", LocalDate.of(2026, 12, 14), "/images/souris.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Cl\u00e9 USB 32 Go",
                "Cl\u00e9 USB noire de 32 Go retrouv\u00e9e sur le bureau du professeur.",
                "\u00c9lectronique", ItemType.FOUND, ItemStatus.RETURNED, "Salle de cours", LocalDate.of(2026, 12, 13), "/images/cle-usb.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Lunettes de vue",
                "Paire de lunettes de vue \u00e0 monture noire oubli\u00e9e dans l'amphith\u00e9\u00e2tre.",
                "Accessoires", ItemType.LOST, ItemStatus.OPEN, "Amphith\u00e9\u00e2tre", LocalDate.of(2026, 12, 12), "/images/lunettes.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Montre argent\u00e9e",
                "Montre argent\u00e9e \u00e0 bracelet m\u00e9tallique retrouv\u00e9e pr\u00e8s du parking.",
                "Accessoires", ItemType.FOUND, ItemStatus.OPEN, "Parking", LocalDate.of(2026, 12, 11), "/images/montre.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Portefeuille marron",
                "Portefeuille en cuir marron perdu, contient probablement des papiers personnels.",
                "Accessoires", ItemType.LOST, ItemStatus.OPEN, "Caf\u00e9t\u00e9ria", LocalDate.of(2026, 12, 10), "/images/portefeuille.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Parapluie noir",
                "Parapluie noir pliable oubli\u00e9 \u00e0 l'entr\u00e9e apr\u00e8s la pluie.",
                "Accessoires", ItemType.LOST, ItemStatus.OPEN, "Entr\u00e9e ISGA", LocalDate.of(2026, 12, 9), "/images/parapluie.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Gourde en inox",
                "Gourde en acier inoxydable retrouv\u00e9e dans la salle de cours B2.",
                "Autre", ItemType.FOUND, ItemStatus.OPEN, "Salle de cours", LocalDate.of(2026, 12, 8), "/images/gourde.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Calculatrice scientifique",
                "Calculatrice scientifique Casio oubli\u00e9e apr\u00e8s l'examen de math\u00e9matiques.",
                "Fournitures", ItemType.LOST, ItemStatus.OPEN, "Amphith\u00e9\u00e2tre", LocalDate.of(2026, 12, 7), "/images/calculatrice.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Carte d'\u00e9tudiant",
                "Carte d'\u00e9tudiant ISGA retrouv\u00e9e au sol pr\u00e8s de l'accueil.",
                "Documents", ItemType.FOUND, ItemStatus.RETURNED, "Entr\u00e9e ISGA", LocalDate.of(2026, 12, 6), "/images/carte-etudiant.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Carnet de notes bleu",
                "Carnet bleu avec des notes de cours, retrouv\u00e9 pr\u00e8s de la biblioth\u00e8que.",
                "Fournitures", ItemType.FOUND, ItemStatus.OPEN, "Biblioth\u00e8que", LocalDate.of(2026, 12, 5), "/images/carnet.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Livre de programmation",
                "Livre de programmation Java oubli\u00e9 sur une table de la biblioth\u00e8que.",
                "Fournitures", ItemType.LOST, ItemStatus.OPEN, "Biblioth\u00e8que", LocalDate.of(2026, 12, 4), "/images/livre.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "\u00c9charpe beige",
                "\u00c9charpe beige en laine perdue dans la cour du campus.",
                "V\u00eatements", ItemType.LOST, ItemStatus.OPEN, "Parking", LocalDate.of(2026, 12, 3), "/images/echarpe.jpg");

        creerSiAbsent(nomsItemsExistants, categoriesParNom, "Gants en cuir",
                "Paire de gants en cuir noir retrouv\u00e9e sur un banc pr\u00e8s de l'amphith\u00e9\u00e2tre.",
                "V\u00eatements", ItemType.FOUND, ItemStatus.RETURNED, "Amphith\u00e9\u00e2tre", LocalDate.of(2026, 12, 2), "/images/gants.jpg");
    }

    /**
     * Cree un objet seulement si son nom n'existe pas deja en base.
     * Cela evite les doublons a chaque redemarrage du backend.
     */
    private void creerSiAbsent(Set<String> nomsItemsExistants,
                               Map<String, Category> categoriesParNom,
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

        itemRepository.save(item);
        nomsItemsExistants.add(nom); // on l'ajoute au set pour la coherence dans cette execution
    }
}
