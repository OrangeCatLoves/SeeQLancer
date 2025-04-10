package server.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import server.model.Bug;

/**
 * Repository interface for accessing and managing Bug entities.
 */
public interface BugRepository extends JpaRepository<Bug, Long> {

    /**
     * Clears the label reference for all bugs associated with a given label ID.
     *
     * @param labelId ID of the label to remove from bugs.
     */
    @Modifying
    @Query("UPDATE Bug b SET b.bugLabel = NULL WHERE b.bugLabel.labelId = :labelId")
    void clearLabelReference(@Param("labelId") Long labelId);
}
