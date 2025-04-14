package server.controllers;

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

import server.dto.ApiResponse;
import server.model.Test;
import server.model.TestRequest;
import server.model.TestResponse;
import server.model.TestStatus;
import server.services.TestService;

/**
 * Controller that exposes API endpoints for managing test sessions.
 */
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/tests")
public class TestController {

    @Autowired
    private TestService testService;

    /**
     * Creates and starts a new test session based on the provided request.
     *
     * @param testRequest Request containing the configuration for the new test.
     * @return ResponseEntity containing the created test and success message.
     */
    @PostMapping("/createAndStartTest")
    public ResponseEntity<ApiResponse<Test>> createAndStartTest(@RequestBody TestRequest testRequest) {
        try {
            Test newTest = testService.createNewTestSession(testRequest);
            return new ResponseEntity<>(new ApiResponse<>(true, newTest, "Test created and started successfully"),
                    HttpStatus.CREATED);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Error: " + e.getMessage()));
        }
    }

    /**
     * Starts an existing test session by ID.
     *
     * @param testId ID of the test session to start.
     * @return ResponseEntity containing the started test and success message.
     */
    @PostMapping("/startTest/{testId}")
    public ResponseEntity<ApiResponse<Test>> startTest(@PathVariable Long testId) {
        try {
            testService.startTest(testId);
            return new ResponseEntity<>(new ApiResponse<>(true, null, "Test started successfully"),
                    HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Error: " + e.getMessage()));
        }
    }

    /**
     * Retrieves all test sessions.
     *
     * @return ResponseEntity containing a list of test responses and a success
     *         message.
     */
    @GetMapping("/getTests")
    public ResponseEntity<ApiResponse<List<TestResponse>>> getTests() {
        try {
            List<TestResponse> tests = testService.getAllTests();
            return new ResponseEntity<>(new ApiResponse<>(true, tests, "Tests fetched successfully"), HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    /**
     * Stops the specified test session.
     *
     * @param testId ID of the test session to stop.
     * @return ResponseEntity containing a success message.
     */
    @PostMapping("/stopTest/{testId}")
    public ResponseEntity<ApiResponse<String>> stopTest(@PathVariable Long testId) {
        try {
            testService.stopTest(testId, TestStatus.COMPLETED);
            return new ResponseEntity<>(new ApiResponse<>(true, null, "Test stopped successfully"),
                    HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    /**
     * Deletes the specified test session.
     *
     * @param testId ID of the test session to delete.
     * @return ResponseEntity containing a success message.
     */
    @DeleteMapping("/deleteTest/{testId}")
    public ResponseEntity<ApiResponse<String>> deleteTest(@PathVariable Long testId) {
        try {
            testService.deleteTest(testId);
            return new ResponseEntity<>(new ApiResponse<>(true, null, "Test deleted successfully"), HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }
}
