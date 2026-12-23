package ma.isga.findme.dto;

import jakarta.validation.constraints.*;
import ma.isga.findme.entity.ItemType;
import java.time.LocalDate;

public record ItemRequest(
        @NotBlank(message = "Le nom est obligatoire") String name,
        @Size(max = 1000, message = "Description trop longue") String description,
        @NotNull(message = "Le type est obligatoire") ItemType type,
        @NotNull(message = "La catégorie est obligatoire") Long categoryId,
        String location,
        @PastOrPresent(message = "La date ne peut pas être dans le futur") LocalDate eventDate,
        String photoUrl,
        @NotBlank(message = "L'email de contact est obligatoire")
        @Email(message = "Email invalide") String contactEmail
) {
}