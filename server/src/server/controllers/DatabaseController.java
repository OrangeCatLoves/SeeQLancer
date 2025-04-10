package server.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import server.dto.ApiResponse;
import server.model.Database;
import server.model.QueryRequest;
import server.services.DatabaseService;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/db")
public class DatabaseController {

    @Autowired
    private DatabaseService databaseService;

    @PostMapping("/createDBConfig")
    public ResponseEntity<ApiResponse<Database>> createDBConfig(@RequestBody Database newDatabase) {
        try {
            Database savedDatabase = databaseService.createDatabase(newDatabase);
            return new ResponseEntity<>(new ApiResponse<>(true, savedDatabase, "Database created successfully"),
                    HttpStatus.CREATED);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Error: " + e.getMessage()));
        }
    }

    @GetMapping("/getDBConfigs")
    public ResponseEntity<ApiResponse<List<Database>>> getDBConfigs() {
        try {
            List<Database> databases = databaseService.getAllDatabases();
            return new ResponseEntity<>(new ApiResponse<>(true, databases, "Databases fetched successfully"),
                    HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Error: " + e.getMessage()));
        }
    }

    @PostMapping("/runQueries/{databaseId}")
    public ResponseEntity<ApiResponse<List<String>>> runQueries(@PathVariable Long databaseId,
            @RequestBody QueryRequest queryRequest) {
        try {
            List<String> results = databaseService.runQueries(databaseId, queryRequest.getQueries());
            return new ResponseEntity<>(new ApiResponse<>(true, results, "Queries ran successfully"),
                    HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Error: " + e.getMessage()));
        }
    }

    @DeleteMapping("/deleteDBConfig/{databaseId}")
    public ResponseEntity<ApiResponse<String>> deleteDBCofig(@PathVariable Long databaseId) {
        try {
            databaseService.deleteDatabase(databaseId);
            return new ResponseEntity<>(new ApiResponse<>(true, null, "Database deleted successfully"), HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Error: " + e.getMessage()));
        }
    }

    @PutMapping("/editDBConfig/{databaseId}")
    public ResponseEntity<ApiResponse<Database>> editDBConfig(@PathVariable Long databaseId,
            @RequestBody Database database) {
        try {
            Database updatedDatabase = databaseService.updateDatabase(databaseId, database);
            return new ResponseEntity<>(new ApiResponse<>(true, updatedDatabase, "Database edited successfully"),
                    HttpStatus.OK);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(false, null, "Error: " + e.getMessage()));
        }
    }
}
