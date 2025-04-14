package server.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import server.model.Database;

/**
 * Repository interface for accessing and managing Database entities.
 */
@Repository
public interface DatabaseRepository extends JpaRepository<Database, Long> {

    /**
     * Finds a database entity by its title.
     *
     * @param title Title of the database.
     * @return Optional containing the Database if found, or empty if not found.
     */
    Optional<Database> findByTitle(String title);
}
