package server.common.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import server.common.model.Label;

@Repository
public interface LabelRepository extends JpaRepository<Label, Long> {
}
