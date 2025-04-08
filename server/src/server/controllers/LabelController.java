package server.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import server.dto.ApiResponse;
import server.model.Label;
import server.services.LabelService;
import java.util.List;

/**
 * Controller that exposes REST endpoints for managing labels.
 */
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/labels")
public class LabelController {

    @Autowired
    private LabelService labelService;

    /**
     * Creates a new label based on the provided request.
     *
     * @param label Label to create.
     * @return ResponseEntity containing the created label and a success message.
     */
    @PostMapping("/createLabel")
    public ResponseEntity<ApiResponse<Label>> createLabel(@RequestBody Label label) {
        try {
            Label savedLabel = labelService.createLabel(label);
            return new ResponseEntity<>(new ApiResponse<>(true, savedLabel, "Label created successfully"),
                    HttpStatus.CREATED);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    /**
     * Retrieves all labels.
     *
     * @return ResponseEntity containing a list of labels and a success message.
     */
    @GetMapping("/getLabels")
    public ResponseEntity<ApiResponse<List<Label>>> getAllLabels() {
        try {
            List<Label> labels = labelService.getAllLabels();
            return new ResponseEntity<>(new ApiResponse<>(true, labels, "Labels fetched successfully"), HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    /**
     * Deletes a label identified by its ID.
     *
     * @param labelId ID of the label to delete.
     * @return ResponseEntity containing a success message.
     */
    @DeleteMapping("/deleteLabel/{labelId}")
    public ResponseEntity<ApiResponse<String>> deleteLabel(@PathVariable Long labelId) {
        try {
            labelService.deleteLabel(labelId);
            return new ResponseEntity<>(new ApiResponse<>(true, null, "Label deleted successfully"), HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }
}
