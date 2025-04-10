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

@Entity
@Table(name = "databases")
public class Database {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-incrementing primary key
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

    // Constructors, Getters, and Setters
    public Database() {
    }

    public Database(String title, String dbms, String hostname, String port, String username, String password) {
        this.title = title;
        this.dbms = DBMS.fromString(dbms);
        this.hostname = hostname;
        this.port = port;
        this.username = username;
        this.password = password;
    }

    public Long getDatabaseId() {
        return databaseId;
    }

    // for testing purposes
    public void setDatabaseId(Long databaseId) {
        this.databaseId = databaseId;
    }

    public String getTitle() {
        return title;
    }

    public String getDbms() {
        return dbms.toString();
    }

    public String getHostname() {
        return hostname;
    }

    public String getPort() {
        return port;
    }

    public String getUsername() {
        return username;
    }

    public String getPassword() {
        return password;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setDbms(String dbms) {
        this.dbms = DBMS.fromString(dbms);
    }

    public void setHostname(String hostname) {
        this.hostname = hostname;
    }

    public void setPort(String port) {
        this.port = port;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public void setPassword(String password) {
        this.password = password;
    }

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
    }

    public boolean testConnection() {
        String jdbcUrl = buildJdbcUrl();
        Properties props = new Properties();
        if (username != null)
            props.setProperty("user", username);
        if (password != null)
            props.setProperty("password", password);

        try {
            Class.forName("org.h2.Driver");
        } catch (ClassNotFoundException e) {
            e.printStackTrace();
        }

        try (Connection connection = props.isEmpty()
                ? DriverManager.getConnection(jdbcUrl)
                : DriverManager.getConnection(jdbcUrl, props)) {

            System.out.println("[INFO] Successfully connected to: " + jdbcUrl);
            return true;

        } catch (SQLException e) {
            System.err.println("[INFO] Failed to connect to: " + jdbcUrl);
            if (username != null)
                System.err.println("Using username: " + username);
            if (password != null)
                System.err.println("Using password: [HIDDEN]");
            e.printStackTrace();
            return false;
        }
    }

    @Override
    public String toString() {
        return "Database [databaseId=" + databaseId + ", databaseName=" + title + ", dbms=" + dbms
                + ", hostname=" + hostname
                + ", port=" + port + ", username=" + username + ", password=" + password + "]";
    }

}
