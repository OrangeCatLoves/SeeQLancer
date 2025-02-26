package sqlancer;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.IOException;

import org.springframework.stereotype.Component;

import sqlancer.common.log.Loggable;
import sqlancer.common.model.Bug;
import sqlancer.common.model.Severity;
import sqlancer.common.services.BugService;

@Component
public class LogParser {

    private final BugService bugService;
    private String stackTrace;
    private Long seedValue;
    private String schema;
    private String time;

    public LogParser(BugService bugService) {
        this.bugService = bugService;
        System.out.println("[DEBUG] LogParser Bean Created!");
    }

    public void parseStackTrace(String stackTraceString) {
        this.stackTrace = stackTraceString;
    }

    public void parseStateToReproduce(String time, StateToReproduce state) {
        this.seedValue = state.getSeedValue();
    }



    private void insertBug(String query) {
        System.out.println("[DEBUG] Inserting bug into database...");

        Bug bug = new Bug(Severity.MEDIUM, "TheRatchetCat", "This is actually not a bug", query, 5);
        Bug savedBug = bugService.createBugReport(bug.getSeverity(), bug.getBugName(), bug.getBugCategory(),
                bug.getQueryToReproduce(), bug.getNumberOfReports());

        System.out.println("[DEBUG] Bug inserted with ID: " + savedBug.getId());
    }

    /*
    public void parseAndInsertBugs(String databaseName) {
        File logDir = new File(LOGS_DIRECTORY + databaseName);
        System.out.println("[DEBUG] Checking log directory: " + logDir.getAbsolutePath()); // Debug the actual path
        System.out.println("[DEBUG] Exists: " + logDir.exists());
        System.out.println("[DEBUG] Is Directory: " + logDir.isDirectory());
        System.out.println("[DEBUG] Can Read: " + logDir.canRead());
        System.out.println("[DEBUG] Can Execute: " + logDir.canExecute());

        if (!logDir.exists() || !logDir.isDirectory()) {
            System.err.println("[ERROR] Log directory for " + databaseName + " not found.");
            return;
        }

        // Wait up to 10 seconds for logs to appear
        int attempts = 0;
        while (!logDir.exists() || !logDir.isDirectory()) {
            System.err.println("[ERROR] Log directory for " + databaseName + " not found. Retrying...");
            if (attempts++ >= 10) {
                System.err.println("[FATAL] Log directory still not found after waiting. Exiting...");
                return;
            }
            try {
                Thread.sleep(1000); // Wait 1 second before checking again
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return;
            }
        }

        // File logFile = new File(logDir, "database0-cur.log");
        File logFile = new File(logDir, "database0.log");

        // Wait for the log file to be created
        attempts = 0;
        while (!logFile.exists()) {
            System.err.println("[ERROR] Log file not found: " + logFile.getAbsolutePath() + ". Retrying...");
            if (attempts++ >= 10) {
                System.err.println("[FATAL] Log file still not found after waiting. Exiting...");
                return;
            }
            try {
                Thread.sleep(1000);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                return;
            }
        }

        System.out.println("[DEBUG] Parsing log file: " + logFile.getAbsolutePath());

        try (BufferedReader reader = new BufferedReader(new FileReader(logFile))) {
            StringBuilder queryBuilder = new StringBuilder();
            String line;
            int lineCount = 0;
            int bugCount = 0;

            while ((line = reader.readLine()) != null) {
                System.out.println("[DEBUG] Read line: " + line);
                queryBuilder.append(line).append("\n");
                lineCount++;t

                if (lineCount == 1) { // Changed to 1 line - 10 lines is just too much
                    System.out.println("[DEBUG] 10 lines collected, inserting bug...");
                    insertBug(queryBuilder.toString());
                    bugCount++;
                    queryBuilder.setLength(0);
                    lineCount = 0;
                }
            }

            if (queryBuilder.length() > 0) {
                System.out.println("[DEBUG] Leftover lines, inserting bug...");
                insertBug(queryBuilder.toString());
                bugCount++;
            }

            System.out.println("[DEBUG] Log parsing completed. Total bugs inserted: " + bugCount);
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
     */
}
