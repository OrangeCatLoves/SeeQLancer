package server.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import server.model.Database;

@Repository
public interface DatabaseRepository extends JpaRepository<Database, Long> {

    Optional<Database> findByTitle(String title);

}
