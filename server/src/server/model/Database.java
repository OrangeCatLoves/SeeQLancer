package server.model;

import jakarta.persistence.EnumType;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.util.Properties;
import java.sql.Connection;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Represents a database configuration used for connecting and testing database
 * connections.
 */
@Entity
@Table(name = "databases")
public class Database {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long databaseId;

    @Column(unique = true, nullable = false)
    private String title;

    @Column
    @Enumerated(EnumType.STRING)
    private DBMS dbms;

    @Column
    private String hostname;

    @Column
    private String port;

    @Column(nullable = true)
    private String username;

    @Column(nullable = true)
    private String password;

    /**
     * Constructs an empty Database.
     */
    public Database() {
    }

    /**
     * Constructs a Database with specified connection details.
     *
     * @param title    Title of the database configuration.
     * @param dbms     Type of database management system.
     * @param hostname Hostname or IP address of the server.
     * @param port     Port number for connection.
     * @param username Username for authentication.
     * @param password Password for authentication.
     */
    public Database(String title, String dbms, String hostname, String port, String username, String password) {
        this.title = title;
        this.dbms = DBMS.fromString(dbms);
        this.hostname = hostname;
        this.port = port;
        this.username = username;
        this.password = password;
    }

    /**
     * Returns the unique identifier of the database.
     *
     * @return Database ID.
     */
    public Long getDatabaseId() {
        return databaseId;
    }

    /**
     * Sets the unique identifier of the database.
     *
     * @param databaseId Database ID to set.
     */
    public void setDatabaseId(Long databaseId) {
        this.databaseId = databaseId;
    }

    /**
     * Returns the title of the database configuration.
     *
     * @return Database title.
     */
    public String getTitle() {
        return title;
    }

    /**
     * Sets the title of the database configuration.
     *
     * @param title Database title to set.
     */
    public void setTitle(String title) {
        this.title = title;
    }

    /**
     * Returns the type of database management system.
     *
     * @return DBMS as a string.
     */
    public String getDbms() {
        return dbms.toString();
    }

    /**
     * Sets the type of database management system.
     *
     * @param dbms DBMS type as a string.
     */
    public void setDbms(String dbms) {
        this.dbms = DBMS.fromString(dbms);
    }

    /**
     * Returns the hostname of the database server.
     *
     * @return Hostname or IP address.
     */
    public String getHostname() {
        return hostname;
    }

    /**
     * Sets the hostname of the database server.
     *
     * @param hostname Hostname or IP address to set.
     */
    public void setHostname(String hostname) {
        this.hostname = hostname;
    }

    /**
     * Returns the port used for database connection.
     *
     * @return Port number.
     */
    public String getPort() {
        return port;
    }

    /**
     * Sets the port used for database connection.
     *
     * @param port Port number to set.
     */
    public void setPort(String port) {
        this.port = port;
    }

    /**
     * Returns the username used for authentication.
     *
     * @return Username.
     */
    public String getUsername() {
        return username;
    }

    /**
     * Sets the username used for authentication.
     *
     * @param username Username to set.
     */
    public void setUsername(String username) {
        this.username = username;
    }

    /**
     * Returns the password used for authentication.
     *
     * @return Password.
     */
    public String getPassword() {
        return password;
    }

    /**
     * Sets the password used for authentication.
     *
     * @param password Password to set.
     */
    public void setPassword(String password) {
        this.password = password;
    }

    /**
     * Builds the JDBC URL based on the database management system and connection
     * details.
     *
     * @return JDBC URL as a string.
     * @throws UnsupportedOperationException If the DBMS type is not supported.
     */
    public String buildJdbcUrl() {
        switch (this.dbms) {
            case postgres:
                return "jdbc:postgresql://" + hostname + ":" + port + "/postgres";
            case h2:
                String dbPath = (hostname != null && !hostname.isBlank())
                        ? hostname
                        : "mem:testdb";
                return "jdbc:h2:" + dbPath;
            case sqlite3: {
                String sqliteFile = (hostname != null && !hostname.isBlank())
                        ? hostname
                        : ":memory:";
                return "jdbc:sqlite:" + sqliteFile;
            }
            case duckdb:
                String dbFile = (hostname != null && !hostname.isBlank())
                        ? hostname
                        : System.getProperty("duckdb.database.file", "");
                return "jdbc:duckdb:" + dbFile;
            default:
                throw new UnsupportedOperationException("DBMS not supported: " + dbms);
        }
    };

    /**
     * Tests the database connection using the configured settings.
     *
     * @return True if the connection is successful, false otherwise.
     */
    public boolean testConnection() {
        String jdbcUrl = buildJdbcUrl();
        Properties props = new Properties();
        if (username != null) {
            props.setProperty("user", username);
        }
        if (password != null) {
            props.setProperty("password", password);

        }

        try {
            Class.forName("org.h2.Driver");
        } catch (ClassNotFoundException e) {
            e.printStackTrace();
        }

        try (
                Connection connection = props.isEmpty()
                        ? DriverManager.getConnection(jdbcUrl)
                        : DriverManager.getConnection(jdbcUrl, props)) {

            System.out.println("[INFO] Successfully connected to: " + jdbcUrl);
            return true;

        } catch (SQLException e) {
            System.err.println("[INFO] Failed to connect to: " + jdbcUrl);
            if (username != null) {
                System.err.println("Using username: " + username);
            }
            if (password != null) {
                System.err.println("Using password: [HIDDEN]");
            }
            e.printStackTrace();
            return false;
        }
    }

    /**
     * Returns a string representation of the database configuration.
     *
     * @return String describing the database configuration.
     */
    @Override
    public String toString() {
        return "Database [databaseId=" + databaseId + ", databaseName=" + title + ", dbms=" + dbms
                + ", hostname=" + hostname
                + ", port=" + port + ", username=" + username + ", password=" + password + "]";
    }
}
