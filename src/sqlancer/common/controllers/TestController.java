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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import sqlancer.common.dto.ApiResponse;
import sqlancer.common.model.Test;
import sqlancer.common.services.TestService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/tests")
public class TestController {

    @Autowired
    private TestService testService;

    @PostMapping("/createAndStartTest")
    public ResponseEntity<ApiResponse<Test>> createAndStartTest() {
        try {
            Test newTest = testService.createNewTestSession();
            return new ResponseEntity<>(new ApiResponse<>(true, newTest, "Test created and started successfully"), HttpStatus.CREATED);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    // @GetMapping("/getTests")
    // public ResponseEntity<ApiResponse<?>> getTests() {
    // try {
    // return new ResponseEntity<>(new ApiResponse<>(true, testService.getTests(), "Tests fetched successfully"),
    // HttpStatus.OK);
    // } catch (Exception e) {
    // return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiResponse<>(false, null, "Database
    // error: " + e.getMessage()));
    // }
    // }

    // @GetMapping("/getTest/{testId}")
    // public ResponseEntity<ApiResponse<?>> getTest(@PathVariable String testId) {
    // try {
    // return new ResponseEntity<>(new ApiResponse<>(true, testService.getTest(testId), "Test fetched successfully"),
    // HttpStatus.OK);
    // } catch (Exception e) {
    // return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiResponse<>(false, null, "Database
    // error: " + e.getMessage()));
    // }
    // }

    // @PutMapping("/editTest/{testId}")
    // public ResponseEntity<ApiResponse<?>> editTest(@PathVariable String testId, @RequestBody TestRequest testRequest)
    // {
    // try {
    // testService.editTest(testId, testRequest);
    // return new ResponseEntity<>(new ApiResponse<>(true, null, "Test edited successfully"), HttpStatus.OK);
    // } catch (Exception e) {
    // return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiResponse<>(false, null, "Database
    // error: " + e.getMessage()));
    // }
    // }

    // @DeleteMapping("/deleteTest/{testId}")
    // public ResponseEntity<ApiResponse<?>> deleteTest(@PathVariable String testId) {
    // try {
    // testService.deleteTest(testId);
    // return new ResponseEntity<>(new ApiResponse<>(true, null, "Test deleted successfully"), HttpStatus.OK);
    // } catch (Exception e) {
    // return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(new ApiResponse<>(false, null, "Database
    // error: " + e.getMessage()));
    // }
    // }

    @GetMapping("/getTests")
    public ResponseEntity<ApiResponse<List<Test>>> getTests() {
        try {
            List<Test> tests = testService.getAllTests();
            return new ResponseEntity<>(new ApiResponse<>(true, tests, "Tests fetched successfully"), HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

    @PostMapping("/stopTest/{testId}")
    public ResponseEntity<ApiResponse<Test>> stopTest(@PathVariable Long testId) {
        try {
            Test stoppedTest = testService.stopTest(testId);
            return new ResponseEntity<>(new ApiResponse<>(true, stoppedTest, "Test stopped successfully"), HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Database error: " + e.getMessage()));
        }
    }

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

