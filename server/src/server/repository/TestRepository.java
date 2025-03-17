package server.common.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import server.common.model.Test;

@Repository
public interface TestRepository extends JpaRepository<Test, Long> {
}
