package ma.isga.findme.dto;

import ma.isga.findme.entity.Item;
import ma.isga.findme.entity.ItemStatus;
import ma.isga.findme.entity.ItemType;

import java.time.LocalDate;

public record ItemResponse(
        Long id, String name, String description, ItemType type, ItemStatus status,
        String category, String location, LocalDate eventDate, String photoUrl,
        Long userId, String ownerName
) {
    public static ItemResponse from(Item i) {
        return new ItemResponse(
                i.getId(), i.getName(), i.getDescription(), i.getType(), i.getStatus(),
                i.getCategory() == null ? null : i.getCategory().getName(),
                i.getLocation(), i.getEventDate(), i.getPhotoUrl(),
                i.getUser() == null ? null : i.getUser().getId(),
                i.getUser() == null ? null : i.getUser().getFullName());
    }
}
