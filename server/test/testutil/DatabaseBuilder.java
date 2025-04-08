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
}
