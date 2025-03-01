package sqlancer.common.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import sqlancer.common.model.Bug;
import sqlancer.common.services.BugService;
import sqlancer.common.model.BugRequest;
import sqlancer.common.model.BugResponse;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/bugs")
public class BugController {

    @Autowired
    private BugService bugService;

    @PostMapping("/report")
    public ResponseEntity<?> reportBug(@RequestBody Bug bug) {
        try {
            Bug savedBug = bugService.createBugReport(bug);
            return new ResponseEntity<>(savedBug, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>("Database error: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping("/editBug/{bugId}")
    public ResponseEntity<?> editBug(@PathVariable String bugId, @RequestBody BugRequest bugRequest) {
        try {
            Bug updatedBug = bugService.updateBug(bugId, bugRequest);
            return new ResponseEntity<>(new BugResponse(updatedBug), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Database error: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * @GetMapping("/getBugs"): Defines an endpoint GET /api/bugs/getBugs ResponseEntity<?>: Wraps the list of bugs and
     * provides an HTTP response. bugService.getAllBugs(): Calls the service to fetch all bug reports from the database.
     * HttpStatus.OK: Returns a 200 OK status when successful.
     *
     * @return ResponseEntity<?>: A list of all bug reports with an HTTP status.
     */
    @GetMapping("/getBugs")
    public ResponseEntity<?> getAllBugs() {
        try {
            List<Bug> bugs = bugService.getAllBugs();
            List<BugResponse> bugResponses = bugService.createBugResponses(bugs);
            return new ResponseEntity<>(bugResponses, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Database error: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
