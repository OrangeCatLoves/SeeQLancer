package server.model;

/**
 * Represents a request to create or update a database configuration.
 */
public class DatabaseRequest {

    public Long databaseId;

    public String title;

    public String hostname;

    public String port;

    public String dbms;

    /**
     * Constructs an empty DatabaseRequest.
     */
    public DatabaseRequest() {
    }

    /**
     * Constructs a DatabaseRequest with specified attributes.
     *
     * @param databaseId Unique identifier of the database.
     * @param title      Title of the database.
     * @param hostname   Hostname or IP address of the database server.
     * @param port       Port number for connection.
     * @param dbms       Type of database management system.
     */
    public DatabaseRequest(Long databaseId, String title, String hostname, String port, String dbms) {
        this.databaseId = databaseId;
        this.title = title;
        this.hostname = hostname;
        this.port = port;
        this.dbms = dbms;
    }

    /**
     * Returns the name of the database management system.
     *
     * @return DBMS name.
     */
    public String getDbmsName() {
        return dbms;
    }

    /**
     * Returns the title of the database.
     *
     * @return Database title.
     */
    public String getTitle() {
        return title;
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
     * Returns the port used for connecting to the database.
     *
     * @return Port number.
     */
    public String getPort() {
        return port;
    }
}
