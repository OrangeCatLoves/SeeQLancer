package sqlancer;

import sqlancer.common.model.Bug;

public class LogParser {

    public LogParser() {
    }

    public Bug parseBug(StateToReproduce state, String stackTraceString) {
        System.out.println("[DEBUG] Bug found, parsing ...");
        String bugSchema = state.getStatements().toString();
        return new Bug(stackTraceString, bugSchema);
    }
}
