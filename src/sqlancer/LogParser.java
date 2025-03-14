package sqlancer;

import org.springframework.stereotype.Component;

import sqlancer.common.model.Bug;
import sqlancer.common.model.BugStatus;
import sqlancer.common.model.Test;
import sqlancer.common.services.BugService;

@Component
public class LogParser {

    private final BugService bugService;

    public LogParser(BugService bugService) {
        this.bugService = bugService;
        System.out.println("[DEBUG] LogParser Bean Created!");
    }

    public void parseAndInsertBug(StateToReproduce state, String stackTraceString, Test test) {
        System.out.println("[DEBUG] Inserting bug into database...");

        Long bugSeedValue = state.getSeedValue();
        String bugSchema = state.getStatements().toString();

        Bug bug = new Bug(test, BugStatus.UNRESOLVED, stackTraceString, bugSeedValue, bugSchema);
        System.out.println("[DEBUG] Bug object created...");
        Bug savedBug = bugService.createBugReport(bug);

        System.out.println("[DEBUG] Bug inserted with ID: " + savedBug.getBugId());
    }

}
