package ma.isga.findme.dto;

import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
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
        // id de l'utilisateur connecte qui declare l'objet
        Long userId
) {
}
