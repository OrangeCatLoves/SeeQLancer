package testutil;

import server.model.DBMS;
import server.model.Database;

/**
 * A utility class to help with building Database objects, including pre-built Database objects
 * that can be used in testing.
 */
public class DatabaseBuilder {

    private Long databaseId;
    private String title;
    private DBMS dbms;
    private String hostname;
    private String port;
    private String username;
    private String password;

    public static final Long DEFAULT_DATABASE_ID = 1L;
    public static final String DEFAULT_TITLE = "default postgres";
    public static final DBMS DEFAULT_DBMS = DBMS.postgres;
    public static final String DEFAULT_HOSTNAME = "localhost";
    public static final String DEFAULT_PORT = "5432";
    public static final String DEFAULT_USERNAME = "postgres";
    public static final String DEFAULT_PASSWORD = "postgres";

    /**
     * Constructs a DatabaseBuilder with default values.
     */
    public DatabaseBuilder() {
        this.databaseId = DEFAULT_DATABASE_ID;
        this.title = DEFAULT_TITLE;
        this.dbms = DEFAULT_DBMS;
        this.hostname = DEFAULT_HOSTNAME;
        this.port = DEFAULT_PORT;
        this.username = DEFAULT_USERNAME;
        this.password = DEFAULT_PASSWORD;
    }

    /**
     * Sets the {@code databaseId} of the {@code Database} that we are building.
     */
    public DatabaseBuilder withDatabaseId(Long databaseId) {
        this.databaseId = databaseId;
        return this;
    }

    /**
     * Sets the {@code title} of the {@code Database} that we are building.
     */
    public DatabaseBuilder withTitle(String title) {
        this.title = title;
        return this;
    }

    /**
     * Sets the {@code dbms} of the {@code Database} that we are building.
     */
    public DatabaseBuilder withDbms(DBMS dbms) {
        this.dbms = dbms;
        return this;
    }

    /**
     * Sets the {@code hostname} of the {@code Database} that we are building.
     */
    public DatabaseBuilder withHostname(String hostname) {
        this.hostname = hostname;
        return this;
    }

    /**
     * Sets the {@code port} of the {@code Database} that we are building.
     */
    public DatabaseBuilder withPort(String port) {
        this.port = port;
        return this;
    }

    /**
     * Sets the {@code username} of the {@code Database} that we are building.
     */
    public DatabaseBuilder withUsername(String username) {
        this.username = username;
        return this;
    }

    /**
     * Sets the {@code password} of the {@code Database} that we are building.
     */
    public DatabaseBuilder withPassword(String password) {
        this.password = password;
        return this;
    }

    public Database build() {
        Database database = new Database();
        database.setDatabaseId(databaseId);
        database.setDbms(dbms.toString());
        database.setTitle(title);
        database.setHostname(hostname);
        database.setPort(port);
        database.setUsername(username);
        database.setPassword(password);
        return database;

    }

    /**
     * Builds a default Database for testing
     */
    public static final Database DEFAULT_DATABASE = new DatabaseBuilder().build();

    /**
     * Builds an updated default Database configuration for testing with all fields changed
     */
    public static final Database UPDATED_DEFAULT_DATABASE = new DatabaseBuilder().withDatabaseId(DEFAULT_DATABASE_ID)
            .withTitle("updated default database").withDbms(DBMS.duckdb).withHostname("foreignhost")
            .withUsername("quackquack").withPassword("quackquack").build();

    /**
     * Builds a h2 Database configuration for testing
     */
    public static final Database h2_DATABASE = new DatabaseBuilder().withDatabaseId(2L).withTitle("default h2")
            .withDbms(DBMS.h2).withHostname("localhost").withUsername("SeeQLancer").withPassword("SeeQLancer").build();

    /**
     * Builds an updated h2 Database configuration for testing
     */
    public static final Database h2_UPDATED_DATABASE = new DatabaseBuilder().withDatabaseId(2L).withTitle("updated h2")
            .withDbms(DBMS.h2).withHostname("foreignhost").withUsername("CannotSeeQLancer")
            .withPassword("CannotSeeQLancer").build();

    /**
     * Builds a sqlite3 Database configuration for testing
     */
    public static final Database sqlite3_DATABASE = new DatabaseBuilder().withDatabaseId(3L)
            .withTitle("default sqlite3").withDbms(DBMS.sqlite3).withHostname("localhost").withUsername("SeeQLancer")
            .withPassword("SeeQLancer").build();

    /**
     * Builds a duckdb Database configuration for testing
     */
    public static final Database duckdb_DATABASE = new DatabaseBuilder().withDatabaseId(4L).withTitle("default duckdb")
            .withDbms(DBMS.duckdb).withHostname("localhost").withUsername("SeeQLancer").withPassword("SeeQLancer")
            .build();

}
