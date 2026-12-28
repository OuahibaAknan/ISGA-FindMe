package ma.isga.findme.controller;

import jakarta.validation.Valid;
import ma.isga.findme.dto.*;
import ma.isga.findme.service.ItemService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/items")
public class ItemController {

    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ItemResponse create(@Valid @RequestBody ItemRequest request, Principal principal) {
        return itemService.create(request, principal.getName());
    }

    @GetMapping
    public List<ItemResponse> findAll() {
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
                                     @Valid @RequestBody StatusRequest request,
                                     Principal principal) {
        return itemService.updateStatus(id, request.status(), principal.getName());
    }
}