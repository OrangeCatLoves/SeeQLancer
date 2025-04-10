package server;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import server.model.Database;
import server.repository.DatabaseRepository;

/**
 * Component that initializes the database with default configurations at application startup.
 */
@Component
public class DatabaseInitialiser implements CommandLineRunner {

    private final DatabaseRepository databaseRepository;

    /**
     * Constructs a DatabaseInitialiser with the specified DatabaseRepository.
     *
     * @param databaseRepository Repository used to access database configurations.
     */
    public DatabaseInitialiser(DatabaseRepository databaseRepository) {
        this.databaseRepository = databaseRepository;
    }

    /**
     * Executes database initialization logic at application startup.
     *
     * @param args Command-line arguments passed to the application.
     */
    @Override
    @Transactional
    public void run(String... args) {
        insertDefaultDatabaseIfNotExists("Default DuckDB", "duckdb");
        insertDefaultDatabaseIfNotExists("Default SQLite", "sqlite3");
        insertDefaultDatabaseIfNotExists("Default H2", "h2");
    }

    /**
     * Inserts a default database configuration if it does not already exist.
     *
     * @param title Title of the default database.
     * @param dbms Database management system type.
     */
    private void insertDefaultDatabaseIfNotExists(String title, String dbms) {
        databaseRepository.findByTitle(title).orElseGet(() -> {
            Database db = new Database(title, dbms, "", "", "", "");
            if (title == "Default H2") {
                db = new Database(title, dbms, "", "", "sa", "");
            }
            System.out.println("[INFO] Seeding default DB: " + title);
            return databaseRepository.save(db);
        });
    }
}
