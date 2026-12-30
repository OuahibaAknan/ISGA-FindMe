package ma.isga.findme.service;

import ma.isga.findme.dto.ItemRequest;
import ma.isga.findme.dto.ItemResponse;
import ma.isga.findme.entity.Category;
import ma.isga.findme.entity.Item;
import ma.isga.findme.entity.ItemStatus;
import ma.isga.findme.entity.User;
import ma.isga.findme.repository.CategoryRepository;
import ma.isga.findme.repository.ItemRepository;
import ma.isga.findme.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public ItemService(ItemRepository itemRepository, CategoryRepository categoryRepository, UserRepository userRepository) {
        this.itemRepository = itemRepository;
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
    }

    public ItemResponse create(ItemRequest r) {
        Category category = categoryRepository.findById(r.categoryId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Categorie introuvable"));

        Item item = new Item();
        item.setName(r.name());
        item.setDescription(r.description());
        item.setType(r.type());
        item.setCategory(category);
        item.setLocation(r.location());
        item.setEventDate(r.eventDate());
        item.setPhotoUrl(r.photoUrl());

        // Si un userId est fourni, on relie l'objet a cet utilisateur
        if (r.userId() != null) {
            User user = userRepository.findById(r.userId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Utilisateur introuvable"));
            item.setUser(user);
        }

        return ItemResponse.from(itemRepository.save(item));
    }

    public List<ItemResponse> findAll() {
        return itemRepository.findAll().stream().map(ItemResponse::from).toList();
    }

    // Retourne uniquement les objets d'un utilisateur
    public List<ItemResponse> findByUser(Long userId) {
        return itemRepository.findByUserId(userId).stream().map(ItemResponse::from).toList();
    }

    public List<ItemResponse> search(String keyword, Long categoryId) {
        return itemRepository.search(keyword, categoryId).stream().map(ItemResponse::from).toList();
    }

    public ItemResponse findById(Long id) {
        return ItemResponse.from(getItem(id));
    }

    public ItemResponse updateStatus(Long id, ItemStatus status) {
        Item item = getItem(id);
        item.setStatus(status);
        return ItemResponse.from(itemRepository.save(item));
    }

    private Item getItem(Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Objet introuvable"));
    }
}