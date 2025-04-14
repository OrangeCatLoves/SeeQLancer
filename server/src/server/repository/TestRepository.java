package server.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import server.model.Test;

/**
 * Repository interface for accessing and managing Test entities.
 */
@Repository
public interface TestRepository extends JpaRepository<Test, Long> {

    boolean existsByDatabaseToTest_DatabaseId(Long databaseId);

}
