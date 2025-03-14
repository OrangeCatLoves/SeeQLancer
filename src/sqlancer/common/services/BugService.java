package sqlancer.common.services;

import java.util.List;
import java.util.ArrayList;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import sqlancer.common.model.Bug;
import sqlancer.common.model.BugStatus;
import sqlancer.common.repository.BugRepository;
import sqlancer.common.repository.LabelRepository;
import sqlancer.common.model.BugRequest;
import sqlancer.common.model.BugResponse;
import sqlancer.common.model.Label;

@Service
public class BugService {

    @Autowired
    private BugRepository bugRepository;

    @Autowired
    private LabelRepository labelRepository;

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

    public void deleteBug(Long bugId) {
        if (!bugRepository.existsById(bugId)) {
            throw new IllegalArgumentException("Bug not found: " + bugId);
        }
        bugRepository.deleteById(bugId);
    }
}
