package ma.isga.findme.dto;

import jakarta.validation.constraints.NotNull;
import ma.isga.findme.entity.ItemStatus;

public record StatusRequest(
        @NotNull(message = "Le statut est obligatoire") ItemStatus status
) {
}