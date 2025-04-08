package server.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import server.model.Label;

/**
 * Repository interface for accessing and managing Label entities.
 */
@Repository
public interface LabelRepository extends JpaRepository<Label, Long> {
}
