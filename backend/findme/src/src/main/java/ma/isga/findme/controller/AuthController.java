package ma.isga.findme.controller;

import jakarta.validation.Valid;
import ma.isga.findme.dto.RegisterRequest;
import ma.isga.findme.entity.User;
import ma.isga.findme.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> register(@Valid @RequestBody RegisterRequest r) {
        String email = r.email().toLowerCase();
        if (userRepository.findByEmail(email).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email déjà utilisé");
        }
        User user = new User();
        user.setFullName(r.fullName());
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(r.password()));
        userRepository.save(user);
        return Map.of("message", "Compte créé");
    }

    @GetMapping("/me")
    public Map<String, String> me(Principal principal) {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow();
        return Map.of("fullName", user.getFullName(), "email", user.getEmail());
    }
}