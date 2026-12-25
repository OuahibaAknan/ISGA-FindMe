package ma.isga.findme.dto;

import ma.isga.findme.entity.*;
import java.time.LocalDate;

public record ItemResponse(
        Long id, String name, String description, ItemType type, ItemStatus status,
        String category, String location, LocalDate eventDate, String photoUrl,
        String contactEmail
) {
    public static ItemResponse from(Item i) {
        return new ItemResponse(
                i.getId(), i.getName(), i.getDescription(), i.getType(), i.getStatus(),
                i.getCategory() == null ? null : i.getCategory().getName(),
                i.getLocation(), i.getEventDate(), i.getPhotoUrl(), i.getContactEmail());
    }
}