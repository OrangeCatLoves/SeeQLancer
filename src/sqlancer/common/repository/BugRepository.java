package sqlancer.common.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import sqlancer.common.model.Bug;

public interface BugRepository extends JpaRepository<Bug, Long> {
    // You can add custom query methods here if needed

    @Modifying
    @Query("UPDATE Bug b SET b.bugLabel = NULL WHERE b.bugLabel.labelId = :labelId")
    void clearLabelReference(@Param("labelId") Long labelId);
}
