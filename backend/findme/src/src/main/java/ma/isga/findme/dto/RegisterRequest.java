package ma.isga.findme.dto;

import jakarta.validation.constraints.*;

public record RegisterRequest(
        @NotBlank(message = "Le nom est obligatoire") String fullName,
        @NotBlank(message = "L'email est obligatoire") @Email(message = "Email invalide") String email,
        @NotBlank(message = "Le mot de passe est obligatoire")
        @Size(min = 8, max = 72, message = "Entre 8 et 72 caractères") String password
) {
}