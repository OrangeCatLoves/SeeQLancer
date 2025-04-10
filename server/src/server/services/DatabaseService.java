package server.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import server.model.Database;
import server.repository.DatabaseRepository;

import java.sql.SQLException;
import java.util.Arrays;
import java.util.List;

@Service
public class DatabaseService {

    @Autowired
    private DatabaseRepository databaseRepository;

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

    public List<Database> getAllDatabases() {
        List<Database> databases = databaseRepository.findAll();
        return databases;
    }

    @Transactional
    public void deleteDatabase(Long databaseId) {
        if (!databaseRepository.existsById(databaseId)) {
            throw new IllegalArgumentException("Database not found: " + databaseId);
        }
        databaseRepository.deleteById(databaseId);
    }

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
