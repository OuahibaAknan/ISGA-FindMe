package ma.isga.findme.repository;

import ma.isga.findme.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    // Permet de retrouver un utilisateur par son email (pour la connexion)
    Optional<User> findByEmail(String email);
}
