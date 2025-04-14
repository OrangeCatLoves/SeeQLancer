package server.services;

import java.util.List;
import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import server.model.Bug;
import server.model.BugStatus;
import server.repository.BugRepository;
import server.repository.LabelRepository;
import server.model.BugRequest;
import server.model.BugResponse;
import server.model.Label;

/**
 * Service for handling operations related to bug reports.
 */
@Service
public class BugService {

    @Autowired
    private BugRepository bugRepository;

    @Autowired
    private LabelRepository labelRepository;

    /**
     * Creates and saves a new bug report.
     *
     * @param bug Bug entity to create.
     * @return Saved bug entity.
     */
    @Transactional
    public Bug createBugReport(Bug bug) {
        System.out.println("[DEBUG] Creating bug report");
        Bug savedBug = bugRepository.save(bug);
        System.out.println("[DEBUG] Bug successfully saved with ID: " + savedBug.getBugId());
        return savedBug;
    }

    /**
     * Retrieves all bug reports.
     *
     * @return List of all bugs.
     */
    public List<Bug> getAllBugs() {
        return bugRepository.findAll();
    }

    /**
     * Converts a list of Bug entities into a list of BugResponse objects.
     *
     * @param bugs List of Bug entities.
     * @return List of BugResponse objects.
     */
    public List<BugResponse> createBugResponses(List<Bug> bugs) {
        List<BugResponse> bugResponses = new ArrayList<>();
        for (Bug bug : bugs) {
            bugResponses.add(new BugResponse(bug));
        }
        return bugResponses;
    }

    /**
     * Retrieves a specific bug by its ID and returns a BugResponse.
     *
     * @param bugId ID of the bug to retrieve.
     * @return BugResponse object representing the bug.
     * @throws IllegalArgumentException If the bug ID is invalid.
     */
    public BugResponse getBug(Long bugId) {
        Bug bug = bugRepository.findById(bugId).orElseThrow(
                () -> new IllegalArgumentException("Invalid bug ID"));
        return new BugResponse(bug, true);
    }

    /**
     * Updates an existing bug with the provided information.
     *
     * @param bugIdString String representation of the bug ID.
     * @param bugUpdateRequest Request containing updated bug information.
     * @return Updated bug entity.
     * @throws IllegalArgumentException If the bug ID or label ID is invalid.
     */
    public Bug updateBug(String bugIdString, BugRequest bugUpdateRequest) {
        if (!bugIdString.matches("\\d+")) {
            throw new IllegalArgumentException("Invalid bug ID");
        }

        Long bugId = Long.parseLong(bugIdString);
        Bug bug = bugRepository.findById(bugId).orElseThrow(
                () -> new IllegalArgumentException("Invalid bug ID"));

        bug.setBugName(bugUpdateRequest.bugTitle);
        bug.setStatus(bugUpdateRequest.isActive == true ? BugStatus.UNRESOLVED : BugStatus.RESOLVED);

        if (bugUpdateRequest.labelId != null) {
            Label label = labelRepository.findById(bugUpdateRequest.labelId)
                    .orElseThrow(() -> new IllegalArgumentException("Label ID not found: " + bugUpdateRequest.labelId));
            bug.setBugLabel(label);
        } else {
            bug.setBugLabel(null);
        }

        bug.setSeverity(bugUpdateRequest.severity);

        return bugRepository.save(bug);
    }

    /**
     * Deletes a bug identified by its ID.
     *
     * @param bugId ID of the bug to delete.
     * @throws IllegalArgumentException If the bug does not exist.
     */
    public void deleteBug(Long bugId) {
        if (!bugRepository.existsById(bugId)) {
            throw new IllegalArgumentException("Bug not found: " + bugId);
        }
        bugRepository.deleteById(bugId);
    }
}
