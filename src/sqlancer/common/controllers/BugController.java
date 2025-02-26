package sqlancer.common.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import sqlancer.common.model.Bug;
import sqlancer.common.services.BugService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/bugs")
public class BugController {

    @Autowired
    private BugService bugService;

    @PostMapping("/report")
    public ResponseEntity<?> reportBug(@RequestBody Bug bug) {
        try {
            Bug savedBug = bugService.createBugReport(bug.getSeverity(), bug.getBugName(), bug.getBugCategory(),
                    bug.getQueryToReproduce(), bug.getNumberOfReports());
            return new ResponseEntity<>(savedBug, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>("Database error: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * @GetMapping("/all"): Defines an endpoint GET /api/bugs/all ResponseEntity<List<Bug>>: Wraps the list of bugs and
     * provides an HTTP response. bugService.getAllBugs(): Calls the service to fetch all bug reports from the database.
     * HttpStatus.OK: Returns a 200 OK status when successful.
     *
     * @return ResponseEntity<List<Bug>>: A list of all bug reports with an HTTP status.
     */
    @GetMapping("/getBugs")
    public ResponseEntity<List<Bug>> getAllBugs() {
        List<Bug> bugs = bugService.getAllBugs();
        return new ResponseEntity<>(bugs, HttpStatus.OK);
    }
}
