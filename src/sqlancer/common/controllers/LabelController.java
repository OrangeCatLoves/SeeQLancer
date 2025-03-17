package sqlancer.common.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import sqlancer.common.dto.ApiResponse;
import sqlancer.common.model.Label;
import sqlancer.common.services.LabelService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/labels")
public class LabelController {

    @Autowired
    private LabelService labelService;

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
