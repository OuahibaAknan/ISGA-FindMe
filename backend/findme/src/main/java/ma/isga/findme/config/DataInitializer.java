package ma.isga.findme.config;

import ma.isga.findme.entity.Category;
import ma.isga.findme.repository.CategoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

// Au demarrage du backend, cree les categories si elles n'existent pas encore.
@Component
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;

    public DataInitializer(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public void run(String... args) {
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
    }
}
