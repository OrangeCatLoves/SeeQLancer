package server.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import server.dto.ApiResponse;
import server.model.Bug;
import server.services.BugService;
import server.model.BugRequest;
import server.model.BugResponse;

/**
 * Controller that exposes API endpoints for managing bug reports.
 */
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/bugs")
public class BugController {

    @Autowired
    private BugService bugService;

    /**
     * Creates a new bug report based on the provided Bug object.
     *
     * @param bug Bug object to create.
     * @return ResponseEntity containing the created bug and a success message.
     */
    @PostMapping("/reportBug")
    public ResponseEntity<ApiResponse<Bug>> reportBug(@RequestBody Bug bug) {
        try {
            Bug savedBug = bugService.createBugReport(bug);
            return new ResponseEntity<>(new ApiResponse<>(true, savedBug, "Bug created successfully"),
                    HttpStatus.CREATED);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    /**
     * Edits an existing bug report identified by its ID.
     *
     * @param bugId ID of the bug to edit.
     * @param bugRequest Request containing updated bug information.
     * @return ResponseEntity containing the updated bug and a success message.
     */
    @PutMapping("/editBug/{bugId}")
    public ResponseEntity<ApiResponse<BugResponse>> editBug(@PathVariable String bugId,
                                                            @RequestBody BugRequest bugRequest) {
        try {
            Bug updatedBug = bugService.updateBug(bugId, bugRequest);
            return new ResponseEntity<>(new ApiResponse<>(true, new BugResponse(updatedBug), "Bug edited successfully"),
                    HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    /**
     * Retrieves all bug reports.
     *
     * @return ResponseEntity containing a list of bug responses and a success message.
     */
    @GetMapping("/getBugs")
    public ResponseEntity<ApiResponse<List<BugResponse>>> getAllBugs() {
        try {
            List<Bug> bugs = bugService.getAllBugs();
            List<BugResponse> bugResponses = bugService.createBugResponses(bugs);
            return new ResponseEntity<>(new ApiResponse<>(true, bugResponses, "Bugs fetched successfully"),
                    HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    /**
     * Retrieves a specific bug report by its ID.
     *
     * @param bugId ID of the bug to retrieve.
     * @return ResponseEntity containing the requested bug and a success message.
     */
    @GetMapping("/getBug/{bugId}")
    public ResponseEntity<ApiResponse<BugResponse>> getBug(@PathVariable Long bugId) {
        try {
            BugResponse bug = bugService.getBug(bugId);
            return new ResponseEntity<>(new ApiResponse<>(true, bug, "Bug fetched successfully"),
                    HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    /**
     * Deletes a bug report identified by its ID.
     *
     * @param bugId ID of the bug to delete.
     * @return ResponseEntity containing a success message.
     */
    @DeleteMapping("/deleteBug/{bugId}")
    public ResponseEntity<ApiResponse<String>> deleteBug(@PathVariable Long bugId) {
        try {
            bugService.deleteBug(bugId);
            return ResponseEntity.ok(new ApiResponse<>(true, null, "Bug deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }
}
