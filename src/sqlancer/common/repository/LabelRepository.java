package sqlancer.common.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import sqlancer.common.model.Label;

@Repository
public interface LabelRepository extends JpaRepository<Label, Long> {
}
