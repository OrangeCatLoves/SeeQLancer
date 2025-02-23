package sqlancer.common.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import sqlancer.common.model.Bug;

public interface BugRepository extends JpaRepository<Bug, Long> {
    // You can add custom query methods here if needed
}
