package ma.isga.findme.controller;

import jakarta.validation.Valid;
import ma.isga.findme.dto.ItemRequest;
import ma.isga.findme.dto.ItemResponse;
import ma.isga.findme.dto.StatusRequest;
import ma.isga.findme.service.ItemService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(originPatterns = {"http://localhost:*"})
public class ItemController {

    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ItemResponse create(@Valid @RequestBody ItemRequest request) {
        return itemService.create(request);
    }

    // GET /api/items            -> tous les objets
    // GET /api/items?userId=1   -> seulement les objets de l'utilisateur 1
    @GetMapping
    public List<ItemResponse> findAll(@RequestParam(required = false) Long userId) {
        if (userId != null) {
            return itemService.findByUser(userId);
        }
        return itemService.findAll();
    }

    @GetMapping("/search")
    public List<ItemResponse> search(@RequestParam(required = false) String keyword,
                                     @RequestParam(required = false) Long categoryId) {
        return itemService.search(keyword, categoryId);
    }

    @GetMapping("/{id}")
    public ItemResponse findById(@PathVariable Long id) {
        return itemService.findById(id);
    }

    @PutMapping("/{id}/status")
    public ItemResponse updateStatus(@PathVariable Long id,
                                     @Valid @RequestBody StatusRequest request) {
        return itemService.updateStatus(id, request.status());
    }
}
