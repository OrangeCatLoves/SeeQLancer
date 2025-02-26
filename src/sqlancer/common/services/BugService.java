package sqlancer.common.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import sqlancer.common.model.Bug;
import sqlancer.common.model.Severity;
import sqlancer.common.repository.BugRepository;

@Service
public class BugService {

    @Autowired
    private BugRepository bugRepository;

    @Transactional
    public Bug createBugReport(Severity severity, String bugName, String bugCategory, String queryToReproduce,
            int numberOfReports) {
        Bug bug = new Bug(severity, bugName, bugCategory, queryToReproduce, numberOfReports);
        Bug savedBug = bugRepository.save(bug);
        System.out.println("[DEBUG] Bug successfully saved with ID: " + savedBug.getId());
        return savedBug;
    }

    public List<Bug> getAllBugs() {
        return bugRepository.findAll();
    }
}
