package server.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import server.model.Database;
import server.repository.DatabaseRepository;
import server.repository.TestRepository;

import java.sql.SQLException;
import java.util.Arrays;
import java.util.List;

/**
 * Service for handling operations related to database configurations.
 */
@Service
public class DatabaseService {

    @Autowired
    private DatabaseRepository databaseRepository;

    @Autowired
    private TestRepository testRepository;

    /**
     * Creates and saves a new database configuration after testing the connection.
     *
     * @param databaseRequest Database entity containing connection details.
     * @return Saved database entity.
     * @throws SQLException If the connection to the database fails.
     */
    public Database createDatabase(Database databaseRequest) throws SQLException {
        String title = databaseRequest.getTitle().toLowerCase();
        List<String> defaultTitles = Arrays.asList("default duckdb", "default h2", "default sqlite");
        if (defaultTitles.contains(title)) {
            throw new SQLException("Default databases already exist, avoid creating one with the same name");
        }
        boolean isConnected = databaseRequest.testConnection();
        if (!isConnected) {
            throw new SQLException("Failed to connect to database");
        }
        return databaseRepository.save(databaseRequest);
    }

    /**
     * Retrieves all database configurations.
     *
     * @return List of all databases.
     */
    public List<Database> getAllDatabases() {
        List<Database> databases = databaseRepository.findAll();
        return databases;
    }

    /**
     * Deletes a database configuration identified by its ID.
     *
     * @param databaseId ID of the database to delete.
     * @throws IllegalArgumentException If the database does not exist.
     */
    @Transactional
    public void deleteDatabase(Long databaseId) {
        if (!databaseRepository.existsById(databaseId)) {
            throw new IllegalArgumentException("Database not found: " + databaseId);
        }
        if (testRepository.existsByDatabaseToTest_DatabaseId(databaseId)) {
            throw new IllegalStateException(
                    "Cannot delete database; there are existing tests that reference it. Please delete the tests first.");
        }
        databaseRepository.deleteById(databaseId);
    }

    /**
     * Updates an existing database configuration after testing the new connection
     * settings.
     *
     * @param databaseId      ID of the database to update.
     * @param databaseRequest Database entity containing updated connection details.
     * @return Updated database entity.
     * @throws SQLException             If the connection to the updated database
     *                                  fails.
     * @throws IllegalArgumentException If the database ID is invalid.
     */
    public Database updateDatabase(Long databaseId, Database databaseRequest) throws SQLException {
        Database database = databaseRepository.findById(databaseId).orElseThrow(
                () -> new IllegalArgumentException("Invalid database ID"));

        boolean isConnected = databaseRequest.testConnection();

        if (!isConnected) {
            throw new SQLException("Failed to connect to database");
        }

        database.setTitle(databaseRequest.getTitle());
        database.setDbms(databaseRequest.getDbms());
        database.setHostname(databaseRequest.getHostname());
        database.setPort(databaseRequest.getPort());
        database.setUsername(databaseRequest.getUsername());
        database.setPassword(databaseRequest.getPassword());
        return databaseRepository.save(database);
    }

    public List<String> runQueries(Long databaseId, String queries) throws SQLException {
        Database databaseToRun = databaseRepository.findById(databaseId).orElseThrow(
                () -> new IllegalArgumentException("Invalid database ID"));
        boolean isConnected = databaseToRun.testConnection();
        if (!isConnected) {
            throw new SQLException("Failed to connect to database");
        }
        QueryExecutor queryExecutor = new QueryExecutor(databaseToRun);
        List<String> result = queryExecutor.executeQueries(queries);
        return result;
    }

}
