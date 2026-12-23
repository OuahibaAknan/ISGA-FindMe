package ma.isga.findme.service;

import ma.isga.findme.dto.ItemRequest;
import ma.isga.findme.dto.ItemResponse;
import ma.isga.findme.entity.Category;
import ma.isga.findme.entity.Item;
import ma.isga.findme.entity.ItemStatus;
import ma.isga.findme.repository.CategoryRepository;
import ma.isga.findme.repository.ItemRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;
    private final CategoryRepository categoryRepository;

    public ItemService(ItemRepository itemRepository, CategoryRepository categoryRepository) {
        this.itemRepository = itemRepository;
        this.categoryRepository = categoryRepository;
    }

    public ItemResponse create(ItemRequest r) {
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