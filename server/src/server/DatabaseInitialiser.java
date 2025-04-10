package server;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import server.model.Database;
import server.repository.DatabaseRepository;

@Component
public class DatabaseInitialiser implements CommandLineRunner {

    private final DatabaseRepository databaseRepository;

    public DatabaseInitialiser(DatabaseRepository databaseRepository) {
        this.databaseRepository = databaseRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        insertDefaultDatabaseIfNotExists("Default DuckDB", "duckdb");
        insertDefaultDatabaseIfNotExists("Default SQLite", "sqlite3");
        insertDefaultDatabaseIfNotExists("Default H2", "h2");
    }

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
