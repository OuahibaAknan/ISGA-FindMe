package ma.isga.findme.service;

import ma.isga.findme.dto.ItemRequest;
import ma.isga.findme.dto.ItemResponse;
import ma.isga.findme.entity.*;
import ma.isga.findme.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public ItemService(ItemRepository itemRepository, CategoryRepository categoryRepository,
                       UserRepository userRepository) {
        this.itemRepository = itemRepository;
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
    }

    public ItemResponse create(ItemRequest r, String email) {
        Category category = categoryRepository.findById(r.categoryId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Catégorie introuvable"));

        Item item = new Item();
        item.setName(r.name());
        item.setDescription(r.description());
        item.setType(r.type());
        item.setCategory(category);
        item.setLocation(r.location());
        item.setEventDate(r.eventDate());
        item.setPhotoUrl(r.photoUrl());
        item.setContactEmail(r.contactEmail());
        item.setUser(userRepository.findByEmail(email).orElseThrow());

        return ItemResponse.from(itemRepository.save(item));
    }

    public List<ItemResponse> findAll() {
        return itemRepository.findAll().stream().map(ItemResponse::from).toList();
    }

    public List<ItemResponse> search(String keyword, Long categoryId) {
        return itemRepository.search(keyword, categoryId).stream().map(ItemResponse::from).toList();
    }

    public ItemResponse findById(Long id) {
        return ItemResponse.from(getItem(id));
    }

    public ItemResponse updateStatus(Long id, ItemStatus status, String email) {
        Item item = getItem(id);
        if (item.getUser() == null || !item.getUser().getEmail().equals(email)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Action non autorisée");
        }
        item.setStatus(status);
        return ItemResponse.from(itemRepository.save(item));
    }

    private Item getItem(Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Objet introuvable"));
    }
}