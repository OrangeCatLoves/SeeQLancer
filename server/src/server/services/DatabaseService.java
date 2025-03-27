package server.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import server.model.Database;
import server.repository.DatabaseRepository;

import java.sql.SQLException;
import java.util.List;

@Service
public class DatabaseService {

    @Autowired
    private DatabaseRepository databaseRepository;

    public Database createDatabase(Database databaseRequest) throws SQLException {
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
}
