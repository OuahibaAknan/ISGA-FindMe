package ma.isga.findme.repository;

import ma.isga.findme.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ItemRepository extends JpaRepository<Item, Long> {

    @Query("""
            SELECT i FROM Item i
            WHERE (:keyword IS NULL
                   OR LOWER(i.name) LIKE LOWER(CONCAT('%', :keyword, '%'))
                   OR LOWER(i.description) LIKE LOWER(CONCAT('%', :keyword, '%')))
              AND (:categoryId IS NULL OR i.category.id = :categoryId)
            """)
    List<Item> search(@Param("keyword") String keyword,
                      @Param("categoryId") Long categoryId);

    // Liste des objets appartenant a un utilisateur
    List<Item> findByUserId(Long userId);
}
