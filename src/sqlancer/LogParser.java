package sqlancer;

import java.util.List;
import java.util.stream.Collectors;

import sqlancer.common.model.Bug;

public class LogParser {

    public LogParser() {
    }

    public Bug parseBug(StateToReproduce state, String stackTraceString) {
        System.out.println("[DEBUG] Bug found, parsing ...");
        String bugSchema = state.getStatements().stream()
                .map(q -> q.getQueryString())
                .collect(Collectors.joining("\n"));
        return new Bug(stackTraceString, bugSchema);
    }
}
