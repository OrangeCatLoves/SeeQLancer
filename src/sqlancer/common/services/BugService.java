package sqlancer.common.services;

import java.util.List;
import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import sqlancer.common.model.Bug;
import sqlancer.common.model.Severity;
import sqlancer.common.model.Status;
import sqlancer.common.repository.BugRepository;
import sqlancer.common.model.BugRequest;
import sqlancer.common.model.BugResponse;

@Service
public class BugService {

    @Autowired
    private BugRepository bugRepository;

    @Transactional
    public Bug createBugReport(Bug bug) {
        System.out.println("[DEBUG] Creating bug report");
        Bug savedBug = bugRepository.save(bug);
        System.out.println("[DEBUG] Bug successfully saved with ID: " + savedBug.getBugId());
        return savedBug;
    }

    public List<Bug> getAllBugs() {
        return bugRepository.findAll();
    }

    public List<BugResponse> createBugResponses(List<Bug> bugs) {
        List<BugResponse> bugResponses = new ArrayList<>();
        for (Bug bug : bugs) {
            bugResponses.add(new BugResponse(bug));
        }
        return bugResponses;
    }

    public Bug updateBug(String bugIdString, BugRequest bugUpdateRequest) {
        if (!bugIdString.matches("\\d+")) {
            throw new IllegalArgumentException("Invalid bug ID");
        }

        Long bugId = Long.parseLong(bugIdString);
        Bug bug = bugRepository.findById(bugId).orElseThrow(
            () -> new IllegalArgumentException("Invalid bug ID"));
        
        // Update the bug
        bug.setBugName(bugUpdateRequest.bugTitle);
        bug.setStatus(bugUpdateRequest.isActive == true ? Status.UNRESOLVED : Status.RESOLVED);
        if (bugUpdateRequest.label != null) {
            bug.setBugLabel(bugUpdateRequest.label.getLabelId().toString());
        }
        bug.setSeverity(bugUpdateRequest.severity);

        return bugRepository.save(bug);
    }
}
